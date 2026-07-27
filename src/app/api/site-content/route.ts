import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const [htmlTags, cssTopics, wpTopics] = await Promise.all([
      prisma.htmlTag.findMany({ where: { published: true }, orderBy: { order: 'asc' }, select: { name: true, description: true, codeExample: true, category: true } }),
      prisma.cssTopic.findMany({ where: { published: true }, orderBy: { order: 'asc' }, select: { title: true, description: true, codeExample: true, category: true } }),
      prisma.wordPressTopic.findMany({ where: { published: true }, orderBy: { order: 'asc' }, select: { title: true, description: true, category: true, week: true } }),
    ]);

    return NextResponse.json({ htmlTags, cssTopics, wpTopics });
  } catch (error) {
    console.error('Site content fetch error:', error);
    return NextResponse.json({ error: 'Failed to fetch site content' }, { status: 500 });
  }
}