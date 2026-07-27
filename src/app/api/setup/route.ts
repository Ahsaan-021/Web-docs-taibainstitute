import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hash } from "bcryptjs";

export async function GET() {
  try {
    const results: string[] = [];

    results.push("Testing DB connection...");
    await prisma.$queryRawUnsafe("SELECT 1");
    results.push("DB connected");

    results.push("Creating User table...");
    await prisma.$executeRawUnsafe(`CREATE TABLE IF NOT EXISTS "User" ("id" TEXT PRIMARY KEY, "email" TEXT UNIQUE NOT NULL, "name" TEXT, "password" TEXT NOT NULL, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP)`);
    results.push("User table created");

    results.push("Creating HtmlTag table...");
    await prisma.$executeRawUnsafe(`CREATE TABLE IF NOT EXISTS "HtmlTag" ("id" TEXT PRIMARY KEY, "name" TEXT UNIQUE NOT NULL, "description" TEXT NOT NULL, "codeExample" TEXT, "category" TEXT NOT NULL DEFAULT 'basic', "order" INTEGER NOT NULL DEFAULT 0, "published" BOOLEAN NOT NULL DEFAULT true, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP)`);
    results.push("HtmlTag table created");

    await prisma.$executeRawUnsafe(`CREATE TABLE IF NOT EXISTS "CssTopic" ("id" TEXT PRIMARY KEY, "title" TEXT UNIQUE NOT NULL, "description" TEXT NOT NULL, "codeExample" TEXT, "category" TEXT NOT NULL DEFAULT 'basic', "order" INTEGER NOT NULL DEFAULT 0, "published" BOOLEAN NOT NULL DEFAULT true, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP)`);
    await prisma.$executeRawUnsafe(`CREATE TABLE IF NOT EXISTS "WordPressTopic" ("id" TEXT PRIMARY KEY, "title" TEXT UNIQUE NOT NULL, "description" TEXT NOT NULL, "imageUrl" TEXT, "category" TEXT NOT NULL DEFAULT 'setup', "week" TEXT, "order" INTEGER NOT NULL DEFAULT 0, "published" BOOLEAN NOT NULL DEFAULT true, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP)`);
    await prisma.$executeRawUnsafe(`CREATE TABLE IF NOT EXISTS "Media" ("id" TEXT PRIMARY KEY, "filename" TEXT NOT NULL, "url" TEXT NOT NULL, "mimeType" TEXT NOT NULL, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP)`);

    const adminExists = await prisma.user.findUnique({
      where: { email: "admin@webdocs.dev" },
    });

    if (adminExists) {
      return NextResponse.json({ message: "Database already initialized", admin: { email: "admin@webdocs.dev", password: "admin123" } });
    }

    results.push("Creating admin user...");
    const adminPassword = await hash("admin123", 12);
    await prisma.user.create({
      data: {
        email: "admin@webdocs.dev",
        name: "Admin",
        password: adminPassword,
      },
    });
    results.push("Admin created, seeding data...");

    const htmlTags = [
      { name: "<!DOCTYPE html>", description: "The DOCTYPE declaration instructs the browser about HTML version.", codeExample: "<!DOCTYPE html>\n<html>\n<head>\n  <title>Page Title</title>\n</head>\n<body>\n  <h1>Hello World</h1>\n</body>\n</html>", category: "document", order: 1 },
      { name: "<html>", description: "Root element of an HTML page.", codeExample: "<html lang=\"en\">\n</html>", category: "document", order: 2 },
      { name: "<head>", description: "Container for metadata.", codeExample: "<head>\n  <meta charset=\"UTF-8\">\n  <title>Title</title>\n</head>", category: "document", order: 3 },
      { name: "<body>", description: "Defines the document body.", codeExample: "<body>\n  <h1>Heading</h1>\n  <p>Paragraph</p>\n</body>", category: "document", order: 4 },
      { name: "<title>", description: "Defines the document title shown in browser tab.", codeExample: "<title>My Page</title>", category: "metadata", order: 5 },
      { name: "<meta>", description: "Defines metadata like charset and viewport.", codeExample: '<meta charset="UTF-8">', category: "metadata", order: 6 },
      { name: "<h1> to <h6>", description: "Heading tags from most to least important.", codeExample: "<h1>Main Title</h1>\n<h2>Subheading</h2>", category: "text", order: 7 },
      { name: "<p>", description: "Defines a paragraph.", codeExample: "<p>This is a paragraph.</p>", category: "text", order: 8 },
      { name: "<a>", description: "Defines a hyperlink.", codeExample: '<a href="https://example.com">Visit</a>', category: "text", order: 9 },
      { name: "<img>", description: "Embeds an image.", codeExample: '<img src="photo.jpg" alt="Photo">', category: "media", order: 10 },
      { name: "<ul>, <ol>, <li>", description: "Unordered and ordered lists.", codeExample: "<ul>\n  <li>Item</li>\n</ul>", category: "text", order: 11 },
      { name: "<div>", description: "Block container for grouping.", codeExample: '<div class="box">\n  <p>Content</p>\n</div>', category: "structure", order: 12 },
      { name: "<form>, <input>, <button>", description: "HTML form elements.", codeExample: '<form>\n  <input type="text">\n  <button>Submit</button>\n</form>', category: "forms", order: 13 },
    ];
    for (const tag of htmlTags) {
      await prisma.htmlTag.upsert({ where: { name: tag.name }, update: tag, create: tag });
    }
    results.push("HTML tags seeded");

    const cssTopics = [
      { title: "Adding CSS", description: "Three ways: inline, internal, external.", codeExample: '<link rel="stylesheet" href="styles.css">', category: "basics", order: 1 },
      { title: "Selectors", description: "Target elements by type, class, ID.", codeExample: ".class { color: red; }", category: "basics", order: 2 },
      { title: "Colors & Backgrounds", description: "Color and background properties.", codeExample: "body { background: #fff; color: #333; }", category: "basics", order: 3 },
      { title: "Text Formatting", description: "Font size, alignment, decoration.", codeExample: "p { font-size: 16px; text-align: center; }", category: "text", order: 4 },
      { title: "Box Model", description: "Content, padding, border, margin.", codeExample: ".box { padding: 20px; margin: 10px; border: 1px solid #ccc; }", category: "layout", order: 5 },
      { title: "Flexbox", description: "Flexible box layout module.", codeExample: ".container { display: flex; justify-content: center; }", category: "layout", order: 6 },
    ];
    for (const topic of cssTopics) {
      await prisma.cssTopic.upsert({ where: { title: topic.title }, update: topic, create: topic });
    }
    results.push("CSS topics seeded");

    const wpTopics = [
      { title: "WordPress Introduction", description: "World's most popular CMS.", category: "setup", week: "Week 1", order: 1 },
      { title: "Installation (Pantheon / Wasmer)", description: "Install via hosting or local setup.", category: "setup", week: "Week 1", order: 2 },
      { title: "Dashboard Overview", description: "Navigate the WordPress admin panel.", category: "setup", week: "Week 1", order: 3 },
      { title: "Installing Astra Theme + Child Theme", description: "Lightweight theme for Elementor.", category: "setup", week: "Week 1", order: 4 },
      { title: "Installing Elementor", description: "Drag-and-drop page builder plugin.", category: "setup", week: "Week 1", order: 5 },
      { title: "Elementor Interface", description: "Three areas: panel, canvas, bottom bar.", category: "elementor-basics", week: "Week 2", order: 6 },
      { title: "Sections, Containers, Widgets", description: "Core Elementor building blocks.", category: "elementor-basics", week: "Week 2", order: 7 },
      { title: "Global Settings", description: "Site-wide style settings.", category: "elementor-basics", week: "Week 2", order: 8 },
      { title: "Responsive Design", description: "Mobile and tablet responsive editing.", category: "responsive", week: "Week 4", order: 9 },
    ];
    for (const topic of wpTopics) {
      await prisma.wordPressTopic.upsert({ where: { title: topic.title }, update: topic, create: topic });
    }
    results.push("WordPress topics seeded");

    return NextResponse.json({
      message: "Database initialized successfully",
      admin: { email: "admin@webdocs.dev", password: "admin123" },
      steps: results,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message, stack: error.stack }, { status: 500 });
  }
}
