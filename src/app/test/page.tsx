import { prisma } from "@/lib/prisma";
import { hash } from "bcryptjs";

export default async function TestPage() {
  const logs: string[] = [];

  try {
    logs.push("Testing DB connection...");
    await prisma.$queryRawUnsafe("SELECT 1");
    logs.push("DB connected OK");

    logs.push("Creating User table...");
    await prisma.$executeRawUnsafe(`CREATE TABLE IF NOT EXISTS "User" ("id" TEXT PRIMARY KEY, "email" TEXT UNIQUE NOT NULL, "name" TEXT, "password" TEXT NOT NULL, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP)`);
    logs.push("Creating HtmlTag table...");
    await prisma.$executeRawUnsafe(`CREATE TABLE IF NOT EXISTS "HtmlTag" ("id" TEXT PRIMARY KEY, "name" TEXT UNIQUE NOT NULL, "description" TEXT NOT NULL, "codeExample" TEXT, "category" TEXT NOT NULL DEFAULT 'basic', "order" INTEGER NOT NULL DEFAULT 0, "published" BOOLEAN NOT NULL DEFAULT true, "imageUrl" TEXT, "videoUrl" TEXT, "showInHeader" BOOLEAN NOT NULL DEFAULT false, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP)`);
    await prisma.$executeRawUnsafe(`CREATE TABLE IF NOT EXISTS "CssTopic" ("id" TEXT PRIMARY KEY, "title" TEXT UNIQUE NOT NULL, "description" TEXT NOT NULL, "codeExample" TEXT, "category" TEXT NOT NULL DEFAULT 'basic', "order" INTEGER NOT NULL DEFAULT 0, "published" BOOLEAN NOT NULL DEFAULT true, "imageUrl" TEXT, "videoUrl" TEXT, "showInHeader" BOOLEAN NOT NULL DEFAULT false, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP)`);
    await prisma.$executeRawUnsafe(`CREATE TABLE IF NOT EXISTS "WordPressTopic" ("id" TEXT PRIMARY KEY, "title" TEXT UNIQUE NOT NULL, "description" TEXT NOT NULL, "imageUrl" TEXT, "videoUrl" TEXT, "category" TEXT NOT NULL DEFAULT 'setup', "week" TEXT, "order" INTEGER NOT NULL DEFAULT 0, "published" BOOLEAN NOT NULL DEFAULT true, "showInHeader" BOOLEAN NOT NULL DEFAULT false, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP)`);
    await prisma.$executeRawUnsafe(`CREATE TABLE IF NOT EXISTS "Media" ("id" TEXT PRIMARY KEY, "filename" TEXT NOT NULL, "url" TEXT NOT NULL, "mimeType" TEXT NOT NULL, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP)`);
    logs.push("All tables created");

    const adminExists = await prisma.user.findUnique({ where: { email: "admin@webdocs.dev" } });
    if (!adminExists) {
      logs.push("Creating admin...");
      const pwd = await hash("admin123", 12);
      await prisma.user.create({ data: { email: "admin@webdocs.dev", name: "Admin", password: pwd } });
      logs.push("Admin created");

      logs.push("Seeding HTML tags...");
      await prisma.htmlTag.upsert({ where: { name: "<html>" }, update: { description: "Root element" }, create: { name: "<html>", description: "Root element", codeExample: "<html></html>", category: "document", order: 1 } });
      logs.push("Seeded HTML tags");

      logs.push("Seeding CSS topics...");
      await prisma.cssTopic.upsert({ where: { title: "Adding CSS" }, update: { description: "CSS basics" }, create: { title: "Adding CSS", description: "CSS basics", category: "basics", order: 1 } });
      logs.push("Seeded CSS topics");

      logs.push("Seeding WP topics...");
      await prisma.wordPressTopic.upsert({ where: { title: "WordPress Introduction" }, update: { description: "WP basics" }, create: { title: "WordPress Introduction", description: "WP basics", category: "setup", week: "Week 1", order: 1 } });
      logs.push("Seeded WP topics");
    } else {
      logs.push("Admin already exists, DB already seeded");
    }

    logs.push("Success!");
  } catch (e: any) {
    logs.push(`ERROR: ${e.message}`);
    logs.push(e.stack);
  }

  return (
    <div style={{ padding: 40, fontFamily: "monospace", whiteSpace: "pre-wrap" }}>
      <h1>Setup Test</h1>
      {logs.map((l, i) => <div key={i} style={{ margin: "4px 0", color: l.startsWith("ERROR") ? "red" : "green" }}>{l}</div>)}
    </div>
  );
}
