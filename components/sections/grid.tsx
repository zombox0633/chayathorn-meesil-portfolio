"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { SECTIONS, getSection, pad, type SectionId } from "@/constraints/index";
import { cn } from "@/lib/utils";

/** Honours the OS "reduce motion" setting — CSS scroll-behavior does not cover
 *  scrollIntoView calls, so each one has to ask. */
export const scrollBehavior = (): ScrollBehavior =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

export function goToPage(section: SectionId, page: number) {
  const row = SECTIONS.findIndex((s) => s.id === section);
  const el = document.querySelector<HTMLElement>(`[data-row="${row}"]`);
  el?.children[page - 1]?.scrollIntoView({
    behavior: scrollBehavior(),
    block: "start",
    inline: "start",
  });
}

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
        "group -mx-3 w-[calc(100%+1.5rem)] px-3 text-left transition-colors hover:bg-foreground/5",
        className,
      )}
    >
      {children}
    </button>
  );
}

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

export function Panel({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  // A panel that overflows but holds nothing focusable is unreachable by keyboard
  // in browsers that don't focus scrollers on their own (Safari). Made tabbable
  // only while it actually overflows, so the other panels add no tab stops.
  const [scrollable, setScrollable] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const check = () => setScrollable(el.scrollHeight > el.clientHeight);
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      tabIndex={scrollable ? 0 : undefined}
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
  page?: number;
  title?: string;
}) {
  const { no, label } = getSection(section);

  const inner = (
    <>
      <span className="text-xs tabular-nums sm:text-sm">
        {page === undefined ? no : `${pad(page)} / ${no}`}
      </span>
      <span aria-hidden className="h-px w-4 shrink-0 bg-border sm:w-12" />
    </>
  );

  if (page !== undefined && page > 1) {
    return (
      <div className="flex min-w-0 items-center gap-2 text-xs text-muted-foreground sm:gap-4 sm:text-sm">
        {inner}
        <a
          href={`#${section}`}
          onClick={(e) => {
            e.preventDefault();
            goToPage(section, 1);
          }}
          className="group flex w-fit min-w-0 items-center text-muted-foreground transition-colors hover:text-foreground"
        >
          <h2 className="truncate text-xs font-normal tracking-widest uppercase underline-offset-4 group-hover:underline sm:text-sm">
            {title ?? label}
          </h2>
        </a>
      </div>
    );
  }

  return (
    <div className="flex min-w-0 items-center gap-2 text-xs text-muted-foreground sm:gap-4 sm:text-sm">
      {inner}
      <h2 className="truncate text-xs font-normal tracking-widest uppercase underline-offset-4 group-hover:underline sm:text-sm">
        {title ?? label}
      </h2>
    </div>
  );
}

export function PageNav({ section, page }: { section: SectionId; page: number }) {
  const { pages } = getSection(section);
  const last = pages.length + 1; // overview (01) + one column per page entry

  return (
    <div className="flex items-center gap-3 pr-2 text-xs tracking-widest text-muted-foreground uppercase sm:gap-6 sm:pr-0 sm:text-sm">
      {page > 1 && (
        <button
          type="button"
          onClick={() => goToPage(section, page - 1)}
          aria-label="Previous page"
          className="group flex items-center gap-2 transition-colors hover:text-foreground"
        >
          <span aria-hidden className="inline-block leading-none lg:text-lg">
            ←
          </span>
          <span className="underline-offset-4 group-hover:underline">Prev</span>
        </button>
      )}
      {page < last && (
        <button
          type="button"
          onClick={() => goToPage(section, page + 1)}
          aria-label="Next page"
          className="group flex items-center gap-2 transition-colors hover:text-foreground"
        >
          <span className="underline-offset-4 group-hover:underline">Next</span>
          <span aria-hidden className="hint-arrow inline-block leading-none lg:text-lg">
            →
          </span>
        </button>
      )}
    </div>
  );
}

export function CellGrid({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("grid gap-px border border-grid-line bg-grid-line", className)}>
      {children}
    </div>
  );
}

/** One cell. `label` prints the small uppercase caption above the content. */
export function Cell({
  label,
  children,
  className,
}: {
  label?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-2 bg-background p-5 sm:p-6", className)}>
      {label && (
        <span className="text-xs tracking-widest text-muted-foreground uppercase">{label}</span>
      )}
      {children}
    </div>
  );
}

/** Wrapped row of square tags — the stack on experience and project pages. */
export function TagList({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="border border-border px-3 py-1 text-xs text-muted-foreground transition-colors hover:bg-foreground hover:text-background lg:text-sm"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
