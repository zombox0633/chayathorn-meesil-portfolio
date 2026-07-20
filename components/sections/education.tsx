import { EDUCATION } from "@/constraints/index";
import { Panel, SectionLabel } from "./grid";

// Degree left, institution and dates right — mirrors the Experience detail pages
// so the two credentials sections read the same way.
export function Education() {
  return (
    <Panel className="gap-8 py-16 sm:py-28">
      <SectionLabel section="education" />
      <div className="flex flex-col divide-y divide-border border-t border-b border-border">
        {EDUCATION.map((e) => (
          <div key={e.degree} className="grid gap-4 py-8 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
            <h3 className="text-2xl tracking-tight text-foreground sm:text-3xl lg:text-5xl">
              {e.degree}
            </h3>
            <div className="flex flex-col gap-2 lg:pt-2">
              <p className="text-lg text-foreground">{e.university}</p>
              <p className="text-muted-foreground tabular-nums">{e.period}</p>
              <p className="text-sm text-muted-foreground">{e.location}</p>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}
