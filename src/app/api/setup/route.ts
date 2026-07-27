import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hash } from "bcryptjs";

async function ensureTables() {
  try {
    await prisma.$queryRawUnsafe("SELECT 1 FROM \"User\" LIMIT 1");
    return true;
  } catch {
    try {
      await prisma.$executeRawUnsafe(`CREATE TABLE IF NOT EXISTS "User" (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  name TEXT,
  password TEXT NOT NULL,
  "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
)`);
      await prisma.$executeRawUnsafe(`CREATE TABLE IF NOT EXISTS "HtmlTag" (
  id TEXT PRIMARY KEY,
  name TEXT UNIQUE NOT NULL,
  description TEXT NOT NULL,
  "codeExample" TEXT,
  category TEXT NOT NULL DEFAULT 'basic',
  "order" INTEGER NOT NULL DEFAULT 0,
  published BOOLEAN NOT NULL DEFAULT true,
  "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
)`);
      await prisma.$executeRawUnsafe(`CREATE TABLE IF NOT EXISTS "CssTopic" (
  id TEXT PRIMARY KEY,
  title TEXT UNIQUE NOT NULL,
  description TEXT NOT NULL,
  "codeExample" TEXT,
  category TEXT NOT NULL DEFAULT 'basic',
  "order" INTEGER NOT NULL DEFAULT 0,
  published BOOLEAN NOT NULL DEFAULT true,
  "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
)`);
      await prisma.$executeRawUnsafe(`CREATE TABLE IF NOT EXISTS "WordPressTopic" (
  id TEXT PRIMARY KEY,
  title TEXT UNIQUE NOT NULL,
  description TEXT NOT NULL,
  "imageUrl" TEXT,
  category TEXT NOT NULL DEFAULT 'setup',
  week TEXT,
  "order" INTEGER NOT NULL DEFAULT 0,
  published BOOLEAN NOT NULL DEFAULT true,
  "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
)`);
      await prisma.$executeRawUnsafe(`CREATE TABLE IF NOT EXISTS "Media" (
  id TEXT PRIMARY KEY,
  filename TEXT NOT NULL,
  url TEXT NOT NULL,
  "mimeType" TEXT NOT NULL,
  "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
)`);
      return true;
    } catch (e: any) {
      console.error("table creation failed:", e.message);
      return false;
    }
  }
}

export async function GET() {
  try {
    const tablesReady = await ensureTables();
    if (!tablesReady) {
      return NextResponse.json(
        { error: "Could not create database tables" },
        { status: 500 }
      );
    }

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
      { name: "<!DOCTYPE html>", description: "The <!DOCTYPE> declaration is not an HTML tag; it is an instruction to the web browser about what version of HTML the page is written in. For HTML5, the declaration is simply <!DOCTYPE html>. It must be the very first thing in your HTML document, before the <html> tag.", codeExample: "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>My Page</title>\n</head>\n<body>\n  <h1>Hello World</h1>\n</body>\n</html>", category: "document", order: 1 },
      { name: "<html>", description: "The <html> tag is the root element of an HTML page. It wraps all the content on the entire page and is sometimes called the root element.", codeExample: "<!DOCTYPE html>\n<html lang=\"en\">\n  <!-- all content goes here -->\n</html>", category: "document", order: 2 },
      { name: "<head>", description: "The <head> element is a container for metadata (data about data) and is placed between the <html> tag and the <body> tag.", codeExample: "<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>My Website</title>\n</head>", category: "document", order: 3 },
      { name: "<body>", description: "The <body> tag defines the body of the document and contains all the visible contents of an HTML page.", codeExample: "<body>\n  <h1>Welcome to my site</h1>\n  <p>This is a paragraph of text.</p>\n  <img src=\"image.jpg\" alt=\"Description\">\n</body>", category: "document", order: 4 },
      { name: "<title>", description: "The <title> tag defines the title of the document, shown in the browser's title bar or tab.", codeExample: "<head>\n  <title>My Amazing Website</title>\n</head>", category: "metadata", order: 5 },
      { name: "<meta>", description: "The <meta> tag defines metadata about an HTML document, such as character set, page description, keywords, author, and viewport settings.", codeExample: '<head>\n  <meta charset="UTF-8">\n  <meta name="description" content="Free web tutorials">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n</head>', category: "metadata", order: 6 },
      { name: "<h1> to <h6>", description: "Heading tags <h1> through <h6> are used to define headings in HTML. <h1> defines the most important heading, and <h6> defines the least important.", codeExample: "<h1>Main Title</h1>\n<h2>Section Heading</h2>\n<h3>Sub-section</h3>\n<h4>Sub-sub-section</h4>\n<h5>Small heading</h5>\n<h6>Tiny heading</h6>", category: "text", order: 7 },
      { name: "<p>", description: "The <p> tag defines a paragraph. Browsers automatically add a bit of margin before and after each <p> element.", codeExample: "<p>This is a paragraph of text.</p>\n<p>This is another paragraph.</p>", category: "text", order: 8 },
      { name: "<a>", description: "The <a> tag (anchor element) defines a hyperlink, which is used to link from one page to another.", codeExample: '<a href="https://www.example.com">Visit Example.com</a>\n<a href="page.html" target="_blank">Open in new tab</a>', category: "text", order: 9 },
      { name: "<img>", description: "The <img> tag is used to embed an image in an HTML page. It is a self-closing tag and requires the src and alt attributes.", codeExample: '<img src="image.jpg" alt="A beautiful landscape">\n<img src="photo.png" alt="Profile photo" width="200">', category: "media", order: 10 },
      { name: "<ul>, <ol>, <li>", description: "The <ul> tag defines an unordered (bulleted) list. The <ol> tag defines an ordered (numbered) list. The <li> tag defines a list item.", codeExample: "<ul>\n  <li>Milk</li>\n  <li>Bread</li>\n</ul>\n<ol>\n  <li>First step</li>\n  <li>Second step</li>\n</ol>", category: "text", order: 11 },
      { name: "<div>", description: "The <div> tag is a block-level container used to group other HTML elements together.", codeExample: '<div class="container">\n  <h2>Section Title</h2>\n  <p>Content inside the div.</p>\n</div>', category: "structure", order: 12 },
      { name: "<form>, <input>, <button>", description: "The <form> tag is used to create an HTML form for user input. <input> creates input fields, <button> creates a clickable button.", codeExample: '<form action="/submit" method="POST">\n  <label for="name">Name:</label>\n  <input type="text" id="name" name="name" required>\n  <button type="submit">Submit</button>\n</form>', category: "forms", order: 13 },
    ];

    for (const tag of htmlTags) {
      await prisma.htmlTag.upsert({ where: { name: tag.name }, update: tag, create: tag });
    }

    const cssTopics = [
      { title: "Adding CSS", description: "CSS can be added to HTML in three ways: Inline, Internal, and External. External stylesheets are the best practice.", codeExample: "/* Inline */\n<h1 style=\"color: blue;\">Blue Heading</h1>\n\n/* Internal */\n<head><style>body { font-family: Arial; }</style></head>\n\n/* External */\n<head><link rel=\"stylesheet\" href=\"styles.css\"></head>", category: "basics", order: 1 },
      { title: "Selectors", description: "CSS selectors are used to select and style HTML elements. The element selector (p, h1) targets all elements of that type.", codeExample: "/* Element selector */\np { color: green; }\n\n/* Class selector */\n.highlight { background: yellow; }\n\n/* ID selector */\n#header { font-size: 24px; }", category: "basics", order: 2 },
      { title: "Colors & Backgrounds", description: "The color property sets text color, and background-color sets background color. Colors can be hex, rgb, hsl, or named.", codeExample: ".example {\n  color: red;\n  background-color: #f0f0f0;\n  border-color: rgb(0, 150, 255);\n  background: rgba(0, 0, 0, 0.5);\n}", category: "basics", order: 3 },
      { title: "Text Formatting", description: "CSS provides many properties to style text: font-size, font-weight, text-align, line-height, letter-spacing, text-decoration.", codeExample: "p {\n  font-size: 16px;\n  font-weight: 600;\n  text-align: center;\n  line-height: 1.6;\n  letter-spacing: 0.5px;\n  text-transform: uppercase;\n}", category: "text", order: 4 },
      { title: "Box Model", description: "Every element is a rectangular box with content, padding, border, and margin. box-sizing: border-box includes padding and border in width.", codeExample: "div {\n  width: 300px;\n  height: 200px;\n  padding: 20px;\n  margin: 10px;\n  border: 2px solid black;\n  border-radius: 8px;\n  box-sizing: border-box;\n}", category: "layout", order: 5 },
      { title: "Flexbox", description: "Flexbox is a modern CSS layout model. Set display: flex on the container. justify-content aligns horizontally, align-items vertically.", codeExample: ".container {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  gap: 16px;\n  flex-direction: row;\n  flex-wrap: wrap;\n}\n.item {\n  flex: 1;\n  padding: 20px;\n  border-radius: 8px;\n}", category: "layout", order: 6 },
    ];

    for (const topic of cssTopics) {
      await prisma.cssTopic.upsert({ where: { title: topic.title }, update: topic, create: topic });
    }

    const wpTopics = [
      { title: "WordPress Introduction", description: "WordPress is the world's most popular CMS, powering over 40% of websites. It's open-source and free to use.", category: "setup", week: "Week 1", order: 1 },
      { title: "Installation (Pantheon / Wasmer)", description: "WordPress can be installed via Pantheon for professional hosting or Wasmer for local development.", category: "setup", week: "Week 1", order: 2 },
      { title: "Dashboard Overview", description: "The WordPress Dashboard is the control panel with admin toolbar, navigation menu, and main content area.", category: "setup", week: "Week 1", order: 3 },
      { title: "Installing Astra Theme + Child Theme", description: "Astra is a lightweight WordPress theme that works great with Elementor. Install via Appearance > Themes.", category: "setup", week: "Week 1", order: 4 },
      { title: "Installing Elementor", description: "Elementor is a drag-and-drop page builder. Install via Plugins > Add New, search for 'Elementor'.", category: "setup", week: "Week 1", order: 5 },
      { title: "Elementor Interface", description: "Elementor has three areas: left panel (widgets/settings), canvas (live preview), and bottom panel (responsive/publish).", category: "elementor-basics", week: "Week 2", order: 6 },
      { title: "Sections, Containers, Widgets", description: "Elementor uses Sections (rows), Containers (flexbox layouts), and Widgets (headings, images, buttons).", category: "elementor-basics", week: "Week 2", order: 7 },
      { title: "Global Settings", description: "Set site-wide colors and fonts in Elementor > Settings > Style for consistent design across all pages.", category: "elementor-basics", week: "Week 2", order: 8 },
      { title: "Responsive Design", description: "Edit mobile and tablet layouts separately in Elementor. Adjust breakpoints, fonts, and spacing per device.", category: "responsive", week: "Week 4", order: 9 },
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
