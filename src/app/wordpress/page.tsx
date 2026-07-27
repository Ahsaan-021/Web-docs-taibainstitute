import { prisma } from "@/lib/prisma";
import { WordPressClient } from "./WordPressClient";

export const dynamic = "force-dynamic";

export default async function WordPressPage() {
  const topics = await prisma.wordPressTopic.findMany({
    where: { published: true },
    orderBy: { order: "asc" },
  });

  const categories = [...new Set(topics.map((t) => t.category))];

  const serialized = topics.map((t) => ({
    ...t,
    createdAt: t.createdAt.toISOString(),
    updatedAt: t.updatedAt.toISOString(),
  }));

  return <WordPressClient topics={serialized} categories={categories} />;
}
