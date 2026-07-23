import { CONTACT } from "@/constraints/index";
import { CopyButton } from "@/components/copy-button";
import { Cell, CellGrid, Panel, SectionLabel } from "./grid";

const ELSEWHERE = [
  { label: "GitHub", href: CONTACT.github },
  { label: "LinkedIn", href: CONTACT.linkedin },
];

export function Contact() {
  return (
    <Panel className="gap-8 py-16 sm:py-28">
      <SectionLabel section="contact" />
      <CopyButton
        value={CONTACT.email}
        label="email address"
        className="max-w-5xl text-2xl tracking-tight sm:text-4xl lg:text-6xl"
      />

      <CellGrid className="max-w-5xl lg:grid-cols-[1.6fr_1fr]">
        <Cell className="flex items-center lg:row-span-3">
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
            {CONTACT.blurb}
          </p>
        </Cell>
        <Cell label="Phone">
          <CopyButton value={CONTACT.phone} label="phone number" />
        </Cell>
        <Cell label="Elsewhere">
          <ul className="flex flex-col gap-1">
            {ELSEWHERE.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center py-1 text-foreground underline-offset-4 hover:underline"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </Cell>
        <Cell label="Resume">
          <a
            href={CONTACT.resume}
            download
            className="inline-flex items-center gap-2 py-1 text-foreground underline-offset-4 hover:underline"
          >
            Download
          </a>
        </Cell>
      </CellGrid>
    </Panel>
  );
}
