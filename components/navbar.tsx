import { ThemeToggle } from "./theme-toggle";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-background/80 pt-2 backdrop-blur">
      <nav className="flex h-14 items-center justify-end px-4">
        <ThemeToggle />
      </nav>
    </header>
  );
}
