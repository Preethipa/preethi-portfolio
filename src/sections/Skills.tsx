import React, { useState } from "react";
import { skillCategories, type SkillLevel } from "../data/skills";

export const Skills: React.FC = () => {
  const [levelFilter, setLevelFilter] = useState<"All" | SkillLevel>("All");

  return (
    <section
      id="skills"
      className="max-w-5xl mx-auto px-4 sm:px-6 py-12 md:py-16"
    >
      {/* Header + Filter Pills */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-1.5">
            Skills &amp; Tools
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Technical Stack
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
            Technologies and tools I use to build responsive React interfaces,
            scalable MERN APIs, and Azure-deployed enterprise modules.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(["All", "Core", "Practical"] as const).map((lvl) => {
            const isActive = levelFilter === lvl;
            return (
              <button
                key={lvl}
                type="button"
                onClick={() => setLevelFilter(lvl)}
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                  isActive
                    ? "bg-slate-900 text-white border-slate-900 dark:bg-indigo-600 dark:border-indigo-600"
                    : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-400"
                }`}
              >
                {lvl === "Core" && (
                  <span
                    className={`h-2 w-2 rounded-full ${
                      isActive ? "bg-indigo-400" : "bg-slate-900 dark:bg-indigo-400"
                    }`}
                  />
                )}
                {lvl === "Practical" && (
                  <span
                    className={`h-2 w-2 rounded-full border ${
                      isActive
                        ? "border-white bg-transparent"
                        : "border-slate-400 dark:border-slate-500 bg-transparent"
                    }`}
                  />
                )}
                {lvl}
              </button>
            );
          })}
        </div>
      </div>

      {/* Responsive Card Grid: Equal height across all rows */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 auto-rows-fr">
        {skillCategories.map((card) => {
          const filtered =
            levelFilter === "All"
              ? card.items
              : card.items.filter((s) => s.level === levelFilter);

          if (filtered.length === 0) return null;

          const coreItems = filtered.filter((s) => s.level === "Core");
          const practicalItems = filtered.filter((s) => s.level === "Practical");

          return (
            <div
              key={card.id}
              className="group h-full p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700/80 shadow-xs hover:shadow-sm transition-all flex flex-col"
            >
              {/* Card Header */}
              <div className="flex items-start justify-between gap-2 pb-3 mb-4 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white leading-tight">
                    {card.label}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    {card.description}
                  </p>
                </div>
                <span className="shrink-0 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                  {filtered.length}
                </span>
              </div>

              {/* Core & Practical Sections */}
              <div className="space-y-4">
                {(levelFilter === "All" || levelFilter === "Core") &&
                  coreItems.length > 0 && (
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-indigo-300 mb-2 flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-slate-900 dark:bg-indigo-400" />
                        Core
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {coreItems.map((skill) => (
                          <span
                            key={skill.name}
                            className="px-2.5 py-1 rounded-md text-xs font-semibold bg-slate-900 text-white dark:bg-indigo-950/80 dark:text-indigo-200 dark:border dark:border-indigo-700/60"
                          >
                            {skill.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                {(levelFilter === "All" || levelFilter === "Practical") &&
                  practicalItems.length > 0 && (
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-2 flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full border border-slate-400 dark:border-slate-500" />
                        Practical
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {practicalItems.map((skill) => (
                          <span
                            key={skill.name}
                            className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                          >
                            {skill.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};