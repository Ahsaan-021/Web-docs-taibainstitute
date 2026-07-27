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

    const adminExists = await prisma.user.findUnique({
      where: { email: "admin@webdocs.dev" },
    });

    if (adminExists) {
      return NextResponse.json({ message: "Database already initialized" });
    }

    const adminPassword = await hash("admin123", 12);
    await prisma.user.create({
      data: {
        email: "admin@webdocs.dev",
        name: "Admin",
        password: adminPassword,
      },
    });

    const htmlTags = [
      { name: "<!DOCTYPE html>", description: "The <!DOCTYPE> declaration is not an HTML tag; it instructs the browser about HTML version.", codeExample: "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>My Page</title>\n</head>\n<body>\n  <h1>Hello World</h1>\n</body>\n</html>", category: "document", order: 1 },
      { name: "<html>", description: "The root element of an HTML page.", codeExample: "<!DOCTYPE html>\n<html lang=\"en\">\n</html>", category: "document", order: 2 },
      { name: "<head>", description: "Container for metadata.", codeExample: "<head>\n  <meta charset=\"UTF-8\">\n  <title>My Website</title>\n</head>", category: "document", order: 3 },
      { name: "<body>", description: "Defines the body of the document.", codeExample: "<body>\n  <h1>Welcome</h1>\n  <p>Paragraph text.</p>\n</body>", category: "document", order: 4 },
      { name: "<title>", description: "Defines the document title shown in the browser tab.", codeExample: "<head>\n  <title>My Amazing Website</title>\n</head>", category: "metadata", order: 5 },
      { name: "<meta>", description: "Defines metadata about the HTML document.", codeExample: '<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n</head>', category: "metadata", order: 6 },
      { name: "<h1> to <h6>", description: "Heading tags for defining headings.", codeExample: "<h1>Main Title</h1>\n<h2>Section Heading</h2>", category: "text", order: 7 },
      { name: "<p>", description: "Defines a paragraph.", codeExample: "<p>This is a paragraph.</p>", category: "text", order: 8 },
      { name: "<a>", description: "Defines a hyperlink.", codeExample: '<a href="https://example.com">Visit Example</a>', category: "text", order: 9 },
      { name: "<img>", description: "Embeds an image.", codeExample: '<img src="image.jpg" alt="Description">', category: "media", order: 10 },
      { name: "<ul>, <ol>, <li>", description: "Define unordered and ordered lists.", codeExample: "<ul>\n  <li>Item 1</li>\n  <li>Item 2</li>\n</ul>", category: "text", order: 11 },
      { name: "<div>", description: "Block-level container for grouping elements.", codeExample: '<div class="container">\n  <h2>Section</h2>\n  <p>Content.</p>\n</div>', category: "structure", order: 12 },
      { name: "<form>, <input>, <button>", description: "Create HTML forms for user input.", codeExample: '<form action="/submit" method="POST">\n  <input type="text" name="name">\n  <button>Submit</button>\n</form>', category: "forms", order: 13 },
    ];

    for (const tag of htmlTags) {
      await prisma.htmlTag.upsert({ where: { name: tag.name }, update: tag, create: tag });
    }

    const cssTopics = [
      { title: "Adding CSS", description: "Three ways: Inline, Internal, External stylesheets.", codeExample: "/* External */\n<head><link rel=\"stylesheet\" href=\"styles.css\"></head>", category: "basics", order: 1 },
      { title: "Selectors", description: "Target HTML elements by type, class, or ID.", codeExample: ".highlight { background: yellow; }", category: "basics", order: 2 },
      { title: "Colors & Backgrounds", description: "Set text color and background.", codeExample: "body { color: red; background-color: #f0f0f0; }", category: "basics", order: 3 },
      { title: "Text Formatting", description: "Style text with font-size, text-align, etc.", codeExample: "p { font-size: 16px; text-align: center; }", category: "text", order: 4 },
      { title: "Box Model", description: "Content, padding, border, and margin.", codeExample: "div { padding: 20px; margin: 10px; border: 2px solid black; }", category: "layout", order: 5 },
      { title: "Flexbox", description: "Modern one-dimensional layout model.", codeExample: ".container { display: flex; justify-content: center; }", category: "layout", order: 6 },
    ];

    for (const topic of cssTopics) {
      await prisma.cssTopic.upsert({ where: { title: topic.title }, update: topic, create: topic });
    }

    const wpTopics = [
      { title: "WordPress Introduction", description: "World's most popular CMS, powering over 40% of websites.", category: "setup", week: "Week 1", order: 1 },
      { title: "Installation (Pantheon / Wasmer)", description: "Install via Pantheon for hosting or Wasmer for local development.", category: "setup", week: "Week 1", order: 2 },
      { title: "Dashboard Overview", description: "Control panel with admin toolbar and navigation menu.", category: "setup", week: "Week 1", order: 3 },
      { title: "Installing Astra Theme + Child Theme", description: "Lightweight theme compatible with Elementor.", category: "setup", week: "Week 1", order: 4 },
      { title: "Installing Elementor", description: "Drag-and-drop page builder.", category: "setup", week: "Week 1", order: 5 },
      { title: "Elementor Interface", description: "Left panel, live canvas, and bottom panel.", category: "elementor-basics", week: "Week 2", order: 6 },
      { title: "Sections, Containers, Widgets", description: "Core Elementor layout elements.", category: "elementor-basics", week: "Week 2", order: 7 },
      { title: "Global Settings", description: "Site-wide colors and fonts in Elementor > Settings.", category: "elementor-basics", week: "Week 2", order: 8 },
      { title: "Responsive Design", description: "Separate mobile and tablet layouts.", category: "responsive", week: "Week 4", order: 9 },
    ];

    for (const topic of wpTopics) {
      await prisma.wordPressTopic.upsert({ where: { title: topic.title }, update: topic, create: topic });
    }

    return NextResponse.json({
      message: "Database initialized successfully",
      admin: { email: "admin@webdocs.dev", password: "admin123" },
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: "Failed to initialize database", details: error.message },
      { status: 500 }
    );
  }
}
