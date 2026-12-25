# Kitsuneippiki · 狐一匹

Yize Hu’s academic website. This is the **independent Astro edition**, prepared from `foxal/foxal.github.io` at `df57a86`. Its independent repository is [foxal/yizehu-website-astro](https://github.com/foxal/yizehu-website-astro). The existing Jekyll site remains live at the root domain.

## Run on Radxa

Use Node 24 LTS and npm. Run these commands **inside this folder**:

```sh
npm ci
npm run dev
```

Open the loopback address printed by Astro (usually `http://127.0.0.1:4321/yizehu-website-astro/`) **on Radxa**. To view it from another computer without exposing the dev server, use your normal private SSH connection with local port forwarding (for example, `ssh -L 4321:127.0.0.1:4321 radxa` if that is your SSH alias).

To verify the exact static site before publishing:

```sh
npm run build
npm run check:site
npm run preview
```

Open the URL printed by the preview command. Astro 7 may start preview in the background; use `npx astro preview status` and `npx astro preview stop` when finished. Only `dist/` is deployable. The site needs no application server, database, external fonts, or client framework.

The default build is the **project preview**, with base path `/yizehu-website-astro/`. Both local development and the manual deployment default to that mode. To test the future domain-root build explicitly instead:

```sh
SITE_MODE=production npm run build
SITE_MODE=production npm run check:site
SITE_MODE=production npm run preview
```

Always stop a previous preview server before switching modes.

## Edit the site

| What to edit                                       | Location                                                                        |
| -------------------------------------------------- | ------------------------------------------------------------------------------- |
| Home page, profile, education, research list       | `src/pages/index.astro`                                                         |
| Article/project text, dates, titles and permalinks | `src/content/articles/`, `src/content/projects/` (Markdown)                     |
| Masthead, navigation, footer and page metadata     | `src/layouts/Site.astro`                                                        |
| Global typography, responsive design and colors    | `src/styles/site.css`                                                           |
| Article/project presentation                       | `src/pages/[...path].astro`                                                     |
| Blog index, archive, tags, categories              | `src/components/Blog.astro`                                                     |
| Colophon and licensing text                        | `src/pages/about.astro`, `LICENSE.md`                                           |
| Images, icons, original survey PDF/DOCX            | `public/` (old `/public/img/…` links intentionally map to `public/public/img/`) |
| Atom, sitemap                                      | `src/pages/atom.xml.ts`, `src/pages/sitemap.xml.ts`                             |

To add a post, copy a published Markdown file into `src/content/articles/`, give it a unique root-relative `route` (do not include the preview base path), new `title`, `description`, ISO `date`, `tags` and `categories` arrays, then edit the body. Tags, archive, pagination (five per page), Atom, and sitemap update at build time. Project pages use the same schema but **omit** tags and categories. Put unpublished material in `drafts/`, never in `src/content/`.

The source contains four public blog posts, eight project pages (including earlier editions and coursework), the home page, colophon and four blog indexes. The old sitemap’s case-sensitive and underscore URLs are retained; the production build also provides `.html` aliases and a repair for the stale `system_project_old` link. The existing Disqus shortname and legacy thread identity are preserved in production, but comments load only after a reader asks. Comments are disabled in the project preview to avoid modifying live threads. Only the click-to-load code and the keyboard/outside-click enhancement to the native menu run in the browser. Legacy photos and both downloads are unchanged; the homepage uses a separate optimized WebP of the original campus photograph.

### Local-only material

`legacy-source/` is the complete pre-migration folder copy (minus Git history). `drafts/` holds the original draft and four explicitly unpublished template posts. **Neither folder is part of the site or intended future public repository.** They are excluded by `.gitignore`; do not force-add them or upload this whole directory as an unfiltered archive. The original sibling Jekyll checkout is also unchanged.

## Deploying updates and later cutover

**Current preview:** [www.yizehu.com/yizehu-website-astro/](https://www.yizehu.com/yizehu-website-astro/). GitHub routes project Pages sites under the user site's custom domain while that original site remains active. The new repository has no custom-domain assignment of its own.

1. Review local changes, check `git status` and commit only the new Astro source. The included GitHub Actions workflow does **not** deploy on push.
2. To refresh the preview, open **Actions → Deploy reviewed site to GitHub Pages → Run workflow** and select `preview` (default). The workflow builds and checks all internal links under the project base path, excludes the CNAME, and sets `noindex` on preview HTML pages. This is a public test URL, not a private or authenticated site. The preview is not advertised via its robots.txt; preview HTML is crawlable so bots can read noindex.
3. Preview links work independently of the original home page: use logical paths in Markdown and frontmatter, and the `url()` helper from `src/lib/paths.ts` for root-relative URLs in Astro templates. The Markdown HTML transformer rewrites only real navigation and image attributes (not literal code examples). Astro itself prefixes generated bundled assets. Production mode retains the original domain-root URLs.
4. **Only at intentional cutover**, explicitly move the custom-domain assignment from the previous GitHub Pages repo to the new one, verify the domain there, preserve/verify DNS and enable HTTPS. The new repo's **Settings → Pages → Source** should be **GitHub Actions**. Run the workflow with `production` selected. This creates root URLs, restores the CNAME and removes preview noindex. `public/CNAME` is retained but does not itself move or claim the domain for an Actions deployment.
5. Verify the home page, old article URLs, Atom feed, and both downloads over HTTPS. Keep the old repository until after checks; rollback by restoring the old Pages domain assignment and deployment. Do not deploy `production` while the old Jekyll site is still the intended live homepage.

See [Astro’s GitHub Pages guide](https://docs.astro.build/en/guides/deploy/github/) and [GitHub’s custom-domain guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site). HTML/CSS and static assets use the original software-license credits; the colophon describes the author’s licensing of articles. Do not assume third-party images share that license.

## Maintenance

Astro is pinned in `package.json` and `package-lock.json`. To upgrade, review the release notes, update the lockfile, then rebuild and run the checks. At migration time npm audit reported indirect advisories in the SVG optimization toolchain (three moderate, two high counting dependency chains). This is a static site with trusted source assets, not a public upload/optimization service. There was no compatible automatic fix offered; do not run `npm audit fix --force` blindly. Recheck for patched releases as part of routine dependency updates.
