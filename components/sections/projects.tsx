import { CONTACT, PROJECTS } from "@/constraints/index";
import { Cell, CellGrid, PageLink, PageNav, Panel, SectionLabel, TagList } from "./grid";
import { cn } from "@/lib/utils";

// Row: overview list (col 1) → one page per project → a GitHub closing page.
export function Projects() {
  return (
    <>
      <Panel className="gap-6 py-12">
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
              className="flex flex-col gap-1 py-4 hover:cursor-pointer sm:flex-row sm:items-baseline sm:gap-8"
            >
              <div className="flex items-baseline gap-3">
                <div>
                  <h3 className="text-xl text-foreground sm:text-2xl">{p.name}</h3>
                  <p className="text-sm text-muted-foreground sm:text-base">{p.tagline}</p>
                </div>
              </div>
            </PageLink>
          ))}
        </div>
        <p className="text-xs tracking-widest text-muted-foreground uppercase sm:text-sm">
          Open a project, scroll, or use the arrow keys
        </p>
      </Panel>

      {PROJECTS.map((p, i) => (
        <Panel key={p.name} className="justify-center gap-6 py-12">
          <div className="flex w-full max-w-5xl items-center justify-between gap-4 self-center">
            <SectionLabel section="projects" page={i + 2} />
            <PageNav section="projects" page={i + 2} />
          </div>
          <CellGrid className="min-h-[clamp(28rem,70dvh,32rem)] w-full max-w-5xl self-center sm:grid-cols-2">
            <div className={cn("flex flex-col gap-1 p-6 sm:col-span-2 sm:p-10", p.accentClass)}>
              <h3 className="text-3xl tracking-tight text-white uppercase md:text-5xl lg:text-6xl">
                {p.name}
              </h3>
              <p className="font-bold text-white">{p.tagline}</p>
            </div>

            <Cell label="About" className="sm:col-span-2">
              <p className="text-sm text-muted-foreground sm:text-base">{p.desc}</p>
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
