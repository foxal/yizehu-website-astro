# Kitsuneippiki · 狐一匹

Yize Hu’s academic website. This is the **independent Astro edition**, prepared from `foxal/foxal.github.io` at `df57a86`. Its independent repository is [foxal/yizehu-website-astro](https://github.com/foxal/yizehu-website-astro). The Astro edition is live at [www.yizehu.com](https://www.yizehu.com/). The original Jekyll edition remains available at [foxal.github.io](https://foxal.github.io/).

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

The default local build is the **project preview**, with base path `/yizehu-website-astro/` and live comments disabled. The GitHub Actions deployment always uses production mode. To test the domain-root build explicitly:

```sh
SITE_MODE=production npm run build
SITE_MODE=production npm run check:site
SITE_MODE=production npm run preview
```

Always stop a previous preview server before switching modes.

## Edit the site

This edition is a faithful framework migration. The original site’s stylesheet, layout, header, right-hand sidebar, three full-screen homepage sections, fonts, article templates, galleries, tags, archive and published text are retained. The colophon preserves its historic wording and documents the December 25, 2026 Astro migration. Only the underlying static site generator has changed.

| What to edit                                           | Location                                                                                                                                       |
| ------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Home and profile                                       | `src/content/fidelity/home.html`                                                                                                               |
| Existing article/project text                          | `src/content/fidelity/*.html` (editable HTML article fragments; names mirror URLs)                                                             |
| Existing article/project date, route, tags, categories | YAML frontmatter in `src/content/articles/`, `src/content/projects/`                                                                           |
| Existing blog excerpts                                 | Matching `src/content/fidelity/*__excerpt.html`                                                                                                |
| Masthead, sidebar, page metadata                       | `src/layouts/Site.astro`                                                                                                                       |
| Original site's compiled CSS                           | `src/styles/legacy.css` (the endpoint emits this unchanged in production, only adding the preview base to its background-image URL in preview) |
| Page/post templates                                    | `src/pages/[...path].astro`, `src/components/PostTerms.astro`                                                                                  |
| Blog index, archive, tags, categories                  | `src/components/Blog.astro`                                                                                                                    |
| Colophon                                               | `src/content/fidelity/about.html`                                                                                                              |
| Images, icons, original survey PDF/DOCX                | `public/` (old `/public/img/…` links map to `public/public/img/`)                                                                              |
| Atom, sitemap                                          | `src/pages/atom.xml.ts`, `src/pages/sitemap.xml.ts`                                                                                            |

For exact migration fidelity, original public article fragments are stored as editable HTML rather than rendered again by a different Markdown engine: this preserves the original typography, Kramdown footnotes, headings/anchors, gallery markup, smart punctuation and code highlighting. The original public Markdown prose remains alongside metadata in `src/content/articles/` and `src/content/projects/` as an authoring reference. When revising an existing entry, edit the matching HTML fragment (and matching excerpt if applicable); metadata comes from frontmatter. To switch an entry to Astro's own Markdown render, remove its matching HTML fragment and edit the Markdown body instead. The original site's styling remains in place either way.

To add a post, create a Markdown file in `src/content/articles/` with a unique root-relative `route`, `title`, `description`, ISO `date`, `tags` and `categories` arrays, and the body. No HTML fragment is required for new posts. The original blog indexes, pagination (five per page), related posts, Atom and sitemap regenerate automatically. Optional HTML fragments let you control exact rendering and excerpts. Project pages use the same schema but omit tags and categories. Put unpublished material in `drafts/`, never in `src/content/`.

Original route casing and underscores are retained; production also provides .html aliases and an alias repairing the pre-existing system_project_old broken link. The legacy Disqus integration is preserved in production, but comments and counters are disabled in preview so the test site does not modify live threads. Original photographs, icons and downloads remain byte-identical.

### Local-only material

`legacy-source/` is the complete pre-migration folder copy (minus Git history). `drafts/` holds the original draft and four explicitly unpublished template posts. **Neither folder is part of the site or intended future public repository.** They are excluded by `.gitignore`; do not force-add them or upload this whole directory as an unfiltered archive. The original sibling Jekyll checkout is retained separately; its remote Pages custom domain was removed for the cutover.

## Deploying updates

**Live site:** [www.yizehu.com](https://www.yizehu.com/) (the apex yizehu.com redirects here). The custom domain is assigned to this repository, whose Pages source is **GitHub Actions**. The separate legacy Jekyll site remains at [foxal.github.io](https://foxal.github.io/).

1. Review local changes, build and check the site, then commit only Astro source and push to `main`. A push to `main` triggers the production deployment automatically.
2. To republish manually, open **Actions → Deploy site to GitHub Pages → Run workflow** on main. The workflow builds in production mode, checks internal links, and deploys root URLs to the live site. Local preview mode is not published to this domain.
3. Use logical paths in content and metadata, and the `url()` helper in `src/lib/paths.ts` for root-relative URLs in Astro templates. The Markdown HTML transformer rewrites real navigation and image attributes, not code examples.
4. After deployment, verify the home page, historical article URLs, Atom feed, and downloads over HTTPS. For rollback, remove the custom domain from this repository and restore it on the original Jekyll Pages repository.

See [Astro’s GitHub Pages guide](https://docs.astro.build/en/guides/deploy/github/) and [GitHub’s custom-domain guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site). HTML/CSS and static assets use the original software-license credits; the colophon describes the author’s licensing of articles. Do not assume third-party images share that license.

## Maintenance

Astro is pinned in `package.json` and `package-lock.json`. To upgrade, review the release notes, update the lockfile, then rebuild and run the checks. At migration time npm audit reported indirect advisories in the SVG optimization toolchain (three moderate, two high counting dependency chains). This is a static site with trusted source assets, not a public upload/optimization service. There was no compatible automatic fix offered; do not run `npm audit fix --force` blindly. Recheck for patched releases as part of routine dependency updates.
