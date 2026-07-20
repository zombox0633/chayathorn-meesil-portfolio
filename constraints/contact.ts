export type Contact = {
  email: string;
  github: string;
  linkedin: string;
  /** Omit while there is nothing to link — the Resume link hides itself. */
  resume?: string;
};

// Annotated, not `as const satisfies` — that narrows the object to its literal
// keys and makes the optional `resume` unreadable at the call site.
export const CONTACT: Contact = {
  email: "chayathorn.meesil@gmail.com",
  github: "https://github.com/zombox0633",
  linkedin: "https://www.linkedin.com/in/chayathorn-meesil/",
};
