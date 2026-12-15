import { ThreeLayersIllustration } from "@/components/Illustrations";
import { Fragment } from "react";
import {
  BookOpen, Monitor, Globe, Code2, ArrowRight, ArrowDown, Check, Search,
} from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Intro to Web Development - WebDocs",
  description: "Learn what a website is, how the web works, and how to start building websites with HTML, CSS, and WordPress.",
};

const topics = [
  {
    icon: Monitor,
    title: "What is a Website?",
    text: "A website is a collection of web pages hosted on a server and accessed via the internet. Each page is a document written in HTML that can include text, images, videos, and links to other pages. Websites are identified by domain names (like google.com) and are stored on web servers that deliver them to your browser when you visit.",
    badge: "from-brand-500 to-brand-700",
  },
  {
    icon: Globe,
    title: "How the Web Works",
    text: "When you type a URL into your browser, it sends a request to a DNS server to find the IP address of the website, then requests the page from that server. The server sends back HTML, CSS, and other files, and your browser renders them into a visual page. This client-server model is the foundation of the entire internet.",
    badge: "from-sky-500 to-blue-600",
  },
  {
    icon: Code2,
    title: "HTML, CSS & WordPress",
    text: "HTML provides the structure and content of a webpage. CSS controls how it looks — colors, layout, fonts. WordPress is a tool that lets you build websites visually without writing code, using themes and drag-and-drop builders like Elementor. Most modern websites use a combination of all three.",
    badge: "from-violet-500 to-purple-600",
  },
  {
    icon: BookOpen,
    title: "Getting Started",
    text: "Start by learning basic HTML tags, then add CSS to style your pages. Once comfortable, explore WordPress to build complete sites faster. Our reference guides cover everything from simple text formatting to advanced layouts with Flexbox and Elementor.",
    badge: "from-emerald-500 to-teal-600",
  },
];

/* ===== Diagram: Google search → dummy website ===== */
function GoogleSearchDiagram() {
  return (
    <div className="flex flex-col items-center gap-5">
      {/* Google-style search */}
      <div className="w-full max-w-md flex flex-col items-center gap-3">
        <div className="text-3xl font-extrabold tracking-tight">
          <span style={{ color: "#4285F4" }}>G</span>
          <span style={{ color: "#EA4335" }}>o</span>
          <span style={{ color: "#FBBC05" }}>o</span>
          <span style={{ color: "#4285F4" }}>g</span>
          <span style={{ color: "#34A853" }}>l</span>
          <span style={{ color: "#EA4335" }}>e</span>
        </div>
        <div className="w-full flex items-center gap-3 rounded-full border px-4 py-2.5 shadow-sm" style={{ backgroundColor: "var(--color-surface)", borderColor: "var(--color-border)" }}>
          <Search className="h-4 w-4 shrink-0" style={{ color: "var(--color-text-tertiary)" }} />
          <span className="text-sm font-semibold">www.website.com</span>
        </div>
        <button
          className="inline-flex items-center gap-1.5 px-5 py-2 rounded text-xs font-semibold text-white transition-opacity"
          style={{ backgroundColor: "#4285F4" }}
        >
          <Search className="h-3 w-3" />
          Search
        </button>
      </div>

      {/* Dummy website preview */}
      <div className="w-full max-w-md rounded-xl overflow-hidden border shadow-sm" style={{ backgroundColor: "var(--color-surface)", borderColor: "var(--color-border)" }}>
        {/* Browser chrome */}
        <div className="flex items-center gap-1.5 px-3 py-2 border-b" style={{ backgroundColor: "var(--color-surface-secondary)", borderColor: "var(--color-border)" }}>
          <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: "#FF5F57" }} />
          <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: "#FEBC2E" }} />
          <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: "#28C840" }} />
          <span className="flex-1 mx-2 rounded-full bg-white border px-3 py-0.5 text-[10px] font-medium" style={{ color: "var(--color-text-tertiary)", borderColor: "var(--color-border)" }}>
            www.website.com
          </span>
        </div>
        {/* Site blocks */}
        <div className="p-3 space-y-2">
          <div className="flex items-center justify-between rounded-lg px-3 py-1.5" style={{ backgroundColor: "color-mix(in srgb, var(--color-brand-500) 8%, transparent)" }}>
            <span className="text-[10px] font-extrabold" style={{ color: "var(--color-link)" }}>My Website</span>
            <div className="flex gap-2">
              {["Home", "About", "Contact"].map((l) => (
                <span key={l} className="text-[9px] font-medium" style={{ color: "var(--color-text-secondary)" }}>{l}</span>
              ))}
            </div>
          </div>
          <div className="rounded-lg p-4" style={{ backgroundColor: "color-mix(in srgb, var(--color-brand-500) 15%, transparent)" }}>
            <div className="h-2 w-1/2 rounded-full mb-1.5" style={{ backgroundColor: "var(--color-brand-400)" }} />
            <div className="h-1.5 w-2/3 rounded-full" style={{ backgroundColor: "color-mix(in srgb, var(--color-brand-400) 50%, transparent)" }} />
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="rounded-lg h-12 flex items-end p-1.5" style={{ backgroundColor: "var(--color-surface-secondary)" }}>
                <div className="h-1 w-3/4 rounded-full" style={{ backgroundColor: "var(--color-text-tertiary)" }} />
              </div>
            ))}
          </div>
          <div className="rounded-lg px-3 py-2 text-center" style={{ backgroundColor: "var(--color-brand-600)" }}>
            <span className="text-[9px] font-semibold text-white">© My Website — all rights reserved</span>
          </div>
        </div>
      </div>

      <p className="text-xs text-center font-medium" style={{ color: "var(--color-text-tertiary)" }}>
        Type a website&apos;s address in the search bar — the site appears in the browser
      </p>
    </div>
  );
}

/* ===== Diagram: Website anatomy (browser → internet → server) ===== */
function WebsiteDiagram() {
  return (
    <svg viewBox="0 0 560 250" className="w-full h-auto" role="img" aria-label="Browser, internet and server connected by request and response arrows">
      <defs>
        <marker id="arr-blue" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
          <path d="M0 0 L9 4.5 L0 9 Z" fill="#5B7DFF" />
        </marker>
      </defs>

      {/* Browser */}
      <g>
        <rect x="10" y="40" width="150" height="130" rx="10" fill="#f7fafc" stroke="#5B7DFF" strokeWidth="2.5" />
        <rect x="10" y="40" width="150" height="26" rx="10" fill="#5B7DFF" />
        <rect x="10" y="55" width="150" height="11" fill="#5B7DFF" />
        <circle cx="27" cy="53" r="4" fill="#ffffff" opacity="0.7" />
        <circle cx="41" cy="53" r="4" fill="#ffffff" opacity="0.7" />
        <circle cx="55" cy="53" r="4" fill="#ffffff" opacity="0.7" />
        <rect x="24" y="82" width="72" height="9" rx="4.5" fill="#E34F26" opacity="0.9" />
        <rect x="24" y="100" width="104" height="9" rx="4.5" fill="#cbd5e0" />
        <rect x="24" y="118" width="84" height="9" rx="4.5" fill="#cbd5e0" />
        <rect x="24" y="136" width="112" height="9" rx="4.5" fill="#cbd5e0" />
        <text x="85" y="160" textAnchor="middle" fontSize="13" fontWeight="700" fill="#2d3748">Your Browser</text>
      </g>

      {/* Internet cloud */}
      <g>
        <circle cx="280" cy="105" r="42" fill="#00D4FF" opacity="0.15" />
        <circle cx="280" cy="105" r="30" fill="#00D4FF" opacity="0.35" />
        <text x="280" y="110" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0e7490">Internet</text>
      </g>

      {/* Server */}
      <g>
        <rect x="400" y="40" width="150" height="130" rx="10" fill="#f7fafc" stroke="#21759B" strokeWidth="2.5" />
        <rect x="400" y="40" width="150" height="26" rx="10" fill="#21759B" />
        <rect x="400" y="55" width="150" height="11" fill="#21759B" />
        <rect x="414" y="82" width="44" height="12" rx="3" fill="#21759B" opacity="0.8" />
        <rect x="414" y="102" width="60" height="12" rx="3" fill="#21759B" opacity="0.5" />
        <rect x="414" y="122" width="50" height="12" rx="3" fill="#21759B" opacity="0.3" />
        <text x="475" y="160" textAnchor="middle" fontSize="13" fontWeight="700" fill="#2d3748">Web Server</text>
      </g>

      {/* Request arrows (top) */}
      <path d="M164 76 C 195 56, 215 56, 240 76" fill="none" stroke="#5B7DFF" strokeWidth="2.5" markerEnd="url(#arr-blue)" />
      <path d="M318 76 C 340 56, 362 56, 396 76" fill="none" stroke="#5B7DFF" strokeWidth="2.5" markerEnd="url(#arr-blue)" />

      {/* Response arrow (bottom) */}
      <path d="M396 176 C 300 200, 260 200, 164 176" fill="none" stroke="#5B7DFF" strokeWidth="2.5" markerEnd="url(#arr-blue)" />

      <text x="203" y="50" textAnchor="middle" fontSize="12" fontWeight="700" fill="#5B7DFF">1. Request</text>
      <text x="357" y="50" textAnchor="middle" fontSize="12" fontWeight="700" fill="#5B7DFF">2. Find server</text>
      <text x="280" y="218" textAnchor="middle" fontSize="12" fontWeight="700" fill="#5B7DFF">3. Response (HTML & CSS files)</text>
    </svg>
  );
}

/* ===== Diagram: 4-step flow (how the web works) ===== */
function WebFlowDiagram() {
  const steps = [
    { title: "Type a URL", detail: "You enter example.com in the browser" },
    { title: "DNS Lookup", detail: "Browser finds the server's IP address" },
    { title: "Server Sends Files", detail: "HTML, CSS & images travel back" },
    { title: "Browser Renders", detail: "Files turn into a visual page" },
  ];
  return (
    <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
      {steps.map((s, i) => (
        <Fragment key={s.title}>
          <div className="flex-1 flex items-start gap-3 p-4 rounded-xl border" style={{ backgroundColor: "color-mix(in srgb, var(--color-surface-secondary) 60%, transparent)", borderColor: "var(--color-border)" }}>
            <span className="shrink-0 inline-flex h-7 w-7 items-center justify-center rounded-full text-xs font-extrabold text-white" style={{ backgroundColor: "var(--color-brand-500)" }}>
              {i + 1}
            </span>
            <div>
              <div className="text-sm font-bold">{s.title}</div>
              <div className="text-xs mt-0.5" style={{ color: "var(--color-text-secondary)" }}>{s.detail}</div>
            </div>
          </div>
          {i < steps.length - 1 && (
            <>
              <ArrowRight className="hidden md:block shrink-0 h-5 w-5" style={{ color: "var(--color-brand-400)" }} />
              <ArrowDown className="md:hidden shrink-0 h-4 w-4 mx-auto" style={{ color: "var(--color-brand-400)" }} />
            </>
          )}
        </Fragment>
      ))}
    </div>
  );
}

/* ===== Diagram: HTML / CSS / WordPress layers ===== */
function WordPressDashboardSvg() {
  return (
    <svg viewBox="0 0 560 270" className="w-full h-auto" role="img" aria-label="WordPress admin dashboard mockup">
      {/* Admin bar */}
      <rect x="4" y="4" width="552" height="28" rx="5" fill="#23282d" />
      <circle cx="24" cy="18" r="7" fill="#21759B" />
      <text x="38" y="22" fontSize="11" fontWeight="700" fill="#ffffff">My Website</text>
      <circle cx="532" cy="18" r="4" fill="#a7aaad" />
      <circle cx="516" cy="18" r="4" fill="#a7aaad" />

      {/* Sidebar */}
      <rect x="4" y="32" width="112" height="234" rx="0" fill="#1d2327" />
      <text x="18" y="54" fontSize="10" fontWeight="700" fill="#2dd4bf">Dashboard</text>
      {["Posts", "Pages", "Media", "Comments", "Appearance", "Plugins", "Users", "Settings"].map((m, i) => (
        <text key={m} x="18" y={80 + i * 22} fontSize="10" fill="#a7aaad">{m}</text>
      ))}

      {/* Content */}
      <rect x="116" y="32" width="440" height="234" fill="#f1f1f1" />
      {/* Welcome panel */}
      <rect x="132" y="46" width="408" height="62" rx="4" fill="#ffffff" stroke="#e2e4e7" />
      <text x="148" y="66" fontSize="12" fontWeight="700" fill="#23282d">Welcome to WordPress!</text>
      <text x="148" y="84" fontSize="9" fill="#72777c">Write your first post, pick a theme, and launch your website.</text>
      <rect x="148" y="92" width="58" height="10" rx="3" fill="#21759B" />
      {/* Widgets */}
      <rect x="132" y="118" width="198" height="82" rx="4" fill="#ffffff" stroke="#e2e4e7" />
      <text x="146" y="136" fontSize="10" fontWeight="700" fill="#23282d">Traffic</text>
      {[50, 74, 42, 88, 64].map((h, i) => (
        <rect key={i} x={146 + i * 30} y={196 - h} width="18" height={h} rx="2" fill="#00a0d2" opacity={0.55 + i * 0.09} />
      ))}
      <text x="146" y="188" fontSize="8" fill="#72777c">Site visits</text>
      <rect x="342" y="118" width="198" height="82" rx="4" fill="#ffffff" stroke="#e2e4e7" />
      <text x="356" y="136" fontSize="10" fontWeight="700" fill="#23282d">Quick Draft</text>
      <rect x="356" y="146" width="170" height="10" rx="2" fill="#e2e4e7" />
      <rect x="356" y="162" width="170" height="10" rx="2" fill="#f7f7f7" />
      <rect x="356" y="178" width="120" height="10" rx="2" fill="#f7f7f7" />
      <rect x="470" y="190" width="56" height="10" rx="3" fill="#21759B" />
    </svg>
  );
}

function TechStackDiagram() {
  const boxes = [
    {
      name: "HTML",
      label: "Structure",
      color: "#E34F26",
      svg: (
        <svg viewBox="0 0 120 92" className="w-full h-auto">
          <rect x="4" y="4" width="112" height="84" rx="7" fill="#f7fafc" stroke="#cbd5e0" strokeWidth="2" strokeDasharray="5 4" />
          <rect x="16" y="16" width="42" height="15" rx="3" fill="none" stroke="#cbd5e0" strokeWidth="2" strokeDasharray="4 3" />
          <rect x="16" y="40" width="30" height="9" rx="2" fill="none" stroke="#cbd5e0" strokeWidth="2" strokeDasharray="4 3" />
          <rect x="16" y="55" width="56" height="9" rx="2" fill="none" stroke="#cbd5e0" strokeWidth="2" strokeDasharray="4 3" />
          <rect x="16" y="70" width="46" height="9" rx="2" fill="none" stroke="#cbd5e0" strokeWidth="2" strokeDasharray="4 3" />
        </svg>
      ),
    },
    {
      name: "CSS",
      label: "Style",
      color: "#1572B6",
      svg: (
        <svg viewBox="0 0 120 92" className="w-full h-auto">
          <rect x="4" y="4" width="112" height="84" rx="7" fill="#ffffff" stroke="#cbd5e0" strokeWidth="2" />
          <rect x="16" y="16" width="42" height="15" rx="3" fill="#1572B6" />
          <rect x="16" y="40" width="30" height="9" rx="2" fill="#FF6B6B" />
          <rect x="16" y="55" width="56" height="9" rx="2" fill="#E34F26" />
          <rect x="16" y="70" width="46" height="9" rx="2" fill="#00D4FF" />
        </svg>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      {/* HTML + CSS row */}
      <div className="flex flex-col md:flex-row items-center gap-3">
        {boxes.map((b, i) => (
          <Fragment key={b.name}>
            <div className="flex-1 w-full p-4 rounded-xl border" style={{ backgroundColor: "var(--color-surface-secondary)", borderColor: "var(--color-border)" }}>
              {b.svg}
              <div className="flex items-center justify-center gap-2 mt-3">
                <span className="text-sm font-extrabold" style={{ color: b.color }}>{b.name}</span>
                <span className="text-xs" style={{ color: "var(--color-text-tertiary)" }}>{b.label}</span>
              </div>
            </div>
            {i < boxes.length - 1 && (
              <>
                <span className="hidden md:inline-flex text-xl font-extrabold" style={{ color: "var(--color-brand-400)" }}>+</span>
                <span className="md:hidden inline-flex text-lg font-extrabold" style={{ color: "var(--color-brand-400)" }}>+</span>
              </>
            )}
          </Fragment>
        ))}
        <span className="hidden md:inline-flex text-xl font-extrabold" style={{ color: "var(--color-cta-500)" }}>=</span>
        <div className="md:hidden inline-flex items-center gap-2">
          <span className="inline-flex text-lg font-extrabold" style={{ color: "var(--color-cta-500)" }}>=</span>
          <span className="text-xs font-bold" style={{ color: "var(--color-text-secondary)" }}>Your Website</span>
        </div>
      </div>

      {/* WordPress separate block */}
      <div className="rounded-xl border p-4 md:p-5" style={{ backgroundColor: "color-mix(in srgb, var(--color-accent-500) 5%, var(--color-surface))", borderColor: "color-mix(in srgb, var(--color-accent-500) 25%, var(--color-border))" }}>
        <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5 mb-3">
          <img src="https://cdn.simpleicons.org/wordpress/21759B" alt="WordPress logo" className="h-5 w-5" loading="lazy" />
          <span className="text-sm font-extrabold" style={{ color: "#21759B" }}>WordPress</span>
          <span className="text-[10px] font-medium px-2 py-0.5 rounded-full" style={{ backgroundColor: "color-mix(in srgb, var(--color-accent-500) 12%, transparent)", color: "var(--color-accent-600)" }}>
            CMS Platform
          </span>
          <span className="text-[10px] font-medium px-2 py-0.5 rounded-full" style={{ backgroundColor: "color-mix(in srgb, var(--color-accent-500) 12%, transparent)", color: "var(--color-accent-600)" }}>
            wp-admin
          </span>
        </div>
        <WordPressDashboardSvg />
        <p className="text-xs text-center mt-3" style={{ color: "var(--color-text-tertiary)" }}>
          WordPress gives you a dashboard to manage content and build pages visually — no coding needed
        </p>
      </div>
    </div>
  );
}

/* ===== Diagram: learning path ===== */
function PathDiagram() {
  const steps = [
    { title: "Learn HTML", detail: "Build your first page with tags & elements", color: "#E34F26" },
    { title: "Add CSS", detail: "Style colors, fonts & layouts", color: "#1572B6" },
    { title: "Explore WordPress", detail: "Build complete sites visually with Elementor", color: "#21759B" },
  ];
  return (
    <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
      {steps.map((s, i) => (
        <Fragment key={s.title}>
          <div className="flex-1 flex items-start gap-3 p-4 rounded-xl border" style={{ backgroundColor: "color-mix(in srgb, var(--color-surface-secondary) 60%, transparent)", borderColor: "var(--color-border)" }}>
            <span className="shrink-0 inline-flex h-7 w-7 items-center justify-center rounded-full" style={{ backgroundColor: "color-mix(in srgb, " + s.color + " 15%, transparent)" }}>
              <Check className="h-4 w-4" style={{ color: s.color }} />
            </span>
            <div>
              <div className="text-sm font-bold">{s.title}</div>
              <div className="text-xs mt-0.5" style={{ color: "var(--color-text-secondary)" }}>{s.detail}</div>
            </div>
          </div>
          {i < steps.length - 1 && (
            <>
              <ArrowRight className="hidden md:block shrink-0 h-5 w-5" style={{ color: "var(--color-brand-400)" }} />
              <ArrowDown className="md:hidden shrink-0 h-4 w-4 mx-auto" style={{ color: "var(--color-brand-400)" }} />
            </>
          )}
        </Fragment>
      ))}
    </div>
  );
}

/* ===== Diagram: HTML house → CSS styled house ===== */
function HouseExampleDiagram() {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 justify-center">
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide" style={{ backgroundColor: "color-mix(in srgb, var(--color-accent-500) 12%, transparent)", color: "var(--color-accent-600)" }}>
          Example
        </span>
        <span className="text-xs font-semibold" style={{ color: "var(--color-text-secondary)" }}>
          Building a House — HTML gives the structure, CSS adds the styling
        </span>
      </div>

      <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
        <div className="flex-1 flex flex-col items-center p-4 rounded-xl border" style={{ backgroundColor: "var(--color-surface-secondary)", borderColor: "var(--color-border)" }}>
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold mb-2 self-start" style={{ color: "#E34F26" }}>
            <span className="inline-flex h-4 w-4 items-center justify-center rounded-full text-[10px] text-white" style={{ backgroundColor: "#E34F26" }}>1</span>
            HTML — Building Structure
          </span>
          <svg viewBox="0 0 120 100" className="w-full max-w-[200px] h-auto">
            <line x1="8" y1="88" x2="112" y2="88" stroke="#cbd5e0" strokeWidth="2" strokeDasharray="4 3" />
            <path d="M14 42 L60 12 L106 42" fill="none" stroke="#cbd5e0" strokeWidth="2" strokeDasharray="5 4" />
            <rect x="25" y="38" width="70" height="50" fill="none" stroke="#cbd5e0" strokeWidth="2" strokeDasharray="5 4" />
            <rect x="32" y="48" width="14" height="12" fill="none" stroke="#cbd5e0" strokeWidth="2" strokeDasharray="4 3" />
            <rect x="74" y="48" width="14" height="12" fill="none" stroke="#cbd5e0" strokeWidth="2" strokeDasharray="4 3" />
            <rect x="52" y="58" width="16" height="30" fill="none" stroke="#cbd5e0" strokeWidth="2" strokeDasharray="4 3" />
          </svg>
        </div>

        <ArrowRight className="hidden md:block shrink-0 h-5 w-5" style={{ color: "var(--color-brand-400)" }} />
        <ArrowDown className="md:hidden shrink-0 h-4 w-4 mx-auto" style={{ color: "var(--color-brand-400)" }} />

        <div className="flex-1 flex flex-col items-center p-4 rounded-xl border" style={{ backgroundColor: "var(--color-surface-secondary)", borderColor: "var(--color-border)" }}>
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold mb-2 self-start" style={{ color: "#1572B6" }}>
            <span className="inline-flex h-4 w-4 items-center justify-center rounded-full text-[10px] text-white" style={{ backgroundColor: "#1572B6" }}>2</span>
            CSS — Styling
          </span>
          <svg viewBox="0 0 120 100" className="w-full max-w-[200px] h-auto">
            <rect x="8" y="86" width="104" height="6" rx="3" fill="#86efac" opacity="0.6" />
            <path d="M14 42 L60 12 L106 42 Z" fill="#E34F26" stroke="#c2410c" strokeWidth="2" strokeLinejoin="round" />
            <rect x="25" y="38" width="70" height="48" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
            <rect x="32" y="48" width="14" height="12" fill="#93c5fd" stroke="#1d4ed8" strokeWidth="1.5" rx="1" />
            <line x1="39" y1="48" x2="39" y2="60" stroke="#1d4ed8" strokeWidth="1" />
            <line x1="32" y1="54" x2="46" y2="54" stroke="#1d4ed8" strokeWidth="1" />
            <rect x="74" y="48" width="14" height="12" fill="#93c5fd" stroke="#1d4ed8" strokeWidth="1.5" rx="1" />
            <line x1="81" y1="48" x2="81" y2="60" stroke="#1d4ed8" strokeWidth="1" />
            <line x1="74" y1="54" x2="88" y2="54" stroke="#1d4ed8" strokeWidth="1" />
            <rect x="52" y="58" width="16" height="28" fill="#7c3aed" rx="2" />
            <circle cx="64" cy="73" r="1.5" fill="#ffffff" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function TopicDiagram({ index }: { index: number }) {
  switch (index) {
    case 0:
      return <GoogleSearchDiagram />;
    case 1:
      return (
        <div className="space-y-6">
          <WebsiteDiagram />
          <div className="border-t pt-5" style={{ borderColor: "var(--color-border)" }}>
            <WebFlowDiagram />
          </div>
        </div>
      );
    case 2:
      return (
        <div className="space-y-6">
          <HouseExampleDiagram />
          <div className="border-t pt-5" style={{ borderColor: "var(--color-border)" }}>
            <TechStackDiagram />
          </div>
        </div>
      );
    default:
      return <PathDiagram />;
  }
}

const anchor = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default function IntroPage() {
  return (
    <div>
      <section className="mentor-hero relative overflow-hidden">
        <div className="hero-grid absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-4xl px-4 py-14 md:py-20 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold mb-5 border border-white/25 bg-white/10 text-white">
            <BookOpen className="h-3.5 w-3.5" style={{ color: "#2dd4bf" }} />
            Getting Started
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold mb-4 tracking-tight text-white">
            Intro to <span className="text-gradient">Web Development</span>
          </h1>
          <p className="mx-auto max-w-xl text-base md:text-lg text-white/80">
            Everything you need to know before building your first website — in four short steps.
          </p>
          <nav aria-label="On this page" className="mt-8 flex flex-wrap justify-center gap-2">
            {topics.map((t, i) => (
              <a
                key={t.title}
                href={`#${anchor(t.title)}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/20"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20 text-[10px]">{i + 1}</span>
                {t.title}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 py-12 md:py-16">
      <div className="space-y-6">
        {topics.map((topic, i) => (
          <section
            key={topic.title}
            id={anchor(topic.title)}
            className="card-lift scroll-mt-6 rounded-2xl border p-6 md:p-8"
            style={{ backgroundColor: "var(--color-surface)" }}
          >
            <div className="flex gap-4 md:gap-6">
              <div className={`relative shrink-0 self-start inline-flex p-3.5 md:p-4 rounded-2xl bg-gradient-to-br ${topic.badge}`}>
                <topic.icon className="h-6 w-6 text-white" />
                <span className="absolute -right-1.5 -top-1.5 flex h-6 w-6 items-center justify-center rounded-full border text-[11px] font-extrabold" style={{ backgroundColor: "var(--color-surface)", color: "var(--color-link)", borderColor: "var(--color-border)" }}>{i + 1}</span>
              </div>
              <div>
                <h2 className="text-xl md:text-2xl font-extrabold mb-2 tracking-tight">{topic.title}</h2>
                <p className="leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>{topic.text}</p>
              </div>
            </div>

            <div className="mt-6 rounded-xl border p-4 md:p-6" style={{ backgroundColor: "color-mix(in srgb, var(--color-brand-500) 4%, var(--color-surface))", borderColor: "var(--color-border)" }}>
              <TopicDiagram index={i} />
            </div>
          </section>
        ))}

        {/* Image break */}
        <div className="relative overflow-hidden rounded-2xl border min-h-[220px] shadow-md" style={{ borderColor: "var(--color-border)" }}>
          <ThreeLayersIllustration className="absolute inset-0 w-full h-full" />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-950/85 via-brand-900/30 to-transparent flex items-center">
            <p className="px-8 md:px-12 max-w-md text-white text-lg md:text-xl font-semibold leading-relaxed">
              Every website is built with three core technologies — structure, style, and content management.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-12 text-center">
        <p className="mb-5" style={{ color: "var(--color-text-secondary)" }}>Ready to start coding?</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/html" className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg text-sm font-semibold text-white transition-all hover:opacity-90 hover:-translate-y-0.5 shadow-sm" style={{ backgroundColor: "var(--color-brand-500)" }}>
            Learn HTML <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link href="/css" className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all hover:opacity-90 border" style={{ color: "var(--color-link)", backgroundColor: "color-mix(in srgb, var(--color-brand-500) 8%, transparent)", borderColor: "color-mix(in srgb, var(--color-brand-500) 20%, transparent)" }}>
            Learn CSS <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link href="/wordpress" className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all hover:opacity-90 border" style={{ color: "var(--color-link)", backgroundColor: "color-mix(in srgb, var(--color-brand-500) 8%, transparent)", borderColor: "color-mix(in srgb, var(--color-brand-500) 20%, transparent)" }}>
            Learn WordPress <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
      </div>
    </div>
  );
}
