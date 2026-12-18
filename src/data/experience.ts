export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  progression?: string[];
  highlights: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: "dusys",
    role: "Software Developer (React.js / Web Developer)",
    company: "Dusys IT Solutions",
    location: "Cuddalore, India",
    period: "Nov 2023 – Sep 2026",
    progression: [
      "Trainee (Nov 2023 – May 2024)",
      "Junior Developer (Jun 2024 – Jul 2025)",
      "Senior Developer (Aug 2025 – Sep 2026)",
    ],
    highlights: [
      "Served as Senior Developer in a 5-member Agile web team, led code reviews, mentored junior developers on React architecture and state management, and maintained coding standards across Git repositories.",
      "Improved frontend load times, performance, and responsiveness on data-heavy ERP and WMS screens by eliminating redundant REST API calls, preventing unnecessary re-renders with memoization, and refactoring Redux state.",
      "Led end-to-end development and Microsoft Azure deployment of the Task Management System (9 workflow modules, responsive React UIs, RESTful APIs, and Recharts dashboards) for 25+ users.",
      "Developed core ERP and WMS modules (Sales, Purchase, GRN, Inventory, Putaway, Picking, Dispatch, Delivery, Promotion Automation) and built a reusable Material UI component library standardized across multiple production applications.",
      "Collaborated with the Managing Director, international clients, and QA engineers on requirements and UAT; owned debugging, API testing, Azure release support, and root-cause resolution for 25+ production issues; awarded a Performance Bonus for consistent delivery.",
      "Integrated Claude Code and ChatGPT into daily full-stack development, reviewing, debugging, and validating generated React, Node.js, and SQL Server code before release.",
      "Deployed 5 production modules/projects to Microsoft Azure: Bakery Pre-Booking, Task Management System (9 modules), Item Request & Approve, Import Purchase, and PAP.",
    ],
  },
  {
    id: "sch",
    role: "Developer Trainee",
    company: "SCH Infotech Private Limited",
    location: "Tirupur, India",
    period: "Sep 2023 – Oct 2023",
    highlights: [
      "Built responsive product web pages using JSON-driven frontend configurations.",
      "Integrated MongoDB queries to store, retrieve, and render product catalog data on frontend views.",
    ],
  },
];