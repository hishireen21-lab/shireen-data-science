import Image from "next/image";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import portrait from "../../../../public/images/shireen-khan-portrait.jpg";
import { locationLabel, portfolio } from "@/data/portfolio";
import { Action, Container, ResumeLink } from "@/components/ui/UI";
import s from "./Hero.module.scss";

export function Hero() {
  return <section id="top" className={s.hero} aria-labelledby="hero-title">
    <Container className={s.inner}>
      <div className={s.copy}>
        <p className={s.location} data-hero><MapPin size={15} aria-hidden="true" />{locationLabel}</p>
        <h1 id="hero-title" data-hero>{portfolio.givenName} <span>{portfolio.familyName}</span></h1>
        <p className={s.role} data-hero>{portfolio.role}</p>
        <p className={s.disciplines} data-hero>{portfolio.disciplines.join("  /  ")}</p>
        <p className={s.intro} data-hero>{portfolio.introduction}</p>
        <div className={s.actions} data-hero>
          <Action href="#projects">View Projects <ArrowDown size={16} aria-hidden="true" /></Action>
          <ResumeLink />
        </div>
        <div className={s.social} data-hero>
          <a href={portfolio.contact.linkedIn} aria-label={`${portfolio.name} on LinkedIn`}>LinkedIn <ArrowUpRight size={14} aria-hidden="true" /></a>
          <a href={portfolio.contact.github} aria-label={`${portfolio.name} on GitHub`}>GitHub <ArrowUpRight size={14} aria-hidden="true" /></a>
        </div>
      </div>
      <div className={s.visual} data-print-hide>
        <div className={s.glow} data-parallax aria-hidden="true" />
        <figure className={s.portrait} data-hero>
          <Image src={portrait} sizes="(min-width: 1024px) 416px, (min-width: 768px) 38vw, (min-width: 460px) 416px, 83vw" alt={`Portrait of ${portfolio.name}`} loading="eager" fetchPriority="high" />
        </figure>
      </div>
    </Container>
    <Container>
      <dl className={s.snapshot} data-hero aria-label="Recruiter quick snapshot">
        <div className={s.snapshotItem}>
          <dt>Current Role</dt>
          <dd>{portfolio.experience.organization} · {portfolio.experience.period}</dd>
        </div>
        <div className={s.snapshotItem}>
          <dt>Credential</dt>
          <dd>{portfolio.education[0].institution} · {portfolio.education[0].period}</dd>
        </div>
        <div className={s.snapshotItem}>
          <dt>Core Stack</dt>
          <dd>Python · SQL · Scikit-learn · Power BI · Tableau</dd>
        </div>
        <div className={s.snapshotItem}>
          <dt>Portfolio Scope</dt>
          <dd>{portfolio.projects.length} ML/AI Projects · {portfolio.additionalProjects.length} Engineering Builds</dd>
        </div>
      </dl>
    </Container>
  </section>;
}
