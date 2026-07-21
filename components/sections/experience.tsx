import { EXPERIENCE } from "@/constraints/index";
import { PageLink, Panel, SectionLabel, TagList } from "./grid";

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

      {/* Meta on the left, what-I-did on the right — the single column left the
          right half of a desktop viewport empty. */}
      {EXPERIENCE.map((e, i) => (
        <Panel key={e.role} className="gap-8 py-20 sm:py-16">
          <SectionLabel section="experience" page={i + 2} title={e.company} />
          <div className="grid gap-8 sm:grid-cols-[1fr_1.6fr] sm:gap-16">
            <div className="flex flex-col gap-2">
              <h3 className="text-3xl tracking-tight text-foreground sm:text-4xl">{e.role}</h3>
              <p className="text-muted-foreground tabular-nums">{e.period}</p>
              <p className="text-sm text-muted-foreground">{e.location}</p>
            </div>
            <ul className="flex flex-col gap-3 text-base text-muted-foreground">
              {e.summary.map((line) => (
                <li key={line} className="flex gap-4">
                  <span aria-hidden className="mt-3 h-px w-4 shrink-0 bg-border" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
          <TagList items={e.stack} />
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
