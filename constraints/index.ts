// ponytail: all portfolio copy lives here — edit these, not the components.

export const SKILLS = [
  { group: "Languages", items: ["HTML", "CSS", "TypeScript", "JavaScript", "Golang", "Java"] },
  {
    group: "Frameworks",
    items: [
      "React.js",
      "Next.js",
      "SvelteKit",
      "NestJs",
      "Express.js",
      "Gin",
      "Fiber",
      "Spring Boot",
    ],
  },
  {
    group: "Databases & Tools",
    items: [
      "MySQL",
      "PostgreSQL",
      "Firebase",
      "MongoDB",
      "GraphQL",
      "Git",
      "Postman",
      "Bruno",
      "DbGate",
      "Jira",
      "Figma",
      "Claude Code",
      "Docker",
    ],
  },
] as const;

export const EXPERIENCE = [
  {
    role: "Full Stack Developer",
    company: "TV Direct",
    period: "December 2025 - Present • Bangkok, Thailand",
    summary:
      "Developed a new in-house e-commerce and ERP system to replace the company's legacy systems, unifying orders from all sales channels and online platforms (Shopee, TikTok Shop, Lazada) with back-office operations in a single platform.",
  },
  {
    role: "Administrative Assistant",
    company: "Meesilp Service Limited Partnership",
    period: "April 2021 – December 2025 • Ayutthaya, Thailand",
    summary: "Managed inventory and purchasing for fuel stations and automotive parts.",
  },
  {
    role: "Intern Back End Developer",
    company: "Team Precision Public Company Limited",
    period: "July 2019 – October 2019 • Pathum Thani, Thailand",
    summary:
      "Migrated a software module for microprocessor control from C# to Python, improving maintainability and performance.",
  },
] as const;

export const PROJECTS = [
  {
    name: "Portfolio Engine",
    desc: "Scroll-driven, theme-aware portfolio built on the App Router with zero UI libraries.",
    stack: "Next.js · Tailwind · CSS scroll-snap",
  },
  {
    name: "Commerce Dashboard",
    desc: "Real-time orders and inventory panel for a retail operation, from schema to charts.",
    stack: "Next.js · PostgreSQL · Prisma",
  },
] as const;

// Row map for the Index/Sitemap section. cols = horizontal pages in that row.
export const SECTIONS = [
  { id: "hero", label: "Hero", cols: 1 },
  { id: "sitemap", label: "Index", cols: 1 },
  { id: "about", label: "About", cols: 1 },
  { id: "skills", label: "Skills", cols: 1 },
  { id: "experience", label: "Experience", cols: EXPERIENCE.length + 2 },
  { id: "projects", label: "Projects", cols: PROJECTS.length + 2 },
  { id: "education", label: "Education", cols: 1 },
  { id: "contact", label: "Contact", cols: 1 },
] as const;
