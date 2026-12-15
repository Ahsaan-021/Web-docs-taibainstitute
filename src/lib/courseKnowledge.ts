import { prisma } from '@/lib/prisma';
import { getPublishedBooks } from '@/lib/books';
import { getWpModules } from '@/lib/wpCourse';

export type KnowledgeEntry = { kind: string; title: string; href: string; body: string };

let cache: { at: number; entries: KnowledgeEntry[] } | null = null;
const TTL = 5 * 60 * 1000;

async function safe<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  try { return await fn(); } catch { return fallback; }
}

/** Everything the tutor may use, read live from the database (so dashboard edits show up within minutes). */
export async function loadKnowledge(): Promise<KnowledgeEntry[]> {
  if (cache && Date.now() - cache.at < TTL) return cache.entries;

  const [html, css, wp, tw, books, wpMods] = await Promise.all([
    safe(() => prisma.htmlTag.findMany({ where: { published: true }, orderBy: { order: 'asc' } }), [] as any[]),
    safe(() => prisma.cssTopic.findMany({ where: { published: true }, orderBy: { order: 'asc' } }), [] as any[]),
    safe(() => prisma.wordPressTopic.findMany({ where: { published: true }, orderBy: { order: 'asc' } }), [] as any[]),
    safe(() => prisma.tailwindTopic.findMany({ where: { published: true }, orderBy: { order: 'asc' } }), [] as any[]),
    safe(() => getPublishedBooks(), [] as Awaited<ReturnType<typeof getPublishedBooks>>),
    safe(() => getWpModules(), [] as Awaited<ReturnType<typeof getWpModules>>),
  ]);

  const entries: KnowledgeEntry[] = [];
  for (const t of html) entries.push({ kind: 'HTML', title: t.name, href: '/html', body: `${t.description}${t.codeExample ? `\nExample:\n${t.codeExample}` : ''}` });
  for (const t of css) entries.push({ kind: 'CSS', title: t.title, href: '/css', body: `${t.description}${t.codeExample ? `\nExample:\n${t.codeExample}` : ''}` });
  for (const t of tw) entries.push({ kind: 'Tailwind', title: t.title, href: '/tailwind', body: `${t.description}${t.codeExample ? `\nExample:\n${t.codeExample}` : ''}` });
  for (const t of wp) entries.push({ kind: 'WordPress', title: t.title, href: '/wordpress', body: `${t.description}${t.week ? ` (Week ${t.week})` : ''}` });
  for (const m of wpMods) entries.push({ kind: 'WordPress course', title: `Module ${m.n}: ${m.title}`, href: '/wordpress-course', body: `${m.summary}\nTopics: ${m.topics.join('; ')}\nTools: ${m.tools.join(', ')}` });
  for (const b of books) {
    for (const p of b.pages) {
      if (p.text && p.text.trim()) entries.push({ kind: `${b.title} book`, title: `${b.title} book, page ${p.n}`, href: `/docs/${b.slug}?page=${p.n}`, body: p.text });
    }
  }

  cache = { at: Date.now(), entries };
  return entries;
}

export function invalidateKnowledge() { cache = null; }

const STOP = new Set(['the','a','an','is','are','what','how','to','of','in','on','for','and','or','kya','hai','hain','ka','ki','ke','se','me','mein','ko','kaise','kese','btao','batao','bataen','samjhao','mujhe','mjhe','tag','css','html','use','karte','karta','krna','karna']);

function tokens(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9\s#.-]/g, ' ').split(/\s+/).filter((w) => w.length > 1 && !STOP.has(w));
}

/** Simple keyword retrieval: score titles higher than bodies, return the best few. */
export function retrieve(entries: KnowledgeEntry[], query: string, limit = 6): KnowledgeEntry[] {
  const q = tokens(query);
  if (q.length === 0) return [];
  const scored = entries
    .map((e) => {
      const title = e.title.toLowerCase();
      const body = e.body.toLowerCase();
      let score = 0;
      for (const w of q) {
        if (title.includes(w)) score += 5;
        if (body.includes(w)) score += 1;
      }
      return { e, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
  return scored.map((x) => x.e);
}

export function outline(entries: KnowledgeEntry[]): string {
  const byKind = new Map<string, string[]>();
  for (const e of entries) {
    if (e.kind.endsWith('book')) continue;
    byKind.set(e.kind, [...(byKind.get(e.kind) ?? []), e.title]);
  }
  return [...byKind.entries()].map(([k, v]) => `${k} topics on the site: ${v.join(', ')}`).join('\n');
}
