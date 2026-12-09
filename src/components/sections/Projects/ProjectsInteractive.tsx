"use client";

import Image from "next/image";
import { Activity, ArrowUpRight, ChartNoAxesCombined, ChevronRight, Crosshair, FileText, Github, Radar, Route, ShieldCheck, X } from "lucide-react";
import { useEffect, useState } from "react";
import {
  projectCategories,
  projectMatchesCategory,
  projectMatchesSkill,
  type ProjectCategoryId,
} from "@/lib/projectFilters";
import type { Project } from "@/types/portfolio";
import s from "./Projects.module.scss";

const icons = {
  health: Activity,
  vehicle: Route,
  security: ShieldCheck,
  text: FileText,
  forecast: ChartNoAxesCombined,
  spatial: Crosshair,
  drone: Radar,
};

export const FILTER_SKILL_EVENT = "portfolio:filter-skill";

export function ProjectsInteractive({ projects }: { projects: readonly Project[] }) {
  const [category, setCategory] = useState<ProjectCategoryId>("all");
  const [skill, setSkill] = useState<string | null>(null);

  useEffect(() => {
    function onSkillFilter(event: Event) {
      const detail = (event as CustomEvent<{ skill?: string }>).detail;
      if (!detail?.skill) return;
      setCategory("all");
      setSkill(detail.skill);
    }
    window.addEventListener(FILTER_SKILL_EVENT, onSkillFilter);
    return () => window.removeEventListener(FILTER_SKILL_EVENT, onSkillFilter);
  }, []);

  const visible = projects.filter((project) => {
    if (!projectMatchesCategory(project, category)) return false;
    if (skill && !projectMatchesSkill(project, skill)) return false;
    return true;
  });

  const isFiltered = category !== "all" || skill !== null;

  return (
    <>
      <div className={s.toolbar} data-print-hide>
        <div className={s.tabs} role="tablist" aria-label="Filter projects by category">
          {projectCategories.map(({ id, label }) => {
            const count = projects.filter((p) => projectMatchesCategory(p, id)).length;
            const selected = category === id && !skill;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={selected}
                className={s.tab}
                onClick={() => {
                  setCategory(id);
                  setSkill(null);
                }}
              >
                <span>{label}</span>
                <span className={s.tabCount}>{count}</span>
              </button>
            );
          })}
        </div>

        {skill && (
          <div className={s.activeFilter} role="status" aria-live="polite">
            <span>
              Filtered by <strong>{skill}</strong> ({visible.length})
            </span>
            <button
              type="button"
              className={s.clearFilter}
              onClick={() => setSkill(null)}
              aria-label={`Clear ${skill} filter`}
            >
              <X size={13} aria-hidden="true" />
              Clear
            </button>
          </div>
        )}
      </div>

      <div className={`${s.grid} ${isFiltered && visible.length === 1 ? s.singleResult : ""}`}>
        {visible.map((project) => {
          const Icon = icons[project.art];
          const originalIndex = projects.findIndex((p) => p.title === project.title);
          const number = String(originalIndex + 1).padStart(2, "0");

          return (
            <article className={s.card} key={project.title} data-project-card>
              <div className={s.top}>
                <div className={s.header}>
                  <span className={s.icon} aria-hidden="true" data-print-hide>
                    <Icon size={22} strokeWidth={1.6} />
                  </span>
                  <span className={s.domain}>{project.domain}</span>
                  <span className={s.index} aria-hidden="true">{number}</span>
                </div>
                <h3>{project.title}</h3>
                <p className={s.overview}>{project.overview}</p>
                {project.previewImage && (
                  <figure className={s.preview} data-print-hide>
                    <Image
                      src={project.previewImage.src}
                      alt={project.previewImage.alt}
                      width={1600}
                      height={900}
                      unoptimized={project.previewImage.src.endsWith(".svg")}
                      sizes="(min-width: 768px) 42vw, 90vw"
                      className={`${s.previewImg} ${project.previewImage.src.endsWith(".png") ? s.previewContain : ""}`}
                    />
                    <figcaption>{project.previewImage.caption}</figcaption>
                  </figure>
                )}
              </div>

              <dl className={s.details}>
                <div>
                  <dt>ML Pipeline</dt>
                  <dd className={s.pipeline}>
                    {project.methods.map((step, i) => (
                      <span className={s.pipelineStep} key={step}>
                        {i > 0 && <ChevronRight className={s.stepArrow} size={12} aria-hidden="true" />}
                        <span>{step}</span>
                      </span>
                    ))}
                  </dd>
                </div>
                <div>
                  <dt>Technologies</dt>
                  <dd className={s.techList}>
                    {project.technologies.map((tech) => (
                      <button
                        type="button"
                        className={`${s.techTag} ${skill === tech ? s.techActive : ""}`}
                        key={tech}
                        onClick={() => {
                          setCategory("all");
                          setSkill((prev) => (prev === tech ? null : tech));
                        }}
                        aria-pressed={skill === tech}
                        title={`Filter projects by ${tech}`}
                      >
                        {tech}
                      </button>
                    ))}
                  </dd>
                </div>
                {project.repoUrl && (
                  <div className={s.repoRow} data-print-hide>
                    <a
                      href={project.repoUrl}
                      className={s.repoLink}
                      aria-label={`View ${project.title} code on GitHub`}
                    >
                      <Github size={14} aria-hidden="true" />
                      <span>View Code on GitHub</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </div>
                )}
              </dl>
            </article>
          );
        })}
      </div>
    </>
  );
}
