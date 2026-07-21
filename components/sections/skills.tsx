import { SKILLS } from "@/constraints/index";
import { Panel, SectionLabel } from "./grid";

export function Skills() {
  return (
    <Panel className="gap-8 py-16 sm:py-28">
      <SectionLabel section="skills" />
      <div className="flex max-w-5xl flex-col gap-8">
        {SKILLS.map((g) => (
          <div key={g.group} className="flex flex-col gap-3">
            <h3 className="text-xs tracking-widest text-muted-foreground uppercase">{g.group}</h3>
            <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-6">
              {g.items.map((item) => (
                <li
                  key={item}
                  className="border border-grid-line px-3 py-2 text-center text-sm text-foreground transition-colors hover:bg-foreground hover:text-background"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Panel>
  );
}
