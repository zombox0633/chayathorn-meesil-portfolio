import { Panel, SectionLabel } from "./grid";

export function About() {
  return (
    <Panel>
      <SectionLabel index="02" title="About" />
      <p className="max-w-3xl text-3xl leading-snug tracking-tight text-foreground sm:text-5xl">
        I build full-stack products end to end — turning ideas into fast, accessible web apps, from
        the database schema to the last pixel.
      </p>
      <p className="max-w-xl text-lg text-muted-foreground">
        Based in Thailand. 5+ years shipping web products with React, Next.js and Node.
      </p>
    </Panel>
  );
}
