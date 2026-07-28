import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hash } from "bcryptjs";

export async function GET() {
  try {
    await prisma.$executeRawUnsafe(`CREATE TABLE IF NOT EXISTS "User" ("id" TEXT PRIMARY KEY, "email" TEXT UNIQUE NOT NULL, "name" TEXT, "password" TEXT NOT NULL, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP)`);
    await prisma.$executeRawUnsafe(`CREATE TABLE IF NOT EXISTS "HtmlTag" ("id" TEXT PRIMARY KEY, "name" TEXT UNIQUE NOT NULL, "description" TEXT NOT NULL, "codeExample" TEXT, "category" TEXT NOT NULL DEFAULT 'basic', "order" INTEGER NOT NULL DEFAULT 0, "published" BOOLEAN NOT NULL DEFAULT true, "imageUrl" TEXT, "videoUrl" TEXT, "showInHeader" BOOLEAN NOT NULL DEFAULT false, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP)`);
    await prisma.$executeRawUnsafe(`CREATE TABLE IF NOT EXISTS "CssTopic" ("id" TEXT PRIMARY KEY, "title" TEXT UNIQUE NOT NULL, "description" TEXT NOT NULL, "codeExample" TEXT, "category" TEXT NOT NULL DEFAULT 'basic', "order" INTEGER NOT NULL DEFAULT 0, "published" BOOLEAN NOT NULL DEFAULT true, "imageUrl" TEXT, "videoUrl" TEXT, "showInHeader" BOOLEAN NOT NULL DEFAULT false, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP)`);
    await prisma.$executeRawUnsafe(`CREATE TABLE IF NOT EXISTS "WordPressTopic" ("id" TEXT PRIMARY KEY, "title" TEXT UNIQUE NOT NULL, "description" TEXT NOT NULL, "imageUrl" TEXT, "videoUrl" TEXT, "category" TEXT NOT NULL DEFAULT 'setup', "week" TEXT, "order" INTEGER NOT NULL DEFAULT 0, "published" BOOLEAN NOT NULL DEFAULT true, "showInHeader" BOOLEAN NOT NULL DEFAULT false, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP)`);
    await prisma.$executeRawUnsafe(`CREATE TABLE IF NOT EXISTS "Media" ("id" TEXT PRIMARY KEY, "filename" TEXT NOT NULL, "url" TEXT NOT NULL, "mimeType" TEXT NOT NULL, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP)`);
    await prisma.$executeRawUnsafe(`CREATE TABLE IF NOT EXISTS "NavTab" ("id" TEXT PRIMARY KEY, "label" TEXT NOT NULL, "href" TEXT NOT NULL, "icon" TEXT NOT NULL DEFAULT 'BookOpen', "order" INTEGER NOT NULL DEFAULT 0, "published" BOOLEAN NOT NULL DEFAULT true, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP)`);
    await prisma.$executeRawUnsafe(`CREATE TABLE IF NOT EXISTS "Link" ("id" TEXT PRIMARY KEY, "title" TEXT NOT NULL, "url" TEXT NOT NULL, "category" TEXT NOT NULL DEFAULT 'general', "order" INTEGER NOT NULL DEFAULT 0, "published" BOOLEAN NOT NULL DEFAULT true, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP)`);

    // Add missing columns for existing tables (schema migration)
    const migrations = [
      `ALTER TABLE "HtmlTag" ADD COLUMN IF NOT EXISTS "imageUrl" TEXT`,
      `ALTER TABLE "HtmlTag" ADD COLUMN IF NOT EXISTS "videoUrl" TEXT`,
      `ALTER TABLE "HtmlTag" ADD COLUMN IF NOT EXISTS "showInHeader" BOOLEAN NOT NULL DEFAULT false`,
      `ALTER TABLE "CssTopic" ADD COLUMN IF NOT EXISTS "imageUrl" TEXT`,
      `ALTER TABLE "CssTopic" ADD COLUMN IF NOT EXISTS "videoUrl" TEXT`,
      `ALTER TABLE "CssTopic" ADD COLUMN IF NOT EXISTS "showInHeader" BOOLEAN NOT NULL DEFAULT false`,
      `ALTER TABLE "WordPressTopic" ADD COLUMN IF NOT EXISTS "videoUrl" TEXT`,
      `ALTER TABLE "WordPressTopic" ADD COLUMN IF NOT EXISTS "showInHeader" BOOLEAN NOT NULL DEFAULT false`,
    ];
    for (const sql of migrations) {
      try { await prisma.$executeRawUnsafe(sql); } catch {}
    }

    const adminEmail = process.env.ADMIN_EMAIL || "admin@webdocs.dev";
    const adminPass = process.env.ADMIN_PASSWORD || "admin123";
    await prisma.user.deleteMany({});
    const adminPassword = await hash(adminPass, 12);
    await prisma.user.create({ data: { email: adminEmail, name: "Admin", password: adminPassword } });

    for (const tag of [
      { name: "Introduction to HTML", description: "HTML (HyperText Markup Language) is the standard language for creating web pages. It describes the structure of a web page using markup. HTML elements are the building blocks of all websites, defining headings, paragraphs, links, images, and more.", codeExample: "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>My First Page</title>\n</head>\n<body>\n  <h1>Hello, World!</h1>\n  <p>This is my first HTML page.</p>\n</body>\n</html>", category: "basic", order: 0 },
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
      { name: "<br>", description: "Line break.", codeExample: "Line 1<br>Line 2", category: "text", order: 14 },
      { name: "<hr>", description: "Horizontal rule.", codeExample: "<p>Section 1</p>\n<hr>\n<p>Section 2</p>", category: "text", order: 15 },
      { name: "<strong>/<b>", description: "Bold / strong importance.", codeExample: "<strong>Important</strong> and <b>bold</b>", category: "text", order: 16 },
      { name: "<em>/<i>", description: "Italic / emphasized.", codeExample: "<em>Emphasized</em> and <i>italic</i>", category: "text", order: 17 },
      { name: "<span>", description: "Inline container.", codeExample: '<span style="color:red">text</span>', category: "structure", order: 18 },
      { name: "<header>, <nav>, <main>, <section>, <aside>, <footer>", description: "Semantic HTML5 layout elements.", codeExample: "<header>\n  <nav>\n    <a href=\"/\">Home</a>\n  </nav>\n</header>\n<main>\n  <section>\n    <h2>Content</h2>\n  </section>\n</main>\n<footer>\n  <p>Footer info</p>\n</footer>", category: "semantic", order: 19 },
      { name: "<table>, <tr>, <td>", description: "HTML tables.", codeExample: "<table>\n  <tr><th>Name</th><th>Age</th></tr>\n  <tr><td>Alice</td><td>25</td></tr>\n</table>", category: "tables", order: 20 },
      { name: "<textarea>", description: "Multi-line text input.", codeExample: '<textarea rows="4" cols="50">Enter text here</textarea>', category: "forms", order: 21 },
      { name: "<select>, <option>", description: "Dropdown select menu.", codeExample: '<select>\n  <option>Option 1</option>\n  <option>Option 2</option>\n</select>', category: "forms", order: 22 },
      { name: "<video>", description: "Embeds video content.", codeExample: '<video controls width="320">\n  <source src="video.mp4" type="video/mp4">\n  Your browser does not support video.\n</video>', category: "media", order: 23 },
      { name: "<!-- comment -->", description: "HTML comments for documentation and debugging.", codeExample: "<!-- This is a comment -->\n<p>Visible content</p>\n<!-- Comments are not displayed in the browser -->", category: "comments", order: 24 },
      { name: "Font Awesome Icons", description: "Font Awesome provides scalable vector icons. Include the CDN link in your <head>, then use <i> tags with classes to display icons anywhere on your page.", codeExample: '<!-- In <head>:\n<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">\n-->\n\n<!-- Usage -->\n<i class="fas fa-home"></i>\n<i class="fas fa-user"></i>\n<i class="fab fa-twitter"></i>\n\n<!-- With text -->\n<button><i class="fas fa-download"></i> Download</button>', category: "icons", order: 25 },
    ]) {
      await prisma.htmlTag.upsert({ where: { name: tag.name }, update: tag, create: tag });
    }

    for (const topic of [
      { title: "Introduction to CSS", description: "CSS (Cascading Style Sheets) is a stylesheet language used to control the presentation of HTML documents. It handles colors, fonts, spacing, layout, and responsive design — everything visual about a website. CSS separates content (HTML) from presentation, making sites easier to maintain and update.", codeExample: "/* CSS Syntax */\nselector {\n  property: value;\n}\n\n/* Example */\nh1 {\n  color: blue;\n  font-size: 32px;\n  text-align: center;\n}", category: "basics", order: 0 },
      { title: "Adding CSS", description: "Inline, internal, external.", codeExample: '<link rel="stylesheet" href="s.css">', category: "basics", order: 1 },
      { title: "Selectors", description: "Element, class, ID, grouping, descendant selectors.", codeExample: "/* Element */ p { color: red; }\n/* Class */ .x { color: blue; }\n/* ID */ #y { color: green; }\n/* Group */ h1, h2 { font-weight: bold; }\n/* Descendant */ div p { margin: 0; }", category: "basics", order: 2 },
      { title: "Colors & Backgrounds", description: "Color/background properties including background-image, background-size, background-repeat, opacity, and filter.", codeExample: "body { color: #333; background: #fff; }\n.bg {\n  background-image: url('bg.jpg');\n  background-size: cover;\n  background-repeat: no-repeat;\n  opacity: 0.9;\n  filter: brightness(1.1);\n}", category: "basics", order: 3 },
      { title: "Text Formatting", description: "Font-size, text-align, word-spacing, letter-spacing, line-height.", codeExample: "p {\n  font-size: 16px;\n  text-align: justify;\n  word-spacing: 2px;\n  letter-spacing: 0.5px;\n  line-height: 1.6;\n}", category: "text", order: 4 },
      { title: "Google Fonts", description: "Using Google Fonts in your project.", codeExample: '/* HTML: <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap" rel="stylesheet"> */\nbody { font-family: \'Roboto\', sans-serif; }', category: "text", order: 5 },
      { title: "Box Model", description: "Padding, border, margin, box-sizing.", codeExample: ".b { padding: 20px; border: 1px solid; margin: 10px; box-sizing: border-box; }", category: "layout", order: 6 },
      { title: "Display Property", description: "The display property controls how an element is rendered. Common values: block (takes full width, starts new line), inline (flows with text, no width/height), inline-block (flows inline but accepts dimensions), none (hides element).", codeExample: ".block { display: block; }\n.inline { display: inline; }\n.inline-block { display: inline-block; }\n.hidden { display: none; }\n\n/* Defaults */\n<div> is block\n<span> is inline\n<img> is inline-block", category: "layout", order: 7 },
      { title: "Position Property", description: "The position property specifies the positioning method. static (default), relative (offset from normal position), absolute (relative to nearest positioned ancestor), fixed (relative to viewport, stays on scroll), sticky (toggles between relative and fixed).", codeExample: ".relative-box {\n  position: relative;\n  top: 20px;\n  left: 20px;\n}\n\n.absolute-box {\n  position: absolute;\n  top: 0;\n  right: 0;\n}\n\n.fixed-header {\n  position: fixed;\n  top: 0;\n  width: 100%;\n  z-index: 1000;\n}", category: "layout", order: 8 },
      { title: "Z-Index", description: "The z-index property controls the stacking order of positioned elements. Higher values appear on top. Only works on elements with a position value other than static.", codeExample: ".layer-1 { position: relative; z-index: 1; }\n.layer-2 { position: relative; z-index: 10; } /* on top */\n.overlay { position: fixed; z-index: 999; }", category: "layout", order: 9 },
      { title: "Flexbox", description: "Flexible box layout.", codeExample: ".c { display: flex; justify-content: center; align-items: center; gap: 16px; }", category: "layout", order: 10 },
      { title: "Transitions & Transform", description: "CSS transitions animate property changes smoothly. Transform applies 2D/3D transformations like rotate, scale, skew, and translate.", codeExample: ".button {\n  background: blue;\n  color: white;\n  transition: all 0.3s ease;\n  transform: scale(1);\n}\n\n.button:hover {\n  background: darkblue;\n  transform: scale(1.05);\n  box-shadow: 0 4px 12px rgba(0,0,0,0.2);\n}", category: "transitions", order: 11 },
      { title: "Pseudo-classes (:hover, :focus)", description: "Pseudo-classes define a special state of an element. :hover applies when hovering, :focus applies when focused (e.g., clicking an input), :nth-child() selects elements by position, :first-child/:last-child select first/last child elements.", codeExample: "a:hover { color: red; }\ninput:focus { border-color: blue; outline: none; }\nli:first-child { font-weight: bold; }\nli:nth-child(odd) { background: #f0f0f0; }\n\n/* Common form pseudo-classes */\ninput:required { border-left: 3px solid red; }\ninput:disabled { opacity: 0.5; }", category: "pseudo", order: 12 },
      { title: "Media Queries (Responsive Design)", description: "Media queries apply CSS rules based on device characteristics like screen width. They are essential for responsive design, allowing layouts to adapt to different screen sizes.", codeExample: "/* Base styles for mobile */\n.container { display: block; }\n\n/* Tablet: 768px+ */\n@media (min-width: 768px) {\n  .container {\n    display: grid;\n    grid-template-columns: 1fr 1fr;\n  }\n}\n\n/* Desktop: 1024px+ */\n@media (min-width: 1024px) {\n  .container {\n    grid-template-columns: 1fr 1fr 1fr;\n  }\n}\n\n/* Utility: print styles */\n@media print {\n  .no-print { display: none; }\n}", category: "responsive", order: 13 },
    ]) {
      await prisma.cssTopic.upsert({ where: { title: topic.title }, update: topic, create: topic });
    }

    for (const topic of [
      { title: "Introduction to WordPress", description: "WordPress is the world's most popular CMS, powering over 40% of websites. This section covers everything from installation to building complete sites with Elementor.", category: "setup", week: "Week 1", order: 0 },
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

    const navTabs = [
      { label: "Intro", href: "/intro", icon: "BookOpen", order: 0 },
      { label: "HTML", href: "/html", icon: "Code2", order: 1 },
      { label: "CSS", href: "/css", icon: "Palette", order: 2 },
      { label: "Tailwind", href: "/tailwind", icon: "Palette", order: 3, published: false },
      { label: "WordPress", href: "/wordpress", icon: "Globe", order: 4 },
      { label: "Mentor", href: "/mentor", icon: "BookOpen", order: 5 },
    ];
    for (const tab of navTabs) {
      const existing = await prisma.navTab.findFirst({ where: { href: tab.href } });
      if (!existing) {
        await prisma.navTab.create({ data: tab });
      }
    }

    return NextResponse.json({ message: "Database initialized successfully" });
  } catch (error: any) {
    return NextResponse.json({ error: "Setup failed", message: error.message }, { status: 500 });
  }
}
