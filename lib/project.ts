// lib/projects.ts
export type Project = {
  slug: string;
  name: string;
  role: string;
  status: string;
  summary: string;
  tech: string[];
  tags: string[];
};

export const projects: Project[] = [
  {
    slug: "medtrain",
    name: "MedTrain",
    role: "Product concept, workflow design, prototype",
    status: "Prototype (Replit, internal use)",
    summary:
      "Centralized platform to manage deployment schedules, travel coordination, and site documentation for clinical implementation teams, replacing multiple spreadsheets and manual trackers.",
    tech: ["Python", "pandas", "CSV-based storage"],
    tags: ["Operational workflows", "Deployment management", "Clinical operations"],
  },
  {
    slug: "service-tracker-pro",
    name: "Service Tracker Pro",
    role: "Product design, full-stack architecture, prototype",
    status: "Prototype (Replit, internal use)",
    summary:
      "Full-stack service call management system to track machines, error codes, and service tickets with real-time dashboards for leadership and field teams.",
    tech: ["React", "TypeScript", "Node.js", "PostgreSQL", "Drizzle ORM"],
    tags: ["Service operations", "Error analytics", "Internal tooling"],
  },
];
