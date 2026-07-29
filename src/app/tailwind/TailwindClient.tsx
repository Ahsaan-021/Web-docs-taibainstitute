"use client";

import { useState } from "react";
import { ChevronRight, ChevronDown, Menu } from "lucide-react";

interface TailwindTopic {
  id: string;
  title: string;
  description: string;
  codeExample: string | null;
  category: string;
  order: number;
  published: boolean;
}

export function TailwindClient({ topics }: { topics: TailwindTopic[] }) {
  const [activeId, setActiveId] = useState(topics[0]?.id || "");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const active = topics.find((t) => t.id === activeId) || topics[0];
  const grouped = topics.reduce<Record<string, TailwindTopic[]>>((acc, t) => {
    if (!acc[t.category]) acc[t.category] = [];
    acc[t.category].push(t);
    return acc;
  }, {});

  return (
    <div className="mx-auto max-w-7xl">
      <div className="flex min-h-[calc(100vh-3.5rem)]">
        <aside className={`w-64 shrink-0 border-r overflow-y-auto ${sidebarOpen ? "block" : "hidden"} md:block`} style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface-secondary)" }}>
          <div className="p-3">
            <button onClick={() => setSidebarOpen(false)} className="md:hidden mb-2 p-1 rounded" style={{ color: "var(--color-text-secondary)" }}><ChevronRight className="h-4 w-4" /></button>
            {Object.entries(grouped).map(([category, items]) => (
              <div key={category} className="mb-3">
                <h3 className="text-xs font-semibold uppercase tracking-wider px-3 py-1.5" style={{ color: "var(--color-text-tertiary)" }}>{category}</h3>
                {items.map((t) => (
                  <button key={t.id} onClick={() => { setActiveId(t.id); setSidebarOpen(false); }}
                    className="w-full text-left px-3 py-1.5 rounded-md text-sm transition-all duration-150 sidebar-item"
                    style={{ color: t.id === activeId ? "var(--color-brand-500)" : "var(--color-text-secondary)", backgroundColor: t.id === activeId ? "var(--color-brand-50)" : "transparent", fontWeight: t.id === activeId ? 600 : 400 }}>
                    {t.title}
                  </button>
                ))}
              </div>
            ))}
          </div>
        </aside>

        <div className="flex-1 min-w-0">
          <button onClick={() => setSidebarOpen(true)} className="md:hidden flex items-center gap-2 px-4 py-2 text-sm border-b w-full" style={{ borderColor: "var(--color-border)", color: "var(--color-text-secondary)" }}><Menu className="h-4 w-4" /> Browse Topics</button>

          {active && (
            <div className="p-4 md:p-8 max-w-4xl content-card">
              <h1 className="text-2xl md:text-3xl font-bold mb-2" style={{ color: "var(--color-brand-500)" }}>{active.title}</h1>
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
                  <div className="rounded-lg border p-6" style={{ borderColor: "var(--color-border)", backgroundColor: "white" }} dangerouslySetInnerHTML={{ __html: active.codeExample }} />
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
