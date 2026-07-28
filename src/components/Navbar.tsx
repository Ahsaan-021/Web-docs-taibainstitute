"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Sun, Moon, Menu, X } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

const fallbackLinks = [
  { href: "/intro", label: "Intro" },
  { href: "/html", label: "HTML" },
  { href: "/css", label: "CSS" },
  { href: "/wordpress", label: "WordPress" },
];

export function Navbar() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [navLinks, setNavLinks] = useState(fallbackLinks);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    fetch("/api/nav-tabs")
      .then((res) => res.json())
      .then((tabs) => {
        if (tabs && tabs.length > 0) {
          setNavLinks(tabs.map((t: any) => ({ href: t.href, label: t.label })));
        }
      })
      .catch(() => {});
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b" style={{ backgroundColor: "var(--color-surface)", borderColor: "var(--color-border)" }}>
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2" style={{ color: "var(--color-text-primary)" }}>
          <BookOpen className="h-6 w-6" style={{ color: "var(--color-brand-500)" }} />
          <div>
            <div className="font-bold text-lg leading-tight">WebDocs</div>
            <div className="text-[10px] leading-tight" style={{ color: "var(--color-text-tertiary)" }}>By Ahsaan Yousaf</div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-150 hover:opacity-80"
                style={{
                  color: isActive ? "var(--color-brand-500)" : "var(--color-text-secondary)",
                  backgroundColor: isActive ? "var(--color-brand-50)" : "transparent",
                }}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          {mounted && (
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 rounded-md transition-colors"
              style={{ color: "var(--color-text-secondary)" }}
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          )}

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-md"
            style={{ color: "var(--color-text-secondary)" }}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}>
          <nav className="flex flex-col p-4 gap-1 animate-fade-in">
            {navLinks.map((link) => {
              const isActive = pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2 rounded-md text-sm font-medium transition-all duration-150"
                  style={{
                    color: isActive ? "var(--color-brand-500)" : "var(--color-text-secondary)",
                    backgroundColor: isActive ? "var(--color-brand-50)" : "transparent",
                  }}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
