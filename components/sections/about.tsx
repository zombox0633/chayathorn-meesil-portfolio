import { ABOUT, EXPERIENCE } from "@/constraints/index";
import { Cell, CellGrid, Panel, SectionLabel } from "./grid";

const [current] = EXPERIENCE;
const [lead, ...body] = ABOUT.paragraphs;

export function About() {
  return (
    <Panel className="gap-8 py-16 sm:py-28">
      <SectionLabel section="about" />

      <p className="max-w-5xl text-3xl leading-tight tracking-tight text-foreground sm:text-4xl lg:text-6xl">
        {ABOUT.headline}
      </p>

      <CellGrid className="max-w-5xl lg:grid-cols-[1.6fr_1fr]">
        <Cell className="gap-4 lg:row-span-2">
          <p className="text-lg leading-relaxed text-foreground">{lead}</p>
          {body.map((p) => (
            <p key={p} className="text-base text-muted-foreground">
              {p}
            </p>
          ))}
        </Cell>
        <Cell label="Currently">
          <p className="text-foreground">{current.role}</p>
          <p className="text-sm text-muted-foreground">{current.company}</p>
        </Cell>
        <Cell label="Based in">
          <p className="text-foreground">{current.location}</p>
        </Cell>
      </CellGrid>
    </Panel>
  );
}
