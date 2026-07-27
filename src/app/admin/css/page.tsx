import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { AdminSidebar } from "../AdminSidebar";
import { CssAdminClient } from "./CssAdminClient";

export const dynamic = "force-dynamic";

export default async function AdminCssPage() {
  const session = await auth();
  if (!session) redirect("/admin/login");

  const topics = await prisma.cssTopic.findMany({ orderBy: { order: "asc" } });

  const serialized = topics.map((t) => ({
    ...t,
    createdAt: t.createdAt.toISOString(),
    updatedAt: t.updatedAt.toISOString(),
  }));

  return (
    <div className="flex">
      <AdminSidebar />
      <CssAdminClient topics={serialized} />
    </div>
  );
}
