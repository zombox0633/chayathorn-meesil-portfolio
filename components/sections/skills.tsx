import { SKILLS } from "@/constraints/index";
import { Panel, SectionLabel, TagList } from "./grid";

export function Skills() {
  return (
    <Panel className="gap-8 py-16 sm:py-28">
      <SectionLabel section="skills" />
      <div className="flex flex-col gap-8">
        {SKILLS.map((g) => (
          <div key={g.group} className="flex flex-col gap-3 sm:flex-row sm:gap-12">
            <h3 className="text-sm tracking-widest text-muted-foreground uppercase sm:w-48 sm:shrink-0 sm:pt-1.5">
              {g.group}
            </h3>
            <TagList items={g.items} />
          </div>
        ))}
      </div>
    </Panel>
  );
}
