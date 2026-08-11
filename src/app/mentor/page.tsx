import {
  BookOpen, Users, Globe, Award, Sparkles, Code2, Layout, ShoppingCart, Palette,
  Target, Lightbulb, Briefcase, Clock, MessageCircle, Video, Mail, Contact,
  Star, Check, ArrowRight, Quote, Gauge, GitBranch,
} from "lucide-react";
import Link from "next/link";

const WORKSHOP_URL = "https://wa.me/9230988298812?text=Hi%2C%20I%20want%20to%20book%20a%20consultation";

const stats = [
  { icon: Award, value: "4+", label: "Years Experience" },
  { icon: Users, value: "75+", label: "Satisfied Clients" },
  { icon: Globe, value: "World", label: "Global Reach" },
  { icon: Briefcase, value: "50+", label: "Projects Completed" },
];

const skills = [
  {
    icon: Code2,
    title: "Frontend Development",
    years: "4+ years",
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
    skills: ["Web Performance", "SEO Best Practices", "Accessibility Standards", "Git Version Control"],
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

const availability = [
  {
    icon: Clock,
    title: "Office Hours",
    detail: "Mon-Fri: 2-5 PM PST",
    sub: "Live Q&A sessions every week",
    cta: "View Schedule",
    href: WORKSHOP_URL,
  },
  {
    icon: MessageCircle,
    title: "Quick Response",
    detail: "24-Hour Response Time",
    sub: "Direct support when you need it",
    cta: "Contact Me",
    href: WORKSHOP_URL,
  },
  {
    icon: Video,
    title: "1-on-1 Mentoring",
    detail: "Personalized Guidance",
    sub: "Book a free consultation",
    cta: "Book Now",
    href: WORKSHOP_URL,
  },
];

const contactMethods = [
  { icon: Contact, label: "LinkedIn", text: "Connect on LinkedIn", href: "https://linkedin.com" },
  { icon: MessageCircle, label: "WhatsApp", text: "Direct Message", href: "https://wa.me/9230988298812" },
  { icon: Mail, label: "Email", text: "Send Email", href: "mailto:ahsaanyousaf.dev@gmail.com" },
  { icon: GitBranch, label: "GitHub", text: "Code Projects", href: "https://github.com/Ahsaan-021" },
];

export default function MentorPage() {
  return (
    <div>
      {/* ===== HERO PROFILE ===== */}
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

        <div className="relative mx-auto max-w-4xl px-4 py-16 md:py-20 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold mb-7" style={{ backgroundColor: "rgba(255,255,255,0.15)", color: "#ffffff" }}>
            <Sparkles className="h-3 w-3" />
            Your Instructor
          </div>

          <div className="relative inline-block mb-6">
            <div className="absolute -inset-2 rounded-full bg-white/20 blur-md" />
            <img
              src="https://res.cloudinary.com/akvujdr3/image/upload/v1785224163/mentor_xwwhtf.png"
              alt="Ahsaan Yousaf"
              className="relative w-40 h-40 md:w-48 md:h-48 rounded-full object-cover border-4 border-white shadow-2xl"
            />
          </div>

          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-3 tracking-tight">Ahsaan Yousaf</h1>
          <p className="text-xl md:text-2xl font-medium mb-8" style={{ color: "#00d4ff" }}>
            Web Developer & Technical Instructor
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
            {stats.map((s) => (
              <div key={s.label} className="p-4 rounded-xl" style={{ backgroundColor: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.15)" }}>
                <s.icon className="h-5 w-5 mx-auto mb-1.5" style={{ color: "#00d4ff" }} />
                <div className="text-2xl font-extrabold text-white tracking-tight">{s.value}</div>
                <div className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.75)" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ABOUT ===== */}
      <section className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <h2 className="text-2xl md:text-3xl font-extrabold mb-10 tracking-tight text-center">About Ahsaan</h2>
        <div className="grid md:grid-cols-[2fr_3fr] gap-10">
          <div className="p-6 rounded-xl border-l-4" style={{ borderLeftColor: "var(--color-brand-500)", backgroundColor: "color-mix(in srgb, var(--color-brand-500) 5%, var(--color-surface))" }}>
            <Quote className="h-8 w-8 mb-4" style={{ color: "var(--color-brand-500)" }} />
            <p className="text-lg italic leading-relaxed font-medium" style={{ color: "var(--color-brand-600)" }}>
              "I believe anyone can learn web development with the right guidance and practical examples."
            </p>
            <div className="flex flex-wrap gap-2 mt-6">
              {["Web Development", "WordPress & Elementor", "Responsive Design", "Technical Mentorship", "1-on-1 Coaching"].map((t) => (
                <span key={t} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium" style={{ backgroundColor: "color-mix(in srgb, var(--color-brand-500) 12%, transparent)", color: "var(--color-brand-600)" }}>
                  <Check className="h-3 w-3" />
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="space-y-5 leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
            <p>
              With over 4 years of hands-on experience in web development, I've worked with dozens of clients across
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

      {/* ===== AVAILABILITY ===== */}
      <section className="mx-auto max-w-7xl px-4 py-16 md:py-20">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-extrabold mb-3 tracking-tight">Ready to Help You Succeed</h2>
          <p style={{ color: "var(--color-text-secondary)" }}>Support whenever you need it</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {availability.map((a) => (
            <div key={a.title} className="card-lift p-8 rounded-xl border text-center" style={{ backgroundColor: "color-mix(in srgb, var(--color-brand-500) 4%, var(--color-surface))" }}>
              <div className="inline-flex p-3.5 rounded-xl mb-4 shadow-md" style={{ backgroundColor: "color-mix(in srgb, var(--color-brand-500) 12%, transparent)" }}>
                <a.icon className="h-6 w-6" style={{ color: "var(--color-brand-500)" }} />
              </div>
              <h3 className="font-bold mb-1 tracking-tight">{a.title}</h3>
              <div className="text-sm font-semibold mb-1" style={{ color: "var(--color-text-primary)" }}>{a.detail}</div>
              <div className="text-xs mb-5" style={{ color: "var(--color-text-tertiary)" }}>{a.sub}</div>
              <a href={a.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold border-2 transition-all hover:opacity-90" style={{ borderColor: "var(--color-brand-500)", color: "var(--color-brand-500)" }}>
                {a.cta} <ArrowRight className="h-3 w-3" />
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* ===== CONTACT ===== */}
      <section className="py-16 md:py-20" style={{ backgroundColor: "var(--color-surface-secondary)" }}>
        <div className="mx-auto max-w-4xl px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-extrabold mb-3 tracking-tight">Let's Connect</h2>
            <p style={{ color: "var(--color-text-secondary)" }}>Reach out on your preferred platform</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {contactMethods.map((c) => (
              <a key={c.label} href={c.href} target="_blank" rel="noopener noreferrer" className="group flex flex-col items-center gap-3 p-6 rounded-xl border transition-all duration-300 hover:-translate-y-1 hover:border-brand-500" style={{ backgroundColor: "var(--color-surface)", borderColor: "var(--color-border)" }}>
                <div className="p-3 rounded-xl transition-transform duration-300 group-hover:scale-110" style={{ backgroundColor: "color-mix(in srgb, var(--color-brand-500) 10%, transparent)" }}>
                  <c.icon className="h-6 w-6" style={{ color: "var(--color-brand-500)" }} />
                </div>
                <div className="text-sm font-bold">{c.label}</div>
                <div className="text-xs text-center" style={{ color: "var(--color-brand-500)" }}>{c.text}</div>
              </a>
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
                href={WORKSHOP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-7 py-3.5 rounded-lg text-sm font-bold text-white transition-all hover:opacity-90 hover:-translate-y-0.5 shadow-xl shadow-cta-500/40"
                style={{ backgroundColor: "var(--color-cta-500)" }}
              >
                Join Free Workshop <ArrowRight className="h-4 w-4" />
              </a>
              <Link href="/html" className="inline-flex items-center gap-1.5 px-7 py-3.5 rounded-lg text-sm font-bold border-2 transition-all hover:bg-white hover:text-brand-600" style={{ borderColor: "rgba(255,255,255,0.6)", color: "#ffffff" }}>
                Explore Courses
              </Link>
            </div>
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-1 mt-6 text-sm" style={{ color: "rgba(255,255,255,0.8)" }}>
              <span className="inline-flex items-center gap-1.5"><Gauge className="h-4 w-4" /> 4+ Years Experience</span>
              <span className="inline-flex items-center gap-1.5"><Users className="h-4 w-4" /> 75+ Students</span>
              <span className="inline-flex items-center gap-1.5"><BookOpen className="h-4 w-4" /> Lifetime Access</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
