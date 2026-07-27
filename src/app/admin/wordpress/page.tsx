import { prisma } from "@/lib/prisma";
import { AdminSidebar } from "../AdminSidebar";
import { WordPressAdminClient } from "./WordPressAdminClient";

export const dynamic = "force-dynamic";

export default async function AdminWordPressPage() {
  let topics: any[] = [];
  try {
    topics = await prisma.wordPressTopic.findMany({ orderBy: { order: "asc" } });
  } catch {}

  const serialized = topics.map((t) => ({
    ...t,
    createdAt: t.createdAt instanceof Date ? t.createdAt.toISOString() : t.createdAt,
    updatedAt: t.updatedAt instanceof Date ? t.updatedAt.toISOString() : t.updatedAt,
  }));

  return (
    <div className="flex">
      <AdminSidebar />
      <WordPressAdminClient topics={serialized} />
    </div>
  );
}
