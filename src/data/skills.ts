export type SkillLevel = "Core" | "Practical";

export interface SkillItem {
  name: string;
  level: SkillLevel;
}

export interface SkillCategory {
  id: string;
  label: string;
  description: string;
  items: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    label: "Frontend",
    description: "UI architecture, state, and responsive design",
    items: [
      { name: "React.js", level: "Core" },
      { name: "React Hooks", level: "Core" },
      { name: "JavaScript (ES6+)", level: "Core" },
      { name: "Material UI (MUI)", level: "Core" },
      { name: "Redux / Redux Toolkit", level: "Core" },
      { name: "HTML5 & CSS3", level: "Core" },
      { name: "Responsive UI", level: "Core" },
      { name: "TypeScript", level: "Practical" },
      { name: "RTK Query Caching", level: "Practical" },
      { name: "Context API", level: "Practical" },
      { name: "Axios & Fetch API", level: "Practical" },
      { name: "Tailwind CSS", level: "Practical" },
      { name: "Bootstrap", level: "Practical" },
      { name: "Recharts", level: "Practical" },
      { name: "Framer Motion", level: "Practical" },
      { name: "Cross-Browser Compatibility", level: "Practical" },
      { name: "Web Accessibility (WCAG / a11y)", level: "Practical" },
    ],
  },
  {
    id: "backend",
    label: "Backend & APIs",
    description: "REST services, auth, and integration",
    items: [
      { name: "RESTful API Integration", level: "Core" },
      { name: "JSON", level: "Core" },
      { name: "Node.js", level: "Practical" },
      { name: "Express.js", level: "Practical" },
      { name: "JWT Authentication", level: "Practical" },
      { name: "Middleware & RBAC", level: "Practical" },
      { name: "bcrypt", level: "Practical" },
      { name: "Zod Validation", level: "Practical" },
      { name: "Helmet & CORS", level: "Practical" },
      { name: "XML", level: "Practical" },
    ],
  },
  {
    id: "databases",
    label: "Databases",
    description: "Relational queries and NoSQL schemas",
    items: [
      { name: "SQL / SQL Server", level: "Core" },
      { name: "Data Validation", level: "Core" },
      { name: "SSMS", level: "Practical" },
      { name: "Azure Data Studio", level: "Practical" },
      { name: "MongoDB", level: "Practical" },
      { name: "Mongoose", level: "Practical" },
      { name: "Data Modeling", level: "Practical" },
      { name: "Query Optimization", level: "Practical" },
    ],
  },
  {
    id: "ai",
    label: "AI-Assisted Dev",
    description: "GenAI workflows and code verification",
    items: [
      { name: "Claude / Claude Code", level: "Core" },
      { name: "AI Code Review & Testing", level: "Core" },
      { name: "ChatGPT", level: "Practical" },
      { name: "Prompt Design", level: "Practical" },
    ],
  },
  {
    id: "cloud",
    label: "Cloud & Tools",
    description: "Deployment, version control, and debugging",
    items: [
      { name: "Git & GitHub", level: "Core" },
      { name: "Postman", level: "Core" },
      { name: "VS Code", level: "Core" },
      { name: "Microsoft Azure", level: "Practical" },
      { name: "CI/CD Workflows", level: "Practical" },
      { name: "Vite & npm", level: "Practical" },
      { name: "ngrok", level: "Practical" },
      { name: "Netlify / Render", level: "Practical" },
    ],
  },
  {
    id: "practices",
    label: "Engineering Practices",
    description: "Delivery, quality, testing, and team collaboration",
    items: [
      { name: "Debugging & Support", level: "Core" },
      { name: "Performance Optimization", level: "Core" },
      { name: "Code Reviews", level: "Core" },
      { name: "Vitest", level: "Practical" },
      { name: "React Testing Library (RTL)", level: "Practical" },
      { name: "Unit & Component Testing", level: "Practical" },
      { name: "Functional & API Testing", level: "Practical" },
      { name: "Lazy Loading & Memoization", level: "Practical" },
      { name: "Root-Cause Analysis", level: "Practical" },
      { name: "Agile / Scrum", level: "Practical" },
      { name: "Developer Mentoring", level: "Practical" },
    ],
  },
];