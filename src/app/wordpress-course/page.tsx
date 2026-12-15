import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Check, Frame, GraduationCap, Rocket, ShoppingCart, Sparkles, Users, Wrench, Zap, LayoutTemplate } from "lucide-react";
import { getWpModules } from "@/lib/wpCourse";
import { ICONS } from "@/lib/wpCourseIcons";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "WordPress Complete Course — WebDocs",
  description: "WordPress ka complete course: installation, Elementor, plugins, WooCommerce, custom post types aur website migration.",
};

const OUTCOMES = [
  { icon: Rocket, title: "Live website deploy", text: "Localhost se live hosting tak — domain, migration aur backup sab khud karein." },
  { icon: ShoppingCart, title: "Working online store", text: "WooCommerce store with products, cart, checkout aur payment gateway." },
  { icon: Frame, title: "Design to build", text: "Figma mockup ko Elementor page mein badalna, bilkul design ke mutabiq." },
];

export default async function WordPressCoursePage() {
  const modules = await getWpModules();
  const topicCount = modules.reduce((n, m) => n + m.topics.length, 0);
  const toolCount = new Set(modules.flatMap((m) => m.tools)).size;
  const stats = [
    { value: String(modules.length), label: "Modules", icon: LayoutTemplate },
    { value: String(topicCount), label: "Topics", icon: BookOpen },
    { value: String(toolCount), label: "Tools", icon: Wrench },
    { value: "100%", label: "Practical", icon: Zap },
  ];

  return (
    <div>
      {/* hero */}
      <section className="mentor-hero relative overflow-hidden">
        <div className="hero-grid absolute inset-0 opacity-60" />
        <div className="absolute -top-24 -right-16 h-80 w-80 rounded-full blur-3xl opacity-30" style={{ backgroundColor: "#2dd4bf" }} />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:py-24">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur">
            <GraduationCap className="h-3.5 w-3.5" style={{ color: "#2dd4bf" }} />
            Website Designing Course · WordPress
          </div>
          <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-6xl">
            WordPress <span className="text-gradient">Complete Course</span>
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
            Shuru se le kar live website tak — installation, Elementor page building, plugins, WooCommerce store,
            custom fields aur migration. Har module practical hai, theory sirf jitni zaroori hai.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#modules" className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white shadow-xl transition hover:-translate-y-0.5 hover:brightness-110" style={{ backgroundColor: "var(--color-cta-500)" }}>
              Course shuru karein <ArrowRight className="h-4 w-4" />
            </a>
            <Link href="/docs" className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10">
              <BookOpen className="h-4 w-4" /> Course books
            </Link>
          </div>
          <div className="mt-12 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="glass rounded-2xl p-4 text-center">
                <s.icon className="mx-auto mb-1.5 h-5 w-5" style={{ color: "#2dd4bf" }} />
                <div className="text-2xl font-extrabold tracking-tight text-white">{s.value}</div>
                <div className="mt-0.5 text-[11px] font-medium uppercase tracking-wide text-white/75">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* modules timeline */}
      <section id="modules" className="mx-auto max-w-4xl scroll-mt-24 px-4 py-16">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-4xl">Course Outline</h2>
          <p className="mt-2 text-sm" style={{ color: "var(--color-text-secondary)" }}>
            {modules.length} modules — tarteeb se follow karein, har module pichle par based hai.
          </p>
        </div>

        <ol className="relative">
          <div className="absolute bottom-6 left-6 top-6 w-0.5 sm:left-7" style={{ background: "linear-gradient(to bottom, var(--color-brand-500), var(--color-accent-500))", opacity: 0.3 }} />
          {modules.map((m) => {
            const Icon = ICONS[m.icon as keyof typeof ICONS] ?? BookOpen;
            return (
              <li key={m.id} className="relative mb-6 flex gap-4 sm:gap-6">
                <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white shadow-lg sm:h-14 sm:w-14" style={{ background: "linear-gradient(135deg, var(--color-brand-500), var(--color-accent-500))" }}>
                  <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>
                <article className="card-lift min-w-0 flex-1 rounded-2xl border p-5 sm:p-6" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}>
                  <div className="flex items-center gap-2">
                    <span className="rounded-md px-2 py-0.5 font-mono text-[11px] font-bold" style={{ backgroundColor: "color-mix(in srgb, var(--color-brand-500) 12%, transparent)", color: "var(--color-link)" }}>
                      Module {String(m.n).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-2 text-lg font-extrabold tracking-tight sm:text-xl">{m.title}</h3>
                  {m.summary && (
                    <p className="mt-1.5 text-sm leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>{m.summary}</p>
                  )}
                  {m.topics.length > 0 && (
                    <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                      {m.topics.map((t) => (
                        <li key={t} className="flex items-start gap-2 text-[13px]" style={{ color: "var(--color-text-secondary)" }}>
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: "var(--color-accent-600)" }} />
                          {t}
                        </li>
                      ))}
                    </ul>
                  )}
                  {m.tools.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {m.tools.map((t) => (
                        <span key={t} className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold" style={{ backgroundColor: "var(--color-surface-tertiary)", color: "var(--color-text-secondary)" }}>{t}</span>
                      ))}
                    </div>
                  )}
                </article>
              </li>
            );
          })}
        </ol>
      </section>

      {/* outcomes */}
      <section className="border-y" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface-secondary)" }}>
        <div className="mx-auto max-w-6xl px-4 py-14">
          <div className="mb-8 flex items-center justify-center gap-2">
            <Sparkles className="h-4 w-4" style={{ color: "var(--color-link)" }} />
            <h2 className="text-2xl font-extrabold tracking-tight">Course ke baad aap kar sakenge</h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-3">
            {OUTCOMES.map((o) => (
              <div key={o.title} className="card-lift rounded-2xl border p-6" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl text-white" style={{ background: "linear-gradient(135deg, var(--color-brand-500), var(--color-accent-500))" }}>
                  <o.icon className="h-6 w-6" />
                </div>
                <h3 className="text-base font-bold">{o.title}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>{o.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* cta */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="relative overflow-hidden rounded-3xl p-8 text-center sm:p-12" style={{ background: "linear-gradient(120deg, var(--color-brand-600), var(--color-accent-500))" }}>
          <Users className="mx-auto mb-3 h-6 w-6 text-white" />
          <h2 className="mx-auto max-w-xl text-2xl font-extrabold tracking-tight text-white sm:text-3xl">Tayaar hain apni pehli WordPress website banane ke liye?</h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-white/85">Module 1 se shuru karein — sirf ek laptop aur curiosity chahiye.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a href="#modules" className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold" style={{ color: "var(--color-brand-600)" }}>Modules dekhein <ArrowRight className="h-4 w-4" /></a>
            <Link href="/mentor" className="inline-flex items-center gap-2 rounded-xl border border-white/50 px-5 py-3 text-sm font-bold text-white hover:bg-white/10">Mentor se poochein</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
