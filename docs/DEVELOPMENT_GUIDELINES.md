# Development guidelines

Use Node.js 22 or newer with the checked-in npm lockfile. Run `npm install` to update dependencies and `npm ci` for a clean setup. Use `npm run dev` for live development, `npm run lint` for ESLint, `npm run typecheck` for generated route and strict TypeScript checks, `npm run build` for the production build, and `npm run start` to serve that build.

Name folders and React components in PascalCase. Keep markup and styles colocated with a component and use shared primitives for repeated layout elements. Keep professional content in typed data and add client boundaries only for browser features. Use @use and @forward for Sass, semantic color variables, and no component style props.

Test affected widths and interactions in a production browser build, including keyboard, motion preferences, and no-JavaScript behavior when editing navigation. Verify resume and source HTML when changing content, and verify canonical, sitemap, robot directives, JSON-LD, and share images when changing deployment settings. Record what actually ran in PROJECT_STATUS.md.

Keep the dependency graph small. Preserve user edits and unrelated files. Ask for explicit authorization before destructive Git operations.
