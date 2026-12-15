import { prisma } from '@/lib/prisma';
import seed from '@/data/wpModules.json';

export type WpModuleData = { id: string; n: number; title: string; icon: string; summary: string; topics: string[]; tools: string[]; published: boolean };

let ready: Promise<void> | undefined;

export async function ensureWpTable(): Promise<void> {
  if (!ready) {
    ready = (async () => {
      await prisma.$executeRawUnsafe(
        `CREATE TABLE IF NOT EXISTS "WpModule" ("id" TEXT PRIMARY KEY, "n" INTEGER NOT NULL, "title" TEXT NOT NULL, "icon" TEXT NOT NULL DEFAULT 'BookOpen', "summary" TEXT NOT NULL DEFAULT '', "topics" TEXT NOT NULL DEFAULT '[]', "tools" TEXT NOT NULL DEFAULT '[]', "published" BOOLEAN NOT NULL DEFAULT true, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP)`
      );
      if ((await prisma.wpModule.count()) === 0) {
        for (const m of seed as any[]) {
          await prisma.wpModule.create({ data: { n: m.n, title: m.title, icon: m.icon, summary: m.summary, topics: JSON.stringify(m.topics), tools: JSON.stringify(m.tools) } });
        }
      }
    })();
    ready.catch(() => { ready = undefined; });
  }
  return ready;
}

function parse(arr: string): string[] {
  try { const v = JSON.parse(arr); return Array.isArray(v) ? v.map(String) : []; } catch { return []; }
}

function map(r: any): WpModuleData {
  return { id: r.id, n: r.n, title: r.title, icon: r.icon, summary: r.summary, topics: parse(r.topics), tools: parse(r.tools), published: r.published };
}

export async function getWpModules(opts: { includeHidden?: boolean } = {}): Promise<WpModuleData[]> {
  try {
    await ensureWpTable();
    const rows = await prisma.wpModule.findMany({ where: opts.includeHidden ? {} : { published: true }, orderBy: { n: 'asc' } });
    return rows.map(map);
  } catch (e) {
    console.error('getWpModules failed, using bundled modules', e);
    return (seed as any[]).map((m) => ({ id: `seed-${m.n}`, ...m }));
  }
}
