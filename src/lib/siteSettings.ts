import { prisma } from '@/lib/prisma';

let ready: Promise<void> | undefined;

async function ensure() {
  if (!ready) {
    ready = (async () => {
      await prisma.$executeRawUnsafe(`CREATE TABLE IF NOT EXISTS "SiteSetting" ("key" TEXT PRIMARY KEY, "value" TEXT NOT NULL, "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP)`);
    })();
    ready.catch(() => { ready = undefined; });
  }
  return ready;
}

export async function getSetting(key: string, fallback = ''): Promise<string> {
  try {
    await ensure();
    const rows = (await prisma.$queryRawUnsafe(`SELECT "value" FROM "SiteSetting" WHERE "key" = $1`, key)) as { value: string }[];
    return rows[0]?.value ?? fallback;
  } catch {
    return fallback;
  }
}

export async function setSetting(key: string, value: string): Promise<void> {
  await ensure();
  await prisma.$executeRawUnsafe(
    `INSERT INTO "SiteSetting" ("key","value","updatedAt") VALUES ($1,$2,CURRENT_TIMESTAMP) ON CONFLICT ("key") DO UPDATE SET "value" = EXCLUDED."value", "updatedAt" = CURRENT_TIMESTAMP`,
    key, value
  );
}

export const WP_COURSE_LIVE_KEY = 'wpCourseLive';
export async function isWpCourseLive() {
  return (await getSetting(WP_COURSE_LIVE_KEY, 'false')) === 'true';
}
