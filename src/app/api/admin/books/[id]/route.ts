import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { isAdmin } from '@/lib/adminAuth';
import { revalidatePath } from 'next/cache';

type Ctx = { params: Promise<{ id: string }> };

export async function GET(request: NextRequest, { params }: Ctx) {
  if (!(await isAdmin(request))) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await params;
  const book = await prisma.book.findUnique({ where: { id }, include: { pages: { orderBy: { n: 'asc' } } } });
  if (!book) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json({ book });
}

export async function PATCH(request: NextRequest, { params }: Ctx) {
  if (!(await isAdmin(request))) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await params;
  const b = await request.json().catch(() => ({}));
  const data: Record<string, unknown> = {};
  if (typeof b.title === 'string' && b.title.trim()) data.title = b.title.trim();
  if (typeof b.subtitle === 'string') data.subtitle = b.subtitle;
  if (typeof b.accent === 'string' && /^#[0-9a-fA-F]{6}$/.test(b.accent)) data.accent = b.accent;
  if (typeof b.published === 'boolean') data.published = b.published;
  if (typeof b.order === 'number') data.order = b.order;
  const book = await prisma.book.update({ where: { id }, data });
  revalidatePath('/docs');
  revalidatePath(`/docs/${book.slug}`);
  return NextResponse.json({ book });
}

export async function DELETE(request: NextRequest, { params }: Ctx) {
  if (!(await isAdmin(request))) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await params;
  await prisma.book.delete({ where: { id } });
  revalidatePath('/docs');
  return NextResponse.json({ ok: true });
}
