import React, { useState } from "react";
import { Button, Chip, Collapse } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import LaunchIcon from "@mui/icons-material/Launch";
import GitHubIcon from "@mui/icons-material/GitHub";
import { projects } from "../data/projects";
import type { ProjectItem } from "../types/portfolio";

type CategoryFilter = "All" | ProjectItem["category"];

const categories: CategoryFilter[] = [
  "All",
  "MERN Stack",
  "Enterprise ERP/WMS",
  "GenAI-Assisted",
];

// Matches projects tagged as "AI-Assisted" OR ERP, WMS, PAP / projects with aiTools
const isAiAssistedProject = (p: ProjectItem) =>
  p.category === "GenAI-Assisted" ||
  Boolean(p.aiTools) ||
  /erp|wms|pap|promotion/i.test(`${p.id} ${p.title}`);

export const Projects: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(
    projects[0]?.id ?? null
  );
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : activeCategory === "GenAI-Assisted"
        ? projects.filter(isAiAssistedProject)
        : projects.filter((p) => p.category === activeCategory);

  return (
    <section
      id="projects"
      className="max-w-5xl mx-auto px-4 sm:px-6 py-12 md:py-16"
    >
 {/* Header + Category Filter Pills */}
      <div className="flex flex-col gap-4 mb-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-1.5">
            Featured Projects
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-2">
            Enterprise ERP/WMS &amp; Full Stack Solutions
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-3xl">
            Explore production-deployed ERP, WMS, Fresh Purchase, Task Management, and
            Promotion Automation modules alongside MERN stack applications. Click any
            project to expand full modules and responsibilities.
          </p>
        </div>

        {/* Filter Pills (next line) */}
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  const nextList =
                    cat === "All"
                      ? projects
                      : cat === "GenAI-Assisted"
                        ? projects.filter(isAiAssistedProject)
                        : projects.filter((p) => p.category === cat);
                  setExpandedId(nextList[0]?.id ?? null);
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                  isActive
                    ? "bg-slate-900 text-white border-slate-900 dark:bg-indigo-600 dark:border-indigo-600"
                    : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-400"
                }`}
              >
                <span>{cat}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Filtered Project Cards */}
      <div className="space-y-4">
        {filteredProjects.map((project) => {
          const isExpanded = expandedId === project.id;

          return (
            <div
              key={project.id}
              className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors"
            >
              {/* Top Row: Header, 2-Line About, Skills + Links/Toggle */}
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div className="space-y-2 flex-1">
                  {/* Meta Tagline */}
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                    <span>{project.category}</span>
                    {project.aiTools && (
                      <>
                        <span className="text-slate-300 dark:text-slate-700">|</span>
                        <span>{project.aiTools}</span>
                      </>
                    )}
                    <span className="text-slate-400 font-normal">
                      · {project.period}
                    </span>
                  </div>

                  {/* Header */}
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                    {project.title}
                  </h3>

                  {/* About (2 lines) */}
                  <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 max-w-2xl leading-relaxed">
                    {project.summary}
                  </p>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.tech.map((t) => (
                      <Chip
                        key={t}
                        label={t}
                        size="small"
                        variant="outlined"
                        className="text-xs border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300"
                      />
                    ))}
                  </div>
                </div>

                {/* Right Column: Always-Visible Links + Accordion Toggle */}
                <div className="flex flex-wrap sm:flex-col items-center sm:items-end gap-2 shrink-0 self-start">
                  {(project.githubUrl || project.liveUrl) && (
                    <div className="flex items-center gap-2">
                      {project.githubUrl && (
                        <Button
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          size="small"
                          variant="outlined"
                          startIcon={<GitHubIcon />}
                          className="normal-case rounded-lg border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200"
                        >
                          GitHub
                        </Button>
                      )}
                      {project.liveUrl && (
                        <Button
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          size="small"
                          variant="contained"
                          endIcon={<LaunchIcon />}
                          className="bg-slate-900 hover:bg-slate-800 dark:bg-indigo-600 dark:hover:bg-indigo-700 normal-case rounded-lg"
                        >
                          Live Demo
                        </Button>
                      )}
                    </div>
                  )}

                  <Button
                    onClick={() =>
                      setExpandedId((prev) =>
                        prev === project.id ? null : project.id
                      )
                    }
                    size="small"
                    variant="outlined"
                    endIcon={isExpanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                    className="normal-case whitespace-nowrap rounded-lg border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200"
                  >
                    {isExpanded ? "Hide Details" : "View Details"}
                  </Button>
                </div>
              </div>

              {/* Expanded Accordion Content */}
              <Collapse in={isExpanded} timeout="auto" unmountOnExit>
                <div className="mt-5 pt-5 border-t border-slate-100 dark:border-slate-800 space-y-5">
                  {/* Details */}
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                      Project Details
                    </h4>
                    <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
                      {project.details.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  {/* My Responsibilities */}
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                      My Responsibilities
                    </h4>
                    <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
                      {project.responsibilities.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Modules & Sub-Modules */}
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                      Modules &amp; Sub-Modules
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                      {project.modules.map((mod) => (
                        <div
                          key={mod.name}
                          className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-700/60"
                        >
                          <div className="text-xs font-bold text-slate-900 dark:text-slate-100 mb-2">
                            {mod.name}
                          </div>

                          {mod.items.length > 0 ? (
                            <ul className="space-y-1.5">
                              {mod.items.map((sub) => (
                                <li
                                  key={sub}
                                  className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300 leading-snug"
                                >
                                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-indigo-500 dark:bg-indigo-400 shrink-0" />
                                  <span>{sub}</span>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p className="text-xs italic text-slate-400 dark:text-slate-500">
                              Core branch operations
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Impact */}
                  {project.metrics && (
                    <div className="pt-2">
                      <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                        Impact: {project.metrics}
                      </span>
                    </div>
                  )}
                </div>
              </Collapse>
            </div>
          );
        })}
      </div>
    </section>
  );
};