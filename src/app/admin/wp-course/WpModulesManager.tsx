"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowUp, ArrowDown, Eye, EyeOff, Trash2, Pencil, Plus, Loader2 } from "lucide-react";
import { ICON_KEYS } from "@/lib/wpCourseIcons";

type Mod = { id: string; n: number; title: string; icon: string; summary: string; topics: string[]; tools: string[]; published: boolean };
type Draft = { title: string; icon: string; summary: string; topics: string; tools: string };
const empty: Draft = { title: "", icon: "BookOpen", summary: "", topics: "", tools: "" };
const field = "w-full rounded-lg border bg-transparent px-3 py-2 text-sm";

export function WpModulesManager() {
  const [mods, setMods] = useState<Mod[] | null>(null);
  const [editing, setEditing] = useState<string | "new" | null>(null);
  const [draft, setDraft] = useState<Draft>(empty);
  const [error, setError] = useState("");
  const [live, setLive] = useState<boolean | null>(null);

  const load = useCallback(async () => {
    const res = await fetch("/api/admin/wp-modules");
    if (!res.ok) return setError("Could not load modules");
    setMods((await res.json()).modules);
  }, []);
  useEffect(() => { load(); }, [load]);
  useEffect(() => { fetch("/api/admin/wp-course-live").then((r) => r.json()).then((d) => setLive(!!d.live)).catch(() => setLive(false)); }, []);

  async function toggleLive() {
    const next = !live;
    if (next && !confirm("Make the WordPress Outline page visible to all students?")) return;
    setLive(next);
    const res = await fetch("/api/admin/wp-course-live", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ live: next }) });
    if (!res.ok) { setLive(!next); setError("Could not change visibility"); }
  }

  const payload = (d: Draft) => ({
    title: d.title, icon: d.icon, summary: d.summary,
    topics: d.topics.split("\n"), tools: d.tools.split(","),
  });

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const isNew = editing === "new";
    const res = await fetch(isNew ? "/api/admin/wp-modules" : `/api/admin/wp-modules/${editing}`, {
      method: isNew ? "POST" : "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload(draft)),
    });
    if (!res.ok) return setError((await res.json().catch(() => ({}))).error || "Failed to save");
    setEditing(null); load();
  }

  async function patch(id: string, body: object) {
    await fetch(`/api/admin/wp-modules/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    load();
  }
  async function remove(m: Mod) {
    if (!confirm(`Delete module "${m.title}"?`)) return;
    await fetch(`/api/admin/wp-modules/${m.id}`, { method: "DELETE" });
    load();
  }

  if (!mods) return <div className="flex items-center gap-2 text-sm"><Loader2 className="h-4 w-4 animate-spin" /> Loading…</div>;

  const form = (
    <form onSubmit={save} className="surface-card p-4 space-y-3">
      <div className="grid gap-3 sm:grid-cols-[1fr_180px]">
        <input className={field} style={{ borderColor: "var(--color-border)" }} placeholder="Module title" value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} required />
        <select className={field} style={{ borderColor: "var(--color-border)" }} value={draft.icon} onChange={(e) => setDraft({ ...draft, icon: e.target.value })}>
          {ICON_KEYS.map((k) => <option key={k}>{k}</option>)}
        </select>
      </div>
      <textarea className={field} style={{ borderColor: "var(--color-border)" }} rows={2} placeholder="Short summary" value={draft.summary} onChange={(e) => setDraft({ ...draft, summary: e.target.value })} />
      <textarea className={field} style={{ borderColor: "var(--color-border)" }} rows={5} placeholder="Topics — one per line" value={draft.topics} onChange={(e) => setDraft({ ...draft, topics: e.target.value })} />
      <input className={field} style={{ borderColor: "var(--color-border)" }} placeholder="Tools — comma separated (Elementor, Figma)" value={draft.tools} onChange={(e) => setDraft({ ...draft, tools: e.target.value })} />
      <div className="flex gap-2">
        <button className="rounded-lg px-4 py-2 text-sm font-semibold text-white" style={{ backgroundColor: "var(--color-brand-500)" }}>Save</button>
        <button type="button" onClick={() => setEditing(null)} className="rounded-lg border px-4 py-2 text-sm" style={{ borderColor: "var(--color-border)" }}>Cancel</button>
      </div>
    </form>
  );

  return (
    <div className="space-y-3">
      <div className="surface-card flex flex-wrap items-center justify-between gap-3 p-4">
        <div>
          <div className="text-sm font-bold">Show on the site</div>
          <div className="text-xs" style={{ color: "var(--color-text-secondary)" }}>
            {live ? "Live — students can open /wordpress-course." : "Draft — only you (as admin) can preview /wordpress-course."}
          </div>
        </div>
        <button
          onClick={toggleLive}
          disabled={live === null}
          role="switch"
          aria-checked={!!live}
          className="relative h-7 w-12 rounded-full transition-colors disabled:opacity-50"
          style={{ backgroundColor: live ? "var(--color-accent-500)" : "var(--color-border-strong, #cbd5e1)" }}
        >
          <span className="absolute top-0.5 h-6 w-6 rounded-full bg-white shadow-sm transition-all" style={{ left: live ? "1.4rem" : "0.125rem" }} />
        </button>
      </div>
      {error && <div className="rounded-lg border px-3 py-2 text-sm" style={{ borderColor: "#f87171", color: "#dc2626" }}>{error}</div>}
      {editing === "new" ? form : (
        <button onClick={() => { setDraft(empty); setEditing("new"); }} className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-white" style={{ backgroundColor: "var(--color-brand-500)" }}>
          <Plus className="h-4 w-4" /> New module
        </button>
      )}
      {mods.map((m, i) => editing === m.id ? <div key={m.id}>{form}</div> : (
        <div key={m.id} className="surface-card p-4 flex items-start gap-3">
          <span className="font-mono text-xs font-bold mt-1" style={{ color: "var(--color-text-tertiary)" }}>{String(m.n).padStart(2, "0")}</span>
          <div className="flex-1 min-w-0">
            <div className="font-bold">{m.title} {!m.published && <span className="ml-1 rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800">Hidden</span>}</div>
            <div className="text-xs mt-0.5" style={{ color: "var(--color-text-secondary)" }}>{m.topics.length} topics · {m.tools.join(", ") || "no tools"}</div>
          </div>
          <div className="flex items-center gap-0.5">
            <button disabled={i === 0} onClick={() => patch(m.id, { move: "up" })} className="rounded p-1.5 hover:bg-black/5 disabled:opacity-30" title="Move up"><ArrowUp className="h-4 w-4" /></button>
            <button disabled={i === mods.length - 1} onClick={() => patch(m.id, { move: "down" })} className="rounded p-1.5 hover:bg-black/5 disabled:opacity-30" title="Move down"><ArrowDown className="h-4 w-4" /></button>
            <button onClick={() => { setDraft({ title: m.title, icon: m.icon, summary: m.summary, topics: m.topics.join("\n"), tools: m.tools.join(", ") }); setEditing(m.id); }} className="rounded p-1.5 hover:bg-black/5" title="Edit"><Pencil className="h-4 w-4" /></button>
            <button onClick={() => patch(m.id, { published: !m.published })} className="rounded p-1.5 hover:bg-black/5" title={m.published ? "Hide" : "Show"}>{m.published ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}</button>
            <button onClick={() => remove(m)} className="rounded p-1.5 text-red-600 hover:bg-red-50" title="Delete"><Trash2 className="h-4 w-4" /></button>
          </div>
        </div>
      ))}
    </div>
  );
}
