export interface StatItem {
  label: string;
  value: string;
}

export interface ModuleGroup {
  name: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  period: string;
  category: "MERN Stack" | "Enterprise ERP/WMS" | "GenAI-Assisted";
  summary: string;
  details: string[];
  responsibilities: string[];
  modules: ModuleGroup[];
  tech: string[];
  metrics?: string;
  aiTools?: string;
  liveUrl?: string;
  githubUrl?: string;
}