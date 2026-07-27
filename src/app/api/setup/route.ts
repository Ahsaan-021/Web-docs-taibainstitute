import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hash } from "bcryptjs";

export async function GET() {
  try {
    await prisma.$executeRawUnsafe(`CREATE TABLE IF NOT EXISTS "User" ("id" TEXT PRIMARY KEY, "email" TEXT UNIQUE NOT NULL, "name" TEXT, "password" TEXT NOT NULL, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP)`);
    await prisma.$executeRawUnsafe(`CREATE TABLE IF NOT EXISTS "HtmlTag" ("id" TEXT PRIMARY KEY, "name" TEXT UNIQUE NOT NULL, "description" TEXT NOT NULL, "codeExample" TEXT, "category" TEXT NOT NULL DEFAULT 'basic', "order" INTEGER NOT NULL DEFAULT 0, "published" BOOLEAN NOT NULL DEFAULT true, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP)`);
    await prisma.$executeRawUnsafe(`CREATE TABLE IF NOT EXISTS "CssTopic" ("id" TEXT PRIMARY KEY, "title" TEXT UNIQUE NOT NULL, "description" TEXT NOT NULL, "codeExample" TEXT, "category" TEXT NOT NULL DEFAULT 'basic', "order" INTEGER NOT NULL DEFAULT 0, "published" BOOLEAN NOT NULL DEFAULT true, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP)`);
    await prisma.$executeRawUnsafe(`CREATE TABLE IF NOT EXISTS "WordPressTopic" ("id" TEXT PRIMARY KEY, "title" TEXT UNIQUE NOT NULL, "description" TEXT NOT NULL, "imageUrl" TEXT, "category" TEXT NOT NULL DEFAULT 'setup', "week" TEXT, "order" INTEGER NOT NULL DEFAULT 0, "published" BOOLEAN NOT NULL DEFAULT true, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP)`);
    await prisma.$executeRawUnsafe(`CREATE TABLE IF NOT EXISTS "Media" ("id" TEXT PRIMARY KEY, "filename" TEXT NOT NULL, "url" TEXT NOT NULL, "mimeType" TEXT NOT NULL, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP)`);

    const adminExists = await prisma.user.findUnique({ where: { email: "admin@webdocs.dev" } });
    if (adminExists) {
      return NextResponse.json({ message: "Database already initialized" });
    }

    const adminPassword = await hash("admin123", 12);
    await prisma.user.create({ data: { email: "admin@webdocs.dev", name: "Admin", password: adminPassword } });

    for (const tag of [
      { name: "<!DOCTYPE html>", description: "The DOCTYPE declaration instructs the browser about HTML version.", codeExample: "<!DOCTYPE html>\n<html>\n<head>\n  <title>Page Title</title>\n</head>\n<body>\n  <h1>Hello World</h1>\n</body>\n</html>", category: "document", order: 1 },
      { name: "<html>", description: "Root element.", codeExample: "<html lang=\"en\">\n</html>", category: "document", order: 2 },
      { name: "<head>", description: "Metadata container.", codeExample: "<head>\n  <meta charset=\"UTF-8\">\n  <title>Title</title>\n</head>", category: "document", order: 3 },
      { name: "<body>", description: "Document body.", codeExample: "<body>\n  <h1>Heading</h1>\n  <p>Paragraph</p>\n</body>", category: "document", order: 4 },
      { name: "<title>", description: "Browser tab title.", codeExample: "<title>My Page</title>", category: "metadata", order: 5 },
      { name: "<meta>", description: "Charset, viewport, etc.", codeExample: '<meta charset="UTF-8">', category: "metadata", order: 6 },
      { name: "<h1> to <h6>", description: "Headings h1-h6.", codeExample: "<h1>Main</h1>\n<h2>Sub</h2>", category: "text", order: 7 },
      { name: "<p>", description: "Paragraph.", codeExample: "<p>Text.</p>", category: "text", order: 8 },
      { name: "<a>", description: "Hyperlink.", codeExample: '<a href="https://ex.com">Link</a>', category: "text", order: 9 },
      { name: "<img>", description: "Image embed.", codeExample: '<img src="a.jpg" alt="A">', category: "media", order: 10 },
      { name: "<ul>, <ol>, <li>", description: "Lists.", codeExample: "<ul>\n  <li>Item</li>\n</ul>", category: "text", order: 11 },
      { name: "<div>", description: "Block container.", codeExample: '<div>\n  <p>Content</p>\n</div>', category: "structure", order: 12 },
      { name: "<form>, <input>, <button>", description: "Forms.", codeExample: '<form>\n  <input>\n  <button>Go</button>\n</form>', category: "forms", order: 13 },
    ]) {
      await prisma.htmlTag.upsert({ where: { name: tag.name }, update: tag, create: tag });
    }

    for (const topic of [
      { title: "Adding CSS", description: "Inline, internal, external.", codeExample: '<link rel="stylesheet" href="s.css">', category: "basics", order: 1 },
      { title: "Selectors", description: "Element, class, ID selectors.", codeExample: ".x { color: red; }", category: "basics", order: 2 },
      { title: "Colors & Backgrounds", description: "Color/background.", codeExample: "body { color: #333; }", category: "basics", order: 3 },
      { title: "Text Formatting", description: "Font-size, text-align.", codeExample: "p { font-size: 16px; }", category: "text", order: 4 },
      { title: "Box Model", description: "Padding, border, margin.", codeExample: ".b { padding: 20px; }", category: "layout", order: 5 },
      { title: "Flexbox", description: "Flexible box layout.", codeExample: ".c { display: flex; }", category: "layout", order: 6 },
    ]) {
      await prisma.cssTopic.upsert({ where: { title: topic.title }, update: topic, create: topic });
    }

    for (const topic of [
      { title: "WordPress Introduction", description: "CMS powering 40%+ of websites.", category: "setup", week: "Week 1", order: 1 },
      { title: "Installation (Pantheon / Wasmer)", description: "Hosting or local install.", category: "setup", week: "Week 1", order: 2 },
      { title: "Dashboard Overview", description: "Admin panel navigation.", category: "setup", week: "Week 1", order: 3 },
      { title: "Installing Astra Theme", description: "Lightweight Elementor theme.", category: "setup", week: "Week 1", order: 4 },
      { title: "Installing Elementor", description: "Page builder plugin.", category: "setup", week: "Week 1", order: 5 },
      { title: "Elementor Interface", description: "Panel, canvas, bottom bar.", category: "elementor-basics", week: "Week 2", order: 6 },
      { title: "Sections, Containers, Widgets", description: "Elementor building blocks.", category: "elementor-basics", week: "Week 2", order: 7 },
      { title: "Global Settings", description: "Site-wide colors/fonts.", category: "elementor-basics", week: "Week 2", order: 8 },
      { title: "Responsive Design", description: "Mobile/tablet editing.", category: "responsive", week: "Week 4", order: 9 },
    ]) {
      await prisma.wordPressTopic.upsert({ where: { title: topic.title }, update: topic, create: topic });
    }

    return NextResponse.json({ message: "Database initialized successfully", admin: { email: "admin@webdocs.dev", password: "admin123" } });
  } catch (error: any) {
    return NextResponse.json({ error: "Setup failed", message: error.message }, { status: 500 });
  }
}
