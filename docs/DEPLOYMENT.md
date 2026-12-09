# Deployment

Use Node.js 22 or newer. Run `npm ci` and `npm run dev` to start locally. For a release candidate, run lint, typecheck and build, then use `npm run start` to inspect production output.

1. Import the repository in Vercel using the Next.js preset and the repository root as its root directory.
2. Connect the intended domain. Set `SITE_URL` to the resulting HTTPS origin in the Production environment. Leave it unset in Preview. Optionally add `GOOGLE_SITE_VERIFICATION` from Search Console.
3. Redeploy Production after environment changes. Confirm the configured origin matches the final domain and that alternate domains redirect to it.
4. Verify main navigation, keyboard and mobile behavior, PDF download, external contact URLs, and sharing preview. Confirm crawler headers, canonical, /robots.txt, and /sitemap.xml separately on Production and Preview.
5. Verify the property in Search Console, submit the sitemap, and inspect the live homepage using [SEO guidelines](SEO_GUIDELINES.md).

If canonical metadata or the sitemap is missing, verify production scope and HTTPS origin syntax, then rebuild. If the resume changes, follow [content guidelines](CONTENT_GUIDELINES.md) and preserve the public download path. Theme edits belong in the Sass file described in [the design system](DESIGN_SYSTEM.md).
