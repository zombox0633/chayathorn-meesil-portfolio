import { Panel, SectionLabel } from "./grid";

export function Education() {
  return (
    <Panel>
      <SectionLabel index="06" title="Education" />
      <h3 className="max-w-2xl text-3xl tracking-tight text-foreground sm:text-5xl">
        Bachelor of Computer Engineering
      </h3>
      <div className="flex flex-col gap-2">
        <p className="text-lg text-muted-foreground">2016 – 2021 • Pathum Thani, Thailand</p>
        <p className="text-muted-foreground">Rajamangala University of Technology Thanyaburi</p>
      </div>
    </Panel>
  );
}
