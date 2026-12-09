# Shireen Khan | Data Scientist Portfolio

A one-page recruiting portfolio built with Next.js App Router. The professional content renders on the server and comes from the original, downloadable two-page resume.

## Run locally

Use Node.js 22 or newer and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. For a production-mode check, run `npm run lint`, `npm run typecheck`, `npm run build`, and `npm run start`. Use `npm install` to update dependencies intentionally.

## Project guides

- [Agent operating protocol](AGENTS.md)
- [Project context](docs/PROJECT_CONTEXT.md) and [handoff and verification](docs/PROJECT_STATUS.md)
- [Architecture](docs/ARCHITECTURE.md) and [application flow](docs/APPLICATION_FLOW.md)
- [Design system and theme](docs/DESIGN_SYSTEM.md)
- [Content](docs/CONTENT_GUIDELINES.md) and [motion](docs/ANIMATION_GUIDELINES.md)
- [Development](docs/DEVELOPMENT_GUIDELINES.md), [deployment](docs/DEPLOYMENT.md), and [search visibility](docs/SEO_GUIDELINES.md)
- [Decision log](docs/DECISIONS.md)

Use the header theme control to select Light, Dark, or System. Edit both palettes in `src/styles/abstracts/_theme.scss`. The supplied portrait is served from `public/images/shireen-khan.webp`.

For Vercel, import the repository with the Next.js preset and set the canonical `SITE_URL` only on Production. The local site and previews default to noindex.
