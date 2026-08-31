import { CONTACT, PROJECTS } from "@/constraints/index";
import { Cell, CellGrid, PageLink, PageNav, Panel, SectionLabel, TagList } from "./grid";

// Row: overview list (col 1) → one page per project → a GitHub closing page.
export function Projects() {
  return (
    <>
      <Panel>
        <div className="flex max-w-5xl items-center justify-between gap-4">
          <SectionLabel section="projects" page={1} />
          <PageNav section="projects" page={1} />
        </div>
        <div className="max-w-5xl divide-y divide-border">
          {PROJECTS.map((p, i) => (
            <PageLink
              key={p.name}
              section="projects"
              page={i + 2}
              className="flex flex-col gap-1 py-6 hover:cursor-pointer sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
            >
              <div className="flex items-baseline gap-3">
                <div>
                  <h3 className="text-2xl text-foreground">{p.name}</h3>
                  <p className="text-muted-foreground">{p.tagline}</p>
                </div>
              </div>
              <span className="flex shrink-0 items-center gap-2 text-xs tracking-widest text-muted-foreground uppercase transition-colors group-hover:text-foreground">
                View details
                <span aria-hidden>→</span>
              </span>
            </PageLink>
          ))}
        </div>
        <p className="text-sm tracking-widest text-muted-foreground uppercase">
          Open a project, scroll, or use the arrow keys
        </p>
      </Panel>

      {PROJECTS.map((p, i) => (
        <Panel key={p.name} className="gap-6 py-16 sm:py-28">
          <div className="flex max-w-5xl items-center justify-between gap-4">
            <SectionLabel section="projects" page={i + 2} />
            <PageNav section="projects" page={i + 2} />
          </div>
          <CellGrid className="max-w-5xl sm:grid-cols-2">
            <div
              style={{ backgroundColor: p.accent }}
              className="flex flex-col gap-1 p-6 sm:col-span-2 sm:p-10"
            >
              <h3 className="text-3xl tracking-tight text-white uppercase sm:text-5xl lg:text-6xl">
                {p.name}
              </h3>
              <p className="font-bold text-white">{p.tagline}</p>
            </div>

            <Cell label="About" className="sm:col-span-2">
              <p className="text-base text-muted-foreground sm:text-lg">{p.desc}</p>
            </Cell>
            <Cell label="Stack" className={p.links ? undefined : "sm:col-span-2"}>
              <TagList items={p.stack} />
            </Cell>
            {p.links && (
              <Cell label="Links">
                <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm tracking-widest uppercase">
                  {Object.entries(p.links).map(([label, href]) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center py-1 text-foreground underline-offset-8 hover:underline"
                    >
                      {label}
                    </a>
                  ))}
                </div>
              </Cell>
            )}
          </CellGrid>
        </Panel>
      ))}

      <Panel>
        <SectionLabel section="projects" page={PROJECTS.length + 2} />
        <p className="max-w-3xl text-4xl tracking-tight text-foreground sm:text-6xl">
          The rest is on GitHub.
        </p>
        <p className="max-w-xl text-lg text-muted-foreground">
          Every repo behind the pages above lives there, along with the smaller projects and
          experiments that did not get a page of their own.
        </p>
        <a
          href={CONTACT.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-2xl tracking-tight text-foreground underline-offset-8 hover:underline sm:text-3xl"
        >
          {CONTACT.github.replace("https://", "")} →
        </a>
      </Panel>
    </>
  );
}
