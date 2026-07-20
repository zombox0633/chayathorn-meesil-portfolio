"use client";

import { SECTIONS, getSection } from "@/constraints/index";
import { cn } from "@/lib/utils";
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

              <div className="flex min-w-0 flex-1 flex-col sm:flex-row">
                {s.pages.length === 0 ? (
                  <button
                    type="button"
                    onClick={() => goToPage(s.id, 1)}
                    aria-label={s.label}
                    className="hidden flex-1 transition-colors hover:bg-foreground/5 sm:block"
                  />
                ) : (
                  s.pages.map((p, i) => (
                    <button
                      key={p.title}
                      type="button"
                      onClick={() => goToPage(s.id, i + 2)}
                      aria-label={`${s.label}: ${p.title}`}
                      title={p.sub ? `${p.title} — ${p.sub}` : p.title}
                      className={cn(
                        "group flex min-w-0 flex-col justify-center border-t border-border py-3 pr-4 pl-10 text-left transition-colors hover:bg-foreground",
                        "sm:flex-1 sm:border-t-0 sm:border-l sm:px-3 sm:first:border-l-0",
                      )}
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
