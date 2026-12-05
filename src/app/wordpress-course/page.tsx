import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Database,
  Download,
  Frame,
  GraduationCap,
  Layout,
  LayoutTemplate,
  MoveRight,
  Newspaper,
  Navigation,
  Palette,
  PenTool,
  Puzzle,
  Rocket,
  ShoppingCart,
  Sparkles,
  Users,
  Wrench,
  Zap,
} from "lucide-react";

export const metadata: Metadata = {
  title: "WordPress Complete Course — WebDocs",
  description:
    "WordPress ka complete course: installation, themes, Elementor, plugins, WooCommerce, custom post types aur website migration — 12 modules.",
};

type Module = {
  n: number;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  summary: string;
  topics: string[];
  tools: string[];
};

const MODULES: Module[] = [
  {
    n: 1,
    title: "Introduction to WordPress",
    icon: BookOpen,
    summary: "WordPress kya hai, kaun se version se shuru karein, aur local vs live server ka farq.",
    topics: [
      "WordPress kya hai?",
      "WordPress.com vs WordPress.org",
      "Localhost aur Live server ka concept",
    ],
    tools: ["Concepts"],
  },
  {
    n: 2,
    title: "Installation & Setup",
    icon: Download,
    summary: "Local machine par WordPress install karna aur dashboard ki poori samajh.",
    topics: [
      "Localhost setup (XAMPP / MAMP / Laragon)",
      "WordPress installation on localhost",
      "Dashboard overview",
      "Settings — General, Reading, Permalinks",
    ],
    tools: ["Laragon", "XAMPP"],
  },
  {
    n: 3,
    title: "Themes & Demo Import",
    icon: Palette,
    summary: "Free aur premium themes ka farq, demo content import aur theme customization.",
    topics: [
      "Free vs Premium themes",
      "Theme installation",
      "Demo content import",
      "Theme customization",
    ],
    tools: ["Themes"],
  },
  {
    n: 4,
    title: "Page Builders",
    icon: Layout,
    summary: "Elementor aur WPBakery ke saath zero se page banane ka poora tareeqa.",
    topics: [
      "Elementor / WPBakery introduction",
      "Page building from scratch",
      "Global widgets & templates",
      "Responsive design in page builders",
    ],
    tools: ["Elementor", "WPBakery"],
  },
  {
    n: 5,
    title: "Plugins",
    icon: Puzzle,
    summary: "Zaroori plugins — security, SEO, cache aur forms — install aur configure karna.",
    topics: [
      "Must-have plugins (Security, SEO, Cache, Forms)",
      "Plugin installation & setup",
      "Contact form creation",
    ],
    tools: ["Plugins"],
  },
  {
    n: 6,
    title: "Figma to WordPress",
    icon: Frame,
    summary: "Design ko pixel se page tak le jaana — mockup dekh kar WordPress build karna.",
    topics: ["Figma mockup overview", "Converting Figma design to WordPress page"],
    tools: ["Figma", "Elementor"],
  },
  {
    n: 7,
    title: "Pages & Navigation",
    icon: Navigation,
    summary: "Pages banana, menu structure aur header/footer customize karna.",
    topics: [
      "Creating pages (Home, About, Contact, Blog, Shop)",
      "Menu creation & customization",
      "Header & Footer customization",
    ],
    tools: ["Menus"],
  },
  {
    n: 8,
    title: "Page Editors & Design",
    icon: PenTool,
    summary: "Gutenberg se le kar Elementor advanced design aur responsive testing tak.",
    topics: [
      "WordPress default editor (Gutenberg)",
      "Elementor advanced design",
      "Responsive testing & adjustments",
    ],
    tools: ["Gutenberg", "Elementor"],
  },
  {
    n: 9,
    title: "Blogging",
    icon: Newspaper,
    summary: "Blog posts, categories aur featured images ke saath content system banana.",
    topics: [
      "Creating blog posts",
      "Categories & tags",
      "Post formats & featured images",
    ],
    tools: ["Blog"],
  },
  {
    n: 10,
    title: "WooCommerce",
    icon: ShoppingCart,
    summary: "Online store — products, cart, checkout aur payment gateway ka setup.",
    topics: [
      "Installing WooCommerce",
      "Product setup (simple, variable)",
      "Cart, Checkout, Payment gateway setup",
      "WooCommerce customization",
    ],
    tools: ["WooCommerce"],
  },
  {
    n: 11,
    title: "CPT & ACF",
    icon: Database,
    summary: "Custom Post Types aur Advanced Custom Fields se dynamic content banana.",
    topics: [
      "CPT introduction & use cases",
      "Creating CPT with plugin or code",
      "Adding custom fields with ACF",
      "Displaying custom fields on frontend",
    ],
    tools: ["CPT", "ACF"],
  },
  {
    n: 12,
    title: "Website Migration",
    icon: MoveRight,
    summary: "Localhost se live server tak — domain, hosting aur backup ka complete process.",
    topics: [
      "Migration from localhost to live server",
      "Domain & hosting setup",
      "WordPress backup & restore",
    ],
    tools: ["Migration"],
  },
];

const STATS = [
  { value: "12", label: "Modules", icon: LayoutTemplate },
  { value: "40+", label: "Topics", icon: BookOpen },
  { value: "6", label: "Tools", icon: Wrench },
  { value: "100%", label: "Practical", icon: Zap },
];

const OUTCOMES = [
  {
    icon: Rocket,
    title: "Live website deploy",
    text: "Localhost se live hosting tak — domain, migration aur backup sab khud karein.",
  },
  {
    icon: ShoppingCart,
    title: "Working online store",
    text: "WooCommerce store with products, cart, checkout aur payment gateway.",
  },
  {
    icon: Frame,
    title: "Design to build",
    text: "Figma mockup ko Elementor page mein badalna, bilkul design ke mutabiq.",
  },
];

export default function WordPressCoursePage() {
  return (
    <div>
      {/* ---------- hero ---------- */}
      <section className="relative overflow-hidden border-b" style={{ borderColor: "var(--color-border)" }}>
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(90% 120% at 15% 0%, rgba(91,125,255,0.18) 0%, transparent 60%), radial-gradient(70% 100% at 85% 10%, rgba(0,212,255,0.12) 0%, transparent 65%)",
          }}
        />
        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:py-20">
          <div
            className="mb-4 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium"
            style={{
              backgroundColor: "color-mix(in srgb, var(--color-brand-500) 12%, transparent)",
              color: "var(--color-brand-500)",
            }}
          >
            <GraduationCap className="h-3.5 w-3.5" />
            Website Designing Course · Module Group
          </div>

          <h1 className="max-w-3xl text-3xl font-bold leading-[1.15] tracking-tight sm:text-5xl">
            WordPress Complete Course
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed sm:text-base" style={{ color: "var(--color-text-secondary)" }}>
            Shuru se le kar live website tak — installation, themes, Elementor page building,
            plugins, WooCommerce store, custom fields aur migration. Har module practical hai,
            theory sirf jitni zaroori hai.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#modules"
              className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-500/25 transition hover:brightness-110"
              style={{ backgroundColor: "var(--color-brand-500)" }}
            >
              Course shuru karein
              <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              href="/docs/html"
              className="inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold transition hover:bg-black/[0.03] dark:hover:bg-white/[0.04]"
              style={{ borderColor: "var(--color-border)", color: "var(--color-text-secondary)" }}
            >
              <BookOpen className="h-4 w-4" />
              HTML notes parhein
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {STATS.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.label}
                  className="rounded-xl border p-4"
                  style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}
                >
                  <Icon className="mb-2 h-4 w-4" style={{ color: "var(--color-brand-500)" }} />
                  <div className="text-xl font-bold leading-none">{s.value}</div>
                  <div className="mt-1 text-[11px] font-medium uppercase tracking-wide" style={{ color: "var(--color-text-tertiary)" }}>
                    {s.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- modules ---------- */}
      <section id="modules" className="mx-auto max-w-6xl px-4 py-14">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Course Outline</h2>
            <p className="mt-2 text-sm" style={{ color: "var(--color-text-secondary)" }}>
              12 modules — tarteeb se follow karein, har module pichle par based hai.
            </p>
          </div>
          <span
            className="rounded-full border px-3 py-1 text-[11px] font-medium"
            style={{ borderColor: "var(--color-border)", color: "var(--color-text-tertiary)" }}
          >
            Beginner → Advanced
          </span>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {MODULES.map((m) => {
            const Icon = m.icon;
            return (
              <article
                key={m.n}
                className="card-lift group relative overflow-hidden rounded-2xl border p-5"
                style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}
              >
                <div className="flex items-start gap-3">
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: "color-mix(in srgb, var(--color-brand-500) 10%, transparent)",
                      color: "var(--color-brand-500)",
                    }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] font-semibold" style={{ color: "var(--color-text-tertiary)" }}>
                        {String(m.n).padStart(2, "0")}
                      </span>
                      <h3 className="truncate text-base font-bold">{m.title}</h3>
                    </div>
                    <p className="mt-1 text-[13px] leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
                      {m.summary}
                    </p>
                  </div>
                </div>

                <ul className="mt-4 space-y-1.5">
                  {m.topics.map((t) => (
                    <li key={t} className="flex items-start gap-2 text-[13px]" style={{ color: "var(--color-text-secondary)" }}>
                      <span
                        className="mt-[7px] h-1 w-1 shrink-0 rounded-full"
                        style={{ backgroundColor: "var(--color-brand-400)" }}
                      />
                      {t}
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {m.tools.map((t) => (
                    <span
                      key={t}
                      className="rounded-md px-2 py-0.5 text-[10px] font-medium"
                      style={{
                        backgroundColor: "var(--color-surface-tertiary)",
                        color: "var(--color-text-tertiary)",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ---------- outcomes ---------- */}
      <section className="border-y" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface-secondary)" }}>
        <div className="mx-auto max-w-6xl px-4 py-14">
          <div className="mb-8 flex items-center gap-2">
            <Sparkles className="h-4 w-4" style={{ color: "var(--color-brand-500)" }} />
            <h2 className="text-2xl font-bold tracking-tight">Course ke baad aap kar sakenge</h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            {OUTCOMES.map((o) => {
              const Icon = o.icon;
              return (
                <div
                  key={o.title}
                  className="rounded-2xl border p-6"
                  style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}
                >
                  <div
                    className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl"
                    style={{
                      background: "linear-gradient(135deg, var(--color-brand-500), var(--color-accent-500))",
                      color: "#fff",
                    }}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-base font-bold">{o.title}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
                    {o.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- cta ---------- */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <div
          className="relative overflow-hidden rounded-2xl border p-8 sm:p-10"
          style={{
            borderColor: "var(--color-border)",
            background:
              "linear-gradient(120deg, color-mix(in srgb, var(--color-brand-500) 14%, transparent), color-mix(in srgb, var(--color-accent-500) 10%, transparent))",
          }}
        >
          <Users className="mb-3 h-5 w-5" style={{ color: "var(--color-brand-500)" }} />
          <h2 className="max-w-xl text-xl font-bold tracking-tight sm:text-2xl">
            Tayaar hain apni pehli WordPress website banane ke liye?
          </h2>
          <p className="mt-2 max-w-xl text-sm" style={{ color: "var(--color-text-secondary)" }}>
            Module 1 se shuru karein — sirf ek laptop aur curiosity chahiye.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#modules"
              className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
              style={{ backgroundColor: "var(--color-brand-500)" }}
            >
              Modules dekhein
              <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              href="/mentor"
              className="inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold transition hover:bg-black/[0.03] dark:hover:bg-white/[0.04]"
              style={{ borderColor: "var(--color-border)", color: "var(--color-text-secondary)" }}
            >
              Mentor se poochein
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
