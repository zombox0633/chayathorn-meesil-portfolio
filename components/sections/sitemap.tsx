"use client";

import { SECTIONS, getSection } from "@/constraints/index";
import { Panel, SectionLabel, goToPage } from "./grid";

export function Sitemap() {
  return (
    <Panel className="gap-6 py-16">
      <SectionLabel section="sitemap" />
      <p className="max-w-2xl text-sm text-muted-foreground">
        A map of this page. Tap any cell to jump straight to it — down moves between sections, right
        moves through the pages of one.
      </p>

      <div className="w-full max-w-4xl sm:overflow-x-auto">
        <div className="border border-border sm:min-w-152">
          {SECTIONS.map((s) => (
            <div
              key={s.id}
              className="flex flex-col border-t border-border first:border-t-0 sm:flex-row"
            >
              <button
                type="button"
                onClick={() => goToPage(s.id, 1)}
                className="flex w-full shrink-0 items-center gap-2 px-4 py-3 text-left transition-colors hover:bg-foreground/5 sm:w-44 sm:border-r sm:border-border"
              >
                <span className="text-xs text-muted-foreground tabular-nums">
                  {getSection(s.id).no}
                </span>
                <span className="text-base text-foreground">{s.label}</span>
              </button>

              {/* Page cells are a row of columns or they are nothing — stacking
                  them under the section name turned the map into a long list and
                  cost more scrolling than it saved. Below sm the map is section
                  names only; the pages are still reached by the overview lists. */}
              <div className="hidden min-w-0 flex-1 sm:flex">
                {s.pages.length === 0 ? (
                  // Plain div, not a button: the section-name cell beside it already
                  // goes to the same page, and a second control here gave every
                  // single-page row two identical tab stops and two announcements.
                  <div aria-hidden className="flex-1" />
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
