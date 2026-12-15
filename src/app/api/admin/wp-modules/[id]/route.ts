import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { isAdmin } from '@/lib/adminAuth';
import { revalidatePath } from 'next/cache';

type Ctx = { params: Promise<{ id: string }> };
const clean = (a: unknown) => (Array.isArray(a) ? a.map((x) => String(x).trim()).filter(Boolean) : []);

async function renumber() {
  const rows = await prisma.wpModule.findMany({ orderBy: { n: 'asc' } });
  for (let i = 0; i < rows.length; i++) if (rows[i].n !== i + 1) await prisma.wpModule.update({ where: { id: rows[i].id }, data: { n: i + 1 } });
}

export async function PATCH(request: NextRequest, { params }: Ctx) {
  if (!(await isAdmin(request))) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await params;
  const b = await request.json().catch(() => ({}));

  if (b.move === 'up' || b.move === 'down') {
    const cur = await prisma.wpModule.findUnique({ where: { id } });
    if (!cur) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    const other = await prisma.wpModule.findFirst({ where: { n: b.move === 'up' ? cur.n - 1 : cur.n + 1 } });
    if (other) {
      await prisma.wpModule.update({ where: { id: cur.id }, data: { n: 0 } });
      await prisma.wpModule.update({ where: { id: other.id }, data: { n: cur.n } });
      await prisma.wpModule.update({ where: { id: cur.id }, data: { n: other.n } });
    }
  } else {
    const data: Record<string, unknown> = {};
    if (typeof b.title === 'string' && b.title.trim()) data.title = b.title.trim();
    if (typeof b.icon === 'string') data.icon = b.icon;
    if (typeof b.summary === 'string') data.summary = b.summary;
    if (Array.isArray(b.topics)) data.topics = JSON.stringify(clean(b.topics));
    if (Array.isArray(b.tools)) data.tools = JSON.stringify(clean(b.tools));
    if (typeof b.published === 'boolean') data.published = b.published;
    await prisma.wpModule.update({ where: { id }, data });
  }
  revalidatePath('/wordpress-course');
  return NextResponse.json({ ok: true });
}

export async function DELETE(request: NextRequest, { params }: Ctx) {
  if (!(await isAdmin(request))) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await params;
  await prisma.wpModule.delete({ where: { id } });
  await renumber();
  revalidatePath('/wordpress-course');
  return NextResponse.json({ ok: true });
}
