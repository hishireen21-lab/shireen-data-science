export function siteUrl(): URL | undefined {
  const value = process.env.SITE_URL?.trim();
  if (!value) return;
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new Error("SITE_URL must be an absolute HTTPS origin.");
  }
  if (url.protocol !== "https:" || url.pathname !== "/" || url.search || url.hash || url.username || url.password) {
    throw new Error("SITE_URL must be an HTTPS origin without credentials, a path, a query, or a fragment.");
  }
  return url;
}

export function isIndexable(): boolean {
  const target = process.env.VERCEL_ENV;
  return process.env.NODE_ENV === "production" && (!target || target === "production") && Boolean(siteUrl());
}

export function metadataOrigin(): URL | undefined {
  if (isIndexable()) return siteUrl();
  const deployment = process.env.VERCEL_URL;
  return new URL(deployment ? `https://${deployment}` : "http://localhost:3000");
}
