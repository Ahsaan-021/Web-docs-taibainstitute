import { prisma } from "@/lib/prisma";
import { WordPressClient } from "./WordPressClient";

export const dynamic = "force-dynamic";

export default async function WordPressPage() {
  let topics: any[] = [];
  try {
    topics = await prisma.wordPressTopic.findMany({
      where: { published: true },
      orderBy: { order: "asc" },
    });
  } catch {}

  const categories = [...new Set(topics.map((t) => t.category))];

  const serialized = topics.map((t) => ({
    ...t,
    createdAt: t.createdAt instanceof Date ? t.createdAt.toISOString() : t.createdAt,
    updatedAt: t.updatedAt instanceof Date ? t.updatedAt.toISOString() : t.updatedAt,
  }));

  return <WordPressClient topics={serialized} categories={categories} />;
}
