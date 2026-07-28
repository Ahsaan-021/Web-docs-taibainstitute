import { prisma } from "@/lib/prisma";
import { AdminSidebar } from "../AdminSidebar";
import { TabsAdminClient } from "./TabsAdminClient";

export const dynamic = "force-dynamic";

export default async function AdminTabsPage() {
  let tabs: any[] = [];
  try {
    tabs = await prisma.navTab.findMany({ orderBy: { order: "asc" } });
  } catch {}

  const serialized = tabs.map((t) => ({
    ...t,
    createdAt: t.createdAt instanceof Date ? t.createdAt.toISOString() : t.createdAt,
  }));

  return (
    <div className="flex">
      <AdminSidebar />
      <TabsAdminClient tabs={serialized} />
    </div>
  );
}
