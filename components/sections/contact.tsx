import { Panel, SectionLabel } from "./grid";

export function Contact() {
  return (
    <Panel>
      <SectionLabel index="07" title="Contact" />
      <a
        href="mailto:chayathorn.meesil@gmail.com"
        className="text-4xl tracking-tight text-foreground underline-offset-8 hover:underline sm:text-7xl"
      >
        chayathorn.meesil@gmail.com
      </a>
      <div className="flex gap-6 text-lg text-muted-foreground">
        <a
          href="https://github.com/zombox0633"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-foreground"
        >
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/chayathorn-meesil/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-foreground"
        >
          LinkedIn
        </a>
        <a href="#" className="hover:text-foreground">
          Resume
        </a>
      </div>
    </Panel>
  );
}
