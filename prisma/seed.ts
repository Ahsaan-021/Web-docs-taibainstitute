import { PrismaClient } from "@prisma/client";
import { randomBytes } from "crypto";

const prisma = new PrismaClient();

async function main() {
  const masterCode = process.env.ADMIN_MASTER_CODE || "WEB123";
  const existing = await prisma.accessCode.findUnique({ where: { code: masterCode } });
  if (!existing) {
    await prisma.accessCode.create({
      data: {
        code: masterCode,
        studentName: "Master access code",
        expiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
      },
    });
    console.log(`Master code: ${masterCode}`);
  }

  const htmlTags = [
    {
      name: "Introduction to HTML",
      description:
        "HTML (HyperText Markup Language) is the standard language for creating web pages. It describes the structure of a web page using markup. HTML elements are the building blocks of all websites, defining headings, paragraphs, links, images, and more. Every website you visit is built with HTML as its foundation.",
      codeExample:
        "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>My First Page</title>\n</head>\n<body>\n  <h1>Hello, World!</h1>\n  <p>This is my first HTML page.</p>\n  <p>HTML is the foundation of all websites!</p>\n</body>\n</html>",
      category: "basic",
      order: 0,
    },
    {
      name: "<!DOCTYPE html>",
      description:
        "The <!DOCTYPE> declaration is not an HTML tag; it is an instruction to the web browser about what version of HTML the page is written in. For HTML5, the declaration is simply <!DOCTYPE html>. It must be the very first thing in your HTML document, before the <html> tag.",
      codeExample:
        "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>My Page</title>\n</head>\n<body>\n  <h1>Hello World</h1>\n</body>\n</html>",
      category: "document",
      order: 1,
    },
    {
      name: "<html>",
      description:
        "The <html> tag is the root element of an HTML page. It wraps all the content on the entire page and is sometimes called the root element. The lang attribute inside this tag declares the language of the page, which helps search engines and browsers.",
      codeExample:
        "<!DOCTYPE html>\n<html lang=\"en\">\n  <!-- all content goes here -->\n</html>",
      category: "document",
      order: 2,
    },
    {
      name: "<head>",
      description:
        "The <head> element is a container for metadata (data about data) and is placed between the <html> tag and the <body> tag. It contains elements like <title>, <meta>, <link>, and <style> that are not displayed directly on the page.",
      codeExample:
        "<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>My Website</title>\n  <link rel=\"stylesheet\" href=\"styles.css\">\n</head>",
      category: "document",
      order: 3,
    },
    {
      name: "<body>",
      description:
        "The <body> tag defines the body of the document and contains all the visible contents of an HTML page, such as headings, paragraphs, images, hyperlinks, tables, lists, etc. There can only be one <body> element in an HTML document.",
      codeExample:
        "<body>\n  <h1>Welcome to my site</h1>\n  <p>This is a paragraph of text.</p>\n  <img src=\"image.jpg\" alt=\"Description\">\n</body>",
      category: "document",
      order: 4,
    },
    {
      name: "<title>",
      description:
        "The <title> tag defines the title of the document, shown in the browser's title bar or tab. It is required in HTML5 and is also used as the title for search engine results pages (SERPs). Only text, no other HTML tags, can be inside the <title> element.",
      codeExample:
        "<head>\n  <title>My Amazing Website</title>\n</head>",
      category: "metadata",
      order: 5,
    },
    {
      name: "<meta>",
      description:
        "The <meta> tag defines metadata about an HTML document, such as character set, page description, keywords, author, and viewport settings. Meta data is not displayed on the page but is parsed by the browser and search engines. It is a self-closing tag.",
      codeExample:
        '<head>\n  <meta charset="UTF-8">\n  <meta name="description" content="Free web tutorials">\n  <meta name="keywords" content="HTML, CSS, JavaScript">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n</head>',
      category: "metadata",
      order: 6,
    },
    {
      name: "<h1> to <h6>",
      description:
        "Heading tags <h1> through <h6> are used to define headings in HTML. <h1> defines the most important heading, and <h6> defines the least important. Search engines use headings to understand the structure and content of your page. Use only one <h1> per page for the main title.",
      codeExample:
        "<h1>Main Title (most important)</h1>\n<h2>Section Heading</h2>\n<h3>Sub-section Heading</h3>\n<h4>Sub-sub-section</h4>\n<h5>Small heading</h5>\n<h6>Tiny heading (least important)</h6>",
      category: "text",
      order: 7,
    },
    {
      name: "<p>",
      description:
        "The <p> tag defines a paragraph. Browsers automatically add a bit of margin before and after each <p> element. Paragraphs are block-level elements, meaning they take up the full width available and start on a new line.",
      codeExample:
        "<p>This is a paragraph of text. It contains information about a particular topic.</p>\n<p>This is another paragraph. Browsers automatically add space between paragraphs.</p>",
      category: "text",
      order: 8,
    },
    {
      name: "<a>",
      description:
        "The <a> tag (anchor element) defines a hyperlink, which is used to link from one page to another. The most important attribute is href, which indicates the link's destination. The target attribute specifies where to open the linked document.",
      codeExample:
        '<a href="https://www.example.com">Visit Example.com</a>\n<a href="page.html" target="_blank">Open in new tab</a>\n<a href="mailto:someone@example.com">Send Email</a>',
      category: "text",
      order: 9,
    },
    {
      name: "<img>",
      description:
        "The <img> tag is used to embed an image in an HTML page. It is a self-closing tag and requires the src (source) and alt (alternative text) attributes. The alt attribute is important for accessibility and SEO — it describes the image for screen readers and when the image cannot load.",
      codeExample:
        '<img src="image.jpg" alt="A beautiful landscape">\n<img src="photo.png" alt="Profile photo" width="200" height="150">',
      category: "media",
      order: 10,
    },
    {
      name: "<ul>, <ol>, <li>",
      description:
        "The <ul> tag defines an unordered (bulleted) list. The <ol> tag defines an ordered (numbered) list. The <li> tag defines a list item inside either type of list. Use CSS to style list markers (bullets or numbers).",
      codeExample:
        "<h3>Shopping List (Unordered)</h3>\n<ul>\n  <li>Milk</li>\n  <li>Bread</li>\n  <li>Eggs</li>\n</ul>\n\n<h3>Steps (Ordered)</h3>\n<ol>\n  <li>Preheat the oven</li>\n  <li>Mix the ingredients</li>\n  <li>Bake for 30 minutes</li>\n</ol>",
      category: "text",
      order: 11,
    },
    {
      name: "<br>",
      description:
        "The <br> tag inserts a single line break. It is an empty (self-closing) element, meaning it has no closing tag. Use <br> for line breaks within a paragraph or address — not for creating spacing between paragraphs (use CSS margin instead).",
      codeExample:
        "<p>This is line one.<br>\nThis is line two.<br>\nThis is line three.</p>\n\n<p>123 Main Street<br>\nCity, State 12345</p>",
      category: "text",
      order: 12,
    },
    {
      name: "<hr>",
      description:
        "The <hr> tag creates a horizontal rule (a thematic break) in the HTML page. It is often used to separate content sections visually. In HTML5, <hr> represents a thematic break, like a scene change in a story or a shift in topic.",
      codeExample:
        "<p>Section one content goes here.</p>\n<hr>\n<p>Section two content starts after the horizontal line.</p>",
      category: "text",
      order: 13,
    },
    {
      name: "<b> / <strong>",
      description:
        "The <b> tag specifies bold text without any extra importance, while the <strong> tag also makes text bold but adds semantic importance. Screen readers emphasize <strong> text differently. Use <strong> when the text has strong importance, and <b> for purely visual bold styling.",
      codeExample:
        "<p><b>This text is bold</b> but carries no extra importance.</p>\n<p><strong>This text is also bold</strong> and has strong importance (semantic).</p>\n<p><strong>Warning:</strong> This is an important alert.</p>",
      category: "text",
      order: 14,
    },
    {
      name: "<i> / <em>",
      description:
        "The <i> tag displays text in italic without semantic emphasis, while the <em> tag also italicizes text but adds semantic emphasis. Screen readers pronounce <em> text with stress emphasis. Use <em> when the text needs emphasis, and <i> for technical terms, foreign words, or thoughts.",
      codeExample:
        "<p><i>This text is italic</i> — often used for technical terms.</p>\n<p><em>This text is emphasized</em> — screen readers stress this.</p>\n<p>The Latin phrase <i>carpe diem</i> means \"seize the day.\"</p>",
      category: "text",
      order: 15,
    },
    {
      name: "<div>",
      description:
        "The <div> tag is a block-level container used to group other HTML elements together. It is often used with CSS to style sections of a page or with JavaScript to manipulate groups of elements. Use <div> when no other semantic element (like <section> or <article>) is more appropriate.",
      codeExample:
        '<div class="container">\n  <h2>Section Title</h2>\n  <p>Content inside the div.</p>\n</div>\n\n<div style="background: #f0f0f0; padding: 20px;">\n  <p>This div has a gray background.</p>\n</div>',
      category: "structure",
      order: 16,
    },
    {
      name: "<span>",
      description:
        "The <span> tag is an inline container used to group text or elements for styling purposes. Unlike <div>, <span> does not start on a new line and only takes up as much width as needed. It is commonly used with CSS classes to style specific parts of text.",
      codeExample:
        '<p>This is a <span style="color: red;">red word</span> inside a paragraph.</p>\n<p>Price: <span class="highlight">$29.99</span> (was $39.99)</p>',
      category: "structure",
      order: 17,
    },
    {
      name: "<header>, <nav>, <main>, <section>, <footer>",
      description:
        "These are semantic HTML5 elements that define the structure of a webpage. <header> represents introductory content, <nav> contains navigation links, <main> holds the main content, <section> groups related content thematically, and <footer> contains footer information like copyright.",
      codeExample:
        "<header>\n  <h1>My Website</h1>\n  <nav>\n    <a href=\"/\">Home</a>\n    <a href=\"/about\">About</a>\n    <a href=\"/contact\">Contact</a>\n  </nav>\n</header>\n\n<main>\n  <section>\n    <h2>About Us</h2>\n    <p>Learn about our company.</p>\n  </section>\n  <section>\n    <h2>Services</h2>\n    <p>What we offer.</p>\n  </section>\n</main>\n\n<footer>\n  <p>&copy; 2026 My Website. All rights reserved.</p>\n</footer>",
      category: "structure",
      order: 18,
    },
    {
      name: "<form>, <input>, <button>, <label>",
      description:
        "The <form> tag is used to create an HTML form for user input. <input> creates various input fields (text, email, password, etc.), <button> creates a clickable button, and <label> defines a label for an <input> element, improving accessibility by linking text to its input.",
      codeExample:
        '<form action="/submit" method="POST">\n  <label for="name">Name:</label>\n  <input type="text" id="name" name="name" required>\n  \n  <label for="email">Email:</label>\n  <input type="email" id="email" name="email">\n  \n  <button type="submit">Submit</button>\n</form>',
      category: "forms",
      order: 19,
    },
    {
      name: "<table>, <tr>, <td>",
      description:
        "The <table> tag creates an HTML table. <tr> defines a table row, and <td> defines a data cell within a row. Use <th> for header cells. Tables should be used for tabular data (not page layout). Add <thead>, <tbody>, and <tfoot> for proper table structure.",
      codeExample:
        "<table>\n  <thead>\n    <tr>\n      <th>Name</th>\n      <th>Age</th>\n      <th>City</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td>Alice</td>\n      <td>25</td>\n      <td>New York</td>\n    </tr>\n    <tr>\n      <td>Bob</td>\n      <td>30</td>\n      <td>London</td>\n    </tr>\n  </tbody>\n</table>",
      category: "tables",
      order: 20,
    },
    {
      name: "<textarea>",
      description:
        "The <textarea> tag defines a multi-line text input control, often used in forms to collect user input like comments or messages. The rows and columns attributes control the visible size. The textarea can hold an unlimited number of characters, and text renders in a monospace font by default.",
      codeExample:
        '<form>\n  <label for="message">Your Message:</label><br>\n  <textarea id="message" name="message" rows="4" cols="40" placeholder="Type your message here...">\n  </textarea>\n</form>',
      category: "forms",
      order: 21,
    },
    {
      name: "<select>, <option>",
      description:
        "The <select> tag creates a dropdown list, and the <option> tags define the available options. The user can select one or more options (using the multiple attribute). Use the value attribute to define what gets submitted with the form data.",
      codeExample:
        '<label for="country">Select a country:</label>\n<select id="country" name="country">\n  <option value="us">United States</option>\n  <option value="uk">United Kingdom</option>\n  <option value="ca">Canada</option>\n  <option value="au">Australia</option>\n</select>',
      category: "forms",
      order: 22,
    },
    {
      name: "<video>",
      description:
        "The <video> tag embeds video content in a web page. It supports multiple source files (via <source> tags) for different formats. The controls attribute adds browser-native play/pause/volume controls. Use width and height to set dimensions, and include fallback text for browsers that don't support the element.",
      codeExample:
        '<video controls width="480">\n  <source src="movie.mp4" type="video/mp4">\n  <source src="movie.ogg" type="video/ogg">\n  Your browser does not support the video tag.\n</video>',
      category: "media",
      order: 23,
    },
    {
      name: "<!-- HTML Comment -->",
      description:
        "HTML comments are not displayed in the browser but can help document your HTML source code. Comments start with <!-- and end with -->. You can use them to explain your code, temporarily disable parts of the page, or leave notes for other developers. Comments can span multiple lines.",
      codeExample:
        "<!-- This is a comment -->\n<p>This text is visible.</p>\n\n<!-- Comments can be used to hide content temporarily:\n<div class=\"debug-info\">Debug output</div>\n-->\n\n<p>This text is still visible.</p>\n\n<!-- \n  Multi-line comments\n  are useful for documentation\n-->",
      category: "comments",
      order: 24,
    },
    {
      name: "Font Awesome Icons",
      description:
        "Font Awesome is the most popular icon library for the web. To use it, include the CDN link in your HTML <head>, then use <i> or <span> tags with the appropriate icon classes. Font Awesome 6 offers thousands of free icons across multiple styles (solid, regular, brands). Icons are vector-based and scale with font-size.",
      codeExample:
        '<!-- Step 1: Add CDN link in <head> -->\n<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">\n\n<!-- Step 2: Use icons anywhere in <body> -->\n<i class="fas fa-home"></i>\n<i class="fas fa-user"></i>\n<i class="fas fa-envelope"></i>\n<i class="fab fa-twitter"></i>\n<i class="fab fa-facebook"></i>\n\n<!-- Icons with text -->\n<button><i class="fas fa-download"></i> Download</button>\n<a href="#"><i class="fas fa-arrow-right"></i> Next Page</a>',
      category: "icons",
      order: 25,
    },
  ];

  for (const tag of htmlTags) {
    await prisma.htmlTag.upsert({
      where: { name: tag.name },
      update: tag,
      create: tag,
    });
  }

  const cssTopics = [
    {
      title: "Introduction to CSS",
      description:
        "CSS (Cascading Style Sheets) is a stylesheet language used to control the presentation of HTML documents. While HTML provides the structure and content, CSS controls the visual appearance — colors, fonts, spacing, layout, animations, and responsive design. CSS separates content from presentation, making websites easier to maintain, update, and style consistently across multiple pages.",
      codeExample:
        "/* CSS Syntax */\nselector {\n  property: value;\n}\n\n/* Example: styling a heading */\nh1 {\n  color: #2c3e50;\n  font-size: 32px;\n  text-align: center;\n  margin-bottom: 20px;\n}\n\n/* Example: styling a paragraph */\np {\n  color: #333;\n  font-size: 16px;\n  line-height: 1.6;\n}",
      category: "basics",
      order: 0,
    },
    {
      title: "Adding CSS",
      description:
        "CSS can be added to HTML in three ways: Inline (using the style attribute inside HTML elements), Internal (using a <style> element in the <head> section), and External (using a <link> element to link to an external CSS file). External stylesheets are the best practice for maintainability.",
      codeExample:
        "/* 1. Inline CSS */\n<h1 style=\"color: blue;\">Blue Heading</h1>\n\n/* 2. Internal CSS */\n<head>\n  <style>\n    body { font-family: Arial; }\n    h1 { color: blue; }\n  </style>\n</head>\n\n/* 3. External CSS */\n<head>\n  <link rel=\"stylesheet\" href=\"styles.css\">\n</head>",
      category: "basics",
      order: 1,
    },
    {
      title: "Selectors",
      description:
        "CSS selectors are used to select and style HTML elements. The element selector (p, h1, div) targets all elements of that type. The class selector (.className) targets elements with a specific class attribute. The id selector (#idName) targets a single element with a specific id.",
      codeExample:
        "/* Element selector */\np {\n  color: green;\n}\n\n/* Class selector */\n.highlight {\n  background: yellow;\n}\n\n/* ID selector */\n#header {\n  font-size: 24px;\n}\n\n/* Multiple selectors */\nh1, h2, h3 {\n  font-family: Georgia, serif;\n}",
      category: "basics",
      order: 2,
    },
    {
      title: "Colors & Backgrounds",
      description:
        "The color property sets the text color, and background-color sets the background color of an element. Colors can be specified using: color names (red, blue), HEX values (#ff0000), RGB (rgb(255, 0, 0)), HSL (hsl(0, 100%, 50%)), or the modern OKLCH color space.",
      codeExample:
        ".example {\n  /* Named color */\n  color: red;\n  \n  /* HEX */\n  background-color: #f0f0f0;\n  \n  /* RGB */\n  border-color: rgb(0, 150, 255);\n  \n  /* With opacity */\n  background: rgba(0, 0, 0, 0.5);\n  \n  /* Background image */\n  background: url('bg.jpg') no-repeat center;\n}",
      category: "basics",
      order: 3,
    },
    {
      title: "Text Formatting",
      description:
        "CSS provides many properties to style text: font-size controls size, font-weight controls thickness, text-align aligns text, line-height controls spacing between lines, letter-spacing adjusts space between characters, text-decoration adds underlines/strikethrough, and text-transform changes case.",
      codeExample:
        "p {\n  font-size: 16px;\n  font-weight: 600;\n  text-align: center;\n  line-height: 1.6;\n  letter-spacing: 0.5px;\n  text-decoration: none;\n  text-transform: uppercase;\n}",
      category: "text",
      order: 4,
    },
    {
      title: "Google Fonts",
      description:
        "Google Fonts provides hundreds of free, web-optimized fonts. To use a Google Font, first add a <link> tag in your HTML <head> pointing to the Google Fonts CSS URL, then use the font-family property in your CSS with the font name and a fallback font.",
      codeExample:
        "/* In your HTML <head> */\n<link href=\"https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap\" rel=\"stylesheet\">\n\n/* In your CSS */\nbody {\n  font-family: 'Roboto', Arial, sans-serif;\n}\n\nh1 {\n  font-family: 'Roboto', sans-serif;\n  font-weight: 700;\n}",
      category: "text",
      order: 5,
    },
    {
      title: "Box Model",
      description:
        "Every element in CSS is a rectangular box. The box model consists of: content (the actual content), padding (space between content and border), border (surrounds padding), and margin (space outside the border). box-sizing: border-box makes width/height include padding and border.",
      codeExample:
        "div {\n  width: 300px;\n  height: 200px;\n  padding: 20px;\n  margin: 10px;\n  border: 2px solid black;\n  border-radius: 8px;\n  box-sizing: border-box;\n}\n\n/* Without box-sizing: border-box */\n/* width = 300px + 40px padding + 4px border = 344px */\n\n/* With box-sizing: border-box */\n/* width stays 300px (content shrinks to fit) */",
      category: "layout",
      order: 6,
    },
    {
      title: "Flexbox",
      description:
        "Flexbox is a modern CSS layout model that distributes space and aligns content efficiently. Set display: flex on the container to enable flexbox. justify-content aligns items horizontally (main axis), align-items aligns vertically (cross axis), gap adds spacing between items, and flex-direction changes the direction.",
      codeExample:
        ".container {\n  display: flex;\n  justify-content: center;    /* center, flex-start, flex-end, space-between, space-around */\n  align-items: center;        /* center, flex-start, flex-end, stretch */\n  gap: 16px;                  /* space between items */\n  flex-direction: row;        /* row, column, row-reverse, column-reverse */\n  flex-wrap: wrap;            /* allow items to wrap */\n}\n\n.item {\n  flex: 1;                    /* grow equally */\n  padding: 20px;\n  background: #e0e0e0;\n  border-radius: 8px;\n}",
      category: "layout",
      order: 7,
    },
    {
      title: "Display Property",
      description:
        "The display property is one of the most fundamental CSS properties. It controls how an element is rendered in the layout: block (takes full width, starts new line — like <div>, <p>, <h1>), inline (flows with text, no width/height — like <span>, <a>), inline-block (flows inline but accepts dimensions), and none (hides the element completely, removing it from the layout flow).",
      codeExample:
        ".block {\n  display: block;\n  width: 100%;\n  margin-bottom: 10px;\n}\n\n.inline {\n  display: inline;\n  /* width and height have NO effect */\n}\n\n.inline-block {\n  display: inline-block;\n  width: 150px;  /* works! */\n  height: 50px;  /* works! */\n}\n\n.hidden {\n  display: none;\n  /* element is invisible and takes NO space */\n}",
      category: "layout",
      order: 8,
    },
    {
      title: "Position Property",
      description:
        "The position property specifies the type of positioning method used for an element. static (default — follows normal document flow), relative (offset from normal position using top/left etc.), absolute (positioned relative to nearest positioned ancestor, removed from normal flow), fixed (positioned relative to the viewport, stays in place on scroll), and sticky (toggles between relative and fixed based on scroll position).",
      codeExample:
        ".relative-box {\n  position: relative;\n  top: 20px;\n  left: 20px;\n  background: lightblue;\n}\n\n.parent {\n  position: relative;  /* establishes positioning context */\n}\n\n.absolute-child {\n  position: absolute;\n  top: 0;\n  right: 0;\n  background: lightcoral;\n}\n\n.fixed-header {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100%;\n  z-index: 1000;\n  background: white;\n  box-shadow: 0 2px 4px rgba(0,0,0,0.1);\n}\n\n.sticky-nav {\n  position: sticky;\n  top: 0;\n  background: #f0f0f0;\n}",
      category: "layout",
      order: 9,
    },
    {
      title: "Z-Index",
      description:
        "The z-index property controls the stacking order of overlapping positioned elements. Elements with a higher z-index value appear in front of elements with lower values. Z-index only works on elements with a position value other than static (relative, absolute, fixed, or sticky). The default stacking order is determined by the order in the HTML (later elements appear on top).",
      codeExample:
        ".box-1 {\n  position: absolute;\n  top: 50px;\n  left: 50px;\n  z-index: 1;       /* bottom layer */\n  background: red;\n  width: 200px;\n  height: 200px;\n}\n\n.box-2 {\n  position: absolute;\n  top: 100px;\n  left: 100px;\n  z-index: 10;      /* middle layer */\n  background: blue;\n  width: 200px;\n  height: 200px;\n}\n\n.box-3 {\n  position: absolute;\n  top: 150px;\n  left: 150px;\n  z-index: 100;     /* top layer */\n  background: green;\n  width: 200px;\n  height: 200px;\n}",
      category: "layout",
      order: 10,
    },
    {
      title: "Transitions & Transform",
      description:
        "CSS transitions allow property changes to occur smoothly over a specified duration, instead of changing instantly. The transition property requires a property name, duration, timing function, and optional delay. The transform property applies 2D/3D transformations like rotate, scale, skew, and translate. Combined, they create smooth, interactive animations.",
      codeExample:
        ".button {\n  background: #6366f1;\n  color: white;\n  padding: 12px 24px;\n  border: none;\n  border-radius: 8px;\n  font-size: 16px;\n  cursor: pointer;\n  \n  /* Transition */\n  transition: all 0.3s ease;\n  \n  /* Transform */\n  transform: scale(1);\n}\n\n.button:hover {\n  background: #4f46e5;\n  transform: scale(1.05);\n  box-shadow: 0 8px 20px rgba(99, 102, 241, 0.3);\n}\n\n.rotate-example {\n  transition: transform 0.5s;\n}\n.rotate-example:hover {\n  transform: rotate(180deg);\n}",
      category: "transitions",
      order: 11,
    },
    {
      title: "Pseudo-classes (:hover, :focus, :nth-child)",
      description:
        "Pseudo-classes define a special state of an element. :hover applies when the user hovers over an element, :focus applies when an element is focused (e.g., clicking an input field), :first-child/:last-child select the first/last child of a parent, :nth-child() selects elements based on their position (e.g., odd/even), and :not() excludes elements matching a selector.",
      codeExample:
        "/* Hover state */\na:hover {\n  color: #6366f1;\n  text-decoration: underline;\n}\n\n/* Focus state (accessibility) */\ninput:focus {\n  border-color: #6366f1;\n  outline: 2px solid rgba(99, 102, 241, 0.3);\n  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);\n}\n\n/* Structural pseudo-classes */\nli:first-child {\n  font-weight: bold;\n}\n\nli:nth-child(even) {\n  background: #f8fafc;\n}\n\nli:last-child {\n  border-bottom: none;\n}\n\n/* Negation */\ninput:not([type=\"submit\"]) {\n  border: 1px solid #ccc;\n}",
      category: "pseudo",
      order: 12,
    },
    {
      title: "Media Queries",
      description:
        "Media queries are a CSS feature that allow you to apply styles conditionally based on device characteristics — most commonly, the viewport width. They are the foundation of responsive web design, enabling layouts to adapt seamlessly across mobile phones, tablets, and desktop screens. Use min-width for mobile-first design or max-width for desktop-first.",
      codeExample:
        "/* Mobile-First Approach (recommended) */\n\n/* Base styles (mobile): */\n.grid {\n  display: block;\n}\n\n/* Tablet: 768px and up */\n@media (min-width: 768px) {\n  .grid {\n    display: grid;\n    grid-template-columns: 1fr 1fr;\n    gap: 20px;\n  }\n}\n\n/* Desktop: 1024px and up */\n@media (min-width: 1024px) {\n  .grid {\n    grid-template-columns: 1fr 1fr 1fr;\n  }\n  \n  .sidebar {\n    display: block;\n  }\n}\n\n/* Dark mode preference */\n@media (prefers-color-scheme: dark) {\n  body {\n    background: #0f172a;\n    color: #f1f5f9;\n  }\n}\n\n/* Print styles */\n@media print {\n  nav, .sidebar, .ads { display: none; }\n}",
      category: "responsive",
      order: 13,
    },
  ];

  for (const topic of cssTopics) {
    await prisma.cssTopic.upsert({
      where: { title: topic.title },
      update: topic,
      create: topic,
    });
  }

  const wordpressTopics = [
    {
      title: "Introduction to WordPress",
      description:
        "WordPress is the world's most popular content management system (CMS), powering over 40% of all websites. This complete course section covers everything from installation and theme setup to building professional pages with Elementor, custom post types, WooCommerce, and responsive design. Each week builds on the previous, taking you from beginner to confident WordPress developer.",
      category: "setup",
      week: "Week 1",
      order: 0,
    },
    {
      title: "WordPress Introduction",
      description:
        "WordPress is the world's most popular content management system (CMS), powering over 40% of all websites. It started as a blogging platform but has evolved into a full-featured CMS capable of building any type of website — from simple blogs to complex e-commerce stores and membership sites. WordPress is open-source, free to use, and has a massive community of developers and users.",
      category: "setup",
      week: "Week 1",
      order: 1,
    },
    {
      title: "Installation (Pantheon / Wasmer)",
      description:
        "WordPress can be installed in various environments. Pantheon provides a professional hosting platform with dev/staging/live workflows, while Wasmer allows running WordPress locally. Both approaches use the standard WordPress installation process: download WordPress, create a database, configure wp-config.php, and run the installation script.",
      category: "setup",
      week: "Week 1",
      order: 2,
    },
    {
      title: "Dashboard Overview",
      description:
        "The WordPress Dashboard is the control panel for your site. Key areas include: the admin toolbar at the top, the main navigation menu on the left (Posts, Pages, Media, Appearance, Plugins, Users, Settings), and the main content area. The dashboard home shows an overview of your site with activity, updates, and quick draft features.",
      category: "setup",
      week: "Week 1",
      order: 3,
    },
    {
      title: "Installing Astra Theme + Child Theme",
      description:
        "Astra is a lightweight, customizable WordPress theme that works perfectly with Elementor. To install: go to Appearance > Themes > Add New, search for 'Astra', install and activate. For customizations that won't be lost on updates, create and activate a child theme. The child theme inherits Astra's functionality while allowing safe modifications.",
      category: "setup",
      week: "Week 1",
      order: 4,
    },
    {
      title: "Installing Elementor",
      description:
        "Elementor is a drag-and-drop page builder for WordPress. Install it by going to Plugins > Add New, search for 'Elementor', then install and activate the free version. For advanced features, Elementor Pro is available. After activation, you'll see an 'Elementor' tab in the admin menu and an 'Edit with Elementor' button on pages and posts.",
      category: "setup",
      week: "Week 1",
      order: 5,
    },
    {
      title: "Elementor Interface",
      description:
        "The Elementor interface consists of three main areas: the left panel (widget library, settings, and style controls), the central canvas (live preview of your page), and the bottom panel (responsive mode, preview, and publish buttons). Drag widgets from the left panel onto the canvas, then customize their content, style, and positioning.",
      category: "elementor-basics",
      week: "Week 2",
      order: 6,
    },
    {
      title: "Sections, Containers, Widgets",
      description:
        "Elementor uses a three-level hierarchy: Sections (full-width rows), Containers (flexbox-based layout units that replaced columns), and Widgets (individual content elements like headings, images, buttons). Containers offer more layout flexibility than the older column structure. Each level has its own styling, background, and positioning options.",
      category: "elementor-basics",
      week: "Week 2",
      order: 7,
    },
    {
      title: "Global Settings (Fonts, Colors)",
      description:
        "Elementor's Global Settings allow you to set site-wide design defaults. Go to Elementor > Settings > Style to set global colors (primary, secondary, text, accent) and global fonts (headings and body). These values become available across all pages, ensuring consistency. Changes to a global color or font update everywhere it's used.",
      category: "elementor-basics",
      week: "Week 2",
      order: 8,
    },
    {
      title: "Spacing (Margin & Padding)",
      description:
        "In Elementor, spacing controls are found in the Advanced tab of any element, section, or container. Margin controls the space outside the element (between it and neighboring elements), while Padding controls the space inside the element (between its border and its content). Use responsive mode to adjust spacing for desktop, tablet, and mobile.",
      category: "elementor-basics",
      week: "Week 2",
      order: 9,
    },
    {
      title: "Header",
      description:
        "The header is the top section of your homepage that typically contains the logo, navigation menu, and hero content. In Elementor, build a header using the Theme Builder (Elementor Pro) or create it manually with a Section containing a logo widget, nav menu widget, and a heading/hero section below. A sticky header stays visible when scrolling.",
      category: "homepage",
      week: "Week 3",
      order: 10,
    },
    {
      title: "Hero Section",
      description:
        "The hero section is the first thing visitors see on your homepage. It usually includes a large heading, a subtitle, a call-to-action button, and a background image or video. In Elementor, use a full-width section with a background image overlay, add a Heading widget, Text widget, and Button widget. Style with your brand colors.",
      category: "homepage",
      week: "Week 3",
      order: 11,
    },
    {
      title: "About Section",
      description:
        "The About section tells visitors who you are and what you do. A common layout uses a two-column design: text on one side and an image on the other. In Elementor, create a Container with two columns. Add an Image widget to one column and a Heading + Text widget to the other. Use rounded corners and shadow effects on the image.",
      category: "homepage",
      week: "Week 3",
      order: 12,
    },
    {
      title: "Services Section",
      description:
        "The Services section showcases what you offer, typically in a grid layout. In Elementor, use a multi-column Container with Icon Box or Image Box widgets in each column. Each service should have an icon/image, a title, and a brief description. Use hover effects to add interactivity — elevate the icon or change background color on hover.",
      category: "homepage",
      week: "Week 3",
      order: 13,
    },
    {
      title: "Testimonials",
      description:
        "Testimonials build trust with social proof. Elementor's Testimonial widget displays a quote, author name, and optional image. For a carousel effect, wrap testimonial widgets in a Slides or Carousel widget. Style with quotation mark icons, star ratings, and subtle background cards for a professional look.",
      category: "homepage",
      week: "Week 3",
      order: 14,
    },
    {
      title: "CTA Section",
      description:
        "A Call-to-Action (CTA) section encourages visitors to take a specific action like signing up or making a purchase. It typically features a compelling headline, brief text, and a prominent button. Use contrasting colors for the button to make it stand out. A background color or image with overlay helps the CTA section pop.",
      category: "homepage",
      week: "Week 3",
      order: 15,
    },
    {
      title: "Footer",
      description:
        "The footer appears at the bottom of every page and typically contains copyright information, navigation links, social media icons, and a back-to-top button. In Elementor, create a multi-row section with widgets like Text (for copyright), Nav Menu (for footer links), and Social Icons. Keep the design clean with smaller text and subtle colors.",
      category: "homepage",
      week: "Week 3",
      order: 16,
    },
  ];

  for (const topic of wordpressTopics) {
    await prisma.wordPressTopic.upsert({
      where: { title: topic.title },
      update: topic,
      create: topic,
    });
  }

  console.log("Database seeded successfully!");
  console.log(`Initial access code: ${process.env.ADMIN_MASTER_CODE || "WEB123"}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
