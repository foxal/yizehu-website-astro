// Shared between Astro, Markdown rendering, post-build aliases, and checks.
export const origin = "https://www.yizehu.com";
export const mode = process.env.SITE_MODE || "preview";
if (!["preview", "production"].includes(mode))
  throw new Error("SITE_MODE must be preview or production");
export const isPreview = mode === "preview";
export const base = isPreview ? "/yizehu-website-astro" : "";
export function withBase(value) {
  if (
    !value.startsWith("/") ||
    value.startsWith("//") ||
    (base && (value === base || value.startsWith(base + "/")))
  )
    return value;
  return base + value;
}
