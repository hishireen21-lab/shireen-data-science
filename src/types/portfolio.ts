export type ProjectArt = "health" | "vehicle" | "security" | "text" | "forecast" | "spatial" | "drone";

export interface Project {
  title: string;
  domain: string;
  overview: string;
  methods: readonly string[];
  technologies: readonly string[];
  art: ProjectArt;
  repoUrl?: string;
  previewImage?: { src: string; alt: string; caption: string };
}

export interface GithubRepository {
  name: string;
  url?: string;
  stack: string;
  summary: string;
  previewImage?: { src: string; alt: string; caption: string };
}

export interface Portfolio {
  name: string;
  givenName: string;
  familyName: string;
  initials: string;
  role: string;
  disciplines: readonly string[];
  introduction: string;
  profile: readonly string[];
  focusAreas: readonly string[];
  location: { city: string; country: string; countryCode: string };
  contact: { email: string; phone: string; linkedIn: string; github: string };
  experience: { organization: string; role: string; period: string; responsibilities: readonly string[] };
  skillGroups: readonly { title: string; items: readonly string[] }[];
  projects: readonly Project[];
  githubRepositories: readonly GithubRepository[];
  additionalProjects: readonly string[];
  education: readonly { institution: string; qualification: string; period: string }[];
  achievements: readonly string[];
  softSkills: readonly string[];
}
