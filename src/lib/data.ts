export interface Skill {
  name: string;
  level: number;
  category: string;
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
  link: string;
  github: string;
}

export const skills: Skill[] = [
  { name: "React / Next.js", level: 95, category: "Frontend" },
  { name: "TypeScript", level: 90, category: "Frontend" },
  { name: "Tailwind CSS", level: 92, category: "Frontend" },
  { name: "Framer Motion", level: 85, category: "Frontend" },
  { name: "Node.js", level: 88, category: "Backend" },
  { name: "Express.js", level: 85, category: "Backend" },
  { name: "PostgreSQL", level: 80, category: "Backend" },
  { name: "MongoDB", level: 78, category: "Backend" },
  { name: "Docker", level: 75, category: "DevOps" },
  { name: "Git / GitHub", level: 90, category: "DevOps" },
  { name: "AWS", level: 70, category: "DevOps" },
  { name: "CI/CD", level: 72, category: "DevOps" },
];

export const projects: Project[] = [
  {
    title: "E-Commerce Platform",
    description:
      "A full-stack e-commerce application with real-time inventory management, Stripe payments, and an admin dashboard.",
    tags: ["Next.js", "TypeScript", "Stripe", "PostgreSQL"],
    link: "#",
    github: "#",
  },
  {
    title: "Task Management App",
    description:
      "A collaborative project management tool with real-time updates, drag-and-drop boards, and team workspaces.",
    tags: ["React", "Node.js", "Socket.io", "MongoDB"],
    link: "#",
    github: "#",
  },
  {
    title: "AI Chat Interface",
    description:
      "An intelligent chatbot interface powered by OpenAI APIs with conversation history and markdown rendering.",
    tags: ["Next.js", "OpenAI", "Tailwind", "Vercel AI SDK"],
    link: "#",
    github: "#",
  },
  {
    title: "Analytics Dashboard",
    description:
      "A real-time analytics dashboard with interactive charts, data visualization, and customizable widgets.",
    tags: ["React", "D3.js", "Express", "Redis"],
    link: "#",
    github: "#",
  },
];

export const navLinks = [
  { href: "#hero", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];
