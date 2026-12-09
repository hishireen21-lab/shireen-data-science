import { portfolio } from "@/data/portfolio";
import { Container, Heading, Section } from "@/components/ui/UI";
import s from "./Experience.module.scss";

export function Experience() {
  const { organization, role, period, responsibilities } = portfolio.experience;
  return <Section id="experience"><Container>
    <Heading id="experience">Professional Experience</Heading>
    <article className={s.entry} data-reveal>
      <div>
        <p className={s.period}>{period}</p>
        <h3>{organization}</h3><p className={s.role}>{role}</p>
      </div>
      <ul>{responsibilities.map((item) => <li key={item}>{item}</li>)}</ul>
    </article>
  </Container></Section>;
}
