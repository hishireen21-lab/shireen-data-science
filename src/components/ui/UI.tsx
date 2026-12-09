import type { ComponentProps, ReactNode } from "react";
import { ArrowDownToLine } from "lucide-react";
import { resumePath } from "@/lib/constants";
import s from "./UI.module.scss";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`${s.container} ${className}`}>{children}</div>;
}

export function Section({ id, className = "", children }: { id: string; className?: string; children: ReactNode }) {
  return <section id={id} aria-labelledby={`${id}-title`} className={`${s.section} ${className}`}>{children}</section>;
}

export function Heading({ id, children }: { id: string; children: ReactNode }) {
  return <h2 id={`${id}-title`} className={s.heading} data-reveal>{children}</h2>;
}

export function Action({ variant = "solid", className = "", ...props }: ComponentProps<"a"> & { variant?: "solid" | "outline" }) {
  return <a {...props} className={`${s.action} ${s[variant]} ${className}`} />;
}

export function ResumeLink({ variant = "outline", label = "Download Resume" }: { variant?: "solid" | "outline"; label?: string }) {
  return <Action href={resumePath} download variant={variant} data-print-hide aria-label={`${label} (PDF)`}>
    <ArrowDownToLine size={16} aria-hidden="true" />{label}
  </Action>;
}
