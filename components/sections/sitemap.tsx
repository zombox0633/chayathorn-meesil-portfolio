"use client";

import { SECTIONS, getSection } from "@/constraints/index";
import { Panel, SectionLabel, goToPage } from "./grid";

// A literal map of the grid: one bordered row per section, its pages dividing
// the row's full width equally. Every cell is a link into the grid itself —
// the name cell (and a single-page row's one big cell) lands on the overview.
export function Sitemap() {
  return (
    <Panel className="gap-6 py-16">
      <SectionLabel section="sitemap" />
      <p className="max-w-2xl text-sm text-muted-foreground">
        A map of this page. Tap any cell to jump straight to it — down moves between sections, right
        moves through the pages of one.
      </p>

      <div className="w-full max-w-4xl overflow-x-auto">
        <div className="min-w-160 border border-border">
          {SECTIONS.map((s) => (
            <div key={s.id} className="flex border-t border-border first:border-t-0">
              <button
                type="button"
                onClick={() => goToPage(s.id, 1)}
                className="flex w-36 shrink-0 items-center gap-2 border-r border-border px-4 py-3 text-left transition-colors hover:bg-foreground/5 sm:w-44"
              >
                <span className="text-xs text-muted-foreground tabular-nums">
                  {getSection(s.id).no}
                </span>
                <span className="text-base text-foreground">{s.label}</span>
              </button>

              <div className="flex flex-1">
                {s.pages.length === 0 ? (
                  <button
                    type="button"
                    onClick={() => goToPage(s.id, 1)}
                    aria-label={s.label}
                    className="flex-1 transition-colors hover:bg-foreground/5"
                  />
                ) : (
                  s.pages.map((p, i) => (
                    <button
                      key={p.title}
                      type="button"
                      onClick={() => goToPage(s.id, i + 2)}
                      aria-label={`${s.label}: ${p.title}`}
                      title={p.sub ? `${p.title} — ${p.sub}` : p.title}
                      className="group flex min-w-0 flex-1 flex-col justify-center border-l border-border px-3 py-3 text-left transition-colors first:border-l-0 hover:bg-foreground"
                    >
                      <span className="block truncate text-sm text-foreground group-hover:text-background">
                        {p.title}
                      </span>
                      {p.sub && (
                        <span className="block truncate text-xs text-muted-foreground group-hover:text-background/70">
                          {p.sub}
                        </span>
                      )}
                    </button>
                  ))
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Panel>
  );
}
