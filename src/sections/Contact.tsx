import React from "react";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import LaunchIcon from "@mui/icons-material/Launch";

interface ContactItem {
  name: string;
  value: string;
  description: string;
  href?: string;
  external?: boolean;
  icon: React.ReactNode;
}

const contactItems: ContactItem[] = [
  {
    name: "Email",
    value: "preethirajavel06@gmail.com",
    description: "Best for job inquiries and interview scheduling.",
    href: "mailto:preethirajavel06@gmail.com",
    icon: <EmailOutlinedIcon fontSize="medium" />,
  },
  {
    name: "Mobile",
    value: "+91 9363642606",
    description: "Available for calls or WhatsApp.",
    href: "tel:+919363642606",
    icon: <PhoneOutlinedIcon fontSize="medium" />,
  },
 {
    name: "Location",
    value: "Chennai, Tamil Nadu, India (Open to Remote)",
    description: "Available for hybrid, onsite, or remote React.js & MERN roles.",
    icon: <LocationOnOutlinedIcon fontSize="medium" />,
  },
  {
    name: "GitHub",
    value: "github.com/Preethipa",
    description: "View repositories, code structure, and MERN projects.",
    href: "https://github.com/Preethipa",
    external: true,
    icon: <GitHubIcon fontSize="medium" />,
  },
  {
    name: "LinkedIn",
    value: "linkedin.com/in/preethi-profile",
    description: "Connect for React.js & MERN Stack opportunities.",
    href: "https://www.linkedin.com/in/preethi-profile/",
    external: true,
    icon: <LinkedInIcon fontSize="medium" />,
  },
];

export const Contact: React.FC = () => {
  return (
    <section
      id="contact"
      className="max-w-5xl mx-auto px-4 sm:px-6 py-12 md:py-16"
    >
      <div className="mb-6">
        <p className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-1.5">
          Contact
        </p>
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-2">
          Let&apos;s Connect
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Open to full-time React.js &amp; MERN Stack roles. Reach out directly or connect online.
        </p>
      </div>

      {/* Equal-height responsive grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-fr">
        {contactItems.map((item) => {
          const cardContent = (
            <div className="flex items-start justify-between gap-3 w-full">
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white group-hover:bg-indigo-50 dark:group-hover:bg-indigo-950/60 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors shrink-0">
                  {item.icon}
                </div>
                <div className="min-w-0">
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {item.name}
                  </h3>
                  <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400 mt-0.5 break-all">
                    {item.value}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5">
                    {item.description}
                  </p>
                </div>
              </div>

              {item.external && (
                <LaunchIcon
                  fontSize="small"
                  className="text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors shrink-0 mt-1"
                />
              )}
            </div>
          );

          const baseClass =
            "group h-full p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs transition-all flex items-start";

          if (item.href) {
            return (
              <a
                key={item.name}
                href={item.href}
                {...(item.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className={`${baseClass} hover:border-indigo-300 dark:hover:border-indigo-700/80 hover:shadow-sm`}
              >
                {cardContent}
              </a>
            );
          }

          return (
            <div key={item.name} className={baseClass}>
              {cardContent}
            </div>
          );
        })}
      </div>
    </section>
  );
};