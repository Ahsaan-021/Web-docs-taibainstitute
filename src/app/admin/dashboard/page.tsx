import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { AdminSidebar } from "../AdminSidebar";
import {
  Code2,
  Palette,
  Globe,
} from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const session = await auth();
  if (!session) redirect("/admin/login");

  const htmlCount = await prisma.htmlTag.count();
  const cssCount = await prisma.cssTopic.count();
  const wpCount = await prisma.wordPressTopic.count();

  const stats = [
    { label: "HTML Tags", count: htmlCount, icon: Code2, color: "var(--color-brand-500)" },
    { label: "CSS Topics", count: cssCount, icon: Palette, color: "var(--color-brand-500)" },
    { label: "WordPress Topics", count: wpCount, icon: Globe, color: "var(--color-brand-500)" },
  ];

  return (
    <div className="flex">
      <AdminSidebar />
      <div className="flex-1 p-8">
        <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
        <p className="mb-8" style={{ color: "var(--color-text-secondary)" }}>
          Welcome back, {session.user?.email}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border p-6"
              style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}
            >
              <stat.icon className="h-8 w-8 mb-3" style={{ color: stat.color }} />
              <div className="text-2xl font-bold">{stat.count}</div>
              <div className="text-sm" style={{ color: "var(--color-text-secondary)" }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
