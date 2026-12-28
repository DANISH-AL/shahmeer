export const team = [
  {
    id: "design",
    name: "Design",
    role: "Frontend & UI developer",
    prop: "a painter’s palette",
    tools: ["Tailwind CSS", "CSS3", "HTML5", "Dark Mode UI", "Responsive Design"],
  },
  {
    id: "dev",
    name: "Development",
    role: "Full-stack developer",
    prop: "a laptop",
    tools: ["Next.js", "React.js", "TypeScript", "JavaScript (ES6+)", "Node.js", "Express.js", "Redux Toolkit"],
  },
  {
    id: "auto",
    name: "Automation",
    role: "API & auth specialist",
    prop: "an orange wind-up robot",
    tools: ["REST APIs", "JWT Auth", "Role-Based Access", "Git & GitHub", "Postman"],
  },
  {
    id: "search",
    name: "Search",
    role: "Database & query engineer",
    prop: "a magnifying glass",
    tools: ["MongoDB", "MySQL", "MongoDB Aggregation", "Schema Design"],
  },
  {
    id: "ai",
    name: "AI",
    role: "AI & backend integrator",
    prop: "a toy robot",
    tools: ["AI Integration", "Next.js API Routes", "REST API Integration"],
  },
  {
    id: "tv",
    name: "Backend",
    role: "Backend & API developer",
    prop: "a yellow API keycap",
    tools: ["Node.js", "Express.js", "Next.js API Routes", "Cloudinary", "ImageKit CDN"],
  },
] as const;
export type Department = (typeof team)[number]["id"];
