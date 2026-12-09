# Architecture

```text
src/app/                  Layout, page, crawler and share-image routes
src/components/layout/    Header, navigation behavior, footer
src/components/sections/  Server-rendered portfolio sections and Sass Modules
src/components/ui/        Shared layout, headings, action links, and theme switcher
src/components/animations/ Browser animation setup
src/providers/            Theme preference and lazy motion lifecycle
src/data/                 Resume-derived portfolio copy
src/lib/                  Site environment, SEO, and route constants
src/types/                Portfolio interfaces
src/styles/               Theme, layout tokens, base styles, and utilities
public/                   Optimized portrait and the original resume
```

The root layout is a Server Component and renders the sticky header, the page, and the footer. The client theme provider accepts server-rendered children. The page remains a single static route with all professional content. Navigation state and motion use small Client Components that render no markup. Native navigation disclosure and anchor markup come from the server.

Each section owns a Sass Module. The global entry emits light and dark values from Sass maps, with a CSS system fallback. Manrope is bundled by `next/font`. The hero serves the supplied portrait through Next Image.

`ThemeProvider` gives next-themes sole ownership of the preference. Its initial script reads browser storage or the system preference and sets the root `data-theme` before React hydration. The header switcher defers its preference indicator until hydration, offers three semantic buttons in a disclosure, and returns focus to the trigger after choosing an option or pressing Escape. CSS applies the theme immediately through shared variables. The motion provider is mounted independently. See the [next-themes App Router documentation](https://github.com/pacocoursey/next-themes#with-app).

Metadata and JSON-LD read the same content as the visual sections. The crawler policy is shared by route handlers, metadata, and response headers. The share image uses the Sass palette compiled by Next configuration. Vercel builds the static site and serves the image routes, public assets, and optimized image variants.
