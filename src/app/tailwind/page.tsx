import { prisma } from "@/lib/prisma";
import { TailwindClient } from "./TailwindClient";

export const dynamic = "force-dynamic";

export default async function TailwindPage() {
  let topics: any[] = [];
  try {
    topics = await prisma.tailwindTopic.findMany({
      where: { published: true },
      orderBy: { order: "asc" },
    });
  } catch {}

  const serialized = topics.map((t) => ({
    ...t,
    createdAt: t.createdAt instanceof Date ? t.createdAt.toISOString() : t.createdAt,
    updatedAt: t.updatedAt instanceof Date ? t.updatedAt.toISOString() : t.updatedAt,
  }));

  return <TailwindClient topics={serialized} />;
}
