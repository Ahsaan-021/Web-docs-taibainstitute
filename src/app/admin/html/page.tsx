import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { AdminSidebar } from "../AdminSidebar";
import { HtmlAdminClient } from "./HtmlAdminClient";

export const dynamic = "force-dynamic";

export default async function AdminHtmlPage() {
  const session = await auth();
  if (!session) redirect("/admin/login");

  const tags = await prisma.htmlTag.findMany({ orderBy: { order: "asc" } });

  const serialized = tags.map((t) => ({
    ...t,
    createdAt: t.createdAt.toISOString(),
    updatedAt: t.updatedAt.toISOString(),
  }));

  return (
    <div className="flex">
      <AdminSidebar />
      <HtmlAdminClient tags={serialized} />
    </div>
  );
}
