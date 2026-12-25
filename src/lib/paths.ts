// Frontmatter routes stay domain-root relative to make legacy URLs readable.
export const base = import.meta.env.BASE_URL.replace(/\/$/, "");
export const isPreview = Boolean(base);
export function url(value: string): string {
  if (
    !value.startsWith("/") ||
    value.startsWith("//") ||
    (base && (value === base || value.startsWith(base + "/")))
  )
    return value;
  return base + value;
}
export function route(path: string): string {
  if (base && (path === base || path.startsWith(base + "/")))
    path = path.slice(base.length);
  return path.replace(/\/$/, "") || "/";
}
