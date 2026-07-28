"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  Code2,
  Palette,
  Globe,
  Image,
  BookOpen,
  List,
  ExternalLink,
} from "lucide-react";

const iconMap: Record<string, any> = {
  BookOpen, Code2, Palette, Globe, Image, List, ExternalLink, Link: ExternalLink,
};

const defaultLinks = [
  { href: "/admin/dashboard", label: "Dashboard", icon: "LayoutDashboard" },
  { href: "/admin/html", label: "HTML Tags", icon: "Code2" },
  { href: "/admin/css", label: "CSS Topics", icon: "Palette" },
  { href: "/admin/tailwind", label: "Tailwind CSS", icon: "Palette" },
  { href: "/admin/wordpress", label: "WordPress Topics", icon: "Globe" },
  { href: "/admin/media", label: "Media", icon: "Image" },
];

const extraLinks = [
  { href: "/admin/tabs", label: "Tabs", icon: "List" },
  { href: "/admin/links", label: "Links", icon: "ExternalLink" },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const [navTabs, setNavTabs] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/nav-tabs")
      .then((res) => res.json())
      .then(setNavTabs)
      .catch(() => {});
  }, []);

  const allLinks = [...defaultLinks, ...extraLinks];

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
        {allLinks.map((link) => {
          const isActive = pathname === link.href;
          const Icon = iconMap[link.icon] || BookOpen;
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
              <Icon className="h-4 w-4" />
              {link.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t" style={{ borderColor: "var(--color-border)" }}>
        <Link
          href="/"
          className="flex items-center gap-2.5 px-3 py-2 rounded-md text-sm transition-colors"
          style={{ color: "var(--color-text-tertiary)" }}
        >
          <BookOpen className="h-4 w-4" />
          View Site
        </Link>
      </div>
    </aside>
  );
}
