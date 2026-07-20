import { EXPERIENCE } from "./experience";
import { PROJECTS } from "./projects";

export type PageRef = {
  /** Cell text in the Index table. */
  title: string;
  /** Smaller second line (a company, a subtitle). */
  sub?: string;
};

export type Section = {
  id: string;
  label: string;
  /** Pages after the overview page. Empty = single-page section. */
  pages: readonly PageRef[];
};

/** Widens page literals to PageRef so `sub` is readable on every entry. */
const pageRefs = (items: readonly PageRef[]) => items;

/**
 * Row map — the order here IS the vertical order of the page, and a row's
 * position IS its printed section number. Pages are numbered from 01 (the
 * overview), so a row's total column count is `pages.length + 1`.
 */
export const SECTIONS = [
  { id: "hero", label: "Hero", pages: [] },
  { id: "sitemap", label: "Index", pages: [] },
  { id: "about", label: "About", pages: [] },
  { id: "skills", label: "Skills", pages: [] },
  {
    id: "experience",
    label: "Experience",
    pages: pageRefs([
      ...EXPERIENCE.map((e) => ({ title: e.role, sub: e.company })),
      { title: "Next" },
    ]),
  },
  {
    id: "projects",
    label: "Projects",
    pages: pageRefs([
      ...PROJECTS.map((p) => ({ title: p.name, sub: p.tagline })),
      { title: "More" },
    ]),
  },
  { id: "education", label: "Education", pages: [] },
  { id: "contact", label: "Contact", pages: [] },
] as const satisfies readonly Section[];

export type SectionId = (typeof SECTIONS)[number]["id"];

/** Two-digit page/section number: 1 → "01". */
export const pad = (n: number) => String(n).padStart(2, "0");

/**
 * A row plus its printed number. `no` is derived from the position rather than
 * stored, so reordering or inserting a section renumbers everything for free.
 */
export function getSection(id: SectionId) {
  const i = SECTIONS.findIndex((s) => s.id === id);
  return { ...SECTIONS[i], no: pad(i) };
}
