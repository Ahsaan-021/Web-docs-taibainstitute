import Link from "next/link";
import { Code2, Palette, Globe } from "lucide-react";

const features = [
  {
    href: "/html",
    title: "HTML Reference",
    description: "Explore all essential HTML tags with usage explanations and live code examples.",
    icon: Code2,
    color: "var(--color-brand-500)",
  },
  {
    href: "/css",
    title: "CSS Reference",
    description: "Learn CSS properties, selectors, flexbox, and more with interactive examples.",
    icon: Palette,
    color: "var(--color-brand-500)",
  },
  {
    href: "/wordpress",
    title: "WordPress & Elementor",
    description: "Step-by-step guide to building sites with WordPress and the Elementor page builder.",
    icon: Globe,
    color: "var(--color-brand-500)",
  },
];

export default function HomePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Web Development Reference
        </h1>
        <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--color-text-secondary)" }}>
          A comprehensive, interactive reference for HTML tags, CSS properties, and WordPress
          development with Elementor. All content is editable from the admin panel.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {features.map((feature) => (
          <Link
            key={feature.href}
            href={feature.href}
            className="group rounded-xl border p-6 transition-all hover:shadow-lg"
            style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}
          >
            <feature.icon
              className="h-10 w-10 mb-4 transition-transform group-hover:scale-110"
              style={{ color: feature.color }}
            />
            <h2 className="text-xl font-semibold mb-2">{feature.title}</h2>
            <p style={{ color: "var(--color-text-secondary)" }}>{feature.description}</p>
          </Link>
        ))}
      </div>

      <div className="mt-20 rounded-xl border p-8 text-center" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface-secondary)" }}>
        <h2 className="text-2xl font-bold mb-4">Built for Learning</h2>
        <p className="max-w-xl mx-auto" style={{ color: "var(--color-text-secondary)" }}>
          Browse through detailed documentation, try code examples live, and explore
          WordPress/Elementor workflows — all in one place.
        </p>
      </div>
    </div>
  );
}
