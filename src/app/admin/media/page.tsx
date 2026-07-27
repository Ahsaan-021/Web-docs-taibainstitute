import { prisma } from "@/lib/prisma";
import { AdminSidebar } from "../AdminSidebar";
import { MediaAdminClient } from "./MediaAdminClient";

export const dynamic = "force-dynamic";

export default async function AdminMediaPage() {
  let media: any[] = [];
  try {
    media = await prisma.media.findMany({ orderBy: { createdAt: "desc" } });
  } catch {}

  const serialized = media.map((m) => ({
    ...m,
    createdAt: m.createdAt instanceof Date ? m.createdAt.toISOString() : m.createdAt,
  }));

  return (
    <div className="flex">
      <AdminSidebar />
      <MediaAdminClient media={serialized} />
    </div>
  );
}
