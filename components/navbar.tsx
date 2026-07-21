import { getSection, type SectionId } from "@/constraints/index";
import { ThemeToggle } from "./theme-toggle";

const NAV: readonly SectionId[] = ["about", "experience", "projects", "contact"];

export function Navbar() {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-grid-line bg-background/50 backdrop-blur">
      <nav aria-label="Main" className="flex h-12 items-stretch justify-end text-sm">
        {NAV.map((id) => (
          <a
            key={id}
            href={`#${id}`}
            className="hidden items-center border-l border-grid-line px-6 text-muted-foreground transition-colors hover:bg-foreground/5 hover:text-foreground sm:flex"
          >
            {getSection(id).label}
          </a>
        ))}

        <div className="flex border-l border-grid-line">
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
