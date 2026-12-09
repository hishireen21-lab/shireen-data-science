import { Menu } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { navigation } from "@/lib/constants";
import { Container, ResumeLink } from "@/components/ui/UI";
import { ThemeSwitcher } from "@/components/ui/ThemeSwitcher/ThemeSwitcher";
import { NavigationBehavior } from "./NavigationBehavior";
import s from "./Header.module.scss";

function NavLinks() {
  return <ul className={s.links}>{navigation.map(({ id, label }) => (
    <li key={id}><a href={`#${id}`} data-section-link={id}>{label}</a></li>
  ))}</ul>;
}

export function Header() {
  return <header className={s.header} data-header>
    <Container className={s.bar}>
      <a className={s.brand} href="#top">
        <span className={s.monogram} aria-hidden="true">{portfolio.initials}</span>
        <span className={s.name}>{portfolio.name}</span>
      </a>
      <nav aria-label="Main navigation" className={s.desktop}><NavLinks /></nav>
      <div className={s.controls}>
        <ThemeSwitcher />
        <details className={s.mobile} data-mobile-menu>
          <summary aria-label="Navigation menu"><Menu size={21} aria-hidden="true" /></summary>
          <nav aria-label="Mobile navigation" className={s.panel}><NavLinks /><ResumeLink label="Resume" /></nav>
        </details>
      </div>
    </Container>
    <NavigationBehavior />
    <span className={s.progress} data-scroll-progress aria-hidden="true" data-print-hide />
  </header>;
}
