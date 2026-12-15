import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { AdminSidebar } from "../AdminSidebar";
import { Code2, Palette, Globe, Users, KeyRound, Bot, ArrowUpRight, Image, List, BookOpen, GraduationCap } from "lucide-react";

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
    { label: "Active users", count: studentCount, icon: Users, href: "/admin/users" },
    { label: "Unused access codes", count: activeCodes, icon: KeyRound, href: "/admin/codes" },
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
                  <stat.icon className="h-4 w-4" style={{ color: "var(--color-link)" }} />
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
              <q.icon className="h-3.5 w-3.5" style={{ color: "var(--color-link)" }} />
              {q.label}
            </Link>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <Link href="/admin/users" className="surface-card card-lift p-5 block">
            <Users className="h-5 w-5 mb-2" style={{ color: "var(--color-link)" }} />
            <div className="font-bold">Users</div>
            <p className="text-sm mt-1" style={{ color: "var(--color-text-secondary)" }}>Add students with a username and password, reset or disable them.</p>
          </Link>
          <Link href="/admin/codes" className="surface-card card-lift p-5 block">
            <KeyRound className="h-5 w-5 mb-2" style={{ color: "var(--color-link)" }} />
            <div className="font-bold">Access Codes</div>
            <p className="text-sm mt-1" style={{ color: "var(--color-text-secondary)" }}>Generate one-time codes for quick access.</p>
          </Link>
          <Link href="/admin/books" className="surface-card card-lift p-5 block">
            <BookOpen className="h-5 w-5 mb-2" style={{ color: "var(--color-link)" }} />
            <div className="font-bold">Course Books</div>
            <p className="text-sm mt-1" style={{ color: "var(--color-text-secondary)" }}>Manage the HTML and CSS flip-books: add, reorder or remove pages.</p>
          </Link>
          <Link href="/admin/wp-course" className="surface-card card-lift p-5 block">
            <GraduationCap className="h-5 w-5 mb-2" style={{ color: "var(--color-link)" }} />
            <div className="font-bold">WordPress Outline</div>
            <p className="text-sm mt-1" style={{ color: "var(--color-text-secondary)" }}>Edit the WordPress course modules and choose when to show them to students.</p>
          </Link>
        </div>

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
