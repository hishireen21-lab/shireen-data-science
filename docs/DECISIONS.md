# Decisions

All decisions below were accepted on December 9, 2026.

| ID | Decision | Context and trade-off | Affected files |
|---|---|---|---|
| D01 | App Router and a single page | All content fits a single recruiter scan with hash navigation. Static rendering supports indexability and avoids a need for server data services. | src/app, src/lib |
| D02 | Server Components with narrow browser enhancements | Retains text, links, and navigation disclosure with JavaScript disabled. Interactive code needs explicit boundaries. | src/components, src/providers |
| D03 | Colocated Sass Modules and centralized palette maps | Scoped styles make section changes local. Semantic CSS properties keep browser theme updates immediate and provide a shared color source for social cards. | src/styles, next.config.ts |
| D04 | Lenis driven by GSAP | One ticker coordinates desktop motion, while CSS handles native anchor transitions. Motion is conditional and must be reverted on media changes. | src/components/animations, src/providers |
| D05 | Typed resume-derived content | Visible sections and search metadata can reuse one data source. Content updates require review of both PDF pages. | src/data, src/types, public/resume |
| D06 | Index only a configured production origin | Avoids fabricated domains and preview indexing. Production setup requires an explicit canonical origin and a fresh build. | src/lib/site.ts, next.config.ts, src/app |
| D07 | Abstract generated hero and serif display font | The original design used a compressed illustration and editorial serif. Replaced by D09. | public/images, src/app/layout.tsx |
| D08 | Light, Dark, and System through next-themes | Light and dark support different reading environments. The library handles early initialization, persistence, and operating-system changes in a small client boundary. | src/providers/ThemeProvider.tsx, src/components/ui/ThemeSwitcher |
| D09 | Data Intelligence and supplied hero portrait | Manrope, scientific textures, and the supplied portrait give the portfolio a professional identity. The optimized WebP uses the standard responsive image pipeline. | src/components/sections/Hero, src/styles, public/images |
