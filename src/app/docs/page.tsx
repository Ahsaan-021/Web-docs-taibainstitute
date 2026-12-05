import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, BookOpen, Layers } from "lucide-react";
import decks from "@/data/decks.json";

export const metadata: Metadata = {
  title: "Course Books — WebDocs",
  description:
    "Page-by-page course books for HTML and CSS from the Website Designing Course.",
};

const BOOKS = [
  {
    slug: "html",
    title: "HTML",
    subtitle: "Website Designing Course — Class Notes",
    accent: "#f5a623",
    icon: BookOpen,
  },
  {
    slug: "css",
    title: "CSS",
    subtitle: "Website Designing Course — Class Notes",
    accent: "#7d9dff",
    icon: Layers,
  },
] as const;

export default function DocsIndexPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <div className="mb-10">
        <div
          className="mb-3 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium"
          style={{
            backgroundColor: "color-mix(in srgb, var(--color-brand-500) 12%, transparent)",
            color: "var(--color-brand-500)",
          }}
        >
          <BookOpen className="h-3.5 w-3.5" />
          Course Books
        </div>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Read the course notes as books
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
          Har slide ek page hai. Arrow keys, swipe ya neeche ke buttons se page palte
          — bilkul book ki tarah. Originals se exactly copy kiye gaye hain.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {BOOKS.map((book) => {
          const deck = (decks as Record<string, { pages: { n: number; src: string }[]; count: number }>)[
            book.slug
          ];
          const Icon = book.icon;
          return (
            <Link
              key={book.slug}
              href={`/docs/${book.slug}`}
              className="card-lift group overflow-hidden rounded-2xl border"
              style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}
            >
              <div className="relative aspect-video overflow-hidden bg-[#0b1729]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={deck.pages[0].src}
                  alt={`${book.title} course book cover`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <span
                  className="absolute bottom-3 left-3 rounded-md px-2 py-1 text-[11px] font-semibold"
                  style={{ backgroundColor: book.accent, color: "#0b1729" }}
                >
                  {deck.count} pages
                </span>
              </div>

              <div className="p-5">
                <div className="flex items-center gap-2.5">
                  <span
                    className="flex h-9 w-9 items-center justify-center rounded-lg"
                    style={{ backgroundColor: `${book.accent}22`, color: book.accent }}
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <div className="text-lg font-bold leading-tight">{book.title}</div>
                    <div className="text-[11px]" style={{ color: "var(--color-text-tertiary)" }}>
                      {book.subtitle}
                    </div>
                  </div>
                </div>

                <div
                  className="mt-4 flex items-center gap-1.5 text-sm font-semibold"
                  style={{ color: "var(--color-brand-500)" }}
                >
                  Open book
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
