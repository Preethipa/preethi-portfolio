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
    role: "Software Developer (Web / React.js Developer)",
    company: "Dusys IT Solutions (India) | Dubai-headquartered company",
    location: "India (Dubai-based clients)",
    period: "November 2023 – September 2026",
    progression: [
      "Trainee",
      "Junior Developer",
      "Senior Developer-Level Responsibilities",
    ],
    highlights: [
      "Senior Level: Improved performance across ERP & WMS modules by removing redundant code, optimizing Redux/component state, and refining API calls; maintained reusable MUI components (tables, forms, dialogs).",
      "Senior Level: Worked on Sales Orders/Returns/Invoices, Purchase Orders, GRN, Inventory, Putaway, Picking, Loading, Dispatch, Delivery, Invoice Stamping, PAP, Fresh Purchase, Sales Promotion, and Sales Logistics.",
      "Senior Level: Used Claude Code and AI-assisted tools for full-stack module development, reviewing and testing frontend, Node.js backend, and SQL logic.",
      "Junior Level: Developed Bakery Pre-Booking and WMS Item Request & Approval modules; led the 10-module Task Management System from development through Azure deployment.",
      "Junior Level: Guided junior developers on architecture and code structure; collaborated with Managing Director, clients, and QA on requirements.",
      "Trainee Level: Developed Fresh Purchase modules (DC Request, DC Margin Update), WMS Cycle Count Settings, and MIS Web Customer frontend.",
      "Resolved 25+ production issues across releases, supported Azure deployments, and received a Performance Bonus for project contributions.",
    ],
  },
  {
    id: "sch",
    role: "Developer Trainee",
    company: "SCH Infotech Private Limited",
    location: "Tirupur",
    period: "September 2023 – October 2023",
    highlights: [
      "Developed product web pages using JSON-based application code.",
      "Used MongoDB to store and query application data and connect it with frontend pages.",
    ],
  },
];