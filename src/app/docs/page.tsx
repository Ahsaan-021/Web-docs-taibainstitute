import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, BookOpen, Keyboard, Hand, Grid3x3 } from "lucide-react";
import { getPublishedBooks } from "@/lib/books";

export const metadata: Metadata = {
  title: "Course Books — WebDocs",
  description: "Page-by-page course books for HTML and CSS from the Website Designing Course.",
};

export const dynamic = "force-dynamic";

export default async function DocsIndexPage() {
  const books = await getPublishedBooks();

  return (
    <div>
      <section className="mentor-hero relative overflow-hidden">
        <div className="hero-grid absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:py-20">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white/90 backdrop-blur">
            <BookOpen className="h-3.5 w-3.5" />
            Course Books
          </div>
          <h1 className="max-w-2xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Read the course notes <span className="text-gradient">like a book</span>
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
            Every slide is a page. Use the arrow keys, swipe or click to turn the page — it flips just like a real book.
          </p>
          <div className="mt-6 flex flex-wrap gap-2 text-[11px] text-white/80">
            {[
              [Keyboard, "← → keys"],
              [Hand, "Swipe on phone"],
              [Grid3x3, "Page index (I)"],
            ].map(([Icon, label]) => {
              const I = Icon as typeof Keyboard;
              return (
                <span key={label as string} className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5">
                  <I className="h-3.5 w-3.5" />
                  {label as string}
                </span>
              );
            })}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-12">
        {books.length === 0 ? (
          <p className="text-sm" style={{ color: "var(--color-text-secondary)" }}>
            No books have been published yet.
          </p>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {books.map((book) => (
              <Link key={book.slug} href={`/docs/${book.slug}`} className="group block [perspective:1200px]">
                {/* the book */}
                <div
                  className="relative aspect-[4/3] rounded-r-2xl rounded-l-md transition-transform duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(-14deg)_translateY(-4px)]"
                  style={{ boxShadow: "0 10px 22px -14px rgba(8,14,27,0.45)", transformOrigin: "left center" }}
                >
                  <div className="absolute inset-0 overflow-hidden rounded-r-2xl rounded-l-md bg-[#0b1729]">
                    {book.pages[0] && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={book.pages[0].src} alt={`${book.title} book cover`} className="h-full w-full object-cover" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                    <div className="absolute inset-y-0 left-0 w-5 bg-gradient-to-r from-black/50 via-black/15 to-transparent" />
                    <div className="absolute inset-y-0 left-1.5 w-px bg-white/25" />
                    <span className="absolute bottom-3 left-4 rounded-md px-2 py-1 text-[11px] font-bold" style={{ backgroundColor: book.accent, color: "#0b1729" }}>
                      {book.count} pages
                    </span>
                  </div>
                </div>

                <div className="mt-5 px-1">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: book.accent }} />
                    <h2 className="text-lg font-extrabold tracking-tight">{book.title}</h2>
                  </div>
                  <p className="mt-1 text-xs" style={{ color: "var(--color-text-tertiary)" }}>{book.subtitle}</p>
                  <div className="mt-3 flex items-center gap-1.5 text-sm font-semibold" style={{ color: "var(--color-link)" }}>
                    Open book
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
