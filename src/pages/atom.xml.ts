import { posts } from "../lib/site";
import { xml } from "../lib/xml";
import type { APIRoute } from "astro";
export const GET: APIRoute = async ({ site }) => {
  const origin = site!.origin;
  const entries = await Promise.all(
    posts.map(async (p) => {
      const m = p.frontmatter,
        url = origin + m.route,
        content = await p.compiledContent();
      return (
        "<entry><title>" +
        xml(m.title) +
        '</title><link href="' +
        xml(url) +
        '"/><id>' +
        xml("http://www.yizehu.com" + m.route) +
        "</id><published>" +
        m.date +
        "T00:00:00Z</published><updated>" +
        (m.updated || m.date) +
        'T00:00:00Z</updated><content type="html" xml:base="' +
        xml(url) +
        '">' +
        xml(content) +
        "</content></entry>"
      );
    }),
  );
  const last =
    posts
      .map((p) => p.frontmatter.updated || p.frontmatter.date)
      .sort()
      .at(-1) || "2025-05-27";
  return new Response(
    '<?xml version="1.0" encoding="utf-8"?><feed xmlns="http://www.w3.org/2005/Atom"><title>Kitsuneippiki</title><link rel="self" href="' +
      origin +
      '/atom.xml"/><link href="' +
      origin +
      '/"/><updated>' +
      last +
      "T00:00:00Z</updated><id>http://www.yizehu.com</id><author><name>Yize Hu</name></author>" +
      entries.join("") +
      "</feed>",
    { headers: { "Content-Type": "application/atom+xml; charset=utf-8" } },
  );
};
