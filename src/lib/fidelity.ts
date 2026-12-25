import { rebaseMarkdown } from "./markdown-html";
import type { MarkdownInstance } from "astro";
import type { Entry } from "./site";
const fragments = import.meta.glob<string>("../content/fidelity/*.html", {
  eager: true,
  query: "?raw",
  import: "default",
});
export function fragment(route: string, excerpt = false): string | undefined {
  const key = route.replace(/^\/+|\/+$/g, "").replaceAll("/", "__") || "home";
  const raw =
    fragments[
      "../content/fidelity/" + key + (excerpt ? "__excerpt" : "") + ".html"
    ];
  return raw === undefined ? undefined : rebaseMarkdown(raw);
}
export async function article(entry: MarkdownInstance<Entry>, excerpt = false) {
  const exact = fragment(entry.frontmatter.route, excerpt);
  if (exact !== undefined) return exact;
  const html = rebaseMarkdown(await entry.compiledContent());
  if (!excerpt) return html;
  if (html.includes("<!--more-->")) return html.split("<!--more-->")[0];
  return html.split(/\s+/).slice(0, 100).join(" ") + "...";
}
