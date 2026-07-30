"use client";

import { useState } from "react";
import { CodeEditor } from "@/components/CodeEditor";
import { ChevronRight, ChevronDown, Menu, ExternalLink } from "lucide-react";
import { getEmbedUrl, isVimeoUrl } from "@/lib/video";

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
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const active = tags.find((t) => t.id === activeId) || tags[0];

  const grouped = tags.reduce<Record<string, HtmlTag[]>>((acc, tag) => {
    if (!acc[tag.category]) acc[tag.category] = [];
    acc[tag.category].push(tag);
    return acc;
  }, {});

  return (
    <div className="mx-auto max-w-7xl">
      <div className="flex min-h-[calc(100vh-3.5rem)]">
        <aside
          className={`w-64 shrink-0 border-r overflow-y-auto ${
            sidebarOpen ? "block" : "hidden"
          } md:block`}
          style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface-secondary)" }}
        >
          <div className="p-3">
            <button
              onClick={() => setSidebarOpen(false)}
              className="md:hidden mb-2 p-1 rounded"
              style={{ color: "var(--color-text-secondary)" }}
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            {Object.entries(grouped).map(([category, items]) => (
              <div key={category} className="mb-3">
                <h3 className="text-xs font-semibold uppercase tracking-wider px-3 py-1.5" style={{ color: "var(--color-text-tertiary)" }}>
                  {category}
                </h3>
                {items.map((tag) => (
                  <button
                    key={tag.id}
                    onClick={() => { setActiveId(tag.id); setSidebarOpen(false); }}
                    className="w-full text-left px-3 py-1.5 rounded-md text-sm transition-all duration-150 sidebar-item"
                    style={{
                      color: tag.id === activeId ? "var(--color-brand-500)" : "var(--color-text-secondary)",
                      backgroundColor: tag.id === activeId ? "var(--color-brand-50)" : "transparent",
                      fontWeight: tag.id === activeId ? 600 : 400,
                    }}
                  >
                    {tag.name}
                  </button>
                ))}
              </div>
            ))}
          </div>
        </aside>

        <div className="flex-1 min-w-0">
          <button
            onClick={() => setSidebarOpen(true)}
            className="md:hidden flex items-center gap-2 px-4 py-2 text-sm border-b w-full"
            style={{ borderColor: "var(--color-border)", color: "var(--color-text-secondary)" }}
          >
            <Menu className="h-4 w-4" />
            Browse Tags
          </button>

          {active && (
            <div className="p-4 md:p-8 max-w-4xl content-card">
              <h1 className="text-2xl md:text-3xl font-bold mb-2 font-mono" style={{ color: "var(--color-brand-500)" }}>
                {active.name}
              </h1>
              <div className="mb-6 leading-relaxed" style={{ color: "var(--color-text-secondary)" }} dangerouslySetInnerHTML={{ __html: active.description }} />

              {active.imageUrl && (
                <div className="mb-6 rounded-lg border overflow-hidden" style={{ borderColor: "var(--color-border)" }}>
                  <img src={active.imageUrl} alt={active.name} className="w-full h-auto" />
                </div>
              )}

              {active.videoUrl && (
                <div className="mb-6 rounded-lg border overflow-hidden" style={{ borderColor: "var(--color-border)" }}>
                  <div className="aspect-video">
                    <iframe
                      src={getEmbedUrl(active.videoUrl)}
                      className="w-full h-full"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                  {isVimeoUrl(active.videoUrl) && (
                    <a href={active.videoUrl} target="_blank" rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 py-2 text-sm font-medium transition-colors hover:opacity-80"
                      style={{ backgroundColor: "var(--color-brand-500)", color: "#fff" }}>
                      <ExternalLink className="h-4 w-4" />
                      Watch on Vimeo
                    </a>
                  )}
                </div>
              )}

              {active.codeExample && (
                <div className="mb-6">
                  <h2 className="text-sm font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--color-text-tertiary)" }}>
                    Example
                  </h2>
                  <div className="rounded-lg border overflow-hidden" style={{ borderColor: "var(--color-border)" }}>
                    <pre className="p-4 text-sm overflow-x-auto" style={{ backgroundColor: "var(--color-surface-tertiary)", color: "var(--color-text-primary)" }}>
                      <code>{active.codeExample}</code>
                    </pre>
                  </div>
                </div>
              )}

              {active.codeExample && (
                <div>
                  <h2 className="text-sm font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--color-text-tertiary)" }}>
                    Try it Yourself
                  </h2>
                  <CodeEditor key={active.id} initialCode={active.codeExample} language="html" />
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
