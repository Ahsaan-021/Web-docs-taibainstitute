"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Code2, Globe, BookOpen, ArrowRight, Monitor, Zap, Sparkles,
  Award, Users, Star, Check, ChevronDown, GraduationCap,
  Wrench, Rocket, Layout,
} from "lucide-react";

const rotatingLogos = [
  { name: "HTML", color: "#E34F26", src: "https://cdn.simpleicons.org/html5/E34F26" },
  { name: "CSS", color: "#1572B6", src: "https://cdn.simpleicons.org/css/1572B6" },
  { name: "JavaScript", color: "#F7DF1E", src: "https://cdn.simpleicons.org/javascript/F7DF1E" },
  { name: "WordPress", color: "#21759B", src: "https://cdn.simpleicons.org/wordpress/21759B" },
  { name: "Elementor", color: "#92003B", src: "https://cdn.simpleicons.org/elementor/92003B" },
  { name: "Shopify", color: "#7AB55C", src: "https://cdn.simpleicons.org/shopify/7AB55C" },
  { name: "Wix", color: "#0C6EFC", src: "https://cdn.simpleicons.org/wix/0C6EFC" },
  { name: "Figma", color: "#F24E1E", src: "https://cdn.simpleicons.org/figma/F24E1E" },
];

const aiTools = [
  {
    name: "ChatGPT",
    sub: "Content, copy & debugging",
    text: "Lesson notes, page copy aur code errors ko tez samajhne aur theek karne ke liye.",
    src: "https://cdn.jsdelivr.net/npm/simple-icons@13/icons/openai.svg",
    color: "#10A37F",
    tag: "AI Assistant",
    tagBg: "color-mix(in srgb, var(--color-brand-500) 12%, transparent)",
    tagColor: "var(--color-brand-600)",
    invert: true,
  },
  {
    name: "Claude",
    sub: "Long code review & planning",
    text: "Poora project ek saath review karna, structure plan karna aur documentation likhna.",
    src: "https://cdn.simpleicons.org/claude/D97757",
    color: "#D97757",
    tag: "AI Assistant",
    tagBg: "color-mix(in srgb, var(--color-cta-500) 12%, transparent)",
    tagColor: "var(--color-cta-600)",
    invert: false,
  },
  {
    name: "Elementor AI (Angie)",
    sub: "Design inside Elementor",
    text: "Elementor ke andar hi text, image aur layout AI se banana — design ke waqt hi.",
    src: "https://cdn.simpleicons.org/elementor/92003B",
    color: "#92003B",
    tag: "Design AI",
    tagBg: "color-mix(in srgb, var(--color-accent-500) 12%, transparent)",
    tagColor: "var(--color-accent-600)",
    invert: false,
  },
];

const valueCards = [
  {
    icon: Code2,
    title: "Learn by Doing",
    description: "Interactive code examples with instant live preview. Write code, see results immediately.",
  },
  {
    icon: GraduationCap,
    title: "Expert Guidance",
    description: "5 years of professional experience. Real-world techniques and industry best practices.",
  },
  {
    icon: Wrench,
    title: "Real Tools & Tech",
    description: "HTML, CSS, JavaScript, WordPress, Elementor, Shopify, Wix, Figma and AI tools — used by professionals worldwide.",
  },
  {
    icon: Award,
    title: "Career Ready",
    description: "Portfolio-building projects. Job-ready skills. Professional development pathway.",
  },
];

const techStack = [
  { name: "HTML5", sub: "Markup Language", src: "https://cdn.simpleicons.org/html5/E34F26", color: "#E34F26", tag: "Language", tagBg: "color-mix(in srgb, var(--color-brand-500) 12%, transparent)", tagColor: "var(--color-brand-600)" },
  { name: "CSS3", sub: "Styling & Layout", src: "https://cdn.simpleicons.org/css/1572B6", color: "#1572B6", tag: "Language", tagBg: "color-mix(in srgb, var(--color-brand-500) 12%, transparent)", tagColor: "var(--color-brand-600)" },
  { name: "JavaScript", sub: "Interactivity", src: "https://cdn.simpleicons.org/javascript/F7DF1E", color: "#F7DF1E", tag: "Language", tagBg: "color-mix(in srgb, var(--color-brand-500) 12%, transparent)", tagColor: "var(--color-brand-600)" },
  { name: "WordPress", sub: "CMS Platform", src: "https://cdn.simpleicons.org/wordpress/21759B", color: "#21759B", tag: "CMS", tagBg: "color-mix(in srgb, var(--color-accent-500) 12%, transparent)", tagColor: "var(--color-accent-600)" },
  { name: "Elementor", sub: "Visual Builder", src: "https://cdn.simpleicons.org/elementor/92003B", color: "#92003B", tag: "Page Builder", tagBg: "color-mix(in srgb, var(--color-cta-500) 12%, transparent)", tagColor: "var(--color-cta-600)" },
  { name: "Shopify", sub: "E-Commerce Store", src: "https://cdn.simpleicons.org/shopify/7AB55C", color: "#7AB55C", tag: "E-Commerce", tagBg: "color-mix(in srgb, var(--color-accent-500) 12%, transparent)", tagColor: "var(--color-accent-600)" },
  { name: "Wix", sub: "Website Builder", src: "https://cdn.simpleicons.org/wix/0C6EFC", color: "#0C6EFC", tag: "Builder", tagBg: "color-mix(in srgb, var(--color-brand-500) 12%, transparent)", tagColor: "var(--color-brand-600)" },
  { name: "Figma", sub: "UI/UX Design", src: "https://cdn.simpleicons.org/figma/F24E1E", color: "#F24E1E", tag: "Design", tagBg: "color-mix(in srgb, var(--color-cta-500) 12%, transparent)", tagColor: "var(--color-cta-600)" },
];

const curriculum = [
  {
    icon: BookOpen,
    badge: "Level 1",
    title: "Foundation",
    subtitle: "HTML & CSS Basics",
    timeline: "4 Weeks",
    bg: "color-mix(in srgb, var(--color-brand-500) 6%, var(--color-surface))",
    badgeBg: "color-mix(in srgb, var(--color-brand-500) 14%, transparent)",
    href: "/html",
    modules: [
      "Introduction to HTML",
      "HTML Elements & Structure",
      "Introduction to CSS",
      "Styling & Layouts",
    ],
  },
  {
    icon: Rocket,
    badge: "Level 2",
    title: "Intermediate",
    subtitle: "WordPress & Design",
    timeline: "6 Weeks",
    bg: "color-mix(in srgb, var(--color-accent-500) 6%, var(--color-surface))",
    badgeBg: "color-mix(in srgb, var(--color-accent-500) 14%, transparent)",
    href: "/wordpress",
    modules: [
      "WordPress Basics",
      "Installing Themes",
      "Elementor Page Builder",
      "Responsive Layouts",
      "WooCommerce Intro",
    ],
  },
  {
    icon: Star,
    badge: "Level 3",
    title: "Advanced",
    subtitle: "Professional Development",
    timeline: "4 Weeks",
    bg: "color-mix(in srgb, var(--color-cta-500) 6%, var(--color-surface))",
    badgeBg: "color-mix(in srgb, var(--color-cta-500) 14%, transparent)",
    href: "/wordpress",
    modules: [
      "Advanced WordPress",
      "Custom Plugins",
      "Performance Optimization",
      "Professional Workflow",
    ],
  },
];

const testimonials = [
  {
    name: "Ali Raza",
    role: "Beginner → Web Developer",
    quote: "This course changed my career! I learned exactly what I needed and now I'm building websites for clients.",
  },
  {
    name: "Fatima Khan",
    role: "Student",
    quote: "The instructor explains everything so clearly. The live code examples made learning HTML and CSS actually fun.",
  },
  {
    name: "Usman Tariq",
    role: "Freelancer",
    quote: "The Elementor section alone was worth it. I built my first client website with WordPress after just a few weeks.",
  },
];

const faqs = [
  {
    q: "What level is this course suitable for?",
    a: "This course is designed for complete beginners. No prior web development experience is needed.",
  },
  {
    q: "How long will it take to complete?",
    a: "Depending on your pace, most students complete the course in 8-10 weeks with 5-7 hours per week.",
  },
  {
    q: "Do I get lifetime access?",
    a: "Yes! Once enrolled, you have lifetime access to all course materials and future updates.",
  },
  {
    q: "Can I interact with the instructor?",
    a: "Absolutely! You have access to Q&A sessions, WhatsApp support, and 1-on-1 mentoring opportunities.",
  },
  {
    q: "Is there a money-back guarantee?",
    a: "Yes, we offer a 30-day money-back guarantee if you're not completely satisfied.",
  },
];

const trustBadges = [
  { icon: Award, text: "5 Years Experience" },
  { icon: Users, text: "450+ Projects" },
  { icon: Zap, text: "Real-world Mentorship" },
  { icon: Sparkles, text: "AI-Powered Workflow" },
];

export default function HomePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [logoIndex, setLogoIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setLogoIndex((i) => (i + 1) % rotatingLogos.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  const current = rotatingLogos[logoIndex];

  return (
    <div>
      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden" style={{ backgroundColor: "var(--color-brand-600)" }}>
        <div className="absolute inset-0 bg-gradient-to-r from-brand-600 via-brand-500 to-accent-500" />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.6) 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full blur-3xl opacity-30" style={{ backgroundColor: "#00d4ff" }} />
        <div className="absolute -bottom-32 -left-24 h-96 w-96 rounded-full blur-3xl opacity-20" style={{ backgroundColor: "#ffffff" }} />

        <div className="relative mx-auto max-w-7xl px-4 py-20 md:py-28 grid md:grid-cols-[3fr_2fr] gap-12 items-center">
          <div className="text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold mb-6" style={{ backgroundColor: "rgba(255,255,255,0.15)", color: "#ffffff" }}>
              <Sparkles className="h-3 w-3" />
              Master Web Development
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-[1.1] tracking-tight text-white mb-5">
              Learn Web Development Like a Pro
            </h1>
            <p className="text-lg md:text-xl max-w-xl mx-auto md:mx-0 leading-relaxed" style={{ color: "rgba(255,255,255,0.9)" }}>
              Industry-ready skills in HTML, CSS, JavaScript, WordPress, Elementor, Shopify, Wix, Figma & AI Tools
            </p>

            <div className="flex flex-wrap justify-center md:justify-start gap-2 mt-6">
              {trustBadges.map((b) => (
                <span key={b.text} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium" style={{ backgroundColor: "rgba(255,255,255,0.12)", color: "#ffffff" }}>
                  <b.icon className="h-3 w-3" />
                  {b.text}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap justify-center md:justify-start gap-3 mt-8">
              <Link
                href="/intro"
                className="inline-flex items-center gap-1.5 px-6 py-3 rounded-lg text-sm font-bold text-white transition-all hover:opacity-90 hover:-translate-y-0.5 shadow-xl shadow-cta-500/40"
                style={{ backgroundColor: "var(--color-cta-500)" }}
              >
                Start Learning <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/html"
                className="inline-flex items-center gap-1.5 px-6 py-3 rounded-lg text-sm font-semibold text-white border-2 transition-all hover:bg-white hover:text-brand-600"
                style={{ borderColor: "rgba(255,255,255,0.6)" }}
              >
                View Curriculum
              </Link>
            </div>
          </div>

          {/* Rotating official logo circle */}
          <div className="hidden md:flex relative h-80 items-center justify-center">
            <div className="absolute h-64 w-64 rounded-full bg-white/10 backdrop-blur-sm border border-white/20" />
            <div
              key={logoIndex}
              className="animate-fade-in absolute h-44 w-44 rounded-full bg-white shadow-2xl flex flex-col items-center justify-center gap-3"
            >
              <img src={current.src} alt={current.name} className="h-20 w-20" loading="lazy" />
              <span className="text-sm font-extrabold tracking-wide" style={{ color: current.color }}>
                {current.name}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ===== VALUE CARDS ===== */}
      <section className="mx-auto max-w-7xl px-4 py-16 md:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {valueCards.map((card) => (
            <div key={card.title} className="card-lift p-7 rounded-xl border" style={{ backgroundColor: "var(--color-surface)" }}>
              <div className="inline-flex p-3 rounded-xl mb-5 shadow-md shadow-brand-500/15" style={{ backgroundColor: "color-mix(in srgb, var(--color-brand-500) 12%, transparent)" }}>
                <card.icon className="h-6 w-6" style={{ color: "var(--color-brand-500)" }} />
              </div>
              <h3 className="text-lg font-bold mb-2 tracking-tight">{card.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>{card.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== TECH STACK ===== */}
      <section className="py-16 md:py-20" style={{ backgroundColor: "var(--color-surface-secondary)" }}>
        <div className="mx-auto max-w-7xl px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-4xl font-extrabold mb-3 tracking-tight">Master These Technologies</h2>
            <p className="max-w-xl mx-auto" style={{ color: "var(--color-text-secondary)" }}>
              Industry-standard tools used by professional developers
            </p>
          </div>

          <div className="mx-auto max-w-5xl grid grid-cols-2 lg:grid-cols-4 gap-6">
            {techStack.map((tech) => (
              <div key={tech.name} className="group relative flex flex-col items-center gap-2 p-6 rounded-xl border transition-all duration-300 hover:-translate-y-1" style={{ backgroundColor: "var(--color-surface)", borderColor: "var(--color-border)" }}>
                <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full text-[10px] font-bold" style={{ backgroundColor: tech.tagBg, color: tech.tagColor }}>
                  {tech.tag}
                </span>
                <div className="p-3 rounded-xl transition-all duration-300 group-hover:scale-110 group-hover:rotate-3" style={{ backgroundColor: "color-mix(in srgb, var(--color-brand-500) 10%, transparent)" }}>
                  <img src={tech.src} alt={tech.name} className="h-8 w-8" loading="lazy" />
                </div>
                <div className="text-sm font-bold">{tech.name}</div>
                <div className="text-xs" style={{ color: "var(--color-text-tertiary)" }}>{tech.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== AI WORKFLOW ===== */}
      <section className="mx-auto max-w-7xl px-4 py-16 md:py-20">
        <div className="text-center mb-12">
          <div
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold mb-4"
            style={{
              backgroundColor: "color-mix(in srgb, var(--color-brand-500) 12%, transparent)",
              color: "var(--color-brand-600)",
            }}
          >
            <Sparkles className="h-3.5 w-3.5" />
            AI-Powered Workflow
          </div>
          <h2 className="text-2xl md:text-4xl font-extrabold mb-3 tracking-tight">AI Tools We Work With</h2>
          <p className="max-w-xl mx-auto" style={{ color: "var(--color-text-secondary)" }}>
            Design aur code ko tez karne ke liye — idea se le kar final page tak.
          </p>
        </div>

        <div className="mx-auto max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-6">
          {aiTools.map((tool) => (
            <div
              key={tool.name}
              className="card-lift group relative flex flex-col p-6 rounded-xl border"
              style={{ backgroundColor: "var(--color-surface)", borderColor: "var(--color-border)" }}
            >
              <span
                className="absolute top-3 right-3 px-2 py-0.5 rounded-full text-[10px] font-bold"
                style={{ backgroundColor: tool.tagBg, color: tool.tagColor }}
              >
                {tool.tag}
              </span>

              <div className="flex items-center gap-3 mb-4 pr-16">
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: "color-mix(in srgb, var(--color-brand-500) 10%, transparent)" }}
                >
                  <img
                    src={tool.src}
                    alt={tool.name}
                    className={`h-7 w-7 ${tool.invert ? "dark:invert" : ""}`}
                    loading="lazy"
                  />
                </div>
                <div className="min-w-0">
                  <div className="text-base font-bold leading-tight">{tool.name}</div>
                  <div className="text-xs" style={{ color: "var(--color-text-tertiary)" }}>{tool.sub}</div>
                </div>
              </div>

              <p className="text-sm leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
                {tool.text}
              </p>
            </div>
          ))}
        </div>

        <p className="text-center text-xs mt-8" style={{ color: "var(--color-text-tertiary)" }}>
          AI se draft, insaan se final — har cheez review karke hi ship hoti hai.
        </p>
      </section>

      {/* ===== CURRICULUM ===== */}
      <section className="mx-auto max-w-7xl px-4 py-16 md:py-20">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-4xl font-extrabold mb-3 tracking-tight">Your Learning Path</h2>
          <p className="max-w-xl mx-auto" style={{ color: "var(--color-text-secondary)" }}>
            Structured journey from beginner to professional
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {curriculum.map((level) => (
            <div key={level.title} className="card-lift flex flex-col p-8 rounded-xl border" style={{ backgroundColor: level.bg }}>
              <div className="flex items-center justify-between mb-6">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold" style={{ backgroundColor: level.badgeBg, color: "var(--color-text-primary)" }}>
                  {level.badge}
                </span>
                <span className="text-xs font-medium" style={{ color: "var(--color-text-tertiary)" }}>{level.timeline}</span>
              </div>
              <div className="inline-flex p-3 rounded-xl mb-4 w-fit shadow-md" style={{ backgroundColor: "var(--color-surface)" }}>
                <level.icon className="h-6 w-6" style={{ color: "var(--color-brand-500)" }} />
              </div>
              <h3 className="text-xl font-bold tracking-tight mb-1">{level.title}</h3>
              <p className="text-sm mb-6" style={{ color: "var(--color-text-secondary)" }}>{level.subtitle}</p>
              <div className="flex flex-col gap-2.5 mb-8 flex-1">
                {level.modules.map((m) => (
                  <div key={m} className="flex items-center gap-2.5 text-sm">
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full shrink-0" style={{ backgroundColor: "color-mix(in srgb, var(--color-brand-500) 15%, transparent)" }}>
                      <Check className="h-3 w-3" style={{ color: "var(--color-brand-500)" }} />
                    </span>
                    {m}
                  </div>
                ))}
              </div>
              <Link href={level.href} className="inline-flex items-center gap-1.5 text-sm font-bold group w-fit" style={{ color: "var(--color-brand-500)" }}>
                Explore <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* ===== LEARNING METHOD ===== */}
      <section className="py-16 md:py-20" style={{ backgroundColor: "var(--color-surface-secondary)" }}>
        <div className="mx-auto max-w-7xl px-4 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-2xl md:text-4xl font-extrabold mb-3 tracking-tight">How You'll Learn</h2>
            <p className="mb-6 leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
              Every concept comes with live code examples. You'll write code and see results instantly.
              No setup required, start coding immediately.
            </p>
            <ul className="space-y-3 mb-8">
              {["Interactive code editor", "Live preview", "Immediate feedback", "Hands-on projects"].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm font-medium">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full shrink-0" style={{ backgroundColor: "color-mix(in srgb, var(--color-brand-500) 15%, transparent)" }}>
                    <Check className="h-3.5 w-3.5" style={{ color: "var(--color-brand-500)" }} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <Link href="/html" className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg text-sm font-bold text-white transition-all hover:opacity-90 shadow-lg shadow-brand-500/25" style={{ backgroundColor: "var(--color-brand-500)" }}>
              Try an Example <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="relative rounded-xl overflow-hidden shadow-xl min-h-[260px]">
            <img
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1000&auto=format&fit=crop"
              alt="Developer writing code"
              className="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-600/30 via-transparent to-transparent" />
          </div>
        </div>
      </section>

      {/* ===== INSTRUCTOR PREVIEW ===== */}
      <section className="mx-auto max-w-4xl px-4 py-16 md:py-20 text-center">
        <h2 className="text-2xl md:text-4xl font-extrabold mb-3 tracking-tight">Your Instructor</h2>
        <p className="mb-10" style={{ color: "var(--color-text-secondary)" }}>
          Learn from a professional with real-world experience
        </p>
        <div className="card-lift rounded-2xl border p-8 md:p-12" style={{ backgroundColor: "var(--color-surface)" }}>
          <div className="relative inline-block mb-6">
            <div className="absolute -inset-2 rounded-full bg-gradient-to-tr from-brand-400 to-accent-500 opacity-40 blur-md" />
            <img
              src="https://res.cloudinary.com/akvujdr3/image/upload/v1785224163/mentor_xwwhtf.png"
              alt="Ahsan Yousaf"
              className="relative w-32 h-32 rounded-full object-cover border-4 shadow-xl"
              style={{ borderColor: "var(--color-surface)" }}
            />
          </div>
          <h3 className="text-2xl md:text-3xl font-extrabold mb-1 tracking-tight">Ahsan Yousaf</h3>
          <p className="text-base font-medium mb-5" style={{ color: "var(--color-brand-500)" }}>Web Developer & Technical Instructor</p>
          <p className="max-w-2xl mx-auto leading-relaxed mb-8" style={{ color: "var(--color-text-secondary)" }}>
            With over 5 years of hands-on experience in web development and 450+ delivered projects,
            I bring real-world expertise to every lesson. From HTML and CSS to WordPress, Elementor,
            Shopify and AI-assisted workflows, my goal is to make web development accessible and
            practical for everyone.
          </p>
          <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto mb-8">
            {[
              { icon: Award, value: "5", label: "Years Experience" },
              { icon: Users, value: "450+", label: "Projects" },
              { icon: Globe, value: "World", label: "Global Reach" },
            ].map((s) => (
              <div key={s.label} className="p-4 rounded-xl border" style={{ backgroundColor: "var(--color-surface-secondary)" }}>
                <s.icon className="h-5 w-5 mx-auto mb-1.5" style={{ color: "var(--color-brand-500)" }} />
                <div className="text-xl font-extrabold tracking-tight">{s.value}</div>
                <div className="text-xs" style={{ color: "var(--color-text-secondary)" }}>{s.label}</div>
              </div>
            ))}
          </div>
          <Link href="/mentor" className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg text-sm font-bold text-white transition-all hover:opacity-90 shadow-lg shadow-brand-500/25" style={{ backgroundColor: "var(--color-brand-500)" }}>
            Meet Your Instructor <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="py-16 md:py-20" style={{ backgroundColor: "var(--color-surface-secondary)" }}>
        <div className="mx-auto max-w-7xl px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-4xl font-extrabold mb-3 tracking-tight">What Students Say</h2>
            <p className="max-w-xl mx-auto" style={{ color: "var(--color-text-secondary)" }}>
              Success stories from our learners
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="card-lift p-7 rounded-xl border" style={{ backgroundColor: "var(--color-surface)" }}>
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-sm italic leading-relaxed mb-6" style={{ color: "var(--color-text-secondary)" }}>
                  "{t.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center text-white text-sm font-bold">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div className="text-sm font-bold">{t.name}</div>
                    <div className="text-xs" style={{ color: "var(--color-text-tertiary)" }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-4xl font-extrabold mb-3 tracking-tight">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={faq.q} className="rounded-xl border overflow-hidden" style={{ backgroundColor: "var(--color-surface)", borderColor: "var(--color-border)" }}>
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 p-5 text-left"
                >
                  <span className="text-sm font-bold">{faq.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 transition-transform duration-200 ${openFaq === i ? "rotate-180" : ""}`}
                    style={{ color: "var(--color-brand-500)" }}
                  />
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-5 animate-fade-in text-sm leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <section className="mx-auto max-w-7xl px-4 pb-16 md:pb-24">
        <div className="relative overflow-hidden rounded-2xl border p-10 md:p-16 text-center" style={{ backgroundColor: "var(--color-surface-secondary)" }}>
          <div className="absolute inset-0 bg-gradient-to-br from-brand-500/10 via-transparent to-accent-500/10" />
          <div className="relative">
            <h2 className="text-2xl md:text-4xl font-extrabold mb-4 tracking-tight">Ready to Start Your Web Development Journey?</h2>
            <p className="max-w-xl mx-auto mb-8" style={{ color: "var(--color-text-secondary)" }}>
              Join hundreds of students who've successfully learned with us
            </p>
            <div className="flex flex-wrap justify-center gap-3 mb-6">
              <Link
                href="/intro"
                className="inline-flex items-center gap-1.5 px-7 py-3.5 rounded-lg text-sm font-bold text-white transition-all hover:opacity-90 hover:-translate-y-0.5 shadow-xl shadow-cta-500/30"
                style={{ backgroundColor: "var(--color-cta-500)" }}
              >
                Get Started Now <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/html"
                className="inline-flex items-center gap-1.5 px-7 py-3.5 rounded-lg text-sm font-bold transition-all hover:opacity-90 border-2"
                style={{ borderColor: "var(--color-brand-500)", color: "var(--color-brand-500)" }}
              >
                Browse All Courses
              </Link>
            </div>
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-1 text-sm" style={{ color: "var(--color-text-tertiary)" }}>
              <span>Lifetime access</span>
              <span>Free updates</span>
              <span>Practical projects</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
