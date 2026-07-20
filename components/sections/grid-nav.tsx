"use client";

import { useEffect, useState } from "react";

import { SECTIONS } from "@/constraints/index";
import { cn } from "@/lib/utils";

// Persistent minimap: vertical dots (sections) on the right, horizontal dots
// (pages of the current row) at the bottom. The bottom dots are the affordance
// that tells visitors a row has more pages to the side.
export function GridNav() {
  const [row, setRow] = useState(0);
  const [col, setCol] = useState(0);

  // active row = the one filling the viewport
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setRow(Number((e.target as HTMLElement).dataset.row));
        }
      },
      { threshold: 0.5 },
    );
    document.querySelectorAll<HTMLElement>("[data-row]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // active col = horizontal scroll position of the active row
  useEffect(() => {
    const el = document.querySelector<HTMLElement>(`[data-row="${row}"]`);
    if (!el) return;
    const onScroll = () => setCol(Math.round(el.scrollLeft / el.clientWidth));
    const raf = requestAnimationFrame(onScroll); // sync current col off the effect body
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("scroll", onScroll);
    };
  }, [row]);

  const cols = (SECTIONS[row]?.pages.length ?? 0) + 1;

  const goCol = (i: number) => {
    const el = document.querySelector<HTMLElement>(`[data-row="${row}"]`);
    el?.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
  };

  return (
    <>
      <nav
        aria-label="Sections"
        className="fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 sm:flex"
      >
        {SECTIONS.map((s, i) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            aria-label={s.label}
            aria-current={i === row}
            className={cn(
              "size-2.5 transition-colors",
              i === row ? "bg-foreground" : "bg-foreground/25 hover:bg-foreground/60",
            )}
          />
        ))}
      </nav>

      {cols > 1 && (
        <nav
          aria-label="Pages in this section"
          className="fixed bottom-5 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2"
        >
          {Array.from({ length: cols }, (_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goCol(i)}
              aria-label={`Page ${i + 1} of ${cols}`}
              aria-current={i === col}
              className={cn(
                "h-2 transition-all",
                i === col ? "w-6 bg-foreground" : "w-2 bg-foreground/25 hover:bg-foreground/60",
              )}
            />
          ))}
        </nav>
      )}
    </>
  );
}
