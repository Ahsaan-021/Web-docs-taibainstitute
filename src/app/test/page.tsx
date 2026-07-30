import { prisma } from "@/lib/prisma";

export default async function TestPage() {
  const logs: string[] = [];

  try {
    logs.push("Testing DB connection...");
    await prisma.$queryRawUnsafe("SELECT 1");
    logs.push("DB connected OK");

    logs.push("Creating all tables...");
    await prisma.$executeRawUnsafe(`CREATE TABLE IF NOT EXISTS "HtmlTag" ("id" TEXT PRIMARY KEY, "name" TEXT UNIQUE NOT NULL, "description" TEXT NOT NULL, "codeExample" TEXT, "category" TEXT NOT NULL DEFAULT 'basic', "order" INTEGER NOT NULL DEFAULT 0, "published" BOOLEAN NOT NULL DEFAULT true, "imageUrl" TEXT, "videoUrl" TEXT, "showInHeader" BOOLEAN NOT NULL DEFAULT false, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP)`);
    await prisma.$executeRawUnsafe(`CREATE TABLE IF NOT EXISTS "CssTopic" ("id" TEXT PRIMARY KEY, "title" TEXT UNIQUE NOT NULL, "description" TEXT NOT NULL, "codeExample" TEXT, "category" TEXT NOT NULL DEFAULT 'basic', "order" INTEGER NOT NULL DEFAULT 0, "published" BOOLEAN NOT NULL DEFAULT true, "imageUrl" TEXT, "videoUrl" TEXT, "showInHeader" BOOLEAN NOT NULL DEFAULT false, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP)`);
    await prisma.$executeRawUnsafe(`CREATE TABLE IF NOT EXISTS "WordPressTopic" ("id" TEXT PRIMARY KEY, "title" TEXT UNIQUE NOT NULL, "description" TEXT NOT NULL, "imageUrl" TEXT, "videoUrl" TEXT, "category" TEXT NOT NULL DEFAULT 'setup', "week" TEXT, "order" INTEGER NOT NULL DEFAULT 0, "published" BOOLEAN NOT NULL DEFAULT true, "showInHeader" BOOLEAN NOT NULL DEFAULT false, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP)`);
    await prisma.$executeRawUnsafe(`CREATE TABLE IF NOT EXISTS "Media" ("id" TEXT PRIMARY KEY, "filename" TEXT NOT NULL, "url" TEXT NOT NULL, "mimeType" TEXT NOT NULL, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP)`);
    await prisma.$executeRawUnsafe(`CREATE TABLE IF NOT EXISTS "AccessCode" ("id" TEXT PRIMARY KEY, "code" TEXT UNIQUE NOT NULL, "note" TEXT, "ipAddress" TEXT, "used" BOOLEAN NOT NULL DEFAULT false, "usedAt" TIMESTAMP(3), "usedByIp" TEXT, "expiresAt" TIMESTAMP(3) NOT NULL, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP)`);
    logs.push("All tables created");

    const codeCount = await prisma.accessCode.count();
    if (codeCount === 0) {
      logs.push("Creating initial access code...");
      await prisma.accessCode.create({
        data: { code: "WEB123", studentName: "Initial code", expiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000) },
      });
      logs.push("Initial code created: WEB123");
    } else {
      logs.push(`Found ${codeCount} access codes in DB`);
    }

    logs.push("Success!");
  } catch (e: any) {
    logs.push(`ERROR: ${e.message}`);
  }

  return (
    <div style={{ padding: 40, fontFamily: "monospace", whiteSpace: "pre-wrap" }}>
      <h1>Setup Test</h1>
      {logs.map((l, i) => <div key={i} style={{ margin: "4px 0", color: l.startsWith("ERROR") ? "red" : "green" }}>{l}</div>)}
    </div>
  );
}
