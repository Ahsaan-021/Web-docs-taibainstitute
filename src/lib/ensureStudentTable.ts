import { prisma } from '@/lib/prisma';

let ready: Promise<void> | null = null;

// Creates the Student table on first use so no manual /api/setup run is needed
// (that route also re-seeds sample content and would overwrite admin edits).
export function ensureStudentTable(): Promise<void> {
  if (!ready) {
    ready = prisma
      .$executeRawUnsafe(
        `CREATE TABLE IF NOT EXISTS "Student" ("id" TEXT PRIMARY KEY, "username" TEXT UNIQUE NOT NULL, "displayName" TEXT, "passwordHash" TEXT NOT NULL, "active" BOOLEAN NOT NULL DEFAULT true, "lastLoginAt" TIMESTAMP(3), "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP)`
      )
      .then(() => undefined)
      .catch((e) => {
        ready = null;
        throw e;
      });
  }
  return ready;
}
