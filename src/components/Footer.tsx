"use client";

import Link from "next/link";
import { BookOpen, ArrowUp, GitBranch, User } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t mt-auto" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface-secondary)" }}>
      <div className="mx-auto max-w-7xl px-4 pt-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-brand-700">
                <BookOpen className="h-4 w-4 text-white" />
              </div>
              <span className="text-lg font-bold tracking-tight">WebDocs</span>
            </div>
            <p className="text-sm leading-relaxed max-w-md mb-4" style={{ color: "var(--color-text-secondary)" }}>
              A comprehensive reference for HTML, CSS, and WordPress/Elementor development.
              Built for learning and reference.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium" style={{ backgroundColor: "color-mix(in srgb, var(--color-brand-500) 10%, transparent)", color: "var(--color-brand-500)" }}>
              Interactive Learning Platform
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-sm mb-4 tracking-wide uppercase" style={{ color: "var(--color-text-primary)" }}>Topics</h3>
            <div className="flex flex-col gap-2.5">
              <Link href="/intro" className="nav-link text-sm rounded px-1.5 py-0.5 w-fit transition-colors" style={{ color: "var(--color-text-secondary)" }}>
                Intro
              </Link>
              <Link href="/html" className="nav-link text-sm rounded px-1.5 py-0.5 w-fit transition-colors" style={{ color: "var(--color-text-secondary)" }}>
                HTML Tags
              </Link>
              <Link href="/css" className="nav-link text-sm rounded px-1.5 py-0.5 w-fit transition-colors" style={{ color: "var(--color-text-secondary)" }}>
                CSS Properties
              </Link>
              <Link href="/wordpress" className="nav-link text-sm rounded px-1.5 py-0.5 w-fit transition-colors" style={{ color: "var(--color-text-secondary)" }}>
                WordPress + Elementor
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-sm mb-4 tracking-wide uppercase" style={{ color: "var(--color-text-primary)" }}>Connect</h3>
            <div className="flex flex-col gap-2.5">
              <Link href="/mentor" className="nav-link inline-flex items-center gap-2 text-sm rounded px-1.5 py-0.5 w-fit transition-colors" style={{ color: "var(--color-text-secondary)" }}>
                <User className="h-3.5 w-3.5" />
                Your Mentor
              </Link>
              <a href="https://github.com/Ahsaan-021/Web-docs-taibainstitute" target="_blank" rel="noopener noreferrer" className="nav-link inline-flex items-center gap-2 text-sm rounded px-1.5 py-0.5 w-fit transition-colors" style={{ color: "var(--color-text-secondary)" }}>
                <GitBranch className="h-3.5 w-3.5" />
                GitHub
              </a>
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="nav-link inline-flex items-center gap-2 text-sm rounded px-1.5 py-0.5 w-fit transition-colors"
                style={{ color: "var(--color-text-secondary)" }}
              >
                <ArrowUp className="h-3.5 w-3.5" />
                Back to Top
              </button>
            </div>
          </div>
        </div>

        <div className="border-t flex flex-col md:flex-row items-center justify-between gap-3 py-5" style={{ borderColor: "var(--color-border)" }}>
          <div className="text-sm" style={{ color: "var(--color-text-tertiary)" }}>
            &copy; {new Date().getFullYear()} WebDocs. Built for learning and reference.
          </div>
          <div className="text-sm" style={{ color: "var(--color-text-tertiary)" }}>
            Made by <span style={{ color: "var(--color-brand-500)" }}>Ahsaan Yousaf</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
