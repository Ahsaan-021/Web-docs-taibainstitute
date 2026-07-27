import { prisma } from "@/lib/prisma";
import { AdminSidebar } from "../AdminSidebar";
import { HtmlAdminClient } from "./HtmlAdminClient";

export const dynamic = "force-dynamic";

export default async function AdminHtmlPage() {
  let tags: any[] = [];
  try {
    tags = await prisma.htmlTag.findMany({ orderBy: { order: "asc" } });
  } catch {}

  const serialized = tags.map((t) => ({
    ...t,
    createdAt: t.createdAt instanceof Date ? t.createdAt.toISOString() : t.createdAt,
    updatedAt: t.updatedAt instanceof Date ? t.updatedAt.toISOString() : t.updatedAt,
  }));

  return (
    <div className="flex">
      <AdminSidebar />
      <HtmlAdminClient tags={serialized} />
    </div>
  );
}
