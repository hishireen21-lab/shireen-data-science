import { Bot, Cpu, Sparkles } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { Container, Heading, Section } from "@/components/ui/UI";
import s from "./AdditionalProjects.module.scss";

const groups = [
  {
    title: "Conversational & Generative AI",
    Icon: Sparkles,
    items: new Set([
      "AI Voice Assistant",
      "Alexa-Style Assistant",
      "ChatGPT-Style Assistant",
      "Ask Google-Style Assistant",
      "AI Story Teller",
    ]),
  },
  {
    title: "Applied NLP & Productivity AI",
    Icon: Bot,
    items: new Set([
      "Jupyter Copilot",
      "Spelling Checker",
      "Truecaller-Style AI System",
    ]),
  },
  {
    title: "Drone & Simulation Engineering",
    Icon: Cpu,
    items: new Set([
      "3D Drone Design",
      "Aircraft Model & Simulation",
      "Drone Software Architecture",
      "SolidWorks & Simulink research",
    ]),
  },
] as const;

export function AdditionalProjects() {
  return (
    <Section id="additional-projects" className={s.section}>
      <Container>
        <Heading id="additional-projects">Additional AI &amp; Engineering Projects</Heading>
        <div className={s.grid} data-reveal>
          {groups.map(({ title, Icon, items }) => {
            const matched = portfolio.additionalProjects.filter((project) => items.has(project));
            return (
              <article className={s.group} key={title}>
                <div className={s.groupHeader}>
                  <span className={s.iconWrap} aria-hidden="true">
                    <Icon size={17} />
                  </span>
                  <h3>{title}</h3>
                </div>
                <ul className={s.list}>
                  {matched.map((name) => (
                    <li key={name}>{name}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
