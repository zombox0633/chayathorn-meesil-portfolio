export type Job = {
  role: string;
  company: string;
  period: string;
  location: string;
  stack: readonly string[];
  summary: readonly string[];
};

export const EXPERIENCE = [
  {
    role: "Full Stack Developer",
    company: "TV Direct",
    period: "December 2025 – Present",
    location: "Bangkok, Thailand",
    stack: [
      "TypeScript",
      "SvelteKit",
      "Tailwind CSS",
      "Shadcn",
      "NestJS",
      "Prisma",
      "PostgreSQL",
      "Node.js",
      "Docker",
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
    role: "Administrative & Programmer",
    company: "Meesilp Service Limited Partnership",
    period: "April 2021 – December 2025",
    location: "Ayutthaya, Thailand",
    stack: [
      "Excel",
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
      "Built an internal web application for sales tracking and stock management",
      "Managed inventory and purchasing for fuel stations and automotive parts.",
      "Recorded and organized customer purchase history in Excel for monthly billing and financial tracking.",
      "Handled rental property accounting, from issuing invoices to processing tenant payments.",
    ],
  },
  {
    role: "Intern Back End Developer",
    company: "Team Precision Public Company Limited",
    period: "July 2019 – October 2019",
    location: "Pathum Thani, Thailand",
    stack: ["C#", "Python", "K2 Workflow"],
    summary: [
      "Migrated a software module for microprocessor control from C# to Python, improving maintainability and performance.",
      "Developed and implemented business workflows using K2 Workflow, streamlining form management processes.",
    ],
  },
] as const satisfies readonly Job[];
