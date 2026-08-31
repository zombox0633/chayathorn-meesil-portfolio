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
    name: "Simple Bank",
    tagline: "Transactional Banking",
    accent: "#2563eb",
    desc: "A digital banking service for managing accounts, recording balance changes, and processing concurrent transfers safely. It supports Google Single Sign-On through OAuth 2.0 and OpenID Connect, prevents duplicate transactions, and uses CI/CD for automated testing and deployment.",
    stack: ["Golang", "Gin", "PostgreSQL", "sqlc", "Redis", "gRPC", "Docker", "Kubernetes", "AWS"],
    links: {
      backend: "https://github.com/zombox0633/e-commerce-backend",
    },
  },
  {
    name: "Medical Form",
    tagline: "Real-time Patient Intake",
    accent: "#14b8a6",
    desc: "A real-time patient intake system that syncs validated form updates to a live staff queue through Web Socket",
    stack: ["TypeScript", "Next.js", "Tailwind CSS", "Socket.io", "Zod", "Node.js"],
    links: {
      site: "https://agnos-next.onrender.com/",
      frontend: "https://github.com/zombox0633/agnos-next",
    },
  },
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
    name: "Global Times",
    tagline: "World clock & weather app",
    accent: "#d97706",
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
    name: "Nearest BTS",
    tagline: "Geolocation API",
    accent: "#00482e",
    desc: "An API that takes a user's latitude and longitude, works out which BTS Skytrain station is nearest, and returns the distance and travel time to reach it.",
    stack: ["Golang", "Fiber", "MongoDB"],
    links: {
      backend: "https://github.com/zombox0633/go_spinsoft",
    },
  },
] as const satisfies readonly Project[];
