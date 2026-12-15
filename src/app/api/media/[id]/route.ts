import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// Serves an uploaded Media row (stored as a data URL) as a real, cacheable image.
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const media = await prisma.media.findUnique({ where: { id } });
  if (!media) return new NextResponse('Not found', { status: 404 });
  const m = /^data:([^;]+);base64,([\s\S]*)$/.exec(media.url);
  if (!m) return NextResponse.redirect(media.url);
  return new NextResponse(Buffer.from(m[2], 'base64'), {
    headers: { 'Content-Type': m[1], 'Cache-Control': 'public, max-age=31536000, immutable' },
  });
}
