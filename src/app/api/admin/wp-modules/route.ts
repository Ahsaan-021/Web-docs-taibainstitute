import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { isAdmin } from '@/lib/adminAuth';
import { ensureWpTable, getWpModules } from '@/lib/wpCourse';
import { revalidatePath } from 'next/cache';

const clean = (a: unknown) => (Array.isArray(a) ? a.map((x) => String(x).trim()).filter(Boolean) : []);

export async function GET(request: NextRequest) {
  if (!(await isAdmin(request))) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  return NextResponse.json({ modules: await getWpModules({ includeHidden: true }) });
}

export async function POST(request: NextRequest) {
  if (!(await isAdmin(request))) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  await ensureWpTable();
  const b = await request.json().catch(() => ({}));
  const title = String(b.title ?? '').trim();
  if (!title) return NextResponse.json({ error: 'Title is required' }, { status: 400 });
  const last = await prisma.wpModule.findMany({ orderBy: { n: 'desc' }, take: 1 });
  const m = await prisma.wpModule.create({
    data: { n: (last[0]?.n ?? 0) + 1, title, icon: String(b.icon ?? 'BookOpen'), summary: String(b.summary ?? ''), topics: JSON.stringify(clean(b.topics)), tools: JSON.stringify(clean(b.tools)), published: b.published !== false },
  });
  revalidatePath('/wordpress-course');
  return NextResponse.json({ module: m }, { status: 201 });
}
