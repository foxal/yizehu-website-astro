import type { APIRoute } from "astro";
import { entries, posts } from "../lib/site";
import { url } from "../lib/paths";
import { xml } from "../lib/xml";
export const GET: APIRoute = ({ site }) => {
  const origin = site!.origin;
  const routes = [
    "/",
    "/about",
    "/blog/",
    "/blog/archive",
    "/blog/categories",
    "/blog/tags",
    ...entries.map((e) => e.frontmatter.route),
    ...Array.from(
      { length: Math.max(0, Math.ceil(posts.length / 5) - 1) },
      (_, i) => "/blog/page" + (i + 2),
    ),
    "/documents/SciRev_survey.pdf",
  ];
  return new Response(
    '<?xml version="1.0" encoding="utf-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      routes
        .map((r) => "<url><loc>" + xml(origin + url(r)) + "</loc></url>")
        .join("") +
      "</urlset>",
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
};
