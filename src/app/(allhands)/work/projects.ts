import type { Department } from "../team";

export type Project = {
  slug: string;
  name: string;
  line: string;
  credits: Department[];
  url?: string;
};
export const projects: Project[] = [
  {
    slug: "orbit",
    name: "BookVault",
    line: "Multi-vendor book marketplace built with Next.js, TypeScript, MySQL, JWT auth & Cloudinary.",
    credits: ["design", "dev", "auto", "search"],
    url: "https://github.com/shahmeer-codes/book-store-website-nextjs",
  },
  {
    slug: "parcel",
    name: "MERN Blog Platform",
    line: "Full-stack blog app with React, Node.js, Redux Toolkit, MongoDB aggregation & ImageKit CDN.",
    credits: ["design", "dev", "auto", "ai"],
    url: "https://github.com/shahmeer-codes/blog-Website-mern-project",
  },
  {
    slug: "shoal",
    name: "3D Birthday Experience",
    line: "Interactive 3D cinematic web experience with React, Three.js, TypeScript, fireworks & mini-games.",
    credits: ["design", "dev", "ai", "tv"],
    url: "https://github.com/shahmeer-codes/Birthday-Website",
  },
  {
    slug: "fold",
    name: "React Gallery App",
    line: "Responsive image gallery with React, Tailwind CSS, Picsum API, search, favorites & preview modals.",
    credits: ["design", "dev", "search"],
    url: "https://github.com/shahmeer-codes/Gallery-application-react",
  },
  {
    slug: "pip",
    name: "MathOps Toolkit",
    line: "Console-based mathematics toolkit for fast numerical operations and problem solving.",
    credits: ["dev", "auto"],
    url: "https://github.com/shahmeer-codes/MathOps-Console-Mathematics-Toolkit",
  },
  {
    slug: "splice",
    name: "StoryForge",
    line: "Java console application for generating user-customized poetry and interactive Mad Libs stories.",
    credits: ["dev", "ai"],
    url: "https://github.com/shahmeer-codes/storyforge-java",
  },
];
export const featured = projects;

function step(t: number, start: number, duration: number) {
  const x = Math.min(1, Math.max(0, (t - start) / duration));
  return x * x * (3 - 2 * x);
}

// 0 is planted on stage. 1 is below the frame. The outgoing hands wait
// until the next display has come to rest, even when scrolling backwards.
export function boards(progress: number, reduced = false, total = featured.length) {
  const time = Math.max(0, Math.min(1, progress)) * (total - 1);
  const index = Math.round(time);
  const lift = Array.from({ length: total }, (_, i) => {
    if (reduced) return +(i !== index);
    if (time < i) return 1 - step(time, i - 0.72, 0.3);
    return step(time, i + 0.62, 0.2);
  });
  return { index, lift };
}
