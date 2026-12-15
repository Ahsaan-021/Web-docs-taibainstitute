import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { isAdmin } from '@/lib/adminAuth';
import { revalidatePath } from 'next/cache';

type Ctx = { params: Promise<{ id: string }> };

async function renumber(bookId: string) {
  const pages = await prisma.bookPage.findMany({ where: { bookId }, orderBy: { n: 'asc' } });
  for (let i = 0; i < pages.length; i++) {
    if (pages[i].n !== i + 1) await prisma.bookPage.update({ where: { id: pages[i].id }, data: { n: i + 1 } });
  }
}

// POST: add a page (multipart "file" upload, or JSON { src, text }).  Optional position.
export async function POST(request: NextRequest, { params }: Ctx) {
  if (!(await isAdmin(request))) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await params;
  const book = await prisma.book.findUnique({ where: { id } });
  if (!book) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  let src = '';
  let text = '';
  const ct = request.headers.get('content-type') ?? '';
  if (ct.includes('multipart/form-data')) {
    const form = await request.formData();
    const file = form.get('file') as File | null;
    text = String(form.get('text') ?? '');
    if (!file || !file.type.startsWith('image/')) return NextResponse.json({ error: 'Choose an image file' }, { status: 400 });
    if (file.size > 3.5 * 1024 * 1024) return NextResponse.json({ error: 'Image too large (max 3.5 MB)' }, { status: 413 });
    const buf = Buffer.from(await file.arrayBuffer());
    const media = await prisma.media.create({
      data: { filename: file.name, url: `data:${file.type};base64,${buf.toString('base64')}`, mimeType: file.type },
    });
    src = `/api/media/${media.id}`;
  } else {
    const b = await request.json().catch(() => ({}));
    src = String(b.src ?? '').trim();
    text = String(b.text ?? '');
    if (!/^(https?:\/\/|\/)/.test(src)) return NextResponse.json({ error: 'Image URL must start with http(s):// or /' }, { status: 400 });
  }

  const count = await prisma.bookPage.count({ where: { bookId: id } });
  const page = await prisma.bookPage.create({ data: { bookId: id, n: count + 1, src, text } });
  await renumber(id);
  revalidatePath(`/docs/${book.slug}`);
  revalidatePath('/docs');
  return NextResponse.json({ page }, { status: 201 });
}
