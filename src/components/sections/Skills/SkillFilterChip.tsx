"use client";

import { FILTER_SKILL_EVENT } from "@/components/sections/Projects/ProjectsInteractive";
import s from "./Skills.module.scss";

export function SkillFilterChip({ skill }: { skill: string }) {
  function handleClick() {
    window.dispatchEvent(new CustomEvent(FILTER_SKILL_EVENT, { detail: { skill } }));
    const projects = document.getElementById("projects");
    projects?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <button
      type="button"
      className={s.skillBtn}
      onClick={handleClick}
      title={`View projects using ${skill}`}
    >
      {skill}
    </button>
  );
}
