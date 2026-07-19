"use client";

import { SECTIONS } from "@/constraints/index";
import { Panel, SectionLabel } from "./grid";

const MAX_COLS = Math.max(...SECTIONS.map((s) => s.cols));

// Jump to an exact cell. The panel is the Row's Nth child, so one scrollIntoView
// moves both axes at once (block = vertical row, inline = horizontal page).
function goTo(row: number, col: number) {
  const el = document.querySelector<HTMLElement>(`[data-row="${row}"]`);
  el?.children[col]?.scrollIntoView({ behavior: "smooth", block: "start", inline: "start" });
}

export function Sitemap() {
  return (
    <Panel className="justify-center gap-6 py-16">
      <SectionLabel index="01" title="Index" />
      <p className="text-sm text-muted-foreground">
        Section × page — tap any cell to jump there. Down scrolls rows, right scrolls pages.
      </p>

      <div className="w-full max-w-3xl overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="text-xs tracking-widest text-muted-foreground uppercase">
              <th className="py-2 pr-4 font-normal">Section</th>
              {Array.from({ length: MAX_COLS }, (_, i) => (
                <th key={i} className="px-1 py-2 text-center font-normal tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {SECTIONS.map((s, r) => (
              <tr key={s.id} className="border-t border-border">
                <th
                  scope="row"
                  className="flex items-center gap-2 py-2 pr-4 text-left text-base font-normal text-foreground"
                >
                  <span className="text-xs text-muted-foreground tabular-nums">
                    {String(r).padStart(2, "0")}
                  </span>
                  <span>{s.label}</span>
                </th>
                {Array.from({ length: MAX_COLS }, (_, c) => (
                  <td key={c} className="px-1 py-1 text-center">
                    {c < s.cols ? (
                      <button
                        type="button"
                        onClick={() => goTo(r, c)}
                        aria-label={`${s.label}, page ${c + 1}`}
                        className="size-8 border border-border text-xs text-muted-foreground tabular-nums transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
                      >
                        {c + 1}
                      </button>
                    ) : (
                      <span className="block size-8" aria-hidden />
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}
