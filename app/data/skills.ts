import type { SkillGroup } from "../types";

export const skills: SkillGroup[] = [
  { title: "Languages", items: ["JavaScript", "TypeScript", "C", "C++"] },
  {
    title: "Frontend",
    items: [
      "React",
      "Next.js",
      "TanStack Query",
      "Tailwind CSS",
      "Shadcn UI",
      "Chakra UI",
      "Material UI",
      "Ant Design",
      "HTML",
      "CSS",
    ],
  },
  {
    title: "Backend & APIs",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "Python",
      "Django",
      "FastAPI",
    ],
  },
  { title: "Databases", items: ["MongoDB", "MySQL", "PostgreSQL"] },
  {
    title: "Tools & Platforms",
    items: ["Git", "GitHub", "Figma", "Vercel", "Netlify", "Firebase"],
  },
];
