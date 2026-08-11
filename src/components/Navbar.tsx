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
  { href: "/mentor", label: "Mentor" },
];

const WORKSHOP_URL = "https://wa.me/9230988298812?text=Hi%2C%20I%20want%20to%20join%20the%20free%20workshop";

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
          const fetched = tabs.map((t: any) => ({ href: t.href, label: t.label }));
          if (!fetched.some((l: { href: string }) => l.href === "/mentor")) fetched.push({ href: "/mentor", label: "Mentor" });
          setNavLinks(fetched);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <header
      className="sticky top-0 z-50 border-b backdrop-blur-md shadow-[0_1px_0_rgba(0,0,0,0.02)]"
      style={{
        borderColor: "var(--color-border)",
        backgroundColor: "color-mix(in srgb, var(--color-surface) 85%, transparent)",
      }}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link href="/" className="group flex items-center gap-2.5" style={{ color: "var(--color-text-primary)" }}>
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 shadow-md shadow-brand-500/25 transition-transform duration-200 group-hover:scale-105">
            <BookOpen className="h-5 w-5 text-white" />
          </div>
          <div className="leading-tight">
            <div className="text-lg font-bold tracking-tight">WebDocs</div>
            <div className="text-[10px] font-medium tracking-wide uppercase" style={{ color: "var(--color-text-tertiary)" }}>
              By Ahsaan Yousaf
            </div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className="nav-link relative px-3.5 py-2 rounded-md text-sm font-medium"
                style={{
                  color: isActive ? "var(--color-brand-500)" : "var(--color-text-secondary)",
                  backgroundColor: isActive ? "color-mix(in srgb, var(--color-brand-500) 10%, transparent)" : "transparent",
                }}
              >
                {link.label}
                {isActive && (
                  <span
                    className="absolute left-3.5 right-3.5 bottom-0 h-0.5 rounded-full"
                    style={{ backgroundColor: "var(--color-brand-500)" }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={WORKSHOP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold text-white transition-all hover:opacity-90 hover:-translate-y-0.5 shadow-lg shadow-cta-500/30"
            style={{ backgroundColor: "var(--color-cta-500)" }}
          >
            Free Workshop
          </a>

          {mounted && (
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="nav-link p-2 rounded-lg transition-colors"
              style={{ color: "var(--color-text-secondary)" }}
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          )}

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="nav-link md:hidden p-2 rounded-lg"
            style={{ color: "var(--color-text-secondary)" }}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t backdrop-blur-md" style={{ borderColor: "var(--color-border)", backgroundColor: "color-mix(in srgb, var(--color-surface) 92%, transparent)" }}>
          <nav className="flex flex-col p-4 gap-1 animate-fade-in">
            {navLinks.map((link) => {
              const isActive = pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="nav-link px-3 py-2.5 rounded-lg text-sm font-medium"
                  style={{
                    color: isActive ? "var(--color-brand-500)" : "var(--color-text-secondary)",
                    backgroundColor: isActive ? "color-mix(in srgb, var(--color-brand-500) 10%, transparent)" : "transparent",
                  }}
                >
                  {link.label}
                </Link>
              );
            })}
            <a
              href={WORKSHOP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-semibold text-white shadow-lg shadow-cta-500/30"
              style={{ backgroundColor: "var(--color-cta-500)" }}
            >
              Free Workshop
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
