import { portfolio } from "@/data/portfolio";
import { Container, Heading, Section } from "@/components/ui/UI";
import s from "./SoftSkills.module.scss";

export function SoftSkills() {
  return <Section id="soft-skills" className={s.section}><Container>
    <Heading id="soft-skills">Soft Skills</Heading>
    <ul className={s.list} data-reveal>{portfolio.softSkills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
  </Container></Section>;
}
