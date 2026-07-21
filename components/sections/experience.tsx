import { EXPERIENCE } from "@/constraints/index";
import { Cell, CellGrid, PageLink, Panel, SectionLabel, TagList } from "./grid";

// Row: overview (col 1) → one page per role → a closing "future" page.
export function Experience() {
  return (
    <>
      <Panel>
        <SectionLabel section="experience" page={1} />
        <div className="max-w-4xl divide-y divide-border">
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
              <div className="text-sm text-muted-foreground sm:text-right">
                <p className="tabular-nums">{e.period}</p>
                <p>{e.location}</p>
              </div>
            </PageLink>
          ))}
        </div>
        <p className="flex items-center gap-3 text-sm tracking-widest text-muted-foreground uppercase">
          Tap a role, or scroll
          <span className="hint-arrow inline-block text-lg">→</span>
        </p>
      </Panel>

      {/* A card, like the project pages, but split the other way: those are
          horizontal bands under a colour poster, this is a record — the facts
          stacked down a narrow left column with the highlights spanning them.
          Cells are placed explicitly so the DOM still reads role → period →
          location → highlights rather than following the visual columns. */}
      {EXPERIENCE.map((e, i) => (
        <Panel key={e.role} className="gap-6 py-16 sm:py-28">
          <SectionLabel section="experience" page={i + 2} title={e.company} />
          <CellGrid className="max-w-5xl sm:grid-cols-[1fr_1.8fr]">
            <Cell label="Role">
              <h3 className="text-2xl tracking-tight text-foreground sm:text-3xl">{e.role}</h3>
              <p className="text-muted-foreground">{e.company}</p>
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

      {/* Was a dead end — a sign-off with nowhere to go. Now it hands the reader
          on to Contact, which is the one thing this page actually wants of them. */}
      <Panel className="gap-6">
        <SectionLabel section="experience" page={EXPERIENCE.length + 2} title="Next" />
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
