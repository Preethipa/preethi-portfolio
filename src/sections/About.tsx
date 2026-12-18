import React from "react";
import CodeIcon from "@mui/icons-material/Code";
import LayersOutlinedIcon from "@mui/icons-material/LayersOutlined";
import StorageOutlinedIcon from "@mui/icons-material/StorageOutlined";
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import { profile } from "../data/profile";

const capabilities = [
  {
    icon: <CodeIcon fontSize="small" />,
    title: "Frontend & React Engineering",
    desc: "Building responsive, accessible interfaces with React.js, TypeScript, Redux Toolkit, and reusable Material UI components.",
  },
  {
    icon: <LayersOutlinedIcon fontSize="small" />,
    title: "ERP & WMS Domain Experience",
    desc: "Hands-on delivery across sales logistics, fresh purchase, promotions, inventory, putaway, picking, loading, and approval workflows.",
  },
  {
    icon: <StorageOutlinedIcon fontSize="small" />,
    title: "Full-Stack API & Database Integration",
    desc: "Connecting React frontends with Node.js/Express REST APIs, JWT auth, SQL Server, and MongoDB for reliable transactions.",
  },
  {
    icon: <AutoAwesomeOutlinedIcon fontSize="small" />,
    title: "GenAI-Assisted Delivery",
    desc: "Using Claude, Claude Code, and ChatGPT to speed up coding, debugging, SQL checks, and UI iteration while reviewing every line.",
  },
];

export const About: React.FC = () => {
  return (
    <section id="about" className="max-w-5xl mx-auto px-4 sm:px-6 py-12 md:py-16">
      <div className="max-w-3xl mb-10">
        <p className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-1.5">
          About Me
        </p>
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4">
          Turning Complex Business Workflows into Clean Web Interfaces
        </h2>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          {profile.summary}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {capabilities.map((item) => (
          <div
            key={item.title}
            className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors"
          >
            <div className="h-9 w-9 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-4">
              {item.icon}
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1.5">
              {item.title}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};