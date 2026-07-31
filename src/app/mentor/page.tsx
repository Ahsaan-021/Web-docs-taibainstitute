import { BookOpen, Users, Globe, Award, Sparkles } from "lucide-react";

const stats = [
  {
    icon: Award,
    value: "4+",
    label: "Years Experience",
    badge: "from-brand-500 to-brand-700",
  },
  {
    icon: Users,
    value: "75+",
    label: "Satisfied Clients",
    badge: "from-emerald-500 to-teal-600",
  },
  {
    icon: Globe,
    value: "Worldwide",
    label: "Global Reach",
    badge: "from-sky-500 to-blue-600",
  },
];

export default function MentorPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 md:py-20">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium mb-6 border shadow-sm" style={{ backgroundColor: "color-mix(in srgb, var(--color-brand-500) 10%, transparent)", color: "var(--color-brand-500)", borderColor: "color-mix(in srgb, var(--color-brand-500) 20%, transparent)" }}>
          <Sparkles className="h-3 w-3" />
          Your Instructor
        </div>
      </div>

      <div className="relative overflow-hidden rounded-3xl border p-8 md:p-12 text-center" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}>
        <div className="absolute inset-0 bg-gradient-to-br from-brand-500/8 via-transparent to-brand-500/5 pointer-events-none" />
        <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full blur-3xl opacity-20 pointer-events-none" style={{ backgroundColor: "var(--color-brand-400)" }} />
        <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full blur-3xl opacity-15 pointer-events-none" style={{ backgroundColor: "var(--color-brand-500)" }} />

        <div className="relative">
          <div className="relative inline-block mb-7">
            <div className="absolute -inset-2 rounded-full bg-gradient-to-tr from-brand-400 to-brand-600 opacity-40 blur-md" />
            <img
              src="https://res.cloudinary.com/akvujdr3/image/upload/v1785224163/mentor_xwwhtf.png"
              alt="Ahsaan Yousaf"
              className="relative w-32 h-32 rounded-full object-cover border-4 shadow-xl"
              style={{ borderColor: "var(--color-surface)" }}
            />
          </div>

          <h1 className="text-3xl md:text-4xl font-extrabold mb-2 tracking-tight">Ahsaan Yousaf</h1>
          <p className="text-lg mb-7 font-medium" style={{ color: "var(--color-brand-500)" }}>Web Developer & Instructor</p>

          <p className="max-w-2xl mx-auto leading-relaxed mb-10" style={{ color: "var(--color-text-secondary)" }}>
            With over 4 years of hands-on experience in web development and 75+ satisfied clients worldwide,
            I bring real-world expertise to every lesson. From HTML and CSS to WordPress and Elementor,
            my goal is to make web development accessible and practical for everyone.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
            {stats.map((stat) => (
              <div key={stat.label} className="card-lift p-6 rounded-2xl border" style={{ backgroundColor: "var(--color-surface-secondary)" }}>
                <div className={`inline-flex p-2.5 rounded-xl mb-3 bg-gradient-to-br ${stat.badge} shadow-md shadow-brand-500/20`}>
                  <stat.icon className="h-5 w-5 text-white" />
                </div>
                <div className="text-2xl font-bold tracking-tight">{stat.value}</div>
                <div className="text-sm mt-0.5" style={{ color: "var(--color-text-secondary)" }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-10 text-center">
        <p className="inline-flex items-center gap-2 text-sm" style={{ color: "var(--color-text-tertiary)" }}>
          <BookOpen className="h-4 w-4" />
          Your guide throughout this course
        </p>
      </div>
    </div>
  );
}
