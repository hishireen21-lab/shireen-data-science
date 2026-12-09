import { ArrowUp } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { Container } from "@/components/ui/UI";
import s from "./Footer.module.scss";

export function Footer() {
  return <footer className={s.footer}><Container className={s.inner}>
    <span>{portfolio.name} <span aria-hidden="true">·</span> {portfolio.role} portfolio</span>
    <a href="#top">Back to top <ArrowUp size={15} aria-hidden="true" /></a>
  </Container></footer>;
}
