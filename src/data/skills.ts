export interface SkillCategory {
    id: string;
    label: string;
    items: string[];
}

export const skillCategories: SkillCategory[] = [
    {
        id: "frontend",
        label: "Frontend",
        items: [
            "React.js",
            "JavaScript (ES6+)",
            "TypeScript",
            "Redux",
            "Redux Toolkit",
            "Context API",
            "Material UI (MUI)",
            "Recharts",
            "HTML5",
            "CSS3",
            "Bootstrap",
            "Tailwind CSS",
            "Responsive UI",
            "Reusable Components",
        ],
    },
    {
        id: "backend",
        label: "Backend & APIs",
        items: [
            "Node.js",
            "Express.js",
            "REST APIs",
            "API Integration",
            "Middleware",
            "JWT Authentication",
            "JSON",
            "XML",
        ],
    },
    {
        id: "databases",
        label: "Database",
        items: [
            "MongoDB",
            "Mongoose",
            "SQL",
            "SQL Server",
            "SSMS",
            "Azure Data Studio",
        ],
    },
    {
        id: "cloud",
        label: "Cloud & Tools",
        items: [
            "Microsoft Azure",
            "Git",
            "GitHub",
            "Postman",
            "VS Code",
            "Vite",
            "npm",
            "ngrok"
        ],
    },
    {
        id: "testing",
        label: "Testing & Quality",
        items: [
            "Functional Testing",
            "Integration Testing",
            "API Testing",
            "Debugging",
            "Data Validation",
            "Code Analysis",
            "Performance Optimization",
        ],
    },
    {
        id: "practices",
        label: "Development Practices",
        items: [
            "Agile/Scrum",
            "Requirement Analysis",
            "Sprint Planning",
            "Code Reviews",
            "Developer Mentoring",
            "Team Coordination",
            "Production Support",
        ],
    },
    {
        id: "ai",
        label: "AI-Assisted Development",
        items: [
            "Claude Code (GenAI)", 
            "ChatGPT", 
            "AI-Assisted Full-Stack Coding", 
            "Prompt Design", 
            "AI Code Review & Testing",
        ],
    },
];