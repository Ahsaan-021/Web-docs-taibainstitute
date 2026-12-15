import { prisma } from '@/lib/prisma';
import { ensureBookTables } from '@/lib/ensureBookTables';
import decks from '@/data/decks.json';

export type BookMeta = { id: string; slug: string; title: string; subtitle: string; accent: string; published: boolean; order: number; count: number };
export type BookPageData = { n: number; src: string; text: string };
export type BookFull = BookMeta & { pages: BookPageData[] };

const FALLBACK_META: Record<string, { title: string; subtitle: string; accent: string }> = {
  html: { title: 'HTML', subtitle: 'Website Designing Course · Class Notes', accent: '#f5a623' },
  css: { title: 'CSS', subtitle: 'Website Designing Course · Class Notes', accent: '#7d9dff' },
};
const FALLBACK = decks as unknown as Record<string, { pages: BookPageData[] }>;

function fallbackBooks(): BookFull[] {
  return Object.keys(FALLBACK_META).map((slug, i) => ({
    id: slug, slug, ...FALLBACK_META[slug], published: true, order: i + 1,
    count: FALLBACK[slug].pages.length, pages: FALLBACK[slug].pages,
  }));
}

/** Published books for the public site (falls back to bundled decks if the DB is unavailable). */
export async function getPublishedBooks(): Promise<BookFull[]> {
  try {
    await ensureBookTables();
    const rows = await prisma.book.findMany({
      where: { published: true },
      orderBy: { order: 'asc' },
      include: { pages: { orderBy: { n: 'asc' } } },
    });
    return rows.map((b: any) => ({
      id: b.id, slug: b.slug, title: b.title, subtitle: b.subtitle, accent: b.accent,
      published: b.published, order: b.order, count: b.pages.length,
      pages: b.pages.map((p: any) => ({ n: p.n, src: p.src, text: p.text })),
    }));
  } catch (e) {
    console.error('getPublishedBooks failed, using bundled decks', e);
    return fallbackBooks();
  }
}

export async function getPublishedBook(slug: string): Promise<BookFull | null> {
  const all = await getPublishedBooks();
  return all.find((b) => b.slug === slug) ?? null;
}
