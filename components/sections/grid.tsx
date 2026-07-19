"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * One horizontal row of the grid. Vertical-snaps as a whole (child of the page's
 * y-scroller); its cells snap horizontally. Resets to column 1 whenever it scrolls
 * out of view — the "col 1 = spine" rule, so scrolling down always lands on col 1.
 */
export function Row({
  id,
  index,
  children,
  className,
}: {
  id: string;
  index: number;
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) el.scrollLeft = 0;
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      id={id}
      data-row={index}
      className={cn(
        "no-scrollbar flex h-dvh w-full shrink-0 snap-x snap-mandatory snap-start overflow-x-auto",
        className,
      )}
    >
      {children}
    </div>
  );
}

/** One full-viewport cell inside a Row. */
export function Panel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <section
      className={cn(
        "flex h-dvh w-full shrink-0 snap-start flex-col justify-center gap-12 px-10 py-28 sm:px-16",
        className,
      )}
    >
      {children}
    </section>
  );
}

/** Editorial "01 / Title" label. */
export function SectionLabel({ index, title }: { index: string; title: string }) {
  return (
    <div className="flex items-center gap-4 text-sm text-muted-foreground">
      <span className="tabular-nums">{index}</span>
      <span className="h-px w-12 bg-border" />
      <span className="tracking-widest uppercase">{title}</span>
    </div>
  );
}
