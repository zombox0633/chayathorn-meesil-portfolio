import { EXPERIENCE } from "@/constraints/index";
import { Cell, CellGrid, PageLink, PageNav, Panel, SectionLabel, TagList } from "./grid";

export function Experience() {
  return (
    <>
      <Panel>
        <div className="flex max-w-5xl items-center justify-between gap-4">
          <SectionLabel section="experience" page={1} />
          <PageNav section="experience" page={1} />
        </div>
        <div className="max-w-5xl divide-y divide-border">
          {EXPERIENCE.map((e, i) => (
            <PageLink
              key={e.role}
              section="experience"
              page={i + 2}
              className="flex flex-col gap-1 py-6 hover:cursor-pointer sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
            >
              <div>
                <h3 className="text-2xl text-foreground">{e.role}</h3>
                <p className="text-muted-foreground">{e.company}</p>
              </div>
              <span className="flex shrink-0 items-center gap-2 text-xs tracking-widest text-muted-foreground uppercase transition-colors group-hover:text-foreground">
                View details
                <span aria-hidden>→</span>
              </span>
            </PageLink>
          ))}
        </div>
        <p className="text-sm tracking-widest text-muted-foreground uppercase">
          Open a role, scroll, or use the arrow keys
        </p>
      </Panel>

      {EXPERIENCE.map((e, i) => (
        <Panel key={e.role} className="gap-6 py-16 sm:py-28">
          <div className="flex max-w-5xl items-center justify-between gap-4">
            <SectionLabel section="experience" page={i + 2} />
            <PageNav section="experience" page={i + 2} />
          </div>
          <CellGrid className="max-w-5xl sm:grid-cols-[1fr_1.8fr]">
            <Cell
              label="Role"
              className="[&>span:first-child]:text-white/70"
              style={{ backgroundColor: e.accent }}
            >
              <h3 className="text-2xl tracking-tight text-white sm:text-3xl">{e.role}</h3>
              <p className="text-white/80">{e.company}</p>
            </Cell>
            <Cell label="Period">
              <p className="text-foreground tabular-nums">{e.period}</p>
            </Cell>
            <Cell label="Location">
              <p className="text-foreground">{e.location}</p>
            </Cell>

            <Cell label="Highlights" className="sm:col-start-2 sm:row-span-3 sm:row-start-1">
              <ul className="flex flex-col gap-3 text-base text-muted-foreground">
                {e.summary.map((line) => (
                  <li key={line} className="flex gap-4">
                    <span aria-hidden className="mt-3 h-px w-4 shrink-0 bg-grid-line" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </Cell>

            <Cell label="Stack" className="sm:col-span-2">
              <TagList items={e.stack} />
            </Cell>
          </CellGrid>
        </Panel>
      ))}

      <Panel className="gap-6">
        <SectionLabel section="experience" page={EXPERIENCE.length + 2} />
        <p className="max-w-3xl text-3xl tracking-tight text-foreground sm:text-4xl lg:text-6xl">
          See you in the future
        </p>
        <a
          href="#contact"
          className="group mt-2 flex items-center gap-3 text-sm tracking-widest text-foreground uppercase"
        >
          <span className="underline-offset-8 group-hover:underline">Get in touch</span>
          <span className="hint-arrow inline-block text-lg">→</span>
        </a>
      </Panel>
    </>
  );
}
