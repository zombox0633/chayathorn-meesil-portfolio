export type Job = {
  role: string;
  company: string;
  accentClass: string;
  period: string;
  location: string;
  stack: readonly string[];
  summary: readonly string[];
};

export const EXPERIENCE = [
  {
    role: "Full Stack Developer",
    company: "TV Direct",
    accentClass: "bg-red-700",
    period: "December 2025 – Present",
    location: "Bangkok, Thailand",
    stack: [
      "TypeScript",
      "SvelteKit",
      "Tailwind CSS",
      "NestJS",
      "Prisma",
      "Node.js",
      "Golang",
      "Gin",
      "Docker",
      "PostgreSQL",
      "SAP Integration",
    ],
    summary: [
      "Developed a new in-house e-commerce and ERP system to replace the company's legacy systems, unifying orders from all sales channels and online platforms (Shopee, TikTok Shop, Lazada) with back-office operations in a single platform.",
      "Worked across both frontend and backend, from designing UI and user flows to building APIs and database structures.",
      "Built core modules covering Order Management, Procurement, and Inventory.",
      "Gathered requirements directly from end users to align the system with real-world workflows.",
    ],
  },
  {
    role: "Programmer",
    company: "Meesilp Service Limited Partnership",
    accentClass: "bg-emerald-700",
    period: "August 2024 – December 2025",
    location: "Ayutthaya, Thailand",
    stack: [
      "TypeScript",
      "React.js",
      "Tailwind CSS",
      "Zustand",
      "NestJS",
      "Prisma",
      "PostgreSQL",
      "Docker",
    ],
    summary: [
      "Developed an internal point-of-sale (POS) system covering purchase orders, product and inventory management, sales transactions, and customer reports.",
      "Designed and implemented the user interface, APIs, and database schema, then containerized and deployed the application.",
    ],
  },
  {
    role: "Intern Back End Developer",
    company: "Team Precision Public Company Limited",
    accentClass: "bg-blue-700",
    period: "July 2019 – October 2019",
    location: "Pathum Thani, Thailand",
    stack: ["C#", "Python", "K2 Workflow"],
    summary: [
      "Migrated a software module for microprocessor control from C# to Python, improving maintainability and performance.",
      "Developed and implemented business workflows using K2 Workflow, streamlining form management processes.",
    ],
  },
] as const satisfies readonly Job[];
