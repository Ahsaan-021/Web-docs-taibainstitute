import { BookOpen, Users, Globe, Award, Sparkles } from "lucide-react";

export default function MentorPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 md:py-20">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium mb-6" style={{ backgroundColor: "var(--color-brand-50)", color: "var(--color-brand-600)" }}>
          <Sparkles className="h-3 w-3" />
          Your Instructor
        </div>
      </div>

      <div className="rounded-2xl border p-8 md:p-12 text-center" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}>
        <img
          src="https://res.cloudinary.com/akvujdr3/image/upload/v1785224163/mentor_xwwhtf.png"
          alt="Ahsaan Yousaf"
          className="w-32 h-32 rounded-full object-cover mx-auto mb-6 border-4"
          style={{ borderColor: "var(--color-brand-200)" }}
        />

        <h1 className="text-3xl md:text-4xl font-bold mb-2">Ahsaan Yousaf</h1>
        <p className="text-lg mb-6" style={{ color: "var(--color-brand-500)" }}>Web Developer & Instructor</p>

        <p className="max-w-2xl mx-auto leading-relaxed mb-8" style={{ color: "var(--color-text-secondary)" }}>
          With over 4 years of hands-on experience in web development and 75+ satisfied clients worldwide,
          I bring real-world expertise to every lesson. From HTML and CSS to WordPress and Elementor,
          my goal is to make web development accessible and practical for everyone.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
          <div className="p-4 rounded-xl border" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface-secondary)" }}>
            <Award className="h-6 w-6 mx-auto mb-2" style={{ color: "var(--color-brand-500)" }} />
            <div className="text-2xl font-bold">4+</div>
            <div className="text-sm" style={{ color: "var(--color-text-secondary)" }}>Years Experience</div>
          </div>
          <div className="p-4 rounded-xl border" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface-secondary)" }}>
            <Users className="h-6 w-6 mx-auto mb-2" style={{ color: "var(--color-brand-500)" }} />
            <div className="text-2xl font-bold">75+</div>
            <div className="text-sm" style={{ color: "var(--color-text-secondary)" }}>Satisfied Clients</div>
          </div>
          <div className="p-4 rounded-xl border" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface-secondary)" }}>
            <Globe className="h-6 w-6 mx-auto mb-2" style={{ color: "var(--color-brand-500)" }} />
            <div className="text-2xl font-bold">Worldwide</div>
            <div className="text-sm" style={{ color: "var(--color-text-secondary)" }}>Global Reach</div>
          </div>
        </div>
      </div>
    </div>
  );
}
