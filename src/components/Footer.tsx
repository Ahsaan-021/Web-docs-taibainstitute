"use client";

import Link from "next/link";
import { BookOpen } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t mt-auto" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface-secondary)" }}>
      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <BookOpen className="h-5 w-5" style={{ color: "var(--color-brand-500)" }} />
              <span className="font-bold">WebDocs</span>
            </div>
            <p className="text-sm" style={{ color: "var(--color-text-secondary)" }}>
              A comprehensive reference for HTML, CSS, and WordPress/Elementor development.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-sm mb-3">Topics</h3>
            <div className="flex flex-col gap-1.5">
              <Link href="/html" className="text-sm transition-colors" style={{ color: "var(--color-text-secondary)" }}>
                HTML Tags
              </Link>
              <Link href="/css" className="text-sm transition-colors" style={{ color: "var(--color-text-secondary)" }}>
                CSS Properties
              </Link>
              <Link href="/wordpress" className="text-sm transition-colors" style={{ color: "var(--color-text-secondary)" }}>
                WordPress + Elementor
              </Link>
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-sm mb-3">Project</h3>
            <div className="flex flex-col gap-1.5">
              <Link href="/admin" className="text-sm transition-colors" style={{ color: "var(--color-text-secondary)" }}>
                Admin Panel
              </Link>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t text-center text-sm" style={{ borderColor: "var(--color-border)", color: "var(--color-text-tertiary)" }}>
          &copy; {new Date().getFullYear()} WebDocs. Built for learning and reference.
        </div>
      </div>
    </footer>
  );
}
