import { Fragment } from "react";
import {
  BookOpen, Monitor, Globe, Code2, ArrowRight, ArrowDown, Check,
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
    {
      name: "WordPress",
      label: "Manage",
      color: "#21759B",
      svg: (
        <svg viewBox="0 0 120 92" className="w-full h-auto">
          <rect x="4" y="4" width="112" height="84" rx="7" fill="#ffffff" stroke="#21759B" strokeWidth="2" />
          <rect x="4" y="4" width="26" height="84" rx="7" fill="#21759B" />
          <rect x="40" y="16" width="46" height="10" rx="3" fill="#cbd5e0" />
          <rect x="40" y="36" width="68" height="8" rx="2" fill="#21759B" opacity="0.4" />
          <rect x="40" y="50" width="60" height="8" rx="2" fill="#21759B" opacity="0.3" />
          <rect x="40" y="64" width="54" height="8" rx="2" fill="#21759B" opacity="0.2" />
        </svg>
      ),
    },
  ];

  return (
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

function TopicDiagram({ index }: { index: number }) {
  switch (index) {
    case 0:
      return <WebsiteDiagram />;
    case 1:
      return <WebFlowDiagram />;
    case 2:
      return <TechStackDiagram />;
    default:
      return <PathDiagram />;
  }
}

export default function IntroPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 md:py-16">
      <div className="text-center mb-14">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium mb-5 border shadow-sm" style={{ backgroundColor: "color-mix(in srgb, var(--color-brand-500) 10%, transparent)", color: "var(--color-brand-500)", borderColor: "color-mix(in srgb, var(--color-brand-500) 20%, transparent)" }}>
          <BookOpen className="h-3 w-3" />
          Getting Started
        </div>
        <h1 className="text-3xl md:text-5xl font-extrabold mb-4 tracking-tight bg-gradient-to-r from-brand-600 to-brand-400 bg-clip-text text-transparent">
          Intro to Web Development
        </h1>
        <p className="text-lg" style={{ color: "var(--color-text-secondary)" }}>
          Everything you need to know before building your first website
        </p>
      </div>

      <div className="space-y-6">
        {topics.map((topic, i) => {
          const alternate = i % 2 === 1;
          return (
            <div
              key={topic.title}
              className="card-lift rounded-2xl border p-7 md:p-8"
              style={{ backgroundColor: "var(--color-surface)" }}
            >
              {alternate ? (
                <div className="flex flex-col items-center text-center gap-5">
                  <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${topic.badge} shadow-lg shadow-brand-500/20`}>
                    <topic.icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold mb-3 tracking-tight">{topic.title}</h2>
                    <p className="leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>{topic.text}</p>
                  </div>
                </div>
              ) : (
                <div className="flex gap-5 md:gap-6">
                  <div className={`shrink-0 self-start inline-flex p-4 rounded-2xl bg-gradient-to-br ${topic.badge} shadow-lg shadow-brand-500/20`}>
                    <topic.icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold mb-3 tracking-tight">{topic.title}</h2>
                    <p className="leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>{topic.text}</p>
                  </div>
                </div>
              )}

              <div className="mt-7 rounded-xl border p-4 md:p-6" style={{ backgroundColor: "color-mix(in srgb, var(--color-brand-500) 4%, var(--color-surface))", borderColor: "var(--color-border)" }}>
                <TopicDiagram index={i} />
              </div>
            </div>
          );
        })}

        {/* Image break */}
        <div className="relative overflow-hidden rounded-2xl border min-h-[220px] shadow-xl shadow-brand-500/5" style={{ borderColor: "var(--color-border)" }}>
          <img
            src="https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?q=80&w=1400&auto=format&fit=crop"
            alt="Code on a laptop screen"
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-950/80 via-brand-900/40 to-transparent flex items-center">
            <p className="px-8 md:px-12 max-w-md text-white text-lg md:text-xl font-semibold leading-relaxed">
              Every website is built with three core technologies — structure, style, and content management.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-12 text-center">
        <p className="mb-5" style={{ color: "var(--color-text-secondary)" }}>Ready to start coding?</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/html" className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg text-sm font-semibold text-white transition-all hover:opacity-90 hover:-translate-y-0.5 shadow-lg shadow-brand-500/25" style={{ backgroundColor: "var(--color-brand-500)" }}>
            Learn HTML <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link href="/css" className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all hover:opacity-90 border" style={{ color: "var(--color-brand-500)", backgroundColor: "color-mix(in srgb, var(--color-brand-500) 8%, transparent)", borderColor: "color-mix(in srgb, var(--color-brand-500) 20%, transparent)" }}>
            Learn CSS <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link href="/wordpress" className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all hover:opacity-90 border" style={{ color: "var(--color-brand-500)", backgroundColor: "color-mix(in srgb, var(--color-brand-500) 8%, transparent)", borderColor: "color-mix(in srgb, var(--color-brand-500) 20%, transparent)" }}>
            Learn WordPress <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
