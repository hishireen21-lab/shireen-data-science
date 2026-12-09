import { Binary, ChartNoAxesCombined, CodeXml, Database, LibraryBig, Wrench } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { hasMatchingProjects } from "@/lib/projectFilters";
import { Container, Heading, Section } from "@/components/ui/UI";
import { SkillFilterChip } from "./SkillFilterChip";
import s from "./Skills.module.scss";

const icons = [CodeXml, Binary, LibraryBig, ChartNoAxesCombined, Database, Wrench];

export function Skills() {
  return <Section id="skills" className={s.section}><Container>
    <Heading id="skills">Technical Skills</Heading>
    <div className={s.grid}>
      {portfolio.skillGroups.map(({ title, items }, i) => {
        const Icon = icons[i];
        return <article className={s.group} key={title} data-skill-card>
          <span className={s.iconWrap} aria-hidden="true"><Icon size={19} /></span><h3>{title}</h3>
          <ul>
            {items.map((item) => (
              <li key={item} className={hasMatchingProjects(item) ? s.interactiveItem : undefined}>
                {hasMatchingProjects(item) ? <SkillFilterChip skill={item} /> : item}
              </li>
            ))}
          </ul>
        </article>;
      })}
    </div>
  </Container></Section>;
}
