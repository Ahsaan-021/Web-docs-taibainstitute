"use client";

import { useState } from "react";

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
    <div className="mx-auto max-w-5xl p-4 md:p-8">
      <h1 className="text-2xl md:text-3xl font-bold mb-6">WordPress Course</h1>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => { setActiveCategory(cat); setActiveId(grouped[cat]?.[0]?.id || ""); }}
            className="px-4 py-1.5 rounded-lg text-sm font-medium border transition-all duration-150"
            style={{
              color: cat === activeCategory ? "var(--color-brand-500)" : "var(--color-text-secondary)",
              backgroundColor: cat === activeCategory ? "var(--color-brand-50)" : "var(--color-surface)",
              borderColor: cat === activeCategory ? "var(--color-brand-500)" : "var(--color-border)",
            }}
          >
            {categoryLabels[cat] || cat}
          </button>
        ))}
      </div>

      {/* Topic Pills */}
      <div className="flex flex-wrap gap-2 mb-8">
        {filteredTopics.map((topic) => (
          <button
            key={topic.id}
            onClick={() => setActiveId(topic.id)}
            className="px-3 py-1.5 rounded-lg text-sm border transition-all duration-150"
            style={{
              color: topic.id === activeId ? "var(--color-brand-500)" : "var(--color-text-secondary)",
              backgroundColor: topic.id === activeId ? "var(--color-brand-50)" : "var(--color-surface)",
              borderColor: topic.id === activeId ? "var(--color-brand-500)" : "var(--color-border)",
              fontWeight: topic.id === activeId ? 600 : 400,
            }}
          >
            {topic.title}
          </button>
        ))}
      </div>

      {/* Detail */}
      {active && (
        <div className="content-card" style={{ borderTop: "2px solid var(--color-brand-500)" }}>
          <div className="p-4 md:p-8 max-w-4xl">
            {active.week && (
              <span className="inline-block text-xs font-medium px-2 py-0.5 rounded mb-3" style={{ backgroundColor: "var(--color-brand-50)", color: "var(--color-brand-600)" }}>
                {active.week}
              </span>
            )}
            <h2 className="text-2xl md:text-3xl font-bold mb-2" style={{ color: "var(--color-brand-500)" }}>
              {active.title}
            </h2>
            <div className="mb-6 leading-relaxed prose prose-sm max-w-none" style={{ color: "var(--color-text-secondary)" }}
              dangerouslySetInnerHTML={{ __html: active.description.replace(/\n/g, "<br>") }}
            />

            {active.imageUrl && (
              <div className="rounded-lg border overflow-hidden mb-4" style={{ borderColor: "var(--color-border)" }}>
                <img src={active.imageUrl} alt={active.title} className="w-full h-auto" />
              </div>
            )}

            {active.videoUrl && (
              <div className="rounded-lg border overflow-hidden" style={{ borderColor: "var(--color-border)" }}>
                <div className="aspect-video">
                  <iframe src={active.videoUrl} className="w-full h-full" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
