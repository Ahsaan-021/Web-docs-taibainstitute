"use client";

import Link from "next/link";
import { BookOpen, ArrowUp, User, MessageCircle, Mail, ArrowUpRight, GraduationCap } from "lucide-react";

const EMAIL = "meahsaanyousaf@gmail.com";
const WHATSAPP_URL = "https://wa.me/923098298812";

const learnLinks = [
  { href: "/intro", label: "Course Intro" },
  { href: "/html", label: "HTML Tags" },
  { href: "/css", label: "CSS Properties" },
  { href: "/wordpress", label: "WordPress + Elementor" },
  { href: "/docs", label: "Course Books" },
];

const linkClass =
  "group inline-flex w-fit items-center gap-1.5 text-sm text-slate-300 transition-colors hover:text-white";

export function Footer() {
  return (
    <footer className="relative mt-auto overflow-hidden border-t border-white/10" style={{ background: "linear-gradient(180deg, #14123a 0%, #0b1020 60%)" }}>
      <div className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[44rem] -translate-x-1/2 rounded-full opacity-25 blur-3xl" style={{ background: "radial-gradient(closest-side, #5a5ee8, transparent)" }} />

      <div className="relative mx-auto max-w-6xl px-4 pt-14">
        {/* Help banner */}
        <div className="glass flex flex-col items-start justify-between gap-5 rounded-2xl p-6 md:flex-row md:items-center md:p-8">
          <div className="flex items-start gap-4">
            <span className="hidden sm:inline-flex rounded-xl p-3" style={{ backgroundColor: "rgba(45,212,191,0.15)" }}>
              <GraduationCap className="h-6 w-6" style={{ color: "#5eead4" }} />
            </span>
            <div>
              <h2 className="text-xl font-extrabold tracking-tight text-white">Stuck on a lesson?</h2>
              <p className="mt-1 text-sm text-slate-300">Message your mentor directly and get unstuck faster.</p>
            </div>
          </div>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white shadow-lg shadow-black/20 transition-all hover:-translate-y-0.5 hover:opacity-95"
            style={{ backgroundColor: "#16a34a" }}
          >
            <MessageCircle className="h-4 w-4" />
            Chat on WhatsApp
          </a>
        </div>

        <div className="grid grid-cols-2 gap-10 py-12 md:grid-cols-[1.6fr_1fr_1fr]">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="mb-4 inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 shadow-lg shadow-brand-500/30">
                <BookOpen className="h-[18px] w-[18px] text-white" />
              </span>
              <span className="text-lg font-extrabold tracking-tight text-white">WebDocs</span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              A hands-on reference for HTML, CSS and WordPress/Elementor. Learn the tags, try the code live, and build real websites.
            </p>
            <p className="mt-4 text-sm text-slate-400">
              Taught by <span className="font-semibold text-slate-200">Ahsan Yousaf</span>
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-widest text-slate-200">Learn</h3>
            <ul className="flex flex-col gap-3">
              {learnLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-widest text-slate-200">Connect</h3>
            <ul className="flex flex-col gap-3">
              <li>
                <Link href="/mentor" className={linkClass}>
                  <User className="h-4 w-4 text-indigo-300" /> Your mentor
                </Link>
              </li>
              <li>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  <MessageCircle className="h-4 w-4 text-indigo-300" /> WhatsApp
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`} className={linkClass}>
                  <Mail className="h-4 w-4 text-indigo-300" /> Email
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 pb-24 pt-6 sm:flex-row sm:pb-6">
          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()}{" "}WebDocs &middot; Taiba IT Institute. All rights reserved.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
            aria-label="Back to top"
          >
            <ArrowUp className="h-3.5 w-3.5" /> Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
