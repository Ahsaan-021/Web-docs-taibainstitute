"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard, Code2, Palette, Globe, Image, BookOpen, List, ExternalLink,
  Users, KeyRound, Wind, GraduationCap, Menu, X, LogOut, Eye,
} from "lucide-react";

type Item = { href: string; label: string; icon: React.ComponentType<{ className?: string }> };

const groups: { title: string; items: Item[] }[] = [
  {
    title: "Overview",
    items: [{ href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard }],
  },
  {
    title: "People & Access",
    items: [
      { href: "/admin/users", label: "Users", icon: Users },
      { href: "/admin/codes", label: "Access Codes", icon: KeyRound },
    ],
  },
  {
    title: "Course Content",
    items: [
      { href: "/admin/html", label: "HTML Tags", icon: Code2 },
      { href: "/admin/css", label: "CSS Topics", icon: Palette },
      { href: "/admin/tailwind", label: "Tailwind CSS", icon: Wind },
      { href: "/admin/books", label: "Course Books", icon: BookOpen },
      { href: "/admin/wordpress", label: "WordPress Topics", icon: Globe },
      { href: "/admin/wp-course", label: "WordPress Course", icon: GraduationCap },
      { href: "/admin/media", label: "Media Library", icon: Image },
    ],
  },
  {
    title: "Site",
    items: [
      { href: "/admin/tabs", label: "Navigation Tabs", icon: List },
      { href: "/admin/links", label: "Useful Links", icon: ExternalLink },
    ],
  },
];

function NavList({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
      {groups.map((group) => (
        <div key={group.title}>
          <div className="px-3 mb-1.5 text-[10px] font-bold uppercase tracking-widest" style={{ color: "var(--color-text-tertiary)" }}>
            {group.title}
          </div>
          <div className="space-y-0.5">
            {group.items.map((item) => {
              const hasHash = item.href.includes("#");
              const isActive = !hasHash && (pathname === item.href || (item.href !== "/admin/dashboard" && pathname.startsWith(item.href + "/")));
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onNavigate}
                  aria-current={isActive ? "page" : undefined}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors hover:bg-[color-mix(in_srgb,var(--color-brand-500)_8%,transparent)]"
                  style={{
                    color: isActive ? "var(--color-brand-600)" : "var(--color-text-secondary)",
                    backgroundColor: isActive ? "color-mix(in srgb, var(--color-brand-500) 12%, transparent)" : undefined,
                    fontWeight: isActive ? 600 : 500,
                  }}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
}

function Footer({ onNavigate }: { onNavigate?: () => void }) {
  const router = useRouter();
  const logout = async () => {
    try { await fetch("/api/admin/logout", { method: "POST" }); } catch {}
    router.push("/admin/login");
  };
  return (
    <div className="p-3 border-t space-y-0.5" style={{ borderColor: "var(--color-border)" }}>
      <Link
        href="/"
        onClick={onNavigate}
        className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-[color-mix(in_srgb,var(--color-brand-500)_8%,transparent)]"
        style={{ color: "var(--color-text-secondary)" }}
      >
        <Eye className="h-4 w-4" /> View site
      </Link>
      <button
        onClick={logout}
        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-[color-mix(in_srgb,var(--color-brand-500)_8%,transparent)]"
        style={{ color: "var(--color-text-secondary)" }}
      >
        <LogOut className="h-4 w-4" /> Log out
      </button>
    </div>
  );
}

function Brand() {
  return (
    <Link href="/admin/dashboard" className="flex items-center gap-2.5 font-extrabold tracking-tight">
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-accent-500 shadow-md shadow-brand-500/25">
        <BookOpen className="h-4 w-4 text-white" />
      </span>
      <span>WebDocs <span style={{ color: "var(--color-text-tertiary)" }} className="font-semibold">Admin</span></span>
    </Link>
  );
}

export function AdminSidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Desktop sidebar */}
      <aside
        className="hidden md:flex w-64 shrink-0 border-r flex-col sticky top-0 h-screen"
        style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}
      >
        <div className="h-16 px-5 flex items-center border-b" style={{ borderColor: "var(--color-border)" }}>
          <Brand />
        </div>
        <NavList />
        <Footer />
      </aside>

      {/* Mobile top bar + drawer */}
      <div
        className="admin-mobile-bar md:hidden fixed top-0 inset-x-0 z-40 h-14 px-4 flex items-center justify-between border-b"
        style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}
      >
        <Brand />
        <button onClick={() => setOpen(true)} aria-label="Open menu" className="p-2 rounded-lg" style={{ color: "var(--color-text-secondary)" }}>
          <Menu className="h-5 w-5" />
        </button>
      </div>

      {open && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />
          <aside className="relative w-72 max-w-[85%] flex flex-col animate-slide-in" style={{ backgroundColor: "var(--color-surface)" }}>
            <div className="h-14 px-4 flex items-center justify-between border-b" style={{ borderColor: "var(--color-border)" }}>
              <Brand />
              <button onClick={() => setOpen(false)} aria-label="Close menu" className="p-2 rounded-lg" style={{ color: "var(--color-text-secondary)" }}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <NavList onNavigate={() => setOpen(false)} />
            <Footer onNavigate={() => setOpen(false)} />
          </aside>
        </div>
      )}
    </>
  );
}
