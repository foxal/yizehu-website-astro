# Kitsuneippiki · 狐一匹

Yize Hu’s academic website. This is the **independent Astro edition**, prepared from `foxal/foxal.github.io` at `df57a86`. It is not a fork checkout, has no Git remote, and has not replaced the live site.

## Run on Radxa

Use Node 24 LTS and npm. Run these commands **inside this folder**:

```sh
npm ci
npm run dev
```

Open the loopback address printed by Astro (usually `http://127.0.0.1:4321`) **on Radxa**. To view it from another computer without exposing the dev server, use your normal private SSH connection with local port forwarding (for example, `ssh -L 4321:127.0.0.1:4321 radxa` if that is your SSH alias).

To verify the exact static site before publishing:

```sh
npm run build
npm run check:site
npm run preview
```

Open the URL printed by the preview command. Astro 7 may start preview in the background; use `npx astro preview status` and `npx astro preview stop` when finished. Only `dist/` is deployable. The site needs no application server, database, external fonts, or client framework.

## Edit the site

| What to edit | Location |
| --- | --- |
| Home page, profile, education, research list | `src/pages/index.astro` |
| Article/project text, dates, titles and permalinks | `src/content/articles/`, `src/content/projects/` (Markdown) |
| Masthead, navigation, footer and page metadata | `src/layouts/Site.astro` |
| Global typography, responsive design and colors | `src/styles/site.css` |
| Article/project presentation | `src/pages/[...path].astro` |
| Blog index, archive, tags, categories | `src/components/Blog.astro` |
| Colophon and licensing text | `src/pages/about.astro`, `LICENSE.md` |
| Images, icons, original survey PDF/DOCX | `public/` (old `/public/img/…` links intentionally map to `public/public/img/`) |
| Atom, sitemap | `src/pages/atom.xml.ts`, `src/pages/sitemap.xml.ts` |

To add a post, copy a published Markdown file into `src/content/articles/`, give it a unique `route`, new `title`, `description`, ISO `date`, `tags` and `categories` arrays, then edit the body. Tags, archive, pagination (five per page), Atom, and sitemap update at build time. Project pages use the same schema but **omit** tags and categories. Put unpublished material in `drafts/`, never in `src/content/`.

The source contains four public blog posts, eight project pages (including earlier editions and coursework), the home page, colophon and four blog indexes. The old sitemap’s case-sensitive and underscore URLs are retained; the production build also provides `.html` aliases and a repair for the stale `system_project_old` link. The existing Disqus shortname and legacy thread identity are preserved, but comments load only after a reader asks. Only the click-to-load code and the keyboard/outside-click enhancement to the native menu run in the browser. Legacy photos and both downloads are unchanged; the homepage uses a separate optimized WebP of the original campus photograph.

### Local-only material

`legacy-source/` is the complete pre-migration folder copy (minus Git history). `drafts/` holds the original draft and four explicitly unpublished template posts. **Neither folder is part of the site or intended future public repository.** They are excluded by `.gitignore`; do not force-add them or upload this whole directory as an unfiltered archive. The original sibling Jekyll checkout is also unchanged.

## Publishing later as a new GitHub repository

1. Review the site locally first. Initialize a **new** repository in this folder (`git init -b main`). Inspect `git status --ignored`, add only the intended source files, and check `git diff --cached --stat`. Do not use the old repository as a remote.
2. Create an **empty new repository** under your own account and push the new history there when ready. The included workflow does **not** deploy on push.
3. **Before** running a deployment, decide whether it is a test project or the new production home. This configuration assumes a **domain-root deployment** (`https://www.yizehu.com/`) and uses root-relative assets/links. A default project URL such as `https://foxal.github.io/NEW-REPO/` is not a drop-in preview: use the local preview or an independent test domain instead.
4. At cutover, explicitly move the custom-domain assignment from the previous GitHub Pages repo to the new one, verify the domain there, preserve/verify DNS and enable HTTPS. The new repo’s **Settings → Pages → Source** should be **GitHub Actions**. `public/CNAME` is retained, but this file alone does not move or claim the domain for an Actions deployment.
5. Run **Actions → Deploy reviewed site to GitHub Pages → Run workflow** on the reviewed branch. The workflow builds and validates first, then deploys only `dist/`. Check the home page, an old article URL, the Atom feed and the two downloads over HTTPS. Keep the old repo until after checks. Rollback: restore the old Pages repository’s domain assignment and deployment. No cutover, publication, or DNS change was made during this migration.

See [Astro’s GitHub Pages guide](https://docs.astro.build/en/guides/deploy/github/) and [GitHub’s custom-domain guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site). HTML/CSS and static assets use the original software-license credits; the colophon describes the author’s licensing of articles. Do not assume third-party images share that license.

## Maintenance

Astro is pinned in `package.json` and `package-lock.json`. To upgrade, review the release notes, update the lockfile, then rebuild and run the checks. At migration time npm audit reported indirect advisories in the SVG optimization toolchain (three moderate, two high counting dependency chains). This is a static site with trusted source assets, not a public upload/optimization service. There was no compatible automatic fix offered; do not run `npm audit fix --force` blindly. Recheck for patched releases as part of routine dependency updates.
