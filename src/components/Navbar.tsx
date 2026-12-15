"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BookOpen, Sun, Moon, Monitor, Menu, X, LogOut, ChevronRight } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

const fallbackLinks = [
  { href: "/intro", label: "Intro" },
  { href: "/html", label: "HTML" },
  { href: "/css", label: "CSS" },
  { href: "/wordpress", label: "WordPress" },
  { href: "/mentor", label: "Mentor" },
];

const themeOptions = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "Auto", icon: Monitor },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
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

  // Close the mobile menu when the page changes.
  useEffect(() => setOpen(false), [pathname]);

  // Lock page scroll and allow Escape to close while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const logout = async () => {
    try {
      await fetch("/api/logout", { method: "POST" });
    } catch {}
    setOpen(false);
    router.push("/access");
    router.refresh();
  };

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  // Icon button cycles Light -> Dark -> Auto.
  const current = themeOptions.find((o) => o.value === theme) ?? themeOptions[2];
  const next = themeOptions[(themeOptions.indexOf(current) + 1) % themeOptions.length];
  const CurrentIcon = current.icon;

  return (
    <>
      <header className="sticky top-0 z-50 px-3 pt-2 sm:px-4">
        <div
          className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 rounded-2xl border pl-3 pr-2 backdrop-blur-xl transition-all duration-300"
          style={{
            borderColor: "var(--color-border)",
            backgroundColor: "color-mix(in srgb, var(--color-surface) 78%, transparent)",
            boxShadow: scrolled
              ? "0 12px 32px -12px rgba(15, 23, 42, 0.35)"
              : "0 4px 16px -10px rgba(15, 23, 42, 0.2)",
          }}
        >
          <Link href="/" className="group flex items-center gap-2.5" style={{ color: "var(--color-text-primary)" }}>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 shadow-lg shadow-brand-500/25 transition-transform duration-200 group-hover:scale-105 group-hover:-rotate-3">
              <BookOpen className="h-[18px] w-[18px] text-white" />
            </span>
            <span className="leading-tight">
              <span className="block text-base font-extrabold tracking-tight">WebDocs</span>
              <span className="hidden sm:block text-[10px] font-semibold tracking-widest uppercase" style={{ color: "var(--color-text-tertiary)" }}>
                Taiba IT Institute
              </span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-0.5" aria-label="Main">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className="relative rounded-xl px-3.5 py-2 text-sm font-semibold transition-colors duration-150 hover:bg-[color-mix(in_srgb,var(--color-brand-500)_9%,transparent)]"
                  style={{
                    color: active ? "var(--color-link)" : "var(--color-text-secondary)",
                    backgroundColor: active ? "color-mix(in srgb, var(--color-brand-500) 13%, transparent)" : undefined,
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
                onClick={() => setTheme(next.value)}
                className="hidden md:inline-flex rounded-xl p-2.5 transition-colors hover:bg-[color-mix(in_srgb,var(--color-brand-500)_9%,transparent)]"
                style={{ color: "var(--color-text-secondary)" }}
                aria-label={`Theme: ${current.label}. Switch to ${next.label}`}
                title={`Theme: ${current.label} (click for ${next.label})`}
              >
                <CurrentIcon className="h-[18px] w-[18px]" />
              </button>
            )}
            <button
              onClick={logout}
              className="hidden md:inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-semibold transition-colors hover:bg-[color-mix(in_srgb,var(--color-brand-500)_9%,transparent)]"
              style={{ color: "var(--color-text-secondary)" }}
              aria-label="Log out"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden lg:inline">Log out</span>
            </button>
            <button
              onClick={() => setOpen((v) => !v)}
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl text-white shadow-md shadow-brand-500/30"
              style={{ background: "linear-gradient(135deg, var(--color-brand-500), var(--color-brand-600))" }}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={`md:hidden fixed inset-0 z-40 transition-opacity duration-200 ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
        aria-hidden={!open}
      >
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setOpen(false)} />
        <div
          id="mobile-menu"
          className={`absolute inset-x-3 top-[4.25rem] max-h-[calc(100dvh-5rem)] overflow-y-auto rounded-2xl border p-3 shadow-2xl transition-all duration-200 ${open ? "translate-y-0 scale-100" : "-translate-y-2 scale-95"}`}
          style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex items-center justify-between rounded-xl px-4 py-3.5 text-[15px] font-semibold"
                  style={{
                    color: active ? "#ffffff" : "var(--color-text-primary)",
                    background: active
                      ? "linear-gradient(135deg, var(--color-brand-500), var(--color-brand-600))"
                      : "var(--color-surface-secondary)",
                  }}
                >
                  {link.label}
                  <ChevronRight className="h-4 w-4 opacity-60" />
                </Link>
              );
            })}
          </nav>

          <div className="mt-3 rounded-xl p-1 grid grid-cols-3 gap-1" style={{ backgroundColor: "var(--color-surface-secondary)" }} role="group" aria-label="Theme">
            {mounted &&
              themeOptions.map((o) => {
                const selected = (theme ?? "system") === o.value;
                return (
                  <button
                    key={o.value}
                    onClick={() => setTheme(o.value)}
                    aria-pressed={selected}
                    className="flex items-center justify-center gap-1.5 rounded-lg py-2.5 text-sm font-semibold transition-colors"
                    style={{
                      backgroundColor: selected ? "var(--color-surface)" : "transparent",
                      color: selected ? "var(--color-link)" : "var(--color-text-secondary)",
                      boxShadow: selected ? "0 1px 3px rgba(15,23,42,0.18)" : "none",
                    }}
                  >
                    <o.icon className="h-4 w-4" />
                    {o.label}
                  </button>
                );
              })}
          </div>

          <button
            onClick={logout}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border py-3 text-sm font-semibold"
            style={{ borderColor: "var(--color-border)", color: "var(--color-text-secondary)" }}
          >
            <LogOut className="h-4 w-4" /> Log out
          </button>
        </div>
      </div>
    </>
  );
}
