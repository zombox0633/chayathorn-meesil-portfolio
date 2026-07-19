import { SKILLS } from "@/constraints/index";
import { Panel, SectionLabel } from "./grid";

export function Skills() {
  return (
    <Panel>
      <SectionLabel index="03" title="Skills" />
      <div className="grid gap-10 sm:grid-cols-3">
        {SKILLS.map((g) => (
          <div key={g.group}>
            <h3 className="mb-4 text-sm tracking-widest text-muted-foreground uppercase">
              {g.group}
            </h3>
            <ul className="space-y-2 text-xl text-foreground">
              {g.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Panel>
  );
}
