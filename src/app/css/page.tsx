import { prisma } from "@/lib/prisma";
import { CssClient } from "./CssClient";

export const dynamic = "force-dynamic";

export default async function CssPage() {
  let topics: any[] = [];
  try {
    topics = await prisma.cssTopic.findMany({
      where: { published: true },
      orderBy: { order: "asc" },
    });
  } catch {}

  const serialized = topics.map((t) => ({
    ...t,
    createdAt: t.createdAt instanceof Date ? t.createdAt.toISOString() : t.createdAt,
    updatedAt: t.updatedAt instanceof Date ? t.updatedAt.toISOString() : t.updatedAt,
  }));

  return <CssClient topics={serialized} />;
}
