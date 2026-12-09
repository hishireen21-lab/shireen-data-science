import Image from "next/image";
import { ArrowUpRight, Github } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { Container, Heading, Section } from "@/components/ui/UI";
import { ProjectsInteractive } from "./ProjectsInteractive";
import s from "./Projects.module.scss";

export function Projects() {
  return (
    <Section id="projects">
      <Container>
        <Heading id="projects">Selected Projects</Heading>
        <ProjectsInteractive projects={portfolio.projects} />

        <div className={s.reposSection} data-reveal>
          <div className={s.reposHeader}>
            <div>
              <p className={s.reposEyebrow}>Open Source</p>
              <h3 className={s.reposTitle}>Public GitHub Repositories</h3>
            </div>
            <a
              href={portfolio.contact.github}
              className={s.reposProfileLink}
              aria-label={`${portfolio.name} GitHub profile`}
            >
              <Github size={15} aria-hidden="true" />
              <span>hishireen21-lab</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
          <div className={s.reposGrid}>
            {portfolio.githubRepositories.map((repo) => {
              const cardContent = (
                <>
                  <div className={s.repoCardTop}>
                    <span className={s.repoStack}>{repo.stack}</span>
                    {repo.url && <ArrowUpRight className={s.repoCardArrow} size={15} aria-hidden="true" />}
                  </div>
                  <h4 className={s.repoName}>{repo.name}</h4>
                  <p className={s.repoSummary}>{repo.summary}</p>
                  {repo.previewImage && (
                    <figure className={s.preview} data-print-hide>
                      <Image
                        src={repo.previewImage.src}
                        alt={repo.previewImage.alt}
                        width={1600}
                        height={900}
                        sizes="(min-width: 768px) 30vw, 90vw"
                        className={`${s.previewImg} ${s.previewContain}`}
                      />
                      <figcaption>{repo.previewImage.caption}</figcaption>
                    </figure>
                  )}
                </>
              );

              return repo.url ? (
                <a key={repo.name} href={repo.url} className={s.repoCard}>
                  {cardContent}
                </a>
              ) : (
                <article key={repo.name} className={s.repoCard}>
                  {cardContent}
                </article>
              );
            })}
          </div>
        </div>
      </Container>
    </Section>
  );
}
