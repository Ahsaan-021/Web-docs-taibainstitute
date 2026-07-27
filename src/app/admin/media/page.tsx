import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { AdminSidebar } from "../AdminSidebar";
import { MediaAdminClient } from "./MediaAdminClient";

export const dynamic = "force-dynamic";

export default async function AdminMediaPage() {
  const session = await auth();
  if (!session) redirect("/admin/login");

  const media = await prisma.media.findMany({ orderBy: { createdAt: "desc" } });

  const serialized = media.map((m) => ({
    ...m,
    createdAt: m.createdAt.toISOString(),
  }));

  return (
    <div className="flex">
      <AdminSidebar />
      <MediaAdminClient media={serialized} />
    </div>
  );
}
