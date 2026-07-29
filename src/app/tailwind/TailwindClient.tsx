"use client";

import { useState } from "react";

interface TailwindTopic {
  id: string;
  title: string;
  description: string;
  codeExample: string | null;
  category: string;
  order: number;
  published: boolean;
}

function LivePreview({ code }: { code: string }) {
  return (
    <div className="rounded-lg border p-6" style={{ borderColor: "var(--color-border)", backgroundColor: "white" }} dangerouslySetInnerHTML={{ __html: code }} />
  );
}

export function TailwindClient({ topics }: { topics: TailwindTopic[] }) {
  const [activeId, setActiveId] = useState(topics[0]?.id || "");

  const active = topics.find((t) => t.id === activeId) || topics[0];
  const grouped = topics.reduce<Record<string, TailwindTopic[]>>((acc, t) => {
    if (!acc[t.category]) acc[t.category] = [];
    acc[t.category].push(t);
    return acc;
  }, {});

  return (
    <div className="mx-auto max-w-5xl p-4 md:p-8">
      <h1 className="text-2xl md:text-3xl font-bold mb-6">Tailwind CSS Reference</h1>

      <div className="mb-8 space-y-4">
        {Object.entries(grouped).map(([category, items]) => (
          <div key={category}>
            <h3 className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "var(--color-text-tertiary)" }}>
              {category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {items.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setActiveId(t.id)}
                  className="px-3 py-1.5 rounded-lg text-sm border transition-all duration-150"
                  style={{
                    color: t.id === activeId ? "var(--color-brand-500)" : "var(--color-text-secondary)",
                    backgroundColor: t.id === activeId ? "var(--color-brand-50)" : "var(--color-surface)",
                    borderColor: t.id === activeId ? "var(--color-brand-500)" : "var(--color-border)",
                    fontWeight: t.id === activeId ? 600 : 400,
                  }}
                >
                  {t.title}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {active && (
        <div className="content-card" style={{ borderTop: "2px solid var(--color-brand-500)" }}>
          <div className="p-4 md:p-8 max-w-4xl">
            <h2 className="text-2xl md:text-3xl font-bold mb-2" style={{ color: "var(--color-brand-500)" }}>{active.title}</h2>
            <div className="mb-6 leading-relaxed" style={{ color: "var(--color-text-secondary)" }} dangerouslySetInnerHTML={{ __html: active.description }} />

            {active.codeExample && (
              <div className="mb-6">
                <h2 className="text-sm font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--color-text-tertiary)" }}>Example</h2>
                <div className="rounded-lg border overflow-hidden" style={{ borderColor: "var(--color-border)" }}>
                  <pre className="p-4 text-sm overflow-x-auto" style={{ backgroundColor: "var(--color-surface-tertiary)", color: "var(--color-text-primary)" }}><code>{active.codeExample}</code></pre>
                </div>
              </div>
            )}

            {active.codeExample && (
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--color-text-tertiary)" }}>Live Preview</h2>
                <LivePreview code={active.codeExample} />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
