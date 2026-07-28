"use client";

import { useState } from "react";
import { Plus, Pencil, Trash2, ChevronDown, ChevronUp, ExternalLink } from "lucide-react";
import { createLink, updateLink, deleteLink } from "@/lib/actions";

interface LinkItem {
  id: string;
  title: string;
  url: string;
  category: string;
  order: number;
  published: boolean;
}

export function LinksAdminClient({ links }: { links: LinkItem[] }) {
  const [editing, setEditing] = useState<LinkItem | null>(null);
  const [creating, setCreating] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  const defaultForm = { title: "", url: "https://", category: "general", order: links.length, published: true };
  const [form, setForm] = useState(defaultForm);

  const handleCreate = async () => {
    await createLink(form);
    setCreating(false);
    setForm(defaultForm);
  };

  const handleUpdate = async () => {
    if (!editing) return;
    await updateLink(editing.id, form);
    setEditing(null);
    setForm(defaultForm);
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure?")) {
      await deleteLink(id);
    }
  };

  const startEdit = (link: LinkItem) => {
    setEditing(link);
    setForm({ title: link.title, url: link.url, category: link.category, order: link.order, published: link.published });
    setCreating(false);
  };

  return (
    <div className="flex-1 p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Links</h1>
        <button onClick={() => { setCreating(true); setEditing(null); setForm({ ...defaultForm, order: links.length }); }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium text-white transition-opacity hover:opacity-90"
          style={{ backgroundColor: "var(--color-brand-500)" }}
        >
          <Plus className="h-4 w-4" /> Add Link
        </button>
      </div>

      {(creating || editing) && (
        <div className="rounded-xl border p-6 mb-6" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface-secondary)" }}>
          <h2 className="font-semibold mb-4">{creating ? "Create Link" : "Edit Link"}</h2>
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium mb-1">Title</label>
              <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full px-3 py-2 rounded-lg border text-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)", color: "var(--color-text-primary)" }} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">URL</label>
              <input value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })} placeholder="https://..." className="w-full px-3 py-2 rounded-lg border text-sm font-mono" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)", color: "var(--color-text-primary)" }} />
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-sm font-medium mb-1">Category</label>
                <input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full px-3 py-2 rounded-lg border text-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)", color: "var(--color-text-primary)" }} />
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
        {links.map((link) => (
          <div key={link.id} className="border-b last:border-b-0" style={{ borderColor: "var(--color-border)" }}>
            <button onClick={() => setExpanded(expanded === link.id ? null : link.id)} className="w-full flex items-center justify-between px-4 py-3 text-left">
              <div className="flex items-center gap-3">
                <ExternalLink className="h-4 w-4" style={{ color: "var(--color-text-tertiary)" }} />
                <span className="text-sm font-medium">{link.title}</span>
                <span className="text-xs font-mono" style={{ color: "var(--color-text-tertiary)" }}>{link.url.substring(0, 40)}</span>
                {!link.published && <span className="text-xs px-1.5 py-0.5 rounded" style={{ backgroundColor: "var(--color-surface-tertiary)", color: "var(--color-text-tertiary)" }}>Draft</span>}
              </div>
              <div className="flex items-center gap-1">
                <button onClick={(e) => { e.stopPropagation(); startEdit(link); }} className="p-1 rounded" style={{ color: "var(--color-text-tertiary)" }}><Pencil className="h-3.5 w-3.5" /></button>
                <button onClick={(e) => { e.stopPropagation(); handleDelete(link.id); }} className="p-1 rounded" style={{ color: "var(--color-text-tertiary)" }}><Trash2 className="h-3.5 w-3.5" /></button>
                {expanded === link.id ? <ChevronUp className="h-4 w-4" style={{ color: "var(--color-text-tertiary)" }} /> : <ChevronDown className="h-4 w-4" style={{ color: "var(--color-text-tertiary)" }} />}
              </div>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
