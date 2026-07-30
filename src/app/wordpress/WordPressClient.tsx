"use client";

import { useState } from "react";
import { getEmbedUrl, isVimeoUrl } from "@/lib/video";
import { Menu, ExternalLink } from "lucide-react";

interface WordPressTopic {
  id: string;
  title: string;
  description: string;
  imageUrl: string | null;
  videoUrl: string | null;
  category: string;
  week: string | null;
  order: number;
  published: boolean;
}

export function WordPressClient({
  topics,
  categories,
}: {
  topics: WordPressTopic[];
  categories: string[];
}) {
  const [activeId, setActiveId] = useState(topics[0]?.id || "");
  const [activeCategory, setActiveCategory] = useState(categories[0] || "");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const active = topics.find((t) => t.id === activeId) || topics[0];

  const grouped = topics.reduce<Record<string, WordPressTopic[]>>((acc, topic) => {
    if (!acc[topic.category]) acc[topic.category] = [];
    acc[topic.category].push(topic);
    return acc;
  }, {});

  const filteredTopics = activeCategory
    ? topics.filter((t) => t.category === activeCategory)
    : topics;

  const categoryLabels: Record<string, string> = {
    setup: "Setup",
    "elementor-basics": "Elementor Basics",
    homepage: "Homepage Building",
  };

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
            <div className="mb-4">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => { setActiveCategory(cat); setActiveId(grouped[cat]?.[0]?.id || ""); }}
                  className="w-full text-left px-3 py-1.5 rounded-md text-xs font-semibold uppercase tracking-wider transition-all duration-150 sidebar-item"
                  style={{
                    color: cat === activeCategory ? "var(--color-brand-500)" : "var(--color-text-tertiary)",
                    backgroundColor: cat === activeCategory ? "var(--color-brand-50)" : "transparent",
                  }}
                >
                  {categoryLabels[cat] || cat}
                </button>
              ))}
            </div>
            {filteredTopics.map((topic) => (
              <button
                key={topic.id}
                onClick={() => { setActiveId(topic.id); setSidebarOpen(false); }}
                className="w-full text-left px-3 py-1.5 rounded-md text-sm transition-all duration-150 sidebar-item"
                style={{
                  color: topic.id === activeId ? "var(--color-brand-500)" : "var(--color-text-secondary)",
                  backgroundColor: topic.id === activeId ? "var(--color-brand-50)" : "transparent",
                  fontWeight: topic.id === activeId ? 600 : 400,
                }}
              >
                {topic.title}
              </button>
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
            Browse Topics
          </button>

          {active && (
            <div className="p-4 md:p-8 max-w-4xl">
              {active.week && (
                <span
                  className="inline-block text-xs font-medium px-2 py-0.5 rounded mb-3"
                  style={{ backgroundColor: "var(--color-brand-50)", color: "var(--color-brand-600)" }}
                >
                  {active.week}
                </span>
              )}
              <h1 className="text-2xl md:text-3xl font-bold mb-2" style={{ color: "var(--color-brand-500)" }}>
                {active.title}
              </h1>
              <div
                className="mb-6 leading-relaxed prose prose-sm max-w-none"
                style={{ color: "var(--color-text-secondary)" }}
                dangerouslySetInnerHTML={{ __html: active.description.replace(/\n/g, "<br>") }}
              />

              {active.imageUrl && (
                <div className="rounded-lg border overflow-hidden mb-4" style={{ borderColor: "var(--color-border)" }}>
                  <img
                    src={active.imageUrl}
                    alt={active.title}
                    className="w-full h-auto"
                  />
                </div>
              )}

              {active.videoUrl && (
                <div className="rounded-lg border overflow-hidden" style={{ borderColor: "var(--color-border)" }}>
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
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
