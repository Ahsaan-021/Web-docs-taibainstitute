import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { AdminSidebar } from "../AdminSidebar";
import { WordPressAdminClient } from "./WordPressAdminClient";

export const dynamic = "force-dynamic";

export default async function AdminWordPressPage() {
  const session = await auth();
  if (!session) redirect("/admin/login");

  const topics = await prisma.wordPressTopic.findMany({ orderBy: { order: "asc" } });

  const serialized = topics.map((t) => ({
    ...t,
    createdAt: t.createdAt.toISOString(),
    updatedAt: t.updatedAt.toISOString(),
  }));

  return (
    <div className="flex">
      <AdminSidebar />
      <WordPressAdminClient topics={serialized} />
    </div>
  );
}
