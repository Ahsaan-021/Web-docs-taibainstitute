"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowUp, ArrowDown, Trash2, Upload, Link2, Loader2, ExternalLink } from "lucide-react";

type Page = { id: string; n: number; src: string; text: string };
type Book = { id: string; slug: string; title: string; subtitle: string; pages: Page[] };

export function BookPagesManager({ bookId }: { bookId: string }) {
  const [book, setBook] = useState<Book | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [url, setUrl] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);
  const timers = useRef<Record<string, ReturnType<typeof setTimeout>>>({});

  const load = useCallback(async () => {
    const res = await fetch(`/api/admin/books/${bookId}`);
    if (!res.ok) return setError("Book not found");
    setBook((await res.json()).book);
  }, [bookId]);
  useEffect(() => { load(); }, [load]);

  async function upload(files: FileList | null) {
    if (!files || files.length === 0) return;
    setBusy(true); setError("");
    for (const file of Array.from(files)) {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch(`/api/admin/books/${bookId}/pages`, { method: "POST", body: fd });
      if (!res.ok) { setError((await res.json().catch(() => ({}))).error || `Upload failed: ${file.name}`); break; }
    }
    if (fileRef.current) fileRef.current.value = "";
    setBusy(false); load();
  }

  async function addUrl(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setError("");
    const res = await fetch(`/api/admin/books/${bookId}/pages`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ src: url }) });
    if (!res.ok) setError((await res.json().catch(() => ({}))).error || "Failed");
    else setUrl("");
    setBusy(false); load();
  }

  async function move(p: Page, dir: "up" | "down") {
    await fetch(`/api/admin/books/${bookId}/pages/${p.id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ move: dir }) });
    load();
  }

  async function remove(p: Page) {
    if (!confirm(`Delete page ${p.n}?`)) return;
    await fetch(`/api/admin/books/${bookId}/pages/${p.id}`, { method: "DELETE" });
    load();
  }

  function saveText(p: Page, text: string) {
    setBook((b) => b && { ...b, pages: b.pages.map((x) => (x.id === p.id ? { ...x, text } : x)) });
    clearTimeout(timers.current[p.id]);
    timers.current[p.id] = setTimeout(() => {
      fetch(`/api/admin/books/${bookId}/pages/${p.id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text }) });
    }, 600);
  }

  if (!book) return <div className="flex items-center gap-2 text-sm">{error ? error : <><Loader2 className="h-4 w-4 animate-spin" /> Loading…</>}</div>;

  return (
    <div>
      <Link href="/admin/books" className="mb-3 inline-flex items-center gap-1.5 text-sm" style={{ color: "var(--color-text-secondary)" }}>
        <ArrowLeft className="h-4 w-4" /> All books
      </Link>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">{book.title} — pages</h1>
          <p className="text-sm" style={{ color: "var(--color-text-secondary)" }}>{book.pages.length} pages · each page is an image (slide) with optional alt text.</p>
        </div>
        <Link href={`/docs/${book.slug}`} target="_blank" className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-semibold" style={{ borderColor: "var(--color-border)", color: "var(--color-link)" }}>
          View live <ExternalLink className="h-3.5 w-3.5" />
        </Link>
      </div>

      {error && <div className="mb-4 rounded-lg border px-3 py-2 text-sm" style={{ borderColor: "#f87171", color: "#dc2626" }}>{error}</div>}

      <div className="surface-card mb-6 grid gap-4 p-4 md:grid-cols-2">
        <div>
          <div className="mb-2 text-sm font-semibold">Upload page images (added at the end)</div>
          <input ref={fileRef} type="file" accept="image/*" multiple disabled={busy} onChange={(e) => upload(e.target.files)} className="block w-full text-sm" />
          <p className="mt-1 text-xs" style={{ color: "var(--color-text-tertiary)" }}>Max 3.5 MB each. 16:9 images look best.</p>
        </div>
        <form onSubmit={addUrl}>
          <div className="mb-2 text-sm font-semibold">…or add by image URL</div>
          <div className="flex gap-2">
            <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://… or /docs/html/001.webp" className="w-full rounded-lg border bg-transparent px-3 py-2 text-sm" style={{ borderColor: "var(--color-border)" }} required />
            <button disabled={busy} className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-white" style={{ backgroundColor: "var(--color-brand-500)" }}>
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Link2 className="h-4 w-4" />} Add
            </button>
          </div>
        </form>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {book.pages.map((p, i) => (
          <div key={p.id} className="surface-card overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.src} alt={`Page ${p.n}`} loading="lazy" className="aspect-video w-full bg-[#0b1729] object-cover" />
            <div className="space-y-2 p-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold">Page {p.n}</span>
                <div className="flex gap-1">
                  <button disabled={i === 0} onClick={() => move(p, "up")} className="rounded p-1.5 hover:bg-black/5 disabled:opacity-30" title="Move earlier"><ArrowUp className="h-4 w-4" /></button>
                  <button disabled={i === book.pages.length - 1} onClick={() => move(p, "down")} className="rounded p-1.5 hover:bg-black/5 disabled:opacity-30" title="Move later"><ArrowDown className="h-4 w-4" /></button>
                  <button onClick={() => remove(p)} className="rounded p-1.5 text-red-600 hover:bg-red-50" title="Delete page"><Trash2 className="h-4 w-4" /></button>
                </div>
              </div>
              <textarea
                value={p.text}
                onChange={(e) => saveText(p, e.target.value)}
                rows={2}
                placeholder="Alt text / page title (also used by the AI tutor)"
                className="w-full resize-none rounded-lg border bg-transparent px-2.5 py-1.5 text-xs"
                style={{ borderColor: "var(--color-border)" }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
