import React from "react";
import { Button, Chip, IconButton, Tooltip } from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailIcon from "@mui/icons-material/Email";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import DownloadIcon from "@mui/icons-material/Download";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import { profile, stats } from "../data/profile";
import { RoleRotator } from "./RoleRotator";

const coreStack = [
  "React.js",
  "TypeScript",
  "Redux Toolkit",
  "Node.js",
  "Express.js",
  "MongoDB",
  "GenAI Workflows",
];

export const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="max-w-5xl mx-auto px-4 sm:px-6 pt-12 pb-14 md:pt-16 md:pb-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left Column */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200/80 dark:border-indigo-800/60 text-indigo-700 dark:text-indigo-300 text-xs font-medium mb-5">
            <AutoAwesomeIcon sx={{ fontSize: 14 }} />
            <span>{profile.availability}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            {profile.name}
          </h1>
          <RoleRotator />

          <p className="text-sm sm:text-base font-medium text-slate-600 dark:text-slate-300 mb-4 mt-4">
            Software Developer | Enterprise ERP &amp; WMS | AI-Assisted Delivery
          </p>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed mb-6 max-w-xl">
            {profile.tagline}
          </p>

          <div className="flex flex-wrap items-center gap-3 mb-6">
            <Button
              variant="contained"
              href="#projects"
              endIcon={<ArrowForwardIcon />}
              className="bg-slate-900 hover:bg-slate-800 dark:bg-indigo-600 dark:hover:bg-indigo-700 normal-case px-5 py-2.5 rounded-xl font-medium"
            >
              View Projects
            </Button>
            <Button
              variant="outlined"
              href="#contact"
              className="normal-case px-5 py-2.5 rounded-xl border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-medium"
            >
              Contact Me
            </Button>
            <Button
              variant="outlined"
              href="/resume.pdf"
              download="Preethi_Rajavel_Resume.pdf"
              startIcon={<DownloadIcon />}
              className="normal-case px-4 py-2.5 rounded-xl border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-medium"
            >
              Resume
            </Button>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mr-1">
              Connect
            </span>
            <Tooltip title="LinkedIn">
              <IconButton
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                size="small"
                className="border border-slate-200 dark:border-slate-700 rounded-lg text-slate-600 dark:text-slate-300 hover:text-indigo-600"
              >
                <LinkedInIcon fontSize="small" />
              </IconButton>
            </Tooltip>
            <Tooltip title="GitHub">
              <IconButton
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                size="small"
                className="border border-slate-200 dark:border-slate-700 rounded-lg text-slate-600 dark:text-slate-300 hover:text-indigo-600"
              >
                <GitHubIcon fontSize="small" />
              </IconButton>
            </Tooltip>
            <Tooltip title="Email">
              <IconButton
                href={`mailto:${profile.email}`}
                size="small"
                className="border border-slate-200 dark:border-slate-700 rounded-lg text-slate-600 dark:text-slate-300 hover:text-indigo-600"
              >
                <EmailIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </div>
        </div>

        {/* Right Profile Card */}
        <div className="lg:col-span-5">
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm text-center">
            <img
              src="/profile.jpeg"
              alt={profile.name}
              className="w-28 h-28 mx-auto mb-4 rounded-2xl object-cover object-top border border-slate-200 dark:border-slate-700 shadow-sm"
            />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {profile.name}
            </h2>
            <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400 mt-0.5 mb-5">
              React.js &amp; Full-Stack Developer
            </p>

            <div className="border-t border-slate-100 dark:border-slate-800 pt-4">
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3">
                Core Engineering Stack
              </p>
              <div className="flex flex-wrap justify-center gap-1.5">
                {coreStack.map((item) => (
                  <Chip
                    key={item}
                    label={item}
                    size="small"
                    variant="outlined"
                    className="text-xs border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 4-Column Stat Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mt-10">
        {stats.map((item) => (
          <div
            key={item.label}
            className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800"
          >
            <div className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mb-1">
              {item.value}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {item.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};