import { ABOUT } from "@/constraints/index";
import { Panel, SectionLabel } from "./grid";

// First paragraph is the lead — set large and in full contrast; the rest drop to
// muted body size. Same words as before, but they stop reading as one grey block.
const [lead, ...body] = ABOUT.paragraphs;

export function About() {
  return (
    <Panel className="gap-8 py-16 sm:py-28">
      <SectionLabel section="about" />

      <p className="max-w-5xl text-3xl leading-tight tracking-tight text-foreground sm:text-4xl lg:text-6xl">
        {ABOUT.headline}
      </p>

      <div className="grid gap-8">
        <p className="max-w-2xl text-xl leading-relaxed text-foreground sm:text-2xl">{lead}</p>
        <div className="flex max-w-2xl flex-col gap-4 text-base text-muted-foreground sm:text-lg lg:pt-2">
          {body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </Panel>
  );
}
