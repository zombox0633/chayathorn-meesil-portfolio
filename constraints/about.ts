export type About = {
  /** The one-line statement, set large. */
  headline: string;
  paragraphs: readonly string[];
};

export const ABOUT: About = {
  headline: "I build full-stack products end to end.",
  paragraphs: [
    "Full Stack Developer specializing in TypeScript across frontend and backend, working with SvelteKit, Next.js, and Nest.js.",
    "Experienced in building an enterprise e-commerce and ERP system, covering UI development, REST APIs, and database design.",
  ],
};
