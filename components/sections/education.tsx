import { EDUCATION } from "@/constraints/index";
import { Cell, CellGrid, Panel, SectionLabel } from "./grid";

export function Education() {
  return (
    <Panel className="gap-8 py-16 sm:py-28">
      <SectionLabel section="education" />
      <div className="flex max-w-5xl flex-col gap-10">
        {EDUCATION.map((e) => (
          <div key={e.degree} className="flex flex-col gap-6">
            <h3 className="max-w-4xl text-2xl tracking-tight text-foreground sm:text-3xl lg:text-5xl">
              {e.degree}
            </h3>
            <CellGrid className="sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
              <Cell label="Institution">
                <p className="text-foreground">{e.university}</p>
              </Cell>
              <Cell label="Years">
                <p className="text-foreground tabular-nums">{e.period}</p>
              </Cell>
              <Cell label="Location">
                <p className="text-foreground">{e.location}</p>
              </Cell>
            </CellGrid>
          </div>
        ))}
      </div>
    </Panel>
  );
}
