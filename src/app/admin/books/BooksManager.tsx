"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { Plus, Eye, EyeOff, Trash2, Pencil, Check, X, Loader2 } from "lucide-react";

type Book = { id: string; slug: string; title: string; subtitle: string; accent: string; published: boolean; order: number; _count: { pages: number } };

const card = "surface-card p-4";
const input = "w-full rounded-lg border px-3 py-2 text-sm bg-transparent";

export function BooksManager() {
  const [books, setBooks] = useState<Book[] | null>(null);
  const [error, setError] = useState("");
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState({ title: "", subtitle: "", accent: "#5a5ee8" });
  const [editId, setEditId] = useState<string | null>(null);
  const [edit, setEdit] = useState({ title: "", subtitle: "", accent: "#5a5ee8" });

  const load = useCallback(async () => {
    const res = await fetch("/api/admin/books");
    if (!res.ok) return setError("Could not load books");
    setBooks((await res.json()).books);
  }, []);
  useEffect(() => { load(); }, [load]);

  async function create(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/admin/books", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    const data = await res.json();
    if (!res.ok) return setError(data.error || "Failed");
    setForm({ title: "", subtitle: "", accent: "#5a5ee8" });
    setCreating(false);
    load();
  }

  async function patch(id: string, body: object) {
    await fetch(`/api/admin/books/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    load();
  }

  async function remove(b: Book) {
    if (!confirm(`Delete "${b.title}" and all ${b._count.pages} pages? This cannot be undone.`)) return;
    await fetch(`/api/admin/books/${b.id}`, { method: "DELETE" });
    load();
  }

  if (!books) return <div className="flex items-center gap-2 text-sm" style={{ color: "var(--color-text-secondary)" }}><Loader2 className="h-4 w-4 animate-spin" /> Loading…</div>;

  return (
    <div className="space-y-4">
      {error && <div className="rounded-lg border px-3 py-2 text-sm" style={{ borderColor: "#f87171", color: "#dc2626" }}>{error}</div>}

      {creating ? (
        <form onSubmit={create} className={`${card} grid gap-3 sm:grid-cols-[1fr_1fr_auto_auto]`}>
          <input className={input} style={{ borderColor: "var(--color-border)" }} placeholder="Title (e.g. JavaScript)" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          <input className={input} style={{ borderColor: "var(--color-border)" }} placeholder="Subtitle" value={form.subtitle} onChange={(e) => setForm({ ...form, subtitle: e.target.value })} />
          <input type="color" value={form.accent} onChange={(e) => setForm({ ...form, accent: e.target.value })} className="h-10 w-12 rounded-lg border" style={{ borderColor: "var(--color-border)" }} aria-label="Accent color" />
          <div className="flex gap-2">
            <button className="rounded-lg px-4 py-2 text-sm font-semibold text-white" style={{ backgroundColor: "var(--color-brand-500)" }}>Create</button>
            <button type="button" onClick={() => setCreating(false)} className="rounded-lg border px-3 py-2 text-sm" style={{ borderColor: "var(--color-border)" }}>Cancel</button>
          </div>
        </form>
      ) : (
        <button onClick={() => setCreating(true)} className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-white" style={{ backgroundColor: "var(--color-brand-500)" }}>
          <Plus className="h-4 w-4" /> New book
        </button>
      )}

      {books.map((b) => (
        <div key={b.id} className={`${card} flex flex-wrap items-center gap-3`}>
          <span className="h-10 w-1.5 rounded-full" style={{ backgroundColor: b.accent }} />
          {editId === b.id ? (
            <div className="flex-1 min-w-[240px] grid gap-2 sm:grid-cols-[1fr_1fr_auto]">
              <input className={input} style={{ borderColor: "var(--color-border)" }} value={edit.title} onChange={(e) => setEdit({ ...edit, title: e.target.value })} />
              <input className={input} style={{ borderColor: "var(--color-border)" }} value={edit.subtitle} onChange={(e) => setEdit({ ...edit, subtitle: e.target.value })} />
              <input type="color" value={edit.accent} onChange={(e) => setEdit({ ...edit, accent: e.target.value })} className="h-10 w-12 rounded-lg border" style={{ borderColor: "var(--color-border)" }} aria-label="Accent color" />
            </div>
          ) : (
            <div className="flex-1 min-w-[200px]">
              <div className="font-bold">{b.title} <span className="text-xs font-normal" style={{ color: "var(--color-text-tertiary)" }}>/docs/{b.slug}</span></div>
              <div className="text-xs" style={{ color: "var(--color-text-secondary)" }}>{b.subtitle || "No subtitle"} · {b._count.pages} pages · {b.published ? "Published" : "Hidden"}</div>
            </div>
          )}

          <div className="flex items-center gap-1.5">
            {editId === b.id ? (
              <>
                <button onClick={() => { patch(b.id, edit); setEditId(null); }} className="rounded-lg p-2 hover:bg-black/5" title="Save"><Check className="h-4 w-4" /></button>
                <button onClick={() => setEditId(null)} className="rounded-lg p-2 hover:bg-black/5" title="Cancel"><X className="h-4 w-4" /></button>
              </>
            ) : (
              <>
                <Link href={`/admin/books/${b.id}`} className="rounded-lg border px-3 py-1.5 text-sm font-semibold" style={{ borderColor: "var(--color-border)", color: "var(--color-link)" }}>Manage pages</Link>
                <button onClick={() => { setEditId(b.id); setEdit({ title: b.title, subtitle: b.subtitle, accent: b.accent }); }} className="rounded-lg p-2 hover:bg-black/5" title="Edit details"><Pencil className="h-4 w-4" /></button>
                <button onClick={() => patch(b.id, { published: !b.published })} className="rounded-lg p-2 hover:bg-black/5" title={b.published ? "Hide" : "Publish"}>{b.published ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}</button>
                <button onClick={() => remove(b)} className="rounded-lg p-2 hover:bg-red-50 text-red-600" title="Delete"><Trash2 className="h-4 w-4" /></button>
              </>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
