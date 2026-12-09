import type { MetadataRoute } from "next";
import { isIndexable, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = isIndexable() ? siteUrl() : undefined;
  return url ? [{ url: url.href }] : [];
}
