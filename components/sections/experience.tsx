import { EXPERIENCE } from "@/constraints/index";
import { Panel, SectionLabel } from "./grid";

const PAGE = "04";
// Row: overview (col 1) → one page per role → a closing "future" page.
export function Experience() {
  return (
    <>
      <Panel>
        <SectionLabel index={PAGE} title="Experience" />
        <div className="max-w-3xl divide-y divide-border">
          {EXPERIENCE.map((e) => (
            <div
              key={e.role}
              className="flex flex-col gap-1 py-6 sm:flex-row sm:items-baseline sm:justify-between"
            >
              <div>
                <h3 className="text-2xl text-foreground">{e.role}</h3>
                <p className="text-muted-foreground">{e.company}</p>
              </div>
              <span className="text-sm text-muted-foreground tabular-nums">{e.period}</span>
            </div>
          ))}
        </div>
        <p className="flex items-center gap-3 text-sm tracking-widest text-muted-foreground uppercase">
          Scroll for details
          <span className="hint-arrow inline-block text-lg">→</span>
        </p>
      </Panel>

      {EXPERIENCE.map((e) => (
        <Panel key={e.role}>
          <SectionLabel index={`${PAGE} / 0${EXPERIENCE.indexOf(e) + 1}`} title={e.company} />
          <h3 className="max-w-2xl text-4xl tracking-tight text-foreground sm:text-6xl">
            {e.role}
          </h3>
          <p className="text-lg text-muted-foreground">{e.period}</p>
          <p className="max-w-xl text-lg text-muted-foreground">{e.summary}</p>
        </Panel>
      ))}

      <Panel>
        <SectionLabel index={`${PAGE} / 0${EXPERIENCE.length + 1}`} title="Next" />
        <p className="max-w-2xl text-4xl tracking-tight text-foreground sm:text-6xl">
          …and the next chapter is yours to write.
        </p>
        <p className="text-lg text-muted-foreground">See you in the future →</p>
      </Panel>
    </>
  );
}
