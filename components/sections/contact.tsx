import { CONTACT } from "@/constraints/index";
import { Panel, SectionLabel } from "./grid";

export function Contact() {
  return (
    <Panel>
      <SectionLabel section="contact" />
      <a
        href={`mailto:${CONTACT.email}`}
        className="text-2xl tracking-tight text-foreground underline-offset-8 hover:underline sm:text-4xl lg:text-7xl"
      >
        {CONTACT.email}
      </a>
      <div className="flex gap-6 text-lg text-muted-foreground">
        <a
          href={CONTACT.github}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-foreground"
        >
          GitHub
        </a>
        <a
          href={CONTACT.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-foreground"
        >
          LinkedIn
        </a>
        {CONTACT.resume && (
          <a
            href={CONTACT.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground"
          >
            Resume
          </a>
        )}
      </div>
    </Panel>
  );
}
