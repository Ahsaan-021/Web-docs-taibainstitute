"use client";

import { useState } from "react";
import { Plus, Pencil, Trash2, ChevronDown, ChevronUp } from "lucide-react";
import { createCssTopic, updateCssTopic, deleteCssTopic } from "@/lib/actions";

interface CssTopic {
  id: string;
  title: string;
  description: string;
  codeExample: string | null;
  category: string;
  order: number;
  published: boolean;
}

export function CssAdminClient({ topics }: { topics: CssTopic[] }) {
  const [editing, setEditing] = useState<CssTopic | null>(null);
  const [creating, setCreating] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  const defaultForm = {
    title: "",
    description: "",
    codeExample: "",
    category: "basics",
    order: topics.length + 1,
    published: true,
  };

  const [form, setForm] = useState(defaultForm);

  const handleCreate = async () => {
    await createCssTopic(form);
    setCreating(false);
    setForm(defaultForm);
  };

  const handleUpdate = async () => {
    if (!editing) return;
    await updateCssTopic(editing.id, form);
    setEditing(null);
    setForm(defaultForm);
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure?")) await deleteCssTopic(id);
  };

  const startEdit = (topic: CssTopic) => {
    setEditing(topic);
    setForm({
      title: topic.title,
      description: topic.description,
      codeExample: topic.codeExample || "",
      category: topic.category,
      order: topic.order,
      published: topic.published,
    });
    setCreating(false);
  };

  const categories = ["basics", "text", "layout"];

  return (
    <div className="flex-1 p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">CSS Topics</h1>
        <button
          onClick={() => { setCreating(true); setEditing(null); setForm({ ...defaultForm, order: topics.length + 1 }); }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium text-white transition-opacity hover:opacity-90"
          style={{ backgroundColor: "var(--color-brand-500)" }}
        >
          <Plus className="h-4 w-4" />
          Add Topic
        </button>
      </div>

      {(creating || editing) && (
        <div className="rounded-xl border p-6 mb-6" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface-secondary)" }}>
          <h2 className="font-semibold mb-4">{creating ? "Create Topic" : "Edit Topic"}</h2>
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium mb-1">Title</label>
              <input
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border text-sm"
                style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)", color: "var(--color-text-primary)" }}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Description</label>
              <textarea
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                rows={3}
                className="w-full px-3 py-2 rounded-lg border text-sm"
                style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)", color: "var(--color-text-primary)" }}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Code Example</label>
              <textarea
                value={form.codeExample}
                onChange={(e) => setForm({ ...form, codeExample: e.target.value })}
                rows={4}
                className="w-full px-3 py-2 rounded-lg border text-sm font-mono"
                style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)", color: "var(--color-text-primary)" }}
              />
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-sm font-medium mb-1">Category</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border text-sm"
                  style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)", color: "var(--color-text-primary)" }}
                >
                  {categories.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Order</label>
                <input
                  type="number"
                  value={form.order}
                  onChange={(e) => setForm({ ...form, order: parseInt(e.target.value) || 0 })}
                  className="w-full px-3 py-2 rounded-lg border text-sm"
                  style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)", color: "var(--color-text-primary)" }}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Status</label>
                <select
                  value={form.published ? "published" : "draft"}
                  onChange={(e) => setForm({ ...form, published: e.target.value === "published" })}
                  className="w-full px-3 py-2 rounded-lg border text-sm"
                  style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)", color: "var(--color-text-primary)" }}
                >
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                </select>
              </div>
            </div>
            <div className="flex gap-2 pt-2">
              <button
                onClick={creating ? handleCreate : handleUpdate}
                className="px-4 py-1.5 rounded-md text-sm font-medium text-white"
                style={{ backgroundColor: "var(--color-brand-500)" }}
              >
                {creating ? "Create" : "Update"}
              </button>
              <button
                onClick={() => { setCreating(false); setEditing(null); }}
                className="px-4 py-1.5 rounded-md text-sm font-medium"
                style={{ color: "var(--color-text-secondary)" }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="rounded-xl border" style={{ borderColor: "var(--color-border)" }}>
        {topics.map((topic) => (
          <div key={topic.id} className="border-b last:border-b-0" style={{ borderColor: "var(--color-border)" }}>
            <button
              onClick={() => setExpanded(expanded === topic.id ? null : topic.id)}
              className="w-full flex items-center justify-between px-4 py-3 text-left"
            >
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium">{topic.title}</span>
                {!topic.published && (
                  <span className="text-xs px-1.5 py-0.5 rounded" style={{ backgroundColor: "var(--color-surface-tertiary)", color: "var(--color-text-tertiary)" }}>Draft</span>
                )}
                <span className="text-xs" style={{ color: "var(--color-text-tertiary)" }}>{topic.category}</span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={(e) => { e.stopPropagation(); startEdit(topic); }}
                  className="p-1 rounded transition-colors"
                  style={{ color: "var(--color-text-tertiary)" }}
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); handleDelete(topic.id); }}
                  className="p-1 rounded transition-colors"
                  style={{ color: "var(--color-text-tertiary)" }}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
                {expanded === topic.id ? <ChevronUp className="h-4 w-4" style={{ color: "var(--color-text-tertiary)" }} /> : <ChevronDown className="h-4 w-4" style={{ color: "var(--color-text-tertiary)" }} />}
              </div>
            </button>
            {expanded === topic.id && (
              <div className="px-4 pb-3 space-y-2">
                <p className="text-sm" style={{ color: "var(--color-text-secondary)" }}>{topic.description}</p>
                {topic.codeExample && (
                  <pre className="text-xs p-3 rounded overflow-x-auto" style={{ backgroundColor: "var(--color-surface-tertiary)", color: "var(--color-text-primary)" }}>
                    <code>{topic.codeExample}</code>
                  </pre>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
