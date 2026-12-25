// GitHub Pages used to serve both /name and /name.html. Astro supplies
// directory indexes; the small static aliases also keep old bookmarks usable.
import { readdir, copyFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
const dist = path.resolve("dist");
async function walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (e.isDirectory()) await walk(path.join(dir, e.name));
    else if (e.name === "index.html" && dir !== dist)
      await copyFile(path.join(dir, e.name), dir + ".html");
  }
}
await walk(dist);
const alias =
  '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=/projects/system_project_2020-09-19"><link rel="canonical" href="https://www.yizehu.com/projects/system_project_2020-09-19"><title>Project moved</title><a href="/projects/system_project_2020-09-19">View the September 2020 dissertation project.</a></html>';
await mkdir(path.join(dist, "projects/system_project_old"), {
  recursive: true,
});
await writeFile(
  path.join(dist, "projects/system_project_old/index.html"),
  alias,
);
await writeFile(path.join(dist, "projects/system_project_old.html"), alias);
await writeFile(path.join(dist, ".nojekyll"), "");
