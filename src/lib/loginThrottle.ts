import { prisma } from '@/lib/prisma';

const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000;

// In-memory fallback (per serverless instance) used if the shared table is unavailable.
const memory = new Map<string, { count: number; resetAt: number }>();
let tableReady: Promise<void> | null = null;

function ensureTable() {
  if (!tableReady) {
    tableReady = prisma
      .$executeRawUnsafe(
        `CREATE TABLE IF NOT EXISTS "LoginAttempt" ("key" TEXT PRIMARY KEY, "count" INTEGER NOT NULL DEFAULT 0, "resetAt" TIMESTAMP(3) NOT NULL)`
      )
      .then(() => undefined)
      .catch((e: unknown) => {
        tableReady = null;
        throw e;
      });
  }
  return tableReady;
}

/** Returns true when this key is currently locked out. Shared across serverless instances via the DB. */
export async function isLocked(key: string): Promise<boolean> {
  try {
    await ensureTable();
    const rows = (await prisma.$queryRawUnsafe(
      `SELECT "count", "resetAt" FROM "LoginAttempt" WHERE "key" = $1`,
      key
    )) as Array<{ count: number; resetAt: Date }>;
    const row = rows[0];
    return !!row && new Date(row.resetAt).getTime() > Date.now() && Number(row.count) >= MAX_ATTEMPTS;
  } catch {
    const m = memory.get(key);
    return !!m && m.resetAt > Date.now() && m.count >= MAX_ATTEMPTS;
  }
}

export async function recordFailure(key: string): Promise<void> {
  try {
    await ensureTable();
    const resetAt = new Date(Date.now() + WINDOW_MS);
    await prisma.$executeRawUnsafe(
      `INSERT INTO "LoginAttempt" ("key","count","resetAt") VALUES ($1,1,$2)
       ON CONFLICT ("key") DO UPDATE SET
         "count" = CASE WHEN "LoginAttempt"."resetAt" < NOW() THEN 1 ELSE "LoginAttempt"."count" + 1 END,
         "resetAt" = CASE WHEN "LoginAttempt"."resetAt" < NOW() THEN $2 ELSE "LoginAttempt"."resetAt" END`,
      key,
      resetAt
    );
  } catch {
    const now = Date.now();
    const m = memory.get(key);
    if (!m || m.resetAt <= now) memory.set(key, { count: 1, resetAt: now + WINDOW_MS });
    else m.count += 1;
  }
}

export async function clearFailures(key: string): Promise<void> {
  memory.delete(key);
  try {
    await ensureTable();
    await prisma.$executeRawUnsafe(`DELETE FROM "LoginAttempt" WHERE "key" = $1`, key);
  } catch {}
}
