import { prisma } from "@/lib/prisma";
import { HtmlClient } from "./HtmlClient";

export const dynamic = "force-dynamic";

export default async function HtmlPage() {
  let tags: any[] = [];
  try {
    tags = await prisma.htmlTag.findMany({
      where: { published: true },
      orderBy: { order: "asc" },
    });
  } catch {}

  const serialized = tags.map((t) => ({
    ...t,
    createdAt: t.createdAt instanceof Date ? t.createdAt.toISOString() : t.createdAt,
    updatedAt: t.updatedAt instanceof Date ? t.updatedAt.toISOString() : t.updatedAt,
  }));

  return <HtmlClient tags={serialized} />;
}
