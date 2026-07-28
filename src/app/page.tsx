import Link from "next/link";
import { Code2, Palette, Globe, BookOpen, ArrowRight } from "lucide-react";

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

export default function HomePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16">
      <div className="text-center mb-16 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-50/50 to-transparent dark:from-brand-950/20 rounded-3xl -mx-4 -top-8 h-[200%] pointer-events-none" />
        <div className="relative">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium mb-6" style={{ backgroundColor: "var(--color-brand-50)", color: "var(--color-brand-600)" }}>
            <BookOpen className="h-3 w-3" />
            Interactive Learning Platform
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-brand-600 to-brand-400 dark:from-brand-400 dark:to-brand-200 bg-clip-text text-transparent leading-tight">
            Web Development Reference
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
            A comprehensive, interactive reference for HTML tags, CSS properties, and WordPress
            development with Elementor. All content is editable from the admin panel.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
                <feature.icon
                  className="h-6 w-6"
                  style={{ color: "var(--color-brand-500)" }}
                />
              </div>
              <h2 className="text-xl font-semibold mb-2 group-hover:opacity-90 transition-opacity">{feature.title}</h2>
              <p className="text-sm leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>{feature.description}</p>
              <div className="flex items-center gap-1 mt-3 text-xs font-medium opacity-0 group-hover:opacity-100 transition-all duration-200 translate-x-[-4px] group-hover:translate-x-0" style={{ color: "var(--color-brand-500)" }}>
                Explore <ArrowRight className="h-3 w-3" />
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-20 rounded-xl border p-8 md:p-12 text-center relative overflow-hidden" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface-secondary)" }}>
        <div className="absolute inset-0 bg-gradient-to-r from-brand-500/5 to-transparent" />
        <div className="relative">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Built for Learning</h2>
          <p className="max-w-xl mx-auto leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
            Browse through detailed documentation, try code examples live, and explore
            WordPress/Elementor workflows — all in one place.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            <Link
              href="/html"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium text-white transition-all duration-150 hover:opacity-90"
              style={{ backgroundColor: "var(--color-brand-500)" }}
            >
              Get Started with HTML <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/web-design"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150 hover:opacity-80"
              style={{ color: "var(--color-brand-500)", backgroundColor: "var(--color-brand-50)" }}
            >
              <BookOpen className="h-3.5 w-3.5" />
              What is Web Design?
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
