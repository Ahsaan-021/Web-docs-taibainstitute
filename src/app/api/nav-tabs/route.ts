import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const tabs = await prisma.navTab.findMany({ where: { published: true }, orderBy: { order: 'asc' } });
    return NextResponse.json(tabs);
  } catch {
    return NextResponse.json([]);
  }
}
