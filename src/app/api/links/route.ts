import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const links = await prisma.link.findMany({ where: { published: true }, orderBy: { order: 'asc' } });
    return NextResponse.json(links);
  } catch {
    return NextResponse.json([]);
  }
}
