import React from "react";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import TerminalIcon from "@mui/icons-material/Terminal";
import BugReportIcon from "@mui/icons-material/BugReport";
import CodeIcon from "@mui/icons-material/Code";
import StorageIcon from "@mui/icons-material/Storage";
import LayersIcon from "@mui/icons-material/Layers";

const aiTools = [
  {
    name: "Claude / Claude Code",
    desc: "Full-stack coding and refactoring for ERP & WMS.",
  },
  {
    name: "ChatGPT",
    desc: "Debugging and problem-solving for PAP & MERN.",
  },
  {
    name: "Gemini",
    desc: "Brainstorming, UI copy, and research.",
  },
];

const capabilities = [
  {
    icon: <TerminalIcon fontSize="small" />,
    title: "Prompt Design",
    desc: "Structuring clear technical prompts with workflow rules, API contracts, and edge cases.",
  },
  {
    icon: <BugReportIcon fontSize="small" />,
    title: "AI-Assisted Debugging",
    desc: "Diagnosing UI state bugs, API mismatches, and SQL data inconsistencies faster.",
  },
  {
    icon: <CodeIcon fontSize="small" />,
    title: "Code Generation & Review",
    desc: "Turning repetitive ERP boilerplate into clean, reviewed React, Node.js, and SQL code.",
  },
  {
    icon: <StorageIcon fontSize="small" />,
    title: "SQL Query Assistance",
    desc: "Drafting, validating, and optimizing SQL Server queries for promotion and stock checks.",
  },
  {
    icon: <LayersIcon fontSize="small" />,
    title: "UI & Workflow Iteration",
    desc: "Building responsive Material UI screens, tables, dialogs, and multi-stage forms.",
  },
  {
    icon: <AutoAwesomeIcon fontSize="small" />,
    title: "End-to-End Verification",
    desc: "Reviewing, testing, and refining every AI-assisted implementation before release.",
  },
];

export const GenAI: React.FC = () => {
  return (
    <section
      id="genai"
      className="bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white py-14 md:py-20 my-8 border-y border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-10">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-500/15 border border-indigo-200 dark:border-indigo-400/30 text-indigo-700 dark:text-indigo-300 text-xs font-medium mb-4">
              <AutoAwesomeIcon sx={{ fontSize: 14 }} />
              <span>GenAI &amp; Full-Stack Development</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-3">
              Engineering Smarter Applications with Generative AI
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
              I combine nearly 3 years of React and enterprise ERP/WMS experience
              with GenAI tools to accelerate delivery, review generated code
              critically, and ship reliable business workflows.
            </p>
          </div>

          <div className="lg:col-span-5 space-y-3">
            {aiTools.map((tool) => (
              <div
                key={tool.name}
                className="p-4 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 shadow-xs"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-semibold text-sm text-slate-900 dark:text-white">
                    {tool.name}
                  </span>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300">
                    AI Tool
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {tool.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {capabilities.map((cap) => (
            <div
              key={cap.title}
              className="p-5 rounded-xl bg-white dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800/90 hover:border-indigo-300 dark:hover:border-indigo-500/40 shadow-xs transition-colors"
            >
              <div className="h-9 w-9 rounded-lg bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-3">
                {cap.icon}
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1.5">
                {cap.title}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {cap.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};