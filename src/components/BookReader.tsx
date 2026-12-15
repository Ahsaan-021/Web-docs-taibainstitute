"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Grid3x3,
  Maximize2,
  Minimize2,
  X,
} from "lucide-react";

export type DeckPage = { n: number; src: string; text: string };

type Props = {
  slug: string;
  title: string;
  subtitle: string;
  accent: string;
  pages: DeckPage[];
};

export function BookReader({ slug, title, subtitle, accent, pages }: Props) {
  const total = pages.length;
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  // leaf = the page that is currently turning (book-style flip)
  const [leaf, setLeaf] = useState<{ from: number; to: number; dir: 1 | -1 } | null>(null);
  const [showIndex, setShowIndex] = useState(false);
  const [isFs, setIsFs] = useState(false);
  const [loaded, setLoaded] = useState<Record<number, boolean>>({});

  const idxRef = useRef(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const touchRef = useRef<{ x: number; y: number } | null>(null);

  const go = useCallback(
    (next: number, direction?: 1 | -1) => {
      const clamped = Math.max(0, Math.min(total - 1, next));
      if (clamped === idxRef.current) return;
      const d = direction ?? (clamped > idxRef.current ? 1 : -1);
      const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      const adjacent = Math.abs(clamped - idxRef.current) === 1;
      setDir(d);
      setLeaf(adjacent && !reduce ? { from: idxRef.current, to: clamped, dir: d } : null);
      idxRef.current = clamped;
      setIndex(clamped);
    },
    [total],
  );

  /* deep link: /docs/html?page=12 */
  useEffect(() => {
    const raw = new URLSearchParams(window.location.search).get("page");
    const p = raw ? Number(raw) : NaN;
    if (Number.isFinite(p) && p >= 1 && p <= total) {
      idxRef.current = p - 1;
      setIndex(p - 1);
    }
  }, [total]);

  /* keep the URL shareable */
  useEffect(() => {
    const url = new URL(window.location.href);
    url.searchParams.set("page", String(index + 1));
    window.history.replaceState(null, "", url.toString());
  }, [index]);

  /* preload neighbours */
  useEffect(() => {
    [index + 1, index - 1, index + 2].forEach((i) => {
      if (i >= 0 && i < total && !loaded[i]) {
        const img = new Image();
        img.src = pages[i].src;
      }
    });
  }, [index, total, pages, loaded]);

  /* keyboard */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      switch (e.key) {
        case "ArrowRight":
        case "PageDown":
        case " ":
          e.preventDefault();
          go(idxRef.current + 1, 1);
          break;
        case "ArrowLeft":
        case "PageUp":
          e.preventDefault();
          go(idxRef.current - 1, -1);
          break;
        case "Home":
          go(0, -1);
          break;
        case "End":
          go(total - 1, 1);
          break;
        case "i":
        case "I":
          setShowIndex((v) => !v);
          break;
        case "Escape":
          setShowIndex(false);
          break;
        default:
          break;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, total]);

  /* fullscreen */
  useEffect(() => {
    const onChange = () => setIsFs(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  const toggleFs = async () => {
    try {
      if (!document.fullscreenElement) await stageRef.current?.requestFullscreen();
      else await document.exitFullscreen();
    } catch {
      /* ignored */
    }
  };

  const progress = total > 1 ? (index / (total - 1)) * 100 : 100;
  const page = pages[index];

  return (
    <div className="flex h-[calc(100dvh-4rem)] flex-col bg-[#080e1b] text-slate-100">
      {/* top bar */}
      <div className="z-20 border-b border-white/10 bg-[#080e1b]/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-2 px-3 py-2.5 sm:gap-3 sm:px-4 sm:py-3">
          <Link
            href="/docs"
            className="flex shrink-0 items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm text-slate-400 transition hover:bg-white/5 hover:text-slate-200"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Books</span>
          </Link>

          <div className="hidden h-5 w-px shrink-0 bg-white/10 sm:block" />

          <div className="flex min-w-0 flex-1 items-center gap-2.5">
            <span
              className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-lg sm:flex"
              style={{ backgroundColor: `${accent}1f`, color: accent }}
            >
              <BookOpen className="h-4 w-4" />
            </span>
            <div className="min-w-0 leading-tight">
              <div className="truncate text-sm font-semibold">{title}</div>
              <div className="truncate text-[10px] text-slate-400 sm:text-[11px]">{subtitle}</div>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
            <span className="mr-0.5 rounded-md bg-white/5 px-2 py-1 font-mono text-[11px] text-slate-300 sm:mr-1 sm:px-2.5 sm:text-xs">
              {index + 1} <span className="text-slate-500">/ {total}</span>
            </span>
            <button
              onClick={() => setShowIndex(true)}
              className="rounded-lg p-2 text-slate-300 transition hover:bg-white/10"
              aria-label="Page index"
              title="Page index (i)"
            >
              <Grid3x3 className="h-4 w-4" />
            </button>
            <button
              onClick={toggleFs}
              className="rounded-lg p-2 text-slate-300 transition hover:bg-white/10"
              aria-label="Toggle fullscreen"
              title="Fullscreen"
            >
              {isFs ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            </button>
          </div>
        </div>
        <div className="h-0.5 w-full bg-white/5">
          <div
            className="h-full transition-[width] duration-300 ease-out"
            style={{ width: `${progress}%`, backgroundColor: accent }}
          />
        </div>
      </div>

      {/* stage */}
      <div
        ref={stageRef}
        className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden px-3 py-3 sm:px-6 sm:py-5"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 0%, #0d1a30 0%, #080e1b 55%, #05080f 100%)",
        }}
        onTouchStart={(e) => {
          const t = e.touches[0];
          touchRef.current = { x: t.clientX, y: t.clientY };
        }}
        onTouchEnd={(e) => {
          const start = touchRef.current;
          if (!start) return;
          const t = e.changedTouches[0];
          const dx = t.clientX - start.x;
          const dy = t.clientY - start.y;
          touchRef.current = null;
          if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
            go(idxRef.current + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
          }
        }}
      >
        {/* page */}
        <div className="flex min-h-0 w-full max-w-[1180px] flex-1 flex-col items-center justify-center gap-2.5">
          <div className="book-wrap relative aspect-video max-h-full w-full">
            {/* page-stack edge (gives the slide a book feel) */}
            <div className="book-edge pointer-events-none absolute inset-0 rounded-lg" />
            <div className="relative h-full w-full overflow-hidden rounded-lg bg-[#0b1729] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] ring-1 ring-white/10" style={{ perspective: "1800px" }}>
              {/* base: the page that is revealed (next) or being covered (prev) */}
              {!loaded[pages[leaf ? (leaf.dir === 1 ? leaf.to : leaf.from) : index].n] && (
                <div className="absolute inset-0 animate-pulse bg-white/[0.04]" />
              )}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                key={`base-${leaf ? (leaf.dir === 1 ? leaf.to : leaf.from) : index}`}
                src={pages[leaf ? (leaf.dir === 1 ? leaf.to : leaf.from) : index].src}
                alt={`${title} — page ${page.n}${page.text ? `: ${page.text.slice(0, 140)}` : ""}`}
                className="absolute inset-0 h-full w-full object-contain"
                draggable={false}
                onLoad={() => setLoaded((prev) => ({ ...prev, [pages[index].n]: true }))}
              />

              {/* turning leaf */}
              {leaf && (
                <div
                  key={`leaf-${leaf.from}-${leaf.to}`}
                  className={`book-leaf ${leaf.dir === 1 ? "book-leaf-next" : "book-leaf-prev"} absolute inset-0`}
                  onAnimationEnd={() => setLeaf(null)}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={pages[leaf.dir === 1 ? leaf.from : leaf.to].src}
                    alt=""
                    aria-hidden
                    className="h-full w-full bg-[#0b1729] object-contain"
                    draggable={false}
                  />
                  <div className="book-leaf-shade pointer-events-none absolute inset-0" />
                </div>
              )}

              {/* spine shadow */}
              <div className="pointer-events-none absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-black/35 to-transparent" />

              {/* click zones */}
              <button
                onClick={() => go(idxRef.current - 1, -1)}
                disabled={index === 0}
                className="group absolute left-0 top-0 z-10 h-full w-1/3 cursor-w-resize disabled:cursor-default"
                aria-label="Previous page"
                tabIndex={-1}
              />
              <button
                onClick={() => go(idxRef.current + 1, 1)}
                disabled={index === total - 1}
                className="group absolute right-0 top-0 z-10 h-full w-1/3 cursor-e-resize disabled:cursor-default"
                aria-label="Next page"
                tabIndex={-1}
              />
            </div>
          </div>

          {/* page number under the page */}
          <div className="flex shrink-0 items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-slate-500">
            <span>{title}</span>
            <span className="h-1 w-1 rounded-full bg-slate-600" />
            <span>
              Page {page.n} of {total}
            </span>
          </div>
        </div>
      </div>

      {/* controls */}
      <div className="z-20 border-t border-white/10 bg-[#080e1b]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-2 px-3 py-2 sm:gap-3 sm:px-4 sm:py-3">
          <button
            onClick={() => go(index - 1, -1)}
            disabled={index === 0}
            className="flex items-center gap-1.5 rounded-lg bg-white/5 px-3 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ChevronLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Previous</span>
          </button>

          <input
            type="range"
            min={1}
            max={total}
            value={index + 1}
            onChange={(e) => go(Number(e.target.value) - 1)}
            className="h-1.5 flex-1 cursor-pointer appearance-none rounded-full bg-white/10 accent-white"
            style={{ accentColor: accent }}
            aria-label="Go to page"
          />

          <button
            onClick={() => go(index + 1, 1)}
            disabled={index === total - 1}
            className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-[#0b1729] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-35"
            style={{ backgroundColor: accent }}
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* index overlay */}
      {showIndex && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 p-4 backdrop-blur-sm animate-fade-in">
          <div className="mt-10 max-h-[80vh] w-full max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-[#0b1424] shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <div>
                <div className="text-sm font-semibold">{title} — All pages</div>
                <div className="text-[11px] text-slate-400">{total} pages</div>
              </div>
              <button
                onClick={() => setShowIndex(false)}
                className="rounded-lg p-2 text-slate-300 hover:bg-white/10"
                aria-label="Close index"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-[70vh] overflow-y-auto p-3">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {pages.map((p, i) => (
                  <button
                    key={p.n}
                    onClick={() => {
                      go(i, i > index ? 1 : -1);
                      setShowIndex(false);
                    }}
                    className={`overflow-hidden rounded-lg border text-left transition ${
                      i === index
                        ? "border-white/70 ring-2 ring-white/30"
                        : "border-white/10 hover:border-white/40"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.src}
                      alt={`Page ${p.n}`}
                      loading="lazy"
                      className="aspect-video w-full bg-[#0b1729] object-cover"
                    />
                    <div className="flex items-center justify-between bg-white/[0.03] px-2 py-1.5">
                      <span className="font-mono text-[11px] text-slate-300">{p.n}</span>
                      <span className="truncate pl-2 text-[10px] text-slate-500">
                        {p.text.slice(0, 28) || "\u00a0"}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx global>{`
        .book-edge {
          box-shadow: 3px 3px 0 -1px #0e1a2e, 5px 5px 0 -2px #1a2a45, 7px 7px 0 -3px #0e1a2e;
          transform: translate(0, 0);
        }
        .book-leaf {
          transform-origin: left center;
          transform-style: preserve-3d;
          backface-visibility: hidden;
          will-change: transform;
        }
        .book-leaf-next {
          animation: leafNext 620ms cubic-bezier(0.45, 0.05, 0.25, 1) forwards;
        }
        .book-leaf-prev {
          animation: leafPrev 620ms cubic-bezier(0.25, 0.05, 0.45, 1) forwards;
        }
        .book-leaf-shade {
          background: linear-gradient(90deg, rgba(0, 0, 0, 0.55), rgba(0, 0, 0, 0) 60%);
          animation: leafShade 620ms ease-in-out forwards;
        }
        .book-leaf-prev .book-leaf-shade {
          animation-direction: reverse;
        }
        @keyframes leafNext {
          from { transform: rotateY(0deg); }
          to { transform: rotateY(-100deg); opacity: 0.2; }
        }
        @keyframes leafPrev {
          from { transform: rotateY(-100deg); opacity: 0.2; }
          to { transform: rotateY(0deg); }
        }
        @keyframes leafShade {
          0% { opacity: 0; }
          45% { opacity: 1; }
          100% { opacity: 0.2; }
        }
        @media (prefers-reduced-motion: reduce) {
          .book-leaf { animation: none !important; display: none; }
        }
      `}</style>
    </div>
  );
}
