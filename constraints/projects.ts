export type Project = {
  name: string;
  tagline: string;
  accent: string;
  desc: string;
  stack: readonly string[];
  links?: Readonly<Partial<Record<"site" | "frontend" | "backend", string>>>;
};

export const PROJECTS = [
  {
    name: "SHINING",
    tagline: "E-commerce website",
    accent: "#e52123",
    desc: "An online clothing store — shoppers pick a size and colour per item, stock is tracked separately for every variant, and checkout runs through Stripe.",
    stack: ["TypeScript", "React.js", "Tailwind CSS", "Zustand", "Express.js", "MongoDB"],
    links: {
      site: "https://e-commerce-frontend-smoky-ten.vercel.app",
      frontend: "https://github.com/zombox0633/e-commerce-frontend",
      backend: "https://github.com/zombox0633/e-commerce-backend",
    },
  },
  {
    name: "GLOBAL TIMES",
    tagline: "World clock & weather app",
    accent: "#00482e",
    desc: "Shows the current time by timezone for places around the world, alongside local weather detail pulled from the OpenWeatherMap API.",
    stack: [
      "TypeScript",
      "React.js",
      "Tailwind CSS",
      "Redux",
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "Docker",
    ],
    links: {
      frontend: "https://github.com/zombox0633/global-times",
      backend: "https://github.com/zombox0633/global-times-api",
    },
  },
  {
    name: "NEAREST BTS",
    tagline: "Geolocation API",
    accent: "#3502ff",
    desc: "An API that takes a user's latitude and longitude, works out which BTS Skytrain station is nearest, and returns the distance and travel time to reach it.",
    stack: ["Golang", "Fiber", "MongoDB"],
    links: {
      backend: "https://github.com/zombox0633/go_spinsoft",
    },
  },
] as const satisfies readonly Project[];
