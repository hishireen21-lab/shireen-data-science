# Shireen Khan | Data Scientist Portfolio

A single-page recruiting portfolio built with Next.js App Router, TypeScript, Sass Modules, GSAP, and Lenis.

## Getting Started

Requires Node.js 22+ and npm.

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

- `npm run dev` — Start local development server
- `npm run lint` — Run ESLint
- `npm run typecheck` — Run Next.js typegen and TypeScript compiler check
- `npm run build` — Create production build
- `npm run start` — Serve production build

## Features

- Dark-first obsidian and ivory theme with Light / Dark / System switcher (`src/styles/abstracts/_theme.scss`)
- Interactive project category and skill cross-filtering
- Scroll-triggered GSAP + Lenis choreography with reduced-motion support
- Print-ready summary layout and downloadable PDF resume (`public/resume/`)
- Canonical metadata, JSON-LD structured data, sitemap, and Open Graph / Twitter cards

## Deployment

Import the repository into Vercel using the Next.js preset and set `SITE_URL` in **Production** environment variables to your live domain.
