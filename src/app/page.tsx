import { Hero } from "@/components/sections/Hero/Hero";
import { About } from "@/components/sections/About/About";
import { Experience } from "@/components/sections/Experience/Experience";
import { Skills } from "@/components/sections/Skills/Skills";
import { Projects } from "@/components/sections/Projects/Projects";
import { AdditionalProjects } from "@/components/sections/AdditionalProjects/AdditionalProjects";
import { Education } from "@/components/sections/Education/Education";
import { SoftSkills } from "@/components/sections/SoftSkills/SoftSkills";
import { Contact } from "@/components/sections/Contact/Contact";
import { structuredData } from "@/lib/seo";

export default function PortfolioPage() {
  return <main id="main" tabIndex={-1}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData()).replace(/</g, "\\u003c") }} />
    <Hero />
    <About />
    <Experience />
    <Skills />
    <Projects />
    <AdditionalProjects />
    <Education />
    <SoftSkills />
    <Contact />
  </main>;
}
