import React from "react";
import { Chip } from "@mui/material";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";

export const Education: React.FC = () => {
  return (
    <section
      id="education"
      className="max-w-5xl mx-auto px-4 sm:px-6 py-10 md:py-12"
    >
      <div className="mb-5">
        <p className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-1">
          Education
        </p>
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Academic Background
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
    Foundational engineering education and academic milestones.
  </p>
      </div>

      {/* Side-by-side on md+ screens, stacked on mobile */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 items-stretch">
        {/* B.E. Degree */}
        <div className="p-4 h-full rounded-xl bg-white dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700/60 flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 shrink-0">
              <SchoolOutlinedIcon fontSize="small" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-snug">
                B.E. in Electrical &amp; Electronics Engineering
              </h3>
              <p className="text-xs font-medium text-slate-600 dark:text-slate-300 mt-0.5">
                Krishnasamy College of Engineering &amp; Technology, Cuddalore
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Anna University
              </p>
            </div>
          </div>

          <div className="flex flex-col items-end gap-1.5 shrink-0">
            <Chip
              label="2018 – 2022"
              size="small"
              variant="outlined"
              color="primary"
              className="text-[11px] h-5"
            />
            <Chip
              label="CGPA: 8.26"
              size="small"
              className="bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-semibold text-[11px] h-5"
            />
          </div>
        </div>

        {/* HSC */}
        <div className="p-4 h-full rounded-xl bg-white dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700/60 flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 shrink-0">
              <SchoolOutlinedIcon fontSize="small" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-snug">
                HSC – Biology
              </h3>
              <p className="text-xs font-medium text-slate-600 dark:text-slate-300 mt-0.5">
                St. Anne&apos;s Girls Higher Secondary School, Cuddalore
              </p>
            </div>
          </div>

          <div className="flex flex-col items-end shrink-0">
            <Chip
              label="2016 – 2018"
              size="small"
              variant="outlined"
              color="primary"
              className="text-[11px] h-5"
            />
          </div>
        </div>
      </div>
    </section>
  );
};