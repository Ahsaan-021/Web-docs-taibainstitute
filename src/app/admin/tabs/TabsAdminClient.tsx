"use client";

import { useState } from "react";
import { Plus, Pencil, Trash2, ChevronDown, ChevronUp } from "lucide-react";
import { createNavTab, updateNavTab, deleteNavTab } from "@/lib/actions";

interface NavTab {
  id: string;
  label: string;
  href: string;
  icon: string;
  order: number;
  published: boolean;
}

export function TabsAdminClient({ tabs }: { tabs: NavTab[] }) {
  const [editing, setEditing] = useState<NavTab | null>(null);
  const [creating, setCreating] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  const defaultForm = { label: "", href: "/", icon: "BookOpen", order: tabs.length, published: true };
  const [form, setForm] = useState(defaultForm);

  const handleCreate = async () => {
    await createNavTab(form);
    setCreating(false);
    setForm(defaultForm);
  };

  const handleUpdate = async () => {
    if (!editing) return;
    await updateNavTab(editing.id, form);
    setEditing(null);
    setForm(defaultForm);
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure?")) {
      await deleteNavTab(id);
    }
  };

  const startEdit = (tab: NavTab) => {
    setEditing(tab);
    setForm({ label: tab.label, href: tab.href, icon: tab.icon, order: tab.order, published: tab.published });
    setCreating(false);
  };

  return (
    <div className="flex-1 p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Navigation Tabs</h1>
        <button
          onClick={() => { setCreating(true); setEditing(null); setForm({ ...defaultForm, order: tabs.length }); }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium text-white transition-opacity hover:opacity-90"
          style={{ backgroundColor: "var(--color-brand-500)" }}
        >
          <Plus className="h-4 w-4" />
          Add Tab
        </button>
      </div>

      {(creating || editing) && (
        <div className="rounded-xl border p-6 mb-6" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface-secondary)" }}>
          <h2 className="font-semibold mb-4">{creating ? "Create Tab" : "Edit Tab"}</h2>
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium mb-1">Label</label>
              <input value={form.label} onChange={(e) => setForm({ ...form, label: e.target.value })} className="w-full px-3 py-2 rounded-lg border text-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)", color: "var(--color-text-primary)" }} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Href (link path, e.g. /html)</label>
              <input value={form.href} onChange={(e) => setForm({ ...form, href: e.target.value })} placeholder="/html" className="w-full px-3 py-2 rounded-lg border text-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)", color: "var(--color-text-primary)" }} />
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-sm font-medium mb-1">Icon</label>
                <select value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })} className="w-full px-3 py-2 rounded-lg border text-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)", color: "var(--color-text-primary)" }}>
                  <option value="BookOpen">BookOpen</option>
                  <option value="Code2">Code2</option>
                  <option value="Palette">Palette</option>
                  <option value="Globe">Globe</option>
                  <option value="Image">Image</option>
                  <option value="Link">Link</option>
                  <option value="Zap">Zap</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Order</label>
                <input type="number" value={form.order} onChange={(e) => setForm({ ...form, order: parseInt(e.target.value) || 0 })} className="w-full px-3 py-2 rounded-lg border text-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)", color: "var(--color-text-primary)" }} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Status</label>
                <select value={form.published ? "published" : "draft"} onChange={(e) => setForm({ ...form, published: e.target.value === "published" })} className="w-full px-3 py-2 rounded-lg border text-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)", color: "var(--color-text-primary)" }}>
                  <option value="published">Visible (Show on site)</option>
                  <option value="draft">Hide from frontend</option>
                </select>
              </div>
            </div>
            <div className="flex gap-2 pt-2">
              <button onClick={creating ? handleCreate : handleUpdate} className="px-4 py-1.5 rounded-md text-sm font-medium text-white" style={{ backgroundColor: "var(--color-brand-500)" }}>
                {creating ? "Create" : "Update"}
              </button>
              <button onClick={() => { setCreating(false); setEditing(null); }} className="px-4 py-1.5 rounded-md text-sm font-medium" style={{ color: "var(--color-text-secondary)" }}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      <div className="rounded-xl border" style={{ borderColor: "var(--color-border)" }}>
        {tabs.map((tab) => (
          <div key={tab.id} className="border-b last:border-b-0" style={{ borderColor: "var(--color-border)" }}>
            <button onClick={() => setExpanded(expanded === tab.id ? null : tab.id)} className="w-full flex items-center justify-between px-4 py-3 text-left">
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium">{tab.label}</span>
                <span className="text-xs" style={{ color: "var(--color-text-tertiary)" }}>{tab.href}</span>
                {!tab.published && <span className="text-xs px-1.5 py-0.5 rounded" style={{ backgroundColor: "var(--color-surface-tertiary)", color: "var(--color-text-tertiary)" }}>Draft</span>}
              </div>
              <div className="flex items-center gap-1">
                <button onClick={(e) => { e.stopPropagation(); startEdit(tab); }} className="p-1 rounded" style={{ color: "var(--color-text-tertiary)" }}><Pencil className="h-3.5 w-3.5" /></button>
                <button onClick={(e) => { e.stopPropagation(); handleDelete(tab.id); }} className="p-1 rounded" style={{ color: "var(--color-text-tertiary)" }}><Trash2 className="h-3.5 w-3.5" /></button>
                {expanded === tab.id ? <ChevronUp className="h-4 w-4" style={{ color: "var(--color-text-tertiary)" }} /> : <ChevronDown className="h-4 w-4" style={{ color: "var(--color-text-tertiary)" }} />}
              </div>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
