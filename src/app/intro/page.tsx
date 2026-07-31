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
    badge: "from-brand-500 to-brand-700",
  },
  {
    icon: Globe,
    title: "How the Web Works",
    text: "When you type a URL into your browser, it sends a request to a DNS server to find the IP address of the website, then requests the page from that server. The server sends back HTML, CSS, and other files, and your browser renders them into a visual page. This client-server model is the foundation of the entire internet.",
    badge: "from-sky-500 to-blue-600",
  },
  {
    icon: Code2,
    title: "HTML, CSS & WordPress",
    text: "HTML provides the structure and content of a webpage. CSS controls how it looks — colors, layout, fonts. WordPress is a tool that lets you build websites visually without writing code, using themes and drag-and-drop builders like Elementor. Most modern websites use a combination of all three.",
    badge: "from-violet-500 to-purple-600",
  },
  {
    icon: BookOpen,
    title: "Getting Started",
    text: "Start by learning basic HTML tags, then add CSS to style your pages. Once comfortable, explore WordPress to build complete sites faster. Our reference guides cover everything from simple text formatting to advanced layouts with Flexbox and Elementor.",
    badge: "from-emerald-500 to-teal-600",
  },
];

export default function IntroPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 md:py-16">
      <div className="text-center mb-14">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium mb-5 border shadow-sm" style={{ backgroundColor: "color-mix(in srgb, var(--color-brand-500) 10%, transparent)", color: "var(--color-brand-500)", borderColor: "color-mix(in srgb, var(--color-brand-500) 20%, transparent)" }}>
          <BookOpen className="h-3 w-3" />
          Getting Started
        </div>
        <h1 className="text-3xl md:text-5xl font-extrabold mb-4 tracking-tight bg-gradient-to-r from-brand-600 to-brand-400 bg-clip-text text-transparent">
          Intro to Web Development
        </h1>
        <p className="text-lg" style={{ color: "var(--color-text-secondary)" }}>
          Everything you need to know before building your first website
        </p>
      </div>

      <div className="space-y-6">
        {topics.map((topic, i) => {
          const alternate = i % 2 === 1;
          return (
            <div
              key={topic.title}
              className="card-lift rounded-2xl border p-7 md:p-8"
              style={{ backgroundColor: "var(--color-surface)" }}
            >
              {alternate ? (
                <div className="flex flex-col items-center text-center gap-5">
                  <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${topic.badge} shadow-lg shadow-brand-500/20`}>
                    <topic.icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold mb-3 tracking-tight">{topic.title}</h2>
                    <p className="leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>{topic.text}</p>
                  </div>
                </div>
              ) : (
                <div className="flex gap-5 md:gap-6">
                  <div className={`shrink-0 self-start inline-flex p-4 rounded-2xl bg-gradient-to-br ${topic.badge} shadow-lg shadow-brand-500/20`}>
                    <topic.icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold mb-3 tracking-tight">{topic.title}</h2>
                    <p className="leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>{topic.text}</p>
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {/* Image break */}
        <div className="relative overflow-hidden rounded-2xl border min-h-[220px] shadow-xl shadow-brand-500/5" style={{ borderColor: "var(--color-border)" }}>
          <img
            src="https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?q=80&w=1400&auto=format&fit=crop"
            alt="Code on a laptop screen"
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-950/80 via-brand-900/40 to-transparent flex items-center">
            <p className="px-8 md:px-12 max-w-md text-white text-lg md:text-xl font-semibold leading-relaxed">
              Every website is built with three core technologies — structure, style, and content management.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-12 text-center">
        <p className="mb-5" style={{ color: "var(--color-text-secondary)" }}>Ready to start coding?</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/html" className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg text-sm font-semibold text-white transition-all hover:opacity-90 hover:-translate-y-0.5 shadow-lg shadow-brand-500/25" style={{ backgroundColor: "var(--color-brand-500)" }}>
            Learn HTML <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link href="/css" className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all hover:opacity-90 border" style={{ color: "var(--color-brand-500)", backgroundColor: "color-mix(in srgb, var(--color-brand-500) 8%, transparent)", borderColor: "color-mix(in srgb, var(--color-brand-500) 20%, transparent)" }}>
            Learn CSS <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link href="/wordpress" className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all hover:opacity-90 border" style={{ color: "var(--color-brand-500)", backgroundColor: "color-mix(in srgb, var(--color-brand-500) 8%, transparent)", borderColor: "color-mix(in srgb, var(--color-brand-500) 20%, transparent)" }}>
            Learn WordPress <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
