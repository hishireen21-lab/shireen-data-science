import type { MetadataRoute } from "next";
import { isIndexable, siteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  const index = isIndexable();
  const url = index ? siteUrl() : undefined;
  return { rules: [{ userAgent: "*", ...(index ? { allow: "/" } : { disallow: "/" }) }], sitemap: url ? new URL("/sitemap.xml", url).href : undefined };
}
