import { BookOpen, Monitor, Globe, Code2, ArrowRight } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Intro to Web Development - WebDocs",
  description: "Learn what a website is, how the web works, and how to start building websites with HTML, CSS, and WordPress.",
};

const topics = [
  {
    icon: Monitor,
    title: "What is a Website?",
    text: "A website is a collection of web pages hosted on a server and accessed via the internet. Each page is a document written in HTML that can include text, images, videos, and links to other pages. Websites are identified by domain names (like google.com) and are stored on web servers that deliver them to your browser when you visit.",
  },
  {
    icon: Globe,
    title: "How the Web Works",
    text: "When you type a URL into your browser, it sends a request to a DNS server to find the IP address of the website, then requests the page from that server. The server sends back HTML, CSS, and other files, and your browser renders them into a visual page. This client-server model is the foundation of the entire internet.",
  },
  {
    icon: Code2,
    title: "HTML, CSS & WordPress",
    text: "HTML provides the structure and content of a webpage. CSS controls how it looks — colors, layout, fonts. WordPress is a tool that lets you build websites visually without writing code, using themes and drag-and-drop builders like Elementor. Most modern websites use a combination of all three.",
  },
  {
    icon: BookOpen,
    title: "Getting Started",
    text: "Start by learning basic HTML tags, then add CSS to style your pages. Once comfortable, explore WordPress to build complete sites faster. Our reference guides cover everything from simple text formatting to advanced layouts with Flexbox and Elementor.",
  },
];

export default function IntroPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-brand-600 to-brand-400 bg-clip-text text-transparent">
          Intro to Web Development
        </h1>
        <p className="text-lg" style={{ color: "var(--color-text-secondary)" }}>
          Everything you need to know before building your first website
        </p>
      </div>

      <div className="space-y-6">
        {topics.map((topic) => (
          <div
            key={topic.title}
            className="rounded-xl border p-6"
            style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}
          >
            <div className="flex gap-4">
              <div className="shrink-0 p-2.5 rounded-lg" style={{ backgroundColor: "var(--color-brand-50)" }}>
                <topic.icon className="h-5 w-5" style={{ color: "var(--color-brand-500)" }} />
              </div>
              <div>
                <h2 className="text-lg font-semibold mb-2">{topic.title}</h2>
                <p style={{ color: "var(--color-text-secondary)" }}>{topic.text}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 text-center">
        <p className="mb-4" style={{ color: "var(--color-text-secondary)" }}>Ready to start coding?</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/html" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium text-white transition-all hover:opacity-90" style={{ backgroundColor: "var(--color-brand-500)" }}>
            Learn HTML <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link href="/css" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all hover:opacity-80" style={{ color: "var(--color-brand-500)", backgroundColor: "var(--color-brand-50)" }}>
            Learn CSS <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link href="/wordpress" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all hover:opacity-80" style={{ color: "var(--color-brand-500)", backgroundColor: "var(--color-brand-50)" }}>
            Learn WordPress <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}