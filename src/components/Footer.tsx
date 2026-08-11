"use client";

import Link from "next/link";
import { BookOpen, ArrowUp, User, MessageCircle, Mail } from "lucide-react";

const WORKSHOP_URL = "https://wa.me/9230988298812?text=Hi%2C%20I%20want%20to%20join%20the%20free%20workshop";

export function Footer() {
  return (
    <footer className="border-t mt-auto" style={{ borderColor: "#1a2138", backgroundColor: "#2d3748" }}>
      <div className="mx-auto max-w-7xl px-4 pt-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-12">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-brand-700">
                <BookOpen className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-bold tracking-tight text-white">WebDocs</span>
            </div>
            <p className="text-sm leading-relaxed max-w-md mb-4" style={{ color: "#cbd5e0" }}>
              A comprehensive reference for HTML, CSS, and WordPress/Elementor development.
              Built for learning and reference.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium" style={{ backgroundColor: "rgba(91,125,255,0.2)", color: "#9db6ff" }}>
              Interactive Learning Platform
            </div>
            <p className="mt-4 text-sm" style={{ color: "#a0aec0" }}>
              Made by <span style={{ color: "#7d9dff" }}>Ahsaan Yousaf</span>
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-sm mb-5 tracking-wide uppercase text-white">Quick Links</h3>
            <div className="flex flex-col gap-3">
              <Link href="/intro" className="text-sm w-fit transition-colors hover:text-white" style={{ color: "#cbd5e0" }}>
                Intro
              </Link>
              <Link href="/html" className="text-sm w-fit transition-colors hover:text-white" style={{ color: "#cbd5e0" }}>
                HTML Tags
              </Link>
              <Link href="/css" className="text-sm w-fit transition-colors hover:text-white" style={{ color: "#cbd5e0" }}>
                CSS Properties
              </Link>
              <Link href="/wordpress" className="text-sm w-fit transition-colors hover:text-white" style={{ color: "#cbd5e0" }}>
                WordPress + Elementor
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-sm mb-5 tracking-wide uppercase text-white">Connect</h3>
            <div className="flex flex-col gap-3">
              <Link href="/mentor" className="inline-flex items-center gap-2.5 text-sm w-fit transition-colors hover:text-white" style={{ color: "#cbd5e0" }}>
                <User className="h-4 w-4" style={{ color: "#7d9dff" }} />
                Your Mentor
              </Link>
              <a href={WORKSHOP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 text-sm w-fit transition-colors hover:text-white" style={{ color: "#cbd5e0" }}>
                <MessageCircle className="h-4 w-4" style={{ color: "#7d9dff" }} />
                Join Free Workshop
              </a>
              <a href="mailto:ahsaanyousaf.dev@gmail.com" className="inline-flex items-center gap-2.5 text-sm w-fit transition-colors hover:text-white" style={{ color: "#cbd5e0" }}>
                <Mail className="h-4 w-4" style={{ color: "#7d9dff" }} />
                Email Me
              </a>
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="inline-flex items-center gap-2.5 text-sm w-fit transition-colors hover:text-white"
                style={{ color: "#cbd5e0" }}
              >
                <ArrowUp className="h-4 w-4" style={{ color: "#7d9dff" }} />
                Back to Top
              </button>
            </div>
          </div>
        </div>

        <div className="border-t flex flex-col md:flex-row items-center justify-between gap-3 py-5" style={{ borderColor: "#4a5568" }}>
          <div className="text-sm" style={{ color: "#a0aec0" }}>
            &copy; {new Date().getFullYear()} WebDocs. Built for learning and reference.
          </div>
          <div className="text-sm" style={{ color: "#a0aec0" }}>
            Instructor-led · Interactive · Career-ready
          </div>
        </div>
      </div>
    </footer>
  );
}
