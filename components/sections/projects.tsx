import { CONTACT, PROJECTS } from "@/constraints/index";
import { PageLink, Panel, SectionLabel, TagList } from "./grid";

// Row: overview list (col 1, same layout as Experience) → one page per project
// → a "coming soon" page.
export function Projects() {
  return (
    <>
      <Panel>
        <SectionLabel section="projects" page={1} />
        <div className="max-w-4xl divide-y divide-border">
          {PROJECTS.map((p, i) => (
            <PageLink
              key={p.name}
              section="projects"
              page={i + 2}
              className="flex flex-col gap-1 py-6 hover:cursor-pointer sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
            >
              <div>
                <h3 className="text-2xl text-foreground">{p.name}</h3>
                <p className="text-muted-foreground">{p.tagline}</p>
              </div>
              <p className="text-sm text-muted-foreground sm:text-right">
                {p.stack.slice(0, 4).join(" · ")}
              </p>
            </PageLink>
          ))}
        </div>
        <p className="flex items-center gap-3 text-sm tracking-widest text-muted-foreground uppercase">
          Tap a project, or scroll
          <span className="hint-arrow inline-block text-lg">→</span>
        </p>
      </Panel>

      {/* No `title` on the label — the name already carries the panel as a heading,
          printing it twice read as a mistake. */}
      {PROJECTS.map((p, i) => (
        <Panel key={p.name} className="gap-8 py-20 sm:py-28">
          <SectionLabel section="projects" page={i + 2} />
          <div className="grid gap-6 sm:grid-cols-[1fr_1.6fr] sm:gap-16">
            <div className="flex flex-col gap-2">
              <h3 className="text-4xl tracking-tight text-foreground sm:text-5xl">{p.name}</h3>
              <p className="text-muted-foreground">{p.tagline}</p>
            </div>
            <div className="flex flex-col gap-6">
              <p className="text-base text-muted-foreground sm:text-lg">{p.desc}</p>
              {p.links && (
                <div className="flex flex-wrap gap-x-8 gap-y-2 text-sm tracking-widest uppercase">
                  {Object.entries(p.links).map(([label, href]) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-foreground underline-offset-8 hover:underline"
                    >
                      {label} →
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
          <TagList items={p.stack} />
        </Panel>
      ))}

      <Panel>
        <SectionLabel section="projects" page={PROJECTS.length + 2} title="More" />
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
