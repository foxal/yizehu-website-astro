// Local-only integrity checks. No external requests or browser installations.
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
const root = path.resolve("dist");
const list = (p) =>
  fs
    .readdirSync(p, { withFileTypes: true })
    .flatMap((e) =>
      e.isDirectory() ? list(path.join(p, e.name)) : [path.join(p, e.name)],
    );
const files = list(root);
const html = files.filter((f) => f.endsWith(".html"));
const cache = new Map();
let n = 0;
const read = (f) => {
  if (!cache.has(f)) cache.set(f, fs.readFileSync(f, "utf8"));
  return cache.get(f);
};
import { base, origin, isPreview, withBase } from "../config/deployment.mjs";
function resolve(url) {
  if (base && url.pathname !== base && !url.pathname.startsWith(base + "/"))
    return;
  const p = path.join(
    root,
    decodeURIComponent(url.pathname.slice(base.length)),
  );
  return [p, path.join(p, "index.html"), p + ".html"].find((f) =>
    fs.statSync(f, { throwIfNoEntry: false })?.isFile(),
  );
}
for (const f of html) {
  if (isPreview) assert.match(read(f), /name="robots" content="noindex"/, f);
  const canonical = read(f).match(/rel="canonical" href="([^"]+)"/);
  assert.ok(
    canonical && resolve(new URL(canonical[1])),
    "Invalid canonical in " + f,
  );
  const ogImage = read(f).match(/property="og:image" content="([^"]+)"/);
  if (ogImage)
    assert.ok(resolve(new URL(ogImage[1])), "Invalid open graph image in " + f);
  let page = (
    read(f).match(/<(?:a|img|source|link|script|form)\b[^>]*>/gi) || []
  ).join("\n");
  for (const m of page.matchAll(/\b(?:href|src|action)="([^"]*)"/g)) {
    const val = m[1].replaceAll("&amp;", "&");
    if (!val || val.startsWith("data:") || val.startsWith("mailto:")) continue;
    const url = new URL(
      val,
      new URL(withBase("/" + path.relative(root, f)), origin),
    );
    if (url.origin !== origin) continue;
    const to = resolve(url);
    assert.ok(to, `Broken local target ${val} in ${path.relative(root, f)}`);
    if (url.hash && to.endsWith(".html")) {
      const id = decodeURIComponent(url.hash.slice(1));
      if (id)
        assert.ok(
          read(to).includes('id="' + id + '"') ||
            read(to).includes('name="' + id + '"'),
          `Missing #${id} on ${to} (from ${f})`,
        );
    }
    n++;
  }
}
assert.equal(
  fs.existsSync(path.join(root, "CNAME")),
  !isPreview,
  "CNAME must be absent from project preview",
);
// The legacy theme must survive the framework-only migration unchanged.
const originalCss = fs.readFileSync("src/styles/legacy.css", "utf8");
const emittedCss = read(path.join(root, "public/css/main.css"));
assert.equal(
  emittedCss,
  originalCss.replace(
    /url\((\/[^)]+)\)/g,
    (_, asset) => "url(" + withBase(asset) + ")",
  ),
  "Published stylesheet differs from the original",
);
if (isPreview) {
  assert.ok(
    html.every(
      (f) =>
        !read(f).includes("disqus.com/embed.js") &&
        !read(f).includes("disqus.com/count.js"),
    ),
    "Preview must not load production comments",
  );
}
const routes = Array.from(
  read(path.join(root, "sitemap.xml")).matchAll(/<loc>([^<]+)<\/loc>/g),
  (m) => m[1],
);
for (const r of routes) assert.ok(resolve(new URL(r)), r);
for (const a of [
  "atom.xml",
  "404.html",
  "documents/SciRev_survey.docx",
  "documents/SciRev_survey.pdf",
  "projects/system_project/automatic-control-in-japan.html",
])
  assert.ok(fs.existsSync(path.join(root, a)), a);
for (const p of [
  ".git",
  ".grive",
  "legacy-source",
  "src",
  "drafts",
  "_drafts",
  ".env",
])
  assert.equal(
    fs.existsSync(path.join(root, p)),
    false,
    p + " unexpectedly public",
  );
assert.match(read(path.join(root, "atom.xml")), /<feed\b/);
assert.match(
  read(path.join(root, "atom.xml")),
  new RegExp(origin + base + "/atom.xml"),
);
assert.match(read(path.join(root, "index.html")), /id="about_me"/);
console.log(
  `OK: ${routes.length} sitemap locations, ${html.length} HTML files (including compatibility aliases), ${n} local links/assets/anchors checked.`,
);
