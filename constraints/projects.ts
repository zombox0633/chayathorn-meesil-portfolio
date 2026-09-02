export type Project = {
  name: string;
  tagline: string;
  accentClass: string;
  desc: string;
  stack: readonly string[];
  links?: Readonly<Partial<Record<"site" | "frontend" | "backend", string>>>;
};

export const PROJECTS = [
  {
    name: "Simple Bank",
    tagline: "Transactional Banking",
    accentClass: "bg-blue-600",
    desc: "Built a digital banking service that manages accounts and balance records, handles concurrent transfers safely, and prevents duplicate transactions. Added Google SSO with OAuth 2.0 and OIDC, plus CI/CD for automated testing and deployment.",
    stack: ["Golang", "Gin", "PostgreSQL", "Redis", "gRPC", "Docker", "Kubernetes", "AWS"],
    links: {
      backend: "https://github.com/zombox0633/e-commerce-backend",
    },
  },
  {
    name: "Medical Form",
    tagline: "Real-time Patient Intake",
    accentClass: "bg-teal-500",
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
    accentClass: "bg-red-600",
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
    accentClass: "bg-amber-600",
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
    accentClass: "bg-emerald-900",
    desc: "An API that takes a user's latitude and longitude, works out which BTS Skytrain station is nearest, and returns the distance and travel time to reach it.",
    stack: ["Golang", "Fiber", "MongoDB"],
    links: {
      backend: "https://github.com/zombox0633/go_spinsoft",
    },
  },
] as const satisfies readonly Project[];
