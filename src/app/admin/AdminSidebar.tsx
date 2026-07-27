"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  LayoutDashboard,
  Code2,
  Palette,
  Globe,
  Image,
  LogOut,
  BookOpen,
} from "lucide-react";

const links = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/html", label: "HTML Tags", icon: Code2 },
  { href: "/admin/css", label: "CSS Topics", icon: Palette },
  { href: "/admin/wordpress", label: "WordPress Topics", icon: Globe },
  { href: "/admin/media", label: "Media", icon: Image },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside
      className="w-60 shrink-0 border-r min-h-screen flex flex-col"
      style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface-secondary)" }}
    >
      <div className="p-4 border-b" style={{ borderColor: "var(--color-border)" }}>
        <Link href="/admin/dashboard" className="flex items-center gap-2 font-bold">
          <BookOpen className="h-5 w-5" style={{ color: "var(--color-brand-500)" }} />
          <span>WebDocs Admin</span>
        </Link>
      </div>

      <nav className="flex-1 p-3 space-y-1">
        {links.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center gap-2.5 px-3 py-2 rounded-md text-sm transition-colors"
              style={{
                color: isActive ? "var(--color-brand-500)" : "var(--color-text-secondary)",
                backgroundColor: isActive ? "var(--color-brand-50)" : "transparent",
                fontWeight: isActive ? 600 : 400,
              }}
            >
              <link.icon className="h-4 w-4" />
              {link.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t" style={{ borderColor: "var(--color-border)" }}>
        <Link
          href="/"
          className="flex items-center gap-2.5 px-3 py-2 rounded-md text-sm mb-1 transition-colors"
          style={{ color: "var(--color-text-tertiary)" }}
        >
          <BookOpen className="h-4 w-4" />
          View Site
        </Link>
        <button
          onClick={() => signOut({ callbackUrl: "/admin/login" })}
          className="flex items-center gap-2.5 px-3 py-2 rounded-md text-sm w-full transition-colors"
          style={{ color: "var(--color-text-tertiary)" }}
        >
          <LogOut className="h-4 w-4" />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
