import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { isAdmin } from '@/lib/adminAuth';
import { ensureBookTables } from '@/lib/ensureBookTables';

export async function GET(request: NextRequest) {
  if (!(await isAdmin(request))) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  await ensureBookTables();
  const books = await prisma.book.findMany({ orderBy: { order: 'asc' }, include: { _count: { select: { pages: true } } } });
  return NextResponse.json({ books });
}

export async function POST(request: NextRequest) {
  if (!(await isAdmin(request))) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  await ensureBookTables();
  const body = await request.json().catch(() => ({}));
  const title = String(body.title ?? '').trim();
  const slug = String(body.slug ?? title).toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  if (!title || !slug) return NextResponse.json({ error: 'Title is required' }, { status: 400 });
  if (await prisma.book.findUnique({ where: { slug } })) return NextResponse.json({ error: 'Slug already exists' }, { status: 409 });
  const last = await prisma.book.findMany({ orderBy: { order: 'desc' }, take: 1 });
  const book = await prisma.book.create({
    data: {
      slug, title,
      subtitle: String(body.subtitle ?? ''),
      accent: /^#[0-9a-fA-F]{6}$/.test(body.accent ?? '') ? body.accent : '#5a5ee8',
      order: (last[0]?.order ?? 0) + 1,
    },
  });
  return NextResponse.json({ book }, { status: 201 });
}
