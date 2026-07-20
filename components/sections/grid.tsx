"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { SECTIONS, getSection, pad, type SectionId } from "@/constraints/index";
import { cn } from "@/lib/utils";

/**
 * Scroll to an exact cell — one scrollIntoView moves both axes (block = the
 * vertical row, inline = the horizontal page). `page` is the printed number, so
 * callers pass the same value they hand to SectionLabel and the two can't drift.
 */
export function goToPage(section: SectionId, page: number) {
  const row = SECTIONS.findIndex((s) => s.id === section);
  const el = document.querySelector<HTMLElement>(`[data-row="${row}"]`);
  el?.children[page - 1]?.scrollIntoView({ behavior: "smooth", block: "start", inline: "start" });
}

/** A row in an overview list that jumps to that item's own page. */
export function PageLink({
  section,
  page,
  children,
  className,
}: {
  section: SectionId;
  page: number;
  children: ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => goToPage(section, page)}
      className={cn(
        "-mx-3 w-[calc(100%+1.5rem)] px-3 text-left transition-colors hover:bg-foreground/5",
        className,
      )}
    >
      {children}
    </button>
  );
}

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

/**
 * One full-viewport cell inside a Row. Content is centred, but a panel that
 * outgrows the viewport (long role, small phone) falls back to top-aligned and
 * scrolls instead of clipping — `justify-center-safe` is what switches it over.
 */
export function Panel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <section
      className={cn(
        "flex h-dvh w-full shrink-0 snap-start flex-col justify-center-safe gap-12 overflow-y-auto px-10 py-16 sm:px-16",
        className,
      )}
    >
      {children}
    </section>
  );
}

/**
 * Editorial "05 / 01 — Title" label. The number is looked up from SECTIONS, so a
 * section can be moved or inserted without hand-editing numbers in any component.
 */
export function SectionLabel({
  section,
  page,
  title,
}: {
  section: SectionId;
  /** Printed page number, starting at 01 for the overview — renders as "05 / 01". */
  page?: number;
  /** Replaces the section label on per-item pages (a company or project name). */
  title?: string;
}) {
  const { no, label } = getSection(section);
  return (
    <div className="flex items-center gap-4 text-sm text-muted-foreground">
      <span className="tabular-nums">{page === undefined ? no : `${no} / ${pad(page)}`}</span>
      <span className="h-px w-12 bg-border" />
      <span className="tracking-widest uppercase">{title ?? label}</span>
    </div>
  );
}

/** Wrapped row of square tags — the stack on experience and project pages. */
export function TagList({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="border border-border px-3 py-1 text-sm text-muted-foreground">
          {item}
        </li>
      ))}
    </ul>
  );
}
