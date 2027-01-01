import type { Project } from "@/types/portfolio";

export const projects: Project[] = [
  {
    number: "01",
    year: "2024 — 2025",
    name: "Personal web application",
    description:
      "A personal web app built and deployed on AWS, with hands-on server setup, environment configuration, and ongoing maintenance.",
    stack: ["AWS", "PHP", "Web application"],
    icon: "↗",
  },
  {
    number: "02",
    year: "2026",
    name: "Practice Web API",
    description:
      "A REST API built with C# and ASP.NET, featuring SQL-backed CRUD operations and authentication.",
    stack: ["C#", "ASP.NET", "SQL", "REST API"],
    icon: "{ }",
  },
];
