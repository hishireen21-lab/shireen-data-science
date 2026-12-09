# Project status

Last updated December 9, 2026. UI/UX, animation, and dark-default redesign complete.

## Completed

- Server-rendered single-page portfolio from both resume pages, with seven selected projects, twelve additional projects, and a byte-identical resume download.
- Default dark obsidian theme (`defaultTheme="dark"` and `:root` dark tokens) with Light/Dark/System switching preserved.
- Redesigned Hero visual (soft ambient glow and layered portrait frame without tilted orbits or crosshairs), Projects cards (header icon badge, domain label, index badge, technology pills, and featured split layout without spiral/line banners), and Contact section (two-column card layout with one-click copy buttons for email and phone and social cards).
- Enhanced GSAP + Lenis scroll choreography (`startMotion.ts`), header scroll-progress bar, and CSS hover/focus micro-interactions across sections while preserving reduced-motion behavior.
- Lint (`npm run lint`), strict TypeScript (`npm run typecheck`), and production build (`npx next build --webpack`) passed after final edits.

## In progress and pending

Vercel deployment, production-domain verification, and Search Console setup are pending the owner’s actual production origin. The current design was verified with local Chromium. Other browser engines and field performance were outside this verification run.

## Design update validation

- Both palettes passed 25 measured token contrast pairs covering text, buttons, focus, and outlines.
- Lint, strict type checks, and the final Next.js production build passed.
- Chrome checks passed at 320, 375, 390, 768, 1024, 1280, 1440, and 1920 px in each theme. Initial system preference, keyboard switching, saved preference before the first contentful paint and with hydration blocked, refresh and new-session persistence, reset to System, reduced motion, scroll position, Lenis continuity, print, and the original resume all passed.
- Reviewed hero and project screenshots in both palettes. Axe reported zero tested WCAG A/AA violations at 390, 768, and 1440 px in both modes.
- The original browser regression suite passed, including mobile navigation, default noindex behavior, structured data, share images, and the byte-identical PDF.

## Previous release validation

- npm install, lint, strict type checking, production build, and local development and production serving passed.
- Headless Chrome passed 320, 375, 390, 768, 1024, 1280, 1440, and 1920 px checks with no horizontal overflow, missing assets, or browser errors. Reviewed mobile and desktop screenshots.
- Verified mobile disclosure, skip link, Escape and focus return, anchor history, current section, reduced-motion teardown and reinitialization, no-JavaScript content and links, and print visibility. Axe reported zero WCAG A/AA violations at 390 and 1440 px for the rules run.
- Verified unconfigured noindex behavior and the configured canonical, robots and sitemap using a reserved local test origin. The preview configuration check also passed with a deliberately populated SITE_URL. Verified JSON-LD, Open Graph and Twitter images, PDF download and SHA-256, and the email and telephone URI markup.
- The GitHub endpoint returned HTTP 200. LinkedIn returned HTTP 999 to the automated request. The site preserves the exact PDF URL and its live profile was not independently verified.
- Two local mobile Lighthouse runs scored Performance 92 and 98. Accessibility, Best Practices, and SEO each scored 100 in both runs. LCP was 1.8 s and CLS was 0 in both. Local performance crossed the 95 target on the second run. Field INP remains unmeasured.

## Recent changes and handoff

The redesign added `src/providers/ThemeProvider.tsx` and `src/components/ui/ThemeSwitcher`. Sass palette maps live in `src/styles/abstracts/_theme.scss`, texture mixins in `src/styles/utilities/_textures.scss`, and the supplied portrait in `public/images/shireen-khan.webp`. Motion bundles load only on eligible viewports. The resume values and PDF stay in their original locations.

Next action on release is to set the actual `SITE_URL` in Vercel Production and follow [DEPLOYMENT.md](DEPLOYMENT.md). For development, start with [AGENTS.md](../AGENTS.md) and this status file.
