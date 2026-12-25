import type { MarkdownInstance } from "astro";
export interface Entry {
  title: string;
  route: string;
  description: string;
  date: string;
  updated?: string;
  comments: boolean;
  edition?: string;
  tags?: string[];
  categories?: string[];
}
export const entries = Object.values(
  import.meta.glob<MarkdownInstance<Entry>>("../content/**/*.md", {
    eager: true,
  }),
);
export const posts = entries
  .filter((e) => !!e.frontmatter.tags)
  .sort((a, b) => b.frontmatter.date.localeCompare(a.frontmatter.date));
export const slug = (s: string) => s.trim().toLowerCase().replace(/\s+/g, "-");
export const dateLabel = (s: string) =>
  new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  })
    .format(new Date(s + "T00:00:00Z"))
    .replace("Sept", "Sep");
export function terms(key: "tags" | "categories") {
  const all = [...new Set(posts.flatMap((p) => p.frontmatter[key] || []))];
  return all
    .map((name) => ({
      name,
      items: posts.filter((p) => p.frontmatter[key]?.includes(name)),
    }))
    .sort(
      (a, b) =>
        (key === "tags" ? b.items.length - a.items.length : 0) ||
        a.name.localeCompare(b.name),
    );
}
