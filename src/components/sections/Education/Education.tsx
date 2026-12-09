import { GraduationCap } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { Container, Heading, Section } from "@/components/ui/UI";
import s from "./Education.module.scss";

export function Education() {
  return <Section id="education"><Container>
    <Heading id="education">Education &amp; Certifications</Heading>
    <div className={s.grid}>
      {portfolio.education.map(({ institution, qualification, period }) => <article className={s.entry} key={institution} data-reveal>
        <GraduationCap size={23} aria-hidden="true" />
        <div><p className={s.period}>{period}</p><h3>{institution}</h3><p>{qualification}</p></div>
      </article>)}
    </div>
    <div className={s.achievements} data-reveal><h3>Applied Learning</h3><ul>{portfolio.achievements.map((item) => <li key={item}>{item}</li>)}</ul></div>
  </Container></Section>;
}
