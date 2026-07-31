import Link from "next/link";
import { Code2, Palette, Globe, BookOpen, ArrowRight, Monitor, Smartphone, Zap, Layers, Sparkles } from "lucide-react";

const features = [
  {
    href: "/html",
    title: "HTML Reference",
    description: "Explore all essential HTML tags with usage explanations and live code examples.",
    icon: Code2,
    badge: "from-blue-500 to-indigo-600",
    iconColor: "text-blue-500 dark:text-blue-400",
    hoverGlow: "group-hover:shadow-blue-500/20",
  },
  {
    href: "/css",
    title: "CSS Reference",
    description: "Learn CSS properties, selectors, flexbox, and more with interactive examples.",
    icon: Palette,
    badge: "from-purple-500 to-fuchsia-600",
    iconColor: "text-purple-500 dark:text-purple-400",
    hoverGlow: "group-hover:shadow-purple-500/20",
  },
  {
    href: "/wordpress",
    title: "WordPress & Elementor",
    description: "Step-by-step guide to building sites with WordPress and the Elementor page builder.",
    icon: Globe,
    badge: "from-emerald-500 to-teal-600",
    iconColor: "text-emerald-500 dark:text-emerald-400",
    hoverGlow: "group-hover:shadow-emerald-500/20",
  },
];

const highlights = [
  { icon: Monitor, text: "Learn HTML structure & tags" },
  { icon: Palette, text: "Style with CSS properties" },
  { icon: Smartphone, text: "Build responsive layouts" },
  { icon: Zap, text: "Live code previews" },
  { icon: Globe, text: "WordPress + Elementor" },
  { icon: Layers, text: "Step-by-step tutorials" },
];

export default function HomePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:py-16">

      {/* Hero */}
      <div className="relative text-center mb-20 md:mb-24">
        <div className="absolute inset-0 -z-10 rounded-3xl overflow-hidden pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-b from-brand-500/10 via-transparent to-transparent" />
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage: "radial-gradient(circle at 1px 1px, color-mix(in srgb, var(--color-brand-500) 25%, transparent) 1px, transparent 0)",
              backgroundSize: "28px 28px",
              maskImage: "radial-gradient(ellipse 80% 60% at 50% 20%, black 40%, transparent 100%)",
              WebkitMaskImage: "radial-gradient(ellipse 80% 60% at 50% 20%, black 40%, transparent 100%)",
            }}
          />
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-72 w-[38rem] rounded-full blur-3xl opacity-30" style={{ backgroundColor: "var(--color-brand-400)" }} />
        </div>
        <div className="relative">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium mb-6 border shadow-sm" style={{ backgroundColor: "color-mix(in srgb, var(--color-brand-500) 10%, transparent)", color: "var(--color-brand-500)", borderColor: "color-mix(in srgb, var(--color-brand-500) 20%, transparent)" }}>
            <Sparkles className="h-3 w-3" />
            Interactive Learning Platform
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 leading-[1.1] tracking-tight" style={{ color: "var(--color-text-primary)" }}>
            Web Development Reference
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
            A comprehensive, interactive reference for HTML tags, CSS properties, and WordPress
            development with Elementor.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            <Link href="/intro" className="inline-flex items-center gap-1.5 px-6 py-3 rounded-lg text-sm font-semibold text-white transition-all hover:opacity-90 hover:-translate-y-0.5 shadow-lg shadow-brand-500/30" style={{ backgroundColor: "var(--color-brand-500)" }}>
              Start Learning <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/html" className="inline-flex items-center gap-1.5 px-6 py-3 rounded-lg text-sm font-semibold transition-all hover:opacity-90 hover:-translate-y-0.5 border" style={{ color: "var(--color-text-secondary)", backgroundColor: "var(--color-surface)" }}>
              Browse HTML Tags
            </Link>
          </div>
        </div>
      </div>

      {/* What You'll Learn */}
      <div className="mb-20">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-3 tracking-tight">What You'll Learn</h2>
        <p className="text-center mb-10" style={{ color: "var(--color-text-secondary)" }}>
          Everything you need to go from beginner to confident developer
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {highlights.map((item) => (
            <div key={item.text} className="card-lift flex items-center gap-3 p-4 md:p-5 rounded-xl border" style={{ backgroundColor: "var(--color-surface)" }}>
              <div className="shrink-0 p-2.5 rounded-lg shadow-sm" style={{ backgroundColor: "color-mix(in srgb, var(--color-brand-500) 12%, transparent)" }}>
                <item.icon className="h-4 w-4" style={{ color: "var(--color-brand-500)" }} />
              </div>
              <span className="text-sm font-medium">{item.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Image Banner */}
      <div className="mb-20 rounded-2xl overflow-hidden relative shadow-xl shadow-brand-500/5" style={{ backgroundColor: "var(--color-surface-secondary)" }}>
        <div className="grid md:grid-cols-2">
          <div className="p-8 md:p-12 flex flex-col justify-center">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium mb-4 w-fit" style={{ backgroundColor: "color-mix(in srgb, var(--color-brand-500) 10%, transparent)", color: "var(--color-brand-500)" }}>
              <Zap className="h-3 w-3" />
              Interactive Examples
            </span>
            <h2 className="text-2xl md:text-3xl font-bold mb-3 tracking-tight">Learn by Doing</h2>
            <p className="mb-5 leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
              Every code example comes with a live "Try it Yourself" editor. Write code, run it, and see the result instantly — no setup required.
            </p>
            <Link href="/html" className="inline-flex items-center gap-1.5 text-sm font-semibold group w-fit" style={{ color: "var(--color-brand-500)" }}>
              Try an example <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
          <div className="hidden md:block relative min-h-[260px]">
            <img
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=900&auto=format&fit=crop"
              alt="Developer writing code on a laptop"
              className="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-500/25 via-brand-500/5 to-transparent" />
          </div>
        </div>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
        {features.map((feature) => (
          <Link
            key={feature.href}
            href={feature.href}
            className="group card-lift relative overflow-hidden rounded-2xl border p-7"
            style={{ backgroundColor: "var(--color-surface)" }}
          >
            <div className="relative">
              <div className={`inline-flex p-3 rounded-xl mb-5 bg-gradient-to-br ${feature.badge} shadow-lg ${feature.hoverGlow} transition-transform duration-200 group-hover:scale-110`}>
                <feature.icon className="h-6 w-6 text-white" />
              </div>
              <h2 className="text-xl font-bold mb-2 tracking-tight">{feature.title}</h2>
              <p className="text-sm leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>{feature.description}</p>
              <div className="flex items-center gap-1.5 mt-4 text-sm font-semibold" style={{ color: "var(--color-brand-500)" }}>
                Explore <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Image Banner 2 */}
      <div className="mb-20 rounded-2xl overflow-hidden relative shadow-xl shadow-emerald-500/5" style={{ backgroundColor: "var(--color-surface-secondary)" }}>
        <div className="grid md:grid-cols-2">
          <div className="hidden md:block relative min-h-[260px]">
            <img
              src="https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=900&auto=format&fit=crop"
              alt="Web design workspace with laptop and tools"
              className="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-tl from-emerald-500/25 via-emerald-500/5 to-transparent" />
          </div>
          <div className="p-8 md:p-12 flex flex-col justify-center">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium mb-4 w-fit" style={{ backgroundColor: "color-mix(in srgb, var(--color-brand-500) 10%, transparent)", color: "var(--color-brand-500)" }}>
              <Globe className="h-3 w-3" />
              WordPress + Elementor
            </span>
            <h2 className="text-2xl md:text-3xl font-bold mb-3 tracking-tight">Built with WordPress & Elementor</h2>
            <p className="mb-5 leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
              Our WordPress section covers real-world workflow — from installing the Astra theme to building complete pages with Elementor, custom post types, WooCommerce, and responsive design.
            </p>
            <Link href="/wordpress" className="inline-flex items-center gap-1.5 text-sm font-semibold group w-fit" style={{ color: "var(--color-brand-500)" }}>
              Explore WordPress <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="relative overflow-hidden rounded-2xl border p-10 md:p-14 text-center" style={{ borderColor: "color-mix(in srgb, var(--color-brand-500) 15%, var(--color-border))" }}>
        <div className="absolute inset-0 bg-gradient-to-br from-brand-500/10 via-transparent to-brand-600/10" />
        <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full blur-3xl opacity-25 pointer-events-none" style={{ backgroundColor: "var(--color-brand-400)" }} />
        <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full blur-3xl opacity-20 pointer-events-none" style={{ backgroundColor: "var(--color-brand-500)" }} />
        <div className="relative">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 tracking-tight">Ready to Start?</h2>
          <p className="max-w-xl mx-auto leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
            Browse through detailed documentation, try code examples live, and explore
            WordPress/Elementor workflows — all in one place.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-7">
            <Link href="/html" className="inline-flex items-center gap-1.5 px-6 py-3 rounded-lg text-sm font-semibold text-white transition-all hover:opacity-90 hover:-translate-y-0.5 shadow-lg shadow-brand-500/30" style={{ backgroundColor: "var(--color-brand-500)" }}>
              Get Started with HTML <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link href="/intro" className="inline-flex items-center gap-1.5 px-6 py-3 rounded-lg text-sm font-semibold transition-all hover:opacity-90 border" style={{ color: "var(--color-brand-500)", backgroundColor: "color-mix(in srgb, var(--color-brand-500) 8%, transparent)", borderColor: "color-mix(in srgb, var(--color-brand-500) 20%, transparent)" }}>
              <BookOpen className="h-3.5 w-3.5" />
              Read the Intro
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
