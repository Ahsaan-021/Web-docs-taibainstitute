"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BookOpen, Sun, Moon, Menu, X, LogOut } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

const fallbackLinks = [
  { href: "/intro", label: "Intro" },
  { href: "/html", label: "HTML" },
  { href: "/css", label: "CSS" },
  { href: "/wordpress", label: "WordPress" },
  { href: "/mentor", label: "Mentor" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [navLinks, setNavLinks] = useState(fallbackLinks);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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

  const logout = async () => {
    try {
      await fetch("/api/logout", { method: "POST" });
    } catch {}
    router.push("/access");
    router.refresh();
  };

  const isDark = resolvedTheme === "dark";
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header
      className="sticky top-0 z-50 border-b backdrop-blur-xl transition-shadow duration-200"
      style={{
        borderColor: "var(--color-border)",
        backgroundColor: "color-mix(in srgb, var(--color-surface) 82%, transparent)",
        boxShadow: scrolled ? "0 8px 24px -16px rgba(15, 23, 42, 0.25)" : "none",
      }}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4">
        <Link href="/" className="group flex items-center gap-2.5" style={{ color: "var(--color-text-primary)" }}>
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 shadow-lg shadow-brand-500/25 transition-transform duration-200 group-hover:scale-105 group-hover:-rotate-3">
            <BookOpen className="h-5 w-5 text-white" />
          </div>
          <div className="leading-tight">
            <div className="text-lg font-extrabold tracking-tight">WebDocs</div>
            <div className="text-[10px] font-semibold tracking-widest uppercase" style={{ color: "var(--color-text-tertiary)" }}>
              Taiba IT Institute
            </div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1 rounded-full border p-1" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface-secondary)" }}>
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className="rounded-full px-4 py-1.5 text-sm font-semibold transition-all duration-150"
                style={{
                  color: active ? "#ffffff" : "var(--color-text-secondary)",
                  background: active ? "linear-gradient(135deg, var(--color-brand-500), var(--color-brand-600))" : "transparent",
                  boxShadow: active ? "0 4px 12px -4px rgba(90, 94, 232, 0.6)" : "none",
                }}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1">
          {mounted && (
            <button
              onClick={() => setTheme(isDark ? "light" : "dark")}
              className="nav-link rounded-full p-2.5 transition-colors"
              style={{ color: "var(--color-text-secondary)" }}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          )}
          <button
            onClick={logout}
            className="nav-link hidden sm:inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium transition-colors"
            style={{ color: "var(--color-text-secondary)" }}
            aria-label="Log out"
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden lg:inline">Log out</span>
          </button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="nav-link md:hidden rounded-full p-2.5"
            style={{ color: "var(--color-text-secondary)" }}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}>
          <nav className="flex flex-col gap-1 p-4 animate-fade-in">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-semibold"
                  style={{
                    color: active ? "#ffffff" : "var(--color-text-secondary)",
                    background: active ? "linear-gradient(135deg, var(--color-brand-500), var(--color-brand-600))" : "var(--color-surface-secondary)",
                  }}
                >
                  {link.label}
                </Link>
              );
            })}
            <button
              onClick={logout}
              className="mt-1 inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-left"
              style={{ color: "var(--color-text-secondary)", backgroundColor: "var(--color-surface-secondary)" }}
            >
              <LogOut className="h-4 w-4" /> Log out
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
