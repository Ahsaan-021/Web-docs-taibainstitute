import { prisma } from "@/lib/prisma";
import { CssClient } from "./CssClient";

export const dynamic = "force-dynamic";

export default async function CssPage() {
  const topics = await prisma.cssTopic.findMany({
    where: { published: true },
    orderBy: { order: "asc" },
  });

  const serialized = topics.map((t) => ({
    ...t,
    createdAt: t.createdAt.toISOString(),
    updatedAt: t.updatedAt.toISOString(),
  }));

  return <CssClient topics={serialized} />;
}
