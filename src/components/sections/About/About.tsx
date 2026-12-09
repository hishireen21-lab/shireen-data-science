import { portfolio } from "@/data/portfolio";
import { Container, Heading, Section } from "@/components/ui/UI";
import s from "./About.module.scss";

export function About() {
  return <Section id="about" className={s.section}><Container className={s.layout}>
    <div><p className={s.label}>About</p><Heading id="about">Professional Profile</Heading></div>
    <div className={s.profile} data-reveal>
      {portfolio.profile.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      <ul aria-label="Areas of focus">{portfolio.focusAreas.map((area) => <li key={area}>{area}</li>)}</ul>
    </div>
  </Container></Section>;
}
