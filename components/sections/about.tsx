import { Panel, SectionLabel } from "./grid";

export function About() {
  return (
    <Panel>
      <SectionLabel section="about" />
      <p className="max-w-3xl text-3xl leading-snug tracking-tight text-foreground sm:text-5xl">
        I build full-stack products end to end.
      </p>
      <div className="flex max-w-xl flex-col gap-4 text-lg text-muted-foreground">
        <p>
          Full Stack Developer specializing in TypeScript across frontend and backend, working with
          SvelteKit, Next.js, and Nest.js.
        </p>
        <p>
          Experienced in building an enterprise e-commerce and ERP system, covering UI development,
          REST APIs, and database design.
        </p>
      </div>
    </Panel>
  );
}
