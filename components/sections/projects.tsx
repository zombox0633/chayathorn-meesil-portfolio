import { PROJECTS } from "@/constraints/index";
import { Panel, SectionLabel } from "./grid";

const PAGE = "05";
// Row: intro (col 1) → one page per project → a "coming soon" page.
export function Projects() {
  return (
    <>
      <Panel>
        <SectionLabel index={PAGE} title="Projects" />
        <p className="max-w-2xl text-3xl tracking-tight text-foreground sm:text-5xl">
          Selected work.
        </p>
        <p className="flex items-center gap-3 text-sm tracking-widest text-muted-foreground uppercase">
          Scroll through the projects
          <span className="hint-arrow inline-block text-lg">→</span>
        </p>
      </Panel>

      {PROJECTS.map((p, i) => (
        <Panel key={p.name}>
          <SectionLabel index={`${PAGE} / 0${i + 1}`} title={p.name} />
          <h3 className="text-4xl tracking-tight text-foreground sm:text-6xl">{p.name}</h3>
          <p className="max-w-xl text-lg text-muted-foreground">{p.desc}</p>
          <p className="text-sm text-muted-foreground">{p.stack}</p>
        </Panel>
      ))}

      <Panel>
        <SectionLabel index={`${PAGE} / 0${PROJECTS.length + 1}`} title="More" />
        <p className="text-4xl tracking-tight text-muted-foreground sm:text-6xl">Coming soon…</p>
      </Panel>
    </>
  );
}
