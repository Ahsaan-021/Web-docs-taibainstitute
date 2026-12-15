"use client";

import { useEffect, useRef, useState } from "react";
import { Play, X } from "lucide-react";

type Props = { src: string; poster: string; title: string; className?: string };

/** Poster thumbnail that opens a self-hosted, silent video in a lightbox. */
export function VideoLightbox({ src, poster, title, className = "" }: Props) {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      triggerRef.current?.focus();
    };
  }, [open]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Play video: ${title}`}
        className={`group relative block w-full overflow-hidden rounded-2xl border shadow-sm transition-all duration-200 hover:border-[var(--color-brand-400)] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-500)] ${className}`}
        style={{ borderColor: "var(--color-border)" }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={poster} alt="" className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]" loading="lazy" />
        <span className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-black/20" />
        <span className="absolute inset-0 flex items-center justify-center">
          <span
            className="flex h-16 w-16 items-center justify-center rounded-full text-white transition-transform duration-200 group-hover:scale-110"
            style={{ backgroundColor: "var(--color-cta-500)" }}
          >
            <Play className="ml-1 h-6 w-6 fill-current" />
          </span>
        </span>
        <span className="absolute bottom-3 left-3 rounded-full bg-black/55 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
          Watch · 14 sec
        </span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div className="relative w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <button
              ref={closeRef}
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close video"
              className="absolute -top-12 right-0 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/25"
            >
              <X className="h-5 w-5" />
            </button>
            <video
              src={src}
              poster={poster}
              className="aspect-video w-full rounded-xl bg-black"
              controls
              autoPlay
              muted
              loop
              playsInline
            />
          </div>
        </div>
      )}
    </>
  );
}
