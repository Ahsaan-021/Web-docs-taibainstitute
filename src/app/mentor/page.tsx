import {
  Users, Globe, Award, Sparkles, Code2, Layout, ShoppingCart, Palette,
  Target, Lightbulb, Briefcase, Star,
  Check, ArrowRight, Quote,
} from "lucide-react";
import Link from "next/link";

const WHATSAPP_URL = "https://wa.me/9230988298812";

const marqueeLogos = [
  { name: "HTML", src: "https://cdn.simpleicons.org/html5/E34F26", color: "#E34F26" },
  { name: "CSS", src: "https://cdn.simpleicons.org/css/1572B6", color: "#1572B6" },
  { name: "JavaScript", src: "https://cdn.simpleicons.org/javascript/F7DF1E", color: "#C9B200" },
  { name: "WordPress", src: "https://cdn.simpleicons.org/wordpress/21759B", color: "#21759B" },
  { name: "Elementor", src: "https://cdn.simpleicons.org/elementor/92003B", color: "#92003B" },
  { name: "Shopify", src: "https://cdn.simpleicons.org/shopify/7AB55C", color: "#7AB55C" },
  { name: "Wix", src: "https://cdn.simpleicons.org/wix/0C6EFC", color: "#0C6EFC" },
  { name: "Figma", src: "https://cdn.simpleicons.org/figma/F24E1E", color: "#F24E1E" },
];

const stats = [
  { icon: Award, value: "5", label: "Years Experience" },
  { icon: Users, value: "450+", label: "Projects Delivered" },
  { icon: Globe, value: "World", label: "Global Reach" },
  { icon: Sparkles, value: "AI", label: "Assisted Workflow" },
];

const skills = [
  {
    icon: Code2,
    title: "Frontend Development",
    years: "5 years",
    proficiency: 95,
    color: "var(--color-brand-500)",
    skills: ["HTML5 Semantic Markup", "CSS3 (Flexbox, Grid)", "Responsive Design", "Mobile-first Development"],
  },
  {
    icon: Layout,
    title: "WordPress & Elementor",
    years: "3+ years",
    proficiency: 90,
    color: "var(--color-accent-600)",
    skills: ["WordPress Setup & Config", "Theme Development", "Elementor Page Builder", "Custom Post Types"],
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce Platforms",
    years: "2+ years",
    proficiency: 85,
    color: "var(--color-cta-500)",
    skills: ["Shopify Store Setup", "WooCommerce Config", "Product Page Design", "Payment Integration"],
  },
  {
    icon: Palette,
    title: "Design & Optimization",
    years: "3+ years",
    proficiency: 88,
    color: "var(--color-brand-700)",
    skills: ["Web Performance", "SEO Best Practices", "Accessibility Standards", "AI Tools (ChatGPT, Claude, Elementor AI)"],
  },
];

const philosophy = [
  {
    icon: Target,
    title: "Practical & Project-Based",
    description: "Every concept is taught with hands-on projects. You're not just learning theory—you're building real websites from day one.",
    keyPoint: "Learn by doing, not by watching",
    color: "var(--color-brand-500)",
  },
  {
    icon: Lightbulb,
    title: "Clear Explanations",
    description: "I break down complex concepts into simple, understandable steps. No jargon overload. Just clear, practical explanations.",
    keyPoint: "Simplified complex topics",
    color: "var(--color-accent-600)",
  },
  {
    icon: Briefcase,
    title: "Industry Standards",
    description: "Everything I teach follows real-world best practices. You'll learn professional workflows and modern techniques used in the industry.",
    keyPoint: "Professional-grade skills",
    color: "var(--color-cta-500)",
  },
];

const successStories = [
  {
    name: "Ali Raza",
    before: "Student → Web Developer",
    quote: "From absolute zero to building client websites. The step-by-step approach made everything click.",
  },
  {
    name: "Fatima Khan",
    before: "Student → Freelancer",
    quote: "I started freelancing after the WordPress section. The real-world workflow is exactly what the industry uses.",
  },
  {
    name: "Usman Tariq",
    before: "Student → Agency Work",
    quote: "The mentor's practical style is unmatched. Every lesson ended with something I could immediately apply.",
  },
  {
    name: "Zainab Ahmed",
    before: "Student → Frontend Developer",
    quote: "HTML and CSS finally made sense. The live code examples and patient explanations changed everything for me.",
  },
];

export default function MentorPage() {
  return (
    <div>
      {/* ===== HERO PROFILE ===== */}
      <section className="mentor-hero relative overflow-hidden">
        <div className="hero-grid absolute inset-0" />
        <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full blur-3xl opacity-30" style={{ backgroundColor: "#2dd4bf" }} />
        <div className="absolute inset-x-0 bottom-0 h-16" style={{ background: "linear-gradient(to top, var(--color-surface), transparent)" }} />

        <div className="relative mx-auto max-w-3xl px-4 py-16 md:py-20 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold mb-7" style={{ backgroundColor: "rgba(255,255,255,0.12)", color: "#ffffff", border: "1px solid rgba(255,255,255,0.25)" }}>
            <Sparkles className="h-3 w-3" style={{ color: "#2dd4bf" }} />
            Your Instructor
          </div>

          <div className="mx-auto mb-6 w-fit rounded-full p-1.5" style={{ background: "linear-gradient(135deg, #2dd4bf, #818cf8)" }}>
            <img
              src="https://res.cloudinary.com/akvujdr3/image/upload/v1785224163/mentor_xwwhtf.png"
              alt="Ahsan Yousaf"
              className="w-36 h-36 md:w-44 md:h-44 rounded-full object-cover border-4 shadow-2xl"
              style={{ borderColor: "rgba(11,16,32,0.35)" }}
            />
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold mb-2 tracking-tight text-gradient">Ahsan Yousaf</h1>
          <p className="text-lg md:text-xl font-medium mb-6" style={{ color: "rgba(255,255,255,0.9)" }}>
            Web Developer &amp; Technical Instructor
          </p>
          <div className="mx-auto h-1 w-20 rounded-full mb-9" style={{ backgroundColor: "#2dd4bf" }} />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-2xl mx-auto">
            {stats.map((s) => (
              <div key={s.label} className="glass p-4 rounded-2xl">
                <s.icon className="h-5 w-5 mx-auto mb-1.5" style={{ color: "#2dd4bf" }} />
                <div className="text-2xl font-extrabold text-white tracking-tight">{s.value}</div>
                <div className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.8)" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== LOGO MARQUEE ===== */}
      <section className="py-10 border-b" style={{ backgroundColor: "var(--color-surface)", borderColor: "var(--color-border)" }}>
        <div className="mx-auto max-w-7xl px-4 mb-6 text-center">
          <p className="text-xs font-semibold tracking-widest uppercase" style={{ color: "var(--color-text-tertiary)" }}>
            Working with industry-standard tools
          </p>
        </div>
        <div className="overflow-hidden" style={{ maskImage: "linear-gradient(to right, transparent, black 12%, black 88%, transparent)" }}>
          <div className="animate-marquee flex w-max items-center gap-14">
            {[...marqueeLogos, ...marqueeLogos, ...marqueeLogos].map((logo, i) => (
              <div key={`${logo.name}-${i}`} className="flex items-center gap-3 shrink-0">
                <img src={logo.src} alt={logo.name} className="h-8 w-8" loading="lazy" />
                <span className="text-lg font-extrabold tracking-tight" style={{ color: logo.color }}>{logo.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ABOUT ===== */}
      <section className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <h2 className="text-2xl md:text-3xl font-extrabold mb-10 tracking-tight text-center">About Ahsan</h2>
        <div className="grid md:grid-cols-[2fr_3fr] gap-10">
          <div className="p-6 rounded-xl border-l-4" style={{ borderLeftColor: "var(--color-brand-500)", backgroundColor: "color-mix(in srgb, var(--color-brand-500) 5%, var(--color-surface))" }}>
            <Quote className="h-8 w-8 mb-4" style={{ color: "var(--color-brand-500)" }} />
            <p className="text-lg italic leading-relaxed font-medium" style={{ color: "var(--color-brand-600)" }}>
              "I believe anyone can learn web development with the right guidance and practical examples."
            </p>
            <div className="flex flex-wrap gap-2 mt-6">
              {["Web Development", "WordPress & Elementor", "Responsive Design", "Technical Mentorship", "AI-Assisted Workflow", "1-on-1 Coaching"].map((t) => (
                <span key={t} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium" style={{ backgroundColor: "color-mix(in srgb, var(--color-brand-500) 12%, transparent)", color: "var(--color-brand-600)" }}>
                  <Check className="h-3 w-3" />
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="space-y-5 leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
            <p>
              With over 5 years of hands-on experience in web development, I've delivered 450+ projects for clients across
              different industries. From startups to established businesses, I've helped them build professional,
              high-performing websites.
            </p>
            <p>
              My teaching approach is simple: practical, step-by-step, with real-world examples. I don't believe in
              overwhelming students with complex theory. Instead, I focus on giving you the exact skills you need to
              build real websites.
            </p>
            <p>
              Beyond teaching, I continue to work on commercial projects and stay updated with the latest web
              development trends. This ensures that everything I teach is current and industry-relevant.
            </p>
            <p className="font-semibold" style={{ color: "var(--color-text-primary)" }}>
              My goal is simple: help you go from beginner to confident developer.
            </p>
          </div>
        </div>
      </section>

      {/* ===== SKILLS MATRIX ===== */}
      <section className="py-16 md:py-20" style={{ backgroundColor: "var(--color-surface-secondary)" }}>
        <div className="mx-auto max-w-7xl px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-extrabold mb-3 tracking-tight">Areas of Expertise</h2>
            <p style={{ color: "var(--color-text-secondary)" }}>Proven skills across the web development spectrum</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skill) => (
              <div key={skill.title} className="card-lift p-7 rounded-xl border flex flex-col" style={{ backgroundColor: "var(--color-surface)" }}>
                <div className="inline-flex p-3 rounded-xl mb-4 w-fit shadow-md" style={{ backgroundColor: "color-mix(in srgb, var(--color-brand-500) 10%, transparent)" }}>
                  <skill.icon className="h-6 w-6" style={{ color: skill.color }} />
                </div>
                <h3 className="font-bold mb-1 tracking-tight">{skill.title}</h3>
                <div className="text-xs mb-4" style={{ color: "var(--color-text-tertiary)" }}>{skill.years}</div>
                <div className="flex flex-col gap-2 mb-6 flex-1">
                  {skill.skills.map((s) => (
                    <div key={s} className="flex items-center gap-2 text-xs" style={{ color: "var(--color-text-secondary)" }}>
                      <Check className="h-3.5 w-3.5 shrink-0" style={{ color: skill.color }} />
                      {s}
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span style={{ color: "var(--color-text-tertiary)" }}>Proficiency</span>
                    <span className="font-bold" style={{ color: skill.color }}>{skill.proficiency}%</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: "var(--color-surface-tertiary)" }}>
                    <div className="h-full rounded-full" style={{ width: `${skill.proficiency}%`, backgroundColor: skill.color }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TEACHING PHILOSOPHY ===== */}
      <section className="mx-auto max-w-7xl px-4 py-16 md:py-20">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-extrabold mb-3 tracking-tight">How I Teach</h2>
          <p style={{ color: "var(--color-text-secondary)" }}>A practical approach to web development education</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {philosophy.map((p) => (
            <div key={p.title} className="card-lift p-8 rounded-xl border" style={{ backgroundColor: "var(--color-surface)" }}>
              <div className="inline-flex p-3.5 rounded-xl mb-5 shadow-md" style={{ backgroundColor: "color-mix(in srgb, var(--color-brand-500) 10%, transparent)" }}>
                <p.icon className="h-7 w-7" style={{ color: p.color }} />
              </div>
              <h3 className="text-lg font-bold mb-2 tracking-tight">{p.title}</h3>
              <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--color-text-secondary)" }}>{p.description}</p>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full" style={{ backgroundColor: "color-mix(in srgb, var(--color-brand-500) 10%, transparent)", color: "var(--color-brand-600)" }}>
                <Check className="h-3 w-3" />
                {p.keyPoint}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== SUCCESS STORIES ===== */}
      <section className="py-16 md:py-20" style={{ backgroundColor: "var(--color-surface-secondary)" }}>
        <div className="mx-auto max-w-7xl px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-extrabold mb-3 tracking-tight">Transforming Lives Through Education</h2>
            <p style={{ color: "var(--color-text-secondary)" }}>Real success stories from real students</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {successStories.map((story) => (
              <div key={story.name} className="card-lift p-7 rounded-xl border" style={{ backgroundColor: "var(--color-surface)" }}>
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-sm italic leading-relaxed mb-5" style={{ color: "var(--color-text-secondary)" }}>
                  "{story.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center text-white text-sm font-bold">
                    {story.name.charAt(0)}
                  </div>
                  <div>
                    <div className="text-sm font-bold">{story.name}</div>
                    <div className="text-xs" style={{ color: "var(--color-text-tertiary)" }}>{story.before}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="mx-auto max-w-7xl px-4 py-16 md:py-20">
        <div className="relative overflow-hidden rounded-2xl p-10 md:p-16 text-center" style={{ backgroundColor: "var(--color-brand-600)" }}>
          <div className="absolute inset-0 bg-gradient-to-r from-brand-600 to-accent-500" />
          <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full blur-3xl opacity-25" style={{ backgroundColor: "#ffffff" }} />
          <div className="relative">
            <h2 className="text-2xl md:text-4xl font-extrabold text-white mb-4 tracking-tight">Start Learning Today</h2>
            <p className="max-w-xl mx-auto mb-8" style={{ color: "rgba(255,255,255,0.9)" }}>
              Get access to comprehensive web development courses
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-7 py-3.5 rounded-lg text-sm font-bold text-white transition-all hover:opacity-90 hover:-translate-y-0.5 shadow-xl shadow-cta-500/40"
                style={{ backgroundColor: "var(--color-cta-500)" }}
              >
                Contact on WhatsApp <ArrowRight className="h-4 w-4" />
              </a>
              <Link href="/html" className="inline-flex items-center gap-1.5 px-7 py-3.5 rounded-lg text-sm font-bold border-2 transition-all hover:bg-black hover:text-white" style={{ borderColor: "rgba(255,255,255,0.6)", color: "#ffffff" }}>
                Explore Courses
              </Link>
            </div>
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-1 mt-6 text-sm" style={{ color: "rgba(255,255,255,0.9)" }}>
              <span>5 Years Experience</span>
              <span>450+ Projects</span>
              <span>Lifetime Access</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
