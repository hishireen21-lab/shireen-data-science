import { portfolio } from "@/data/portfolio";
import type { Project } from "@/types/portfolio";

export type ProjectCategoryId = "all" | "ml" | "analytics" | "ai";

export const projectCategories: readonly { id: ProjectCategoryId; label: string }[] = [
  { id: "all", label: "All" },
  { id: "ml", label: "ML & Classification" },
  { id: "analytics", label: "Forecasting & Analytics" },
  { id: "ai", label: "AI & Telemetry" },
];

const categoryByArt: Record<Project["art"], Exclude<ProjectCategoryId, "all">> = {
  health: "ml",
  vehicle: "ml",
  security: "ml",
  text: "ml",
  forecast: "analytics",
  spatial: "analytics",
  drone: "ai",
};

export function projectMatchesCategory(project: Project, category: ProjectCategoryId): boolean {
  if (category === "all") return true;
  return categoryByArt[project.art] === category;
}

const skillAliases: Record<string, string[]> = {
  "Exploratory Data Analysis (EDA)": ["exploratory data analysis", "eda"],
  "Classification": ["classification", "random forest", "logistic regression", "naive bayes", "linear svm"],
  "Regression": ["regression"],
  "Model Evaluation": ["evaluation", "comparison", "confusion matrix", "walk-forward validation"],
  "Predictive Analytics": ["predictive", "prediction", "forecasting", "estimation"],
};

export function projectMatchesSkill(project: Project, skill: string): boolean {
  const normalized = skill.toLowerCase();
  if (project.technologies.some((tech) => tech.toLowerCase() === normalized)) return true;

  const terms = skillAliases[skill] ?? [normalized];
  const haystack = `${project.domain} ${project.overview} ${project.methods.join(" ")}`.toLowerCase();
  return terms.some((term) => haystack.includes(term));
}

export function hasMatchingProjects(skill: string): boolean {
  return portfolio.projects.some((project) => projectMatchesSkill(project, skill));
}
