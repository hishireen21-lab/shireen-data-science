import type { NextConfig } from "next";
import { compileString } from "sass";
import { isIndexable } from "./src/lib/site";

const stylesheet = compileString('@use "theme"; :root { @include theme.apply-theme(dark); }', {
  loadPaths: ["src/styles/abstracts"],
  style: "compressed",
}).css;
const socialTheme = Object.fromEntries(
  [...stylesheet.matchAll(/--color-(background|background-secondary|border-strong|accent-primary|text|text-secondary):([^;}]+)/g)]
    .map(([, token, value]) => [token, value]),
);

const config: NextConfig = {
  poweredByHeader: false,
  env: { SOCIAL_THEME: JSON.stringify(socialTheme) },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          ...(!isIndexable() ? [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] : []),
        ],
      },
      {
        source: "/resume/:file*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default config;
