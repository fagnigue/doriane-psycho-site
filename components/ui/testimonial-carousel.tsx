"use client";

import { useRef, useState, type KeyboardEvent } from "react";

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brown/60";

function Chevron({ dir }: { dir: "prev" | "next" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className="size-5">
      <path d={dir === "prev" ? "M20 12H5M11 6l-6 6 6 6" : "M4 12h15M13 6l6 6-6 6"} />
    </svg>
  );
}

export function TestimonialCarousel({ items }: { items: readonly string[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const last = items.length - 1;

  const goTo = (i: number) => {
    const el = track.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: Math.max(0, Math.min(last, i)) * el.clientWidth, behavior: reduce ? "auto" : "smooth" });
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    goTo(index + (e.key === "ArrowRight" ? 1 : -1));
  };

  return (
    <div role="region" aria-roledescription="carousel" aria-label="Retours de patients" className="mx-auto max-w-3xl">
      <ul
        ref={track}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
        className={`flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${focusRing}`}
      >
        {items.map((q, i) => (
          <li key={q} role="group" aria-roledescription="slide" aria-label={`${i + 1} sur ${items.length}`} className="flex w-full shrink-0 snap-center items-center justify-center px-4 sm:px-10">
            <figure>
              <blockquote className="text-center text-md leading-relaxed text-brown sm:text-lg">{q}</blockquote>
            </figure>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex items-center justify-center gap-3">
        <button
          type="button"
          aria-label="Retour précédent"
          disabled={index === 0}
          onClick={() => goTo(index - 1)}
          className={`inline-flex size-11 items-center justify-center rounded-full border border-brown/25 text-brown transition-colors hover:bg-rose/30 disabled:opacity-40 disabled:hover:bg-transparent ${focusRing}`}
        >
          <Chevron dir="prev" />
        </button>
        <div className="flex items-center">
          {items.map((q, i) => (
            <button
              key={q}
              type="button"
              aria-label={`Retour ${i + 1} sur ${items.length}`}
              aria-current={i === index}
              onClick={() => goTo(i)}
              className={`p-2.5 ${focusRing}`}
            >
              <span className={`block size-2.5 rounded-full transition-colors ${i === index ? "bg-brown" : "bg-brown/25"}`} />
            </button>
          ))}
        </div>
        <button
          type="button"
          aria-label="Retour suivant"
          disabled={index === last}
          onClick={() => goTo(index + 1)}
          className={`inline-flex size-11 items-center justify-center rounded-full border border-brown/25 text-brown transition-colors hover:bg-rose/30 disabled:opacity-40 disabled:hover:bg-transparent ${focusRing}`}
        >
          <Chevron dir="next" />
        </button>
      </div>
    </div>
  );
}
