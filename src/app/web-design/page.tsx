import { Metadata } from "next";
import { WebDesignClient } from "./WebDesignClient";

export const metadata: Metadata = {
  title: "Web Design - WebDocs",
  description: "Learn the fundamentals of web design — what a website is, how it works, and what web designing means.",
};

const sections = [
  {
    id: "what-is-a-website",
    title: "What is a Website?",
    content: `A website is a collection of web pages and related content that is identified by a common domain name and published on at least one web server. Websites are typically dedicated to a particular topic or purpose, such as news, education, commerce, entertainment, or social networking.

In simple terms: a website is like a digital book. The homepage is the cover, each page is a chapter, and hyperlinks are the table of contents that let you jump between chapters.

**Key characteristics of a website:**
- **Web pages**: Individual documents written in HTML that make up the site
- **Domain name**: The address people type to visit (e.g., google.com)
- **Web server**: A computer that stores the website files and delivers them to visitors
- **Navigation**: Menus and links that help users move between pages`,
  },
  {
    id: "how-the-web-works",
    title: "How the Web Works (Client-Server Basics)",
    content: `When you visit a website, your browser (the client) sends a request to a server, which responds with the website files. Here's the step-by-step process:

1. **You type a URL** (e.g., https://example.com) into your browser
2. **DNS lookup**: The browser asks a DNS server to translate the domain name into an IP address (like 192.0.2.1)
3. **Request**: Your browser sends an HTTP/HTTPS request to that IP address
4. **Server processing**: The web server receives the request, processes it (possibly querying a database or running application code), and generates a response
5. **Response**: The server sends back HTML, CSS, JavaScript, images, and other files
6. **Rendering**: Your browser assembles these files into the visual page you see

**Key terms:**
- **Client**: The device and browser you use to access the web
- **Server**: A remote computer that stores and serves website files
- **HTTP/HTTPS**: Protocols that govern how clients and servers communicate
- **DNS**: The phonebook of the internet, translating domain names to IP addresses`,
  },
  {
    id: "what-is-web-design",
    title: "What is Web Designing?",
    content: `Web designing is the process of planning, conceptualizing, and arranging content intended for the internet. Modern web design goes beyond how a site looks (aesthetics) to include how it works (functionality, usability, and accessibility).

**The three pillars of web design:**

**1. Information Architecture**
- Organizing content in a logical, intuitive structure
- Creating sitemaps and wireframes
- Planning user flows and navigation paths

**2. Visual Design**
- Color schemes and typography that reflect the brand
- Layout and spacing for readability
- Imagery, icons, and visual hierarchy
- Consistency across all pages

**3. Technical Implementation**
- HTML for structure and content
- CSS for styling and layout
- JavaScript for interactivity (optional)
- Content Management Systems like WordPress for dynamic sites`,
  },
  {
    id: "html-css-wordpress",
    title: "HTML, CSS & WordPress — How They Fit Together",
    content: `**HTML (HyperText Markup Language)** is the backbone of every website. It provides the structure and content — headings, paragraphs, images, links, and more. Think of HTML as the skeleton of a house.

**CSS (Cascading Style Sheets)** controls how the HTML looks — colors, fonts, spacing, layout, and responsiveness. CSS is the paint, wallpaper, and furniture that make the house beautiful and functional.

**WordPress** is a Content Management System (CMS) that lets you build and manage websites without writing code manually. It uses themes (pre-designed templates) and plugins (extensions for features) to create powerful websites. WordPress handles the HTML and CSS generation for you, while giving you visual tools like Elementor for drag-and-drop page building.

**When building a website:**
- **Custom coded**: You write HTML, CSS, and JavaScript by hand — full control, more work
- **With WordPress**: You use a visual interface — less control over code, faster development
- **Combined**: Many professionals use WordPress for the backend and custom CSS/HTML for fine-tuning`,
  },
  {
    id: "getting-started",
    title: "Getting Started with Web Design",
    content: `To start your web design journey, follow these steps:

**Step 1: Learn HTML basics**
Understand the core tags and document structure. Our <a href="/html">HTML Reference</a> covers everything from headings to forms to semantic elements.

**Step 2: Add CSS styling**
Learn how to style your HTML with colors, layouts, and responsive designs. Check our <a href="/css">CSS Reference</a> for properties, selectors, and Flexbox.

**Step 3: Build with WordPress**
Once you're comfortable with HTML and CSS, explore <a href="/wordpress">WordPress & Elementor</a> to learn how to build professional sites faster.

**Step 4: Practice**
The best way to learn web design is by building real projects. Start with a simple personal website, then gradually take on more complex projects.`,
  },
];

export default function WebDesignPage() {
  const serialized = sections.map((s) => ({
    ...s,
    content: s.content,
  }));

  return <WebDesignClient sections={serialized} />;
}