import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { isAdmin } from '@/lib/adminAuth';
import { revalidatePath } from 'next/cache';

type Ctx = { params: Promise<{ id: string; pageId: string }> };

async function renumber(bookId: string) {
  const pages = await prisma.bookPage.findMany({ where: { bookId }, orderBy: { n: 'asc' } });
  for (let i = 0; i < pages.length; i++) {
    if (pages[i].n !== i + 1) await prisma.bookPage.update({ where: { id: pages[i].id }, data: { n: i + 1 } });
  }
}

// PATCH: { text?, src?, move?: "up" | "down" }
export async function PATCH(request: NextRequest, { params }: Ctx) {
  if (!(await isAdmin(request))) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id, pageId } = await params;
  const b = await request.json().catch(() => ({}));
  const page = await prisma.bookPage.findFirst({ where: { id: pageId, bookId: id } });
  if (!page) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  if (b.move === 'up' || b.move === 'down') {
    const neighbourN = b.move === 'up' ? page.n - 1 : page.n + 1;
    const other = await prisma.bookPage.findFirst({ where: { bookId: id, n: neighbourN } });
    if (other) {
      await prisma.bookPage.update({ where: { id: page.id }, data: { n: 0 } });
      await prisma.bookPage.update({ where: { id: other.id }, data: { n: page.n } });
      await prisma.bookPage.update({ where: { id: page.id }, data: { n: neighbourN } });
    }
  } else {
    const data: Record<string, string> = {};
    if (typeof b.text === 'string') data.text = b.text;
    if (typeof b.src === 'string' && /^(https?:\/\/|\/)/.test(b.src)) data.src = b.src;
    await prisma.bookPage.update({ where: { id: pageId }, data });
  }
  const book = await prisma.book.findUnique({ where: { id } });
  if (book) revalidatePath(`/docs/${book.slug}`);
  return NextResponse.json({ ok: true });
}

export async function DELETE(request: NextRequest, { params }: Ctx) {
  if (!(await isAdmin(request))) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id, pageId } = await params;
  await prisma.bookPage.deleteMany({ where: { id: pageId, bookId: id } });
  await renumber(id);
  const book = await prisma.book.findUnique({ where: { id } });
  if (book) revalidatePath(`/docs/${book.slug}`);
  return NextResponse.json({ ok: true });
}
