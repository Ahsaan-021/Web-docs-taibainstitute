import { prisma } from "@/lib/prisma";
import { HtmlClient } from "./HtmlClient";

export const dynamic = "force-dynamic";

export default async function HtmlPage() {
  const tags = await prisma.htmlTag.findMany({
    where: { published: true },
    orderBy: { order: "asc" },
  });

  const serialized = tags.map((t) => ({
    ...t,
    createdAt: t.createdAt.toISOString(),
    updatedAt: t.updatedAt.toISOString(),
  }));

  return <HtmlClient tags={serialized} />;
}
