"use client";

import { useState } from "react";
import { Menu, BookOpen, Server, Palette, Layout, Compass } from "lucide-react";

interface Section {
  id: string;
  title: string;
  content: string;
}

const sectionIcons: Record<string, any> = {
  "what-is-a-website": BookOpen,
  "how-the-web-works": Server,
  "what-is-web-design": Palette,
  "html-css-wordpress": Layout,
  "getting-started": Compass,
};

export function WebDesignClient({ sections }: { sections: Section[] }) {
  const [activeId, setActiveId] = useState(sections[0]?.id || "");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const active = sections.find((s) => s.id === activeId) || sections[0];

  return (
    <div className="mx-auto max-w-7xl">
      <div className="flex min-h-[calc(100vh-3.5rem)]">
        <aside
          className={`w-64 shrink-0 border-r overflow-y-auto ${sidebarOpen ? "block" : "hidden"} md:block`}
          style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface-secondary)" }}
        >
          <div className="p-3">
            <div className="mb-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider px-3 py-1.5" style={{ color: "var(--color-text-tertiary)" }}>
                Fundamentals
              </h3>
            </div>
            {sections.map((section) => {
              const Icon = sectionIcons[section.id] || BookOpen;
              return (
                <button
                  key={section.id}
                  onClick={() => { setActiveId(section.id); setSidebarOpen(false); }}
                  className="w-full text-left px-3 py-2 rounded-md text-sm transition-all duration-150 sidebar-item flex items-center gap-2.5"
                  style={{
                    color: section.id === activeId ? "var(--color-brand-500)" : "var(--color-text-secondary)",
                    backgroundColor: section.id === activeId ? "var(--color-brand-50)" : "transparent",
                    fontWeight: section.id === activeId ? 600 : 400,
                  }}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {section.title}
                </button>
              );
            })}
          </div>
        </aside>

        <div className="flex-1 min-w-0">
          <button
            onClick={() => setSidebarOpen(true)}
            className="md:hidden flex items-center gap-2 px-4 py-2 text-sm border-b w-full"
            style={{ borderColor: "var(--color-border)", color: "var(--color-text-secondary)" }}
          >
            <Menu className="h-4 w-4" />
            Browse Topics
          </button>

          {active && (
            <div className="p-4 md:p-8 max-w-4xl content-card">
              <h1 className="text-2xl md:text-3xl font-bold mb-6" style={{ color: "var(--color-brand-500)" }}>
                {active.title}
              </h1>
              <div
                className="prose prose-sm max-w-none leading-relaxed space-y-4"
                style={{ color: "var(--color-text-secondary)" }}
                dangerouslySetInnerHTML={{
                  __html: active.content
                    .split("\n\n")
                    .map((p) => {
                      if (p.startsWith("**")) {
                        const lines = p.split("\n").map((l) => {
                          if (l.startsWith("-")) {
                            return `<li>${l.slice(2).replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")}</li>`;
                          }
                          if (l.startsWith("**")) {
                            const [titleLine, ...rest] = l.split("\n");
                            return `<h3 class="font-semibold text-base mt-4 mb-2" style="color:var(--color-text-primary)">${titleLine.replace(/\*\*/g, "")}</h3>`;
                          }
                          return l.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
                        });
                        return lines.join("\n");
                      }
                      if (p.startsWith("- ")) {
                        const items = p.split("\n").filter(l => l.startsWith("- ")).map(l => `<li>${l.slice(2).replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")}</li>`);
                        return `<ul class="list-disc pl-5 space-y-1 mb-4">${items.join("")}</ul>`;
                      }
                      if (p.startsWith("**Step")) {
                        return `<div class="mb-4">${p.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")}</div>`;
                      }
                      return `<p class="mb-4">${p.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")}</p>`;
                    })
                    .join("\n"),
                }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}