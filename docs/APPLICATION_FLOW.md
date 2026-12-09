# Application flow

```mermaid
flowchart TD
  Request[Browser requests the site] --> Next[Next.js serves prerendered HTML]
  Next --> Layout[Layout loads local fonts, styles, and metadata]
  Layout --> Theme[Theme script resolves storage or system setting]
  Theme --> CSS[Root data-theme selects CSS variables]
  CSS --> Control[Theme control hydrates and saves user preference]
  Control --> CSS
  Layout --> Page[Page renders sections and JSON-LD from portfolio data]
  Page --> Native[Browser exposes text, anchors, disclosure, and links]
  Native --> Nav[Navigation enhancement updates current section and mobile focus]
  Native --> Motion[Motion provider checks preferences and imports GSAP and Lenis]
  Motion --> Ticker[GSAP ticker drives Lenis]
  Ticker --> Scroll[Lenis emits scroll updates to ScrollTrigger]
  Motion --> Cleanup[Preference change or unmount reverts motion]
  Next --> SEO[Robots, sitemap and social image routes]
  Native --> PDF[Browser downloads original PDF]
```

1. Next serves the statically generated root route. The layout contributes local fonts, metadata, and global styles. The page generates section HTML and JSON-LD from the typed data.
2. Project cards render every overview, methodology, and technology directly in the HTML.
3. The navigation component listens for scroll and resize, measures section positions against the sticky header, and marks the current link with `aria-current="location"`. At the scroll end it highlights Contact.
4. The browser maintains normal anchor history. CSS provides smooth anchor movement when motion is allowed. The mobile disclosure closes on a section selection or Escape, and focus is placed on the target heading or disclosure control respectively.
5. The motion provider loads the enhancement for fine-pointer desktop viewports when reduced motion is off. The GSAP ticker translates seconds to milliseconds for Lenis, with scroll events connected to ScrollTrigger. Cleanup reverts the GSAP context, removes the ticker and subscription, and destroys Lenis.
6. Resume links download the original public PDF. Contact links hand email and phone to system handlers and open the resume-supplied external profile URLs.
7. Metadata, robots and sitemap consult shared environment logic during prerendering. Next serves the generated social images through file convention routes.

## Theme lifecycle

1. The static response contains both palettes and the next-themes initialization script.
2. The script reads the stored preference or uses the system preference, then sets the root theme attribute before hydration. Without JavaScript, CSS follows the system preference directly.
3. Root selectors apply semantic custom properties across the page. The switcher preserves its dimensions and shows the current preference after hydration.
4. A user chooses Light, Dark, or System. next-themes stores the selection and resolves the active scheme. System follows later operating-system changes.
5. Colors and textures update through CSS. Layout and scroll position stay stable, and the existing GSAP context and Lenis instance continue running.
