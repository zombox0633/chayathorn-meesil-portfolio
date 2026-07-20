export type SkillGroup = {
  group: string;
  items: readonly string[];
};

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
] as const satisfies readonly SkillGroup[];
