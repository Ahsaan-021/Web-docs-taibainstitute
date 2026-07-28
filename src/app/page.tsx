import Link from "next/link";
import { Code2, Palette, Globe, BookOpen, ArrowRight, Monitor, Smartphone, Zap, Layers, Sparkles } from "lucide-react";

const features = [
  {
    href: "/html",
    title: "HTML Reference",
    description: "Explore all essential HTML tags with usage explanations and live code examples.",
    icon: Code2,
    gradient: "from-blue-500/10 to-indigo-500/10",
    iconBg: "bg-blue-100 dark:bg-blue-900/30",
  },
  {
    href: "/css",
    title: "CSS Reference",
    description: "Learn CSS properties, selectors, flexbox, and more with interactive examples.",
    icon: Palette,
    gradient: "from-purple-500/10 to-pink-500/10",
    iconBg: "bg-purple-100 dark:bg-purple-900/30",
  },
  {
    href: "/wordpress",
    title: "WordPress & Elementor",
    description: "Step-by-step guide to building sites with WordPress and the Elementor page builder.",
    icon: Globe,
    gradient: "from-emerald-500/10 to-teal-500/10",
    iconBg: "bg-emerald-100 dark:bg-emerald-900/30",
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
      <div className="text-center mb-16 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-50/50 to-transparent dark:from-brand-950/20 rounded-3xl -mx-4 -top-8 h-[200%] pointer-events-none" />
        <div className="relative">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium mb-6" style={{ backgroundColor: "var(--color-brand-50)", color: "var(--color-brand-600)" }}>
            <Sparkles className="h-3 w-3" />
            Interactive Learning Platform
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-brand-600 to-brand-400 dark:from-brand-400 dark:to-brand-200 bg-clip-text text-transparent leading-tight">
            Web Development Reference
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
            A comprehensive, interactive reference for HTML tags, CSS properties, and WordPress
            development with Elementor. All content is editable from the admin panel.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            <Link href="/intro" className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg text-sm font-medium text-white transition-all hover:opacity-90 shadow-lg shadow-brand-500/25" style={{ backgroundColor: "var(--color-brand-500)" }}>
              Start Learning <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/html" className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg text-sm font-medium transition-all hover:opacity-80" style={{ color: "var(--color-text-secondary)", backgroundColor: "var(--color-surface-secondary)" }}>
              Browse HTML Tags
            </Link>
          </div>
        </div>
      </div>

      {/* What You'll Learn */}
      <div className="mb-16">
        <h2 className="text-xl font-bold text-center mb-8">What You'll Learn</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {highlights.map((item) => (
            <div key={item.text} className="flex items-center gap-3 p-4 rounded-xl border" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}>
              <div className="shrink-0 p-2 rounded-lg" style={{ backgroundColor: "var(--color-brand-50)" }}>
                <item.icon className="h-4 w-4" style={{ color: "var(--color-brand-500)" }} />
              </div>
              <span className="text-sm font-medium">{item.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Image Banner */}
      <div className="mb-16 rounded-xl overflow-hidden relative" style={{ backgroundColor: "var(--color-surface-secondary)" }}>
        <div className="grid md:grid-cols-2">
          <div className="p-8 md:p-12 flex flex-col justify-center">
            <h2 className="text-2xl font-bold mb-3">Learn by Doing</h2>
            <p className="mb-4" style={{ color: "var(--color-text-secondary)" }}>
              Every code example comes with a live "Try it Yourself" editor. Write code, run it, and see the result instantly — no setup required.
            </p>
            <Link href="/html" className="inline-flex items-center gap-1.5 text-sm font-medium" style={{ color: "var(--color-brand-500)" }}>
              Try an example <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="hidden md:block min-h-[200px] bg-gradient-to-br from-brand-500/20 to-brand-300/10 flex items-center justify-center">
            <img
              src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&h=400&fit=crop"
              alt="Code on screen"
              className="w-full h-full object-cover opacity-80"
              loading="lazy"
            />
          </div>
        </div>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        {features.map((feature) => (
          <Link
            key={feature.href}
            href={feature.href}
            className="group rounded-xl border p-6 transition-all duration-200 card-hover relative overflow-hidden"
            style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-200`} />
            <div className="relative">
              <div className={`inline-flex p-2.5 rounded-lg mb-4 ${feature.iconBg} transition-transform duration-200 group-hover:scale-110`}>
                <feature.icon className="h-6 w-6" style={{ color: "var(--color-brand-500)" }} />
              </div>
              <h2 className="text-xl font-semibold mb-2">{feature.title}</h2>
              <p className="text-sm leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>{feature.description}</p>
              <div className="flex items-center gap-1 mt-3 text-xs font-medium opacity-0 group-hover:opacity-100 transition-all duration-200 translate-x-[-4px] group-hover:translate-x-0" style={{ color: "var(--color-brand-500)" }}>
                Explore <ArrowRight className="h-3 w-3" />
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Image Banner 2 */}
      <div className="mb-16 rounded-xl overflow-hidden relative" style={{ backgroundColor: "var(--color-surface-secondary)" }}>
        <div className="grid md:grid-cols-2">
          <div className="hidden md:block min-h-[200px] bg-gradient-to-br from-emerald-500/20 to-teal-300/10">
            <img
              src="https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=600&h=400&fit=crop"
              alt="Design tools"
              className="w-full h-full object-cover opacity-80"
              loading="lazy"
            />
          </div>
          <div className="p-8 md:p-12 flex flex-col justify-center">
            <h2 className="text-2xl font-bold mb-3">Built with WordPress & Elementor</h2>
            <p className="mb-4" style={{ color: "var(--color-text-secondary)" }}>
              Our WordPress section covers real-world workflow — from installing the Astra theme to building complete pages with Elementor, custom post types, WooCommerce, and responsive design.
            </p>
            <Link href="/wordpress" className="inline-flex items-center gap-1.5 text-sm font-medium" style={{ color: "var(--color-brand-500)" }}>
              Explore WordPress <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="rounded-xl border p-8 md:p-12 text-center relative overflow-hidden" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface-secondary)" }}>
        <div className="absolute inset-0 bg-gradient-to-r from-brand-500/5 to-transparent" />
        <div className="relative">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Ready to Start?</h2>
          <p className="max-w-xl mx-auto leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
            Browse through detailed documentation, try code examples live, and explore
            WordPress/Elementor workflows — all in one place.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            <Link href="/html" className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg text-sm font-medium text-white transition-all hover:opacity-90 shadow-lg shadow-brand-500/25" style={{ backgroundColor: "var(--color-brand-500)" }}>
              Get Started with HTML <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link href="/intro" className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg text-sm font-medium transition-all hover:opacity-80" style={{ color: "var(--color-brand-500)", backgroundColor: "var(--color-brand-50)" }}>
              <BookOpen className="h-3.5 w-3.5" />
              Read the Intro
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
