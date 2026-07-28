import { prisma } from "@/lib/prisma";
import { AdminSidebar } from "../AdminSidebar";
import { LinksAdminClient } from "./LinksAdminClient";

export const dynamic = "force-dynamic";

export default async function AdminLinksPage() {
  let links: any[] = [];
  try {
    links = await prisma.link.findMany({ orderBy: { order: "asc" } });
  } catch {}

  const serialized = links.map((l) => ({
    ...l,
    createdAt: l.createdAt instanceof Date ? l.createdAt.toISOString() : l.createdAt,
  }));

  return (
    <div className="flex">
      <AdminSidebar />
      <LinksAdminClient links={serialized} />
    </div>
  );
}
