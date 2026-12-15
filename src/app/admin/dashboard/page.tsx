import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { AdminSidebar } from "../AdminSidebar";
import { CodeGenerator } from "./CodeGenerator";
import { StudentManager } from "./StudentManager";
import { Code2, Palette, Globe, Users, KeyRound, Bot, ArrowUpRight, Image, List } from "lucide-react";

export const dynamic = "force-dynamic";

async function safeCount(fn: () => Promise<number>) {
  try { return await fn(); } catch { return 0; }
}

export default async function AdminDashboardPage() {
  const [htmlCount, cssCount, wpCount, studentCount, activeCodes] = await Promise.all([
    safeCount(() => prisma.htmlTag.count()),
    safeCount(() => prisma.cssTopic.count()),
    safeCount(() => prisma.wordPressTopic.count()),
    safeCount(() => prisma.student.count({ where: { active: true } })),
    safeCount(() => prisma.accessCode.count({ where: { used: false, expiresAt: { gt: new Date() } } })),
  ]);

  const stats = [
    { label: "Active users", count: studentCount, icon: Users, href: "#users" },
    { label: "Unused access codes", count: activeCodes, icon: KeyRound, href: "#codes" },
    { label: "HTML tags", count: htmlCount, icon: Code2, href: "/admin/html" },
    { label: "CSS topics", count: cssCount, icon: Palette, href: "/admin/css" },
    { label: "WordPress topics", count: wpCount, icon: Globe, href: "/admin/wordpress" },
  ];

  const quick = [
    { label: "Add HTML tag", href: "/admin/html", icon: Code2 },
    { label: "Add CSS topic", href: "/admin/css", icon: Palette },
    { label: "Upload media", href: "/admin/media", icon: Image },
    { label: "Edit navigation", href: "/admin/tabs", icon: List },
  ];

  return (
    <div className="flex min-h-screen" style={{ backgroundColor: "var(--color-surface-secondary)" }}>
      <AdminSidebar />
      <div className="flex-1 min-w-0 p-5 md:p-8 max-w-6xl">
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">Dashboard</h1>
          <p className="text-sm mt-1" style={{ color: "var(--color-text-secondary)" }}>
            Manage students, access codes and course content in one place.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
          {stats.map((stat) => (
            <Link key={stat.label} href={stat.href} className="surface-card card-lift p-4 group block">
              <div className="flex items-center justify-between mb-3">
                <span className="inline-flex p-2 rounded-lg" style={{ backgroundColor: "color-mix(in srgb, var(--color-brand-500) 12%, transparent)" }}>
                  <stat.icon className="h-4 w-4" style={{ color: "var(--color-brand-500)" }} />
                </span>
                <ArrowUpRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: "var(--color-text-tertiary)" }} />
              </div>
              <div className="text-2xl font-extrabold tracking-tight">{stat.count}</div>
              <div className="text-xs mt-0.5" style={{ color: "var(--color-text-secondary)" }}>{stat.label}</div>
            </Link>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 mb-10">
          {quick.map((q) => (
            <Link
              key={q.label}
              href={q.href}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-sm font-medium border transition-colors hover:border-[var(--color-brand-400)]"
              style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)", color: "var(--color-text-secondary)" }}
            >
              <q.icon className="h-3.5 w-3.5" style={{ color: "var(--color-brand-500)" }} />
              {q.label}
            </Link>
          ))}
        </div>

        <section id="users" className="scroll-mt-6 mb-8">
          <div className="mb-3">
            <h2 className="text-lg font-bold flex items-center gap-2">
              <Users className="h-5 w-5" style={{ color: "var(--color-brand-500)" }} />
              Users
            </h2>
            <p className="text-sm" style={{ color: "var(--color-text-secondary)" }}>
              Create a username and password for each student. They sign in from the &quot;Username &amp; Password&quot; tab.
            </p>
          </div>
          <div className="surface-card p-5 md:p-6">
            <StudentManager />
          </div>
        </section>

        <section id="codes" className="scroll-mt-6 mb-8">
          <div className="mb-3">
            <h2 className="text-lg font-bold flex items-center gap-2">
              <KeyRound className="h-5 w-5" style={{ color: "var(--color-brand-500)" }} />
              Access Codes
            </h2>
            <p className="text-sm" style={{ color: "var(--color-text-secondary)" }}>
              One-time codes for quick access. Each code works once and expires.
            </p>
          </div>
          <div className="surface-card p-5 md:p-6">
            <CodeGenerator />
          </div>
        </section>

        <section className="mb-4">
          <div className="surface-card p-5 flex items-start gap-4">
            <span className="inline-flex p-2.5 rounded-xl shrink-0" style={{ backgroundColor: "color-mix(in srgb, var(--color-accent-500) 14%, transparent)" }}>
              <Bot className="h-5 w-5" style={{ color: "var(--color-accent-600)" }} />
            </span>
            <div className="text-sm" style={{ color: "var(--color-text-secondary)" }}>
              <div className="font-semibold mb-0.5" style={{ color: "var(--color-text-primary)" }}>Course Agent</div>
              AI tutor widget on course pages, powered by Groq (openai/gpt-oss-120b). Needs GROQ_API_KEY set in Vercel.
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
