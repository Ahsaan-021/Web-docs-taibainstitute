"use client";

import { useState } from "react";
import { CodeEditor } from "@/components/CodeEditor";

interface HtmlTag {
  id: string;
  name: string;
  description: string;
  codeExample: string | null;
  category: string;
  order: number;
  published: boolean;
  imageUrl: string | null;
  videoUrl: string | null;
}

export function HtmlClient({ tags }: { tags: HtmlTag[] }) {
  const [activeId, setActiveId] = useState(tags[0]?.id || "");

  const active = tags.find((t) => t.id === activeId) || tags[0];

  const grouped = tags.reduce<Record<string, HtmlTag[]>>((acc, tag) => {
    if (!acc[tag.category]) acc[tag.category] = [];
    acc[tag.category].push(tag);
    return acc;
  }, {});

  return (
    <div className="mx-auto max-w-5xl p-4 md:p-8">
      <h1 className="text-2xl md:text-3xl font-bold mb-6">HTML Tags Reference</h1>

      <div className="mb-8 space-y-4">
        {Object.entries(grouped).map(([category, items]) => (
          <div key={category}>
            <h3 className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "var(--color-text-tertiary)" }}>
              {category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {items.map((tag) => (
                <button
                  key={tag.id}
                  onClick={() => setActiveId(tag.id)}
                  className="px-3 py-1.5 rounded-lg text-sm font-mono border transition-all duration-150"
                  style={{
                    color: tag.id === activeId ? "var(--color-brand-500)" : "var(--color-text-secondary)",
                    backgroundColor: tag.id === activeId ? "var(--color-brand-50)" : "var(--color-surface)",
                    borderColor: tag.id === activeId ? "var(--color-brand-500)" : "var(--color-border)",
                    fontWeight: tag.id === activeId ? 600 : 400,
                  }}
                >
                  {tag.name}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {active && (
        <div className="content-card" style={{ borderTop: "2px solid var(--color-brand-500)" }}>
          <div className="p-4 md:p-8 max-w-4xl">
            <h2 className="text-2xl md:text-3xl font-bold mb-2 font-mono" style={{ color: "var(--color-brand-500)" }}>
              {active.name}
            </h2>
            <div className="mb-6 leading-relaxed" style={{ color: "var(--color-text-secondary)" }} dangerouslySetInnerHTML={{ __html: active.description }} />

            {active.imageUrl && (
              <div className="mb-6 rounded-lg border overflow-hidden" style={{ borderColor: "var(--color-border)" }}>
                <img src={active.imageUrl} alt={active.name} className="w-full h-auto" />
              </div>
            )}

            {active.videoUrl && (
              <div className="mb-6 rounded-lg border overflow-hidden" style={{ borderColor: "var(--color-border)" }}>
                <div className="aspect-video">
                  <iframe src={active.videoUrl} className="w-full h-full" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
                </div>
              </div>
            )}

            {active.codeExample && (
              <div className="mb-6">
                <h2 className="text-sm font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--color-text-tertiary)" }}>Example</h2>
                <div className="rounded-lg border overflow-hidden" style={{ borderColor: "var(--color-border)" }}>
                  <pre className="p-4 text-sm overflow-x-auto" style={{ backgroundColor: "var(--color-surface-tertiary)", color: "var(--color-text-primary)" }}>
                    <code>{active.codeExample}</code>
                  </pre>
                </div>
              </div>
            )}

            {active.codeExample && (
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--color-text-tertiary)" }}>Try it Yourself</h2>
                <CodeEditor initialCode={active.codeExample} language="html" />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
