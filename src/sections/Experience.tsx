import React from "react";
import { Chip } from "@mui/material";
import { WorkOutlined as WorkOutlineIcon } from "@mui/icons-material";
import { experiences } from "../data/experience";

export const Experience: React.FC = () => {
  return (
    <section id="experience"
         className="max-w-5xl mx-auto px-4 sm:px-6 py-12 md:py-16">
      <div className="mb-10">
         <p className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-1.5">
            Professional Experience
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-2">
              Career Timeline
               </h2>
        <p className="text-slate-600 dark:text-slate-400">
          My journey building enterprise ERP, WMS, and web applications.
        </p>
      </div>

      <div className="relative border-l-2 border-indigo-200 dark:border-indigo-900/70 ml-3 space-y-10">
        {experiences.map((exp) => (
          <div key={exp.id} className="relative pl-8">
            <span className="absolute -left-[11px] top-1 flex h-5 w-5 items-center justify-center rounded-full bg-indigo-600 text-white ring-4 ring-slate-50 dark:ring-slate-900">
              <WorkOutlineIcon sx={{ fontSize: 12 }} />
            </span>

            <div className="p-6 rounded-2xl bg-white dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700/60">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  {exp.role}
                </h3>
                <span className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
                  {exp.period}
                </span>
              </div>

              <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-4">
                {exp.company} · {exp.location}
              </p>

              {exp.progression && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {exp.progression.map((stage) => (
                    <Chip
                      key={stage}
                      label={stage}
                      size="small"
                      color="primary"
                      variant="outlined"
                      className="text-xs font-medium"
                    />
                  ))}
                </div>
              )}

              <ul className="list-disc pl-5 space-y-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {exp.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};