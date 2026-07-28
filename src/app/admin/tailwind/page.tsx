import { prisma } from "@/lib/prisma";
import { AdminSidebar } from "../AdminSidebar";
import { TailwindAdminClient } from "./TailwindAdminClient";

export const dynamic = "force-dynamic";

export default async function AdminTailwindPage() {
  let topics: any[] = [];
  try {
    topics = await prisma.tailwindTopic.findMany({ orderBy: { order: "asc" } });
  } catch {}

  const serialized = topics.map((t) => ({
    ...t,
    createdAt: t.createdAt instanceof Date ? t.createdAt.toISOString() : t.createdAt,
    updatedAt: t.updatedAt instanceof Date ? t.updatedAt.toISOString() : t.updatedAt,
  }));

  return (
    <div className="flex">
      <AdminSidebar />
      <TailwindAdminClient topics={serialized} />
    </div>
  );
}
