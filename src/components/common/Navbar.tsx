import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import { useThemeMode } from "../../context/ThemeContext";
import { profile } from "../../data/profile";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "GenAI", href: "#genai" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const Navbar: React.FC = () => {
  const { mode, toggleTheme } = useThemeMode();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          backgroundColor: "rgba(255, 255, 255, 0.9)",
          color: "#0f172a", // slate-900
          borderBottom: "1px solid rgba(226, 232, 240, 0.8)", // slate-200
          backdropFilter: "blur(8px)",
        }}
        className="dark:!bg-slate-900/90 dark:!text-white dark:!border-slate-800">
        <Toolbar className="max-w-5xl w-full mx-auto px-4 sm:px-6 flex items-center justify-between">
          <a
            href="#home"
            className="flex items-center gap-2.5 no-underline text-slate-900 dark:text-white"
          >
            <span className="h-8 w-8 rounded-lg bg-slate-900 dark:bg-indigo-600 text-white text-xs font-bold flex items-center justify-center">
              P
            </span>
            <span className="text-sm sm:text-base font-bold tracking-tight">
              {profile.name}
            </span>
          </a>

          <div className="hidden md:flex items-center gap-5">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors no-underline"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <IconButton
              onClick={toggleTheme}
              aria-label="Toggle theme"
              size="small"
              className="border border-slate-200 dark:border-slate-700 rounded-lg p-1.5 text-slate-700 dark:text-slate-200"
            >
              {mode === "dark" ? (
                <LightModeIcon fontSize="small" />
              ) : (
                <DarkModeIcon fontSize="small" />
              )}
            </IconButton>
            <div className="flex md:hidden">
              <IconButton
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                className="text-slate-900 dark:text-white"
              >
                <MenuIcon />
              </IconButton>
            </div>

          </div>
        </Toolbar>
      </AppBar>

      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        slotProps={{
          paper: {
            className:
              "w-64 bg-white dark:bg-slate-900 text-slate-900 dark:text-white",
          },
        }}
      >
        <List className="mt-6">
          {navLinks.map((link) => (
            <ListItem key={link.label} disablePadding>
              <ListItemButton
                component="a"
                href={link.href}
                onClick={() => setMobileOpen(false)}
              >
                <ListItemText primary={link.label} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>
    </>
  );
};