import { prisma } from '@/lib/prisma';
import decks from '@/data/decks.json';

type Deck = { pages: { n: number; src: string; text: string }[] };
const DECKS = decks as unknown as Record<string, Deck>;

const SEED = [
  { slug: 'html', title: 'HTML', subtitle: 'Website Designing Course · Class Notes', accent: '#f5a623', order: 1 },
  { slug: 'css', title: 'CSS', subtitle: 'Website Designing Course · Class Notes', accent: '#7d9dff', order: 2 },
];

let ready: Promise<void> | undefined;

// Creates the Book/BookPage tables on first use and seeds the two original decks
// (HTML, CSS) from src/data/decks.json when the table is empty. Never re-seeds
// afterwards, so admin edits are kept.
export async function ensureBookTables(): Promise<void> {
  if (!ready) {
    ready = (async () => {
      await prisma.$executeRawUnsafe(
        `CREATE TABLE IF NOT EXISTS "Book" ("id" TEXT PRIMARY KEY, "slug" TEXT UNIQUE NOT NULL, "title" TEXT NOT NULL, "subtitle" TEXT NOT NULL DEFAULT '', "accent" TEXT NOT NULL DEFAULT '#5a5ee8', "published" BOOLEAN NOT NULL DEFAULT true, "order" INTEGER NOT NULL DEFAULT 0, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP)`
      );
      await prisma.$executeRawUnsafe(
        `CREATE TABLE IF NOT EXISTS "BookPage" ("id" TEXT PRIMARY KEY, "bookId" TEXT NOT NULL REFERENCES "Book"("id") ON DELETE CASCADE, "n" INTEGER NOT NULL, "src" TEXT NOT NULL, "text" TEXT NOT NULL DEFAULT '')`
      );
      await prisma.$executeRawUnsafe(`CREATE INDEX IF NOT EXISTS "BookPage_bookId_n_idx" ON "BookPage"("bookId", "n")`);

      const count = await prisma.book.count();
      if (count === 0) {
        for (const s of SEED) {
          const deck = DECKS[s.slug];
          if (!deck) continue;
          await prisma.book.create({
            data: { ...s, pages: { create: deck.pages.map((p) => ({ n: p.n, src: p.src, text: p.text })) } },
          });
        }
      }
    })();
    ready.catch(() => {
      ready = undefined;
    });
  }
  return ready;
}
