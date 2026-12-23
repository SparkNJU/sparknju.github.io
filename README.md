# sparknju.github.io

[![Deploy to GitHub Pages](https://github.com/SparkNJU/sparknju.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/SparkNJU/sparknju.github.io/actions/workflows/deploy.yml)

Spark Zhang’s personal site for selected projects, research interests, technical writing, and future interactive experiments.

Live site: **[sparknju.github.io](https://sparknju.github.io)** (简体中文) · **[English](https://sparknju.github.io/en/)**

Interactive demo: **[粤读 · 跟粤语主播学标准广东话](https://sparknju.github.io/yuedu/)** — a self-contained Cantonese learning site served from `public/yuedu/index.html`.

## Tech stack

- [Astro 7](https://astro.build) with fully static output
- Chinese-first bilingual pages, with English available under `/en/`
- Strict TypeScript and language-aware Astro content collections
- Markdown/MDX-ready blog and project content
- Responsive CSS using the same purple visual identity as the [GitHub Profile](https://github.com/SparkNJU)
- GitHub Actions deployment to GitHub Pages

The project was initialized from the official [Astro minimal template](https://github.com/withastro/astro/tree/examples/minimal).

## Local development

Use Node.js 24 (see `.nvmrc`) and npm:

```sh
nvm use
npm ci
npm run dev
```

Astro serves the development site at `http://localhost:4321`. The Chinese homepage is at `/`, and the English homepage is at `/en/`.

### Available commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run check` | Check Astro and TypeScript diagnostics |
| `npm run build` | Generate the static site in `dist/` |
| `npm run check:i18n` | Validate built language routes, switches, and SEO links |
| `npm run check:all` | Run diagnostics, a production build, and i18n regression checks |
| `npm run preview` | Preview the production build locally |

Run `npm run check:all` before every commit.

## Project structure

```text
/
├── .github/workflows/deploy.yml    # Check, build, and deploy to Pages
├── public/                         # Static assets served from the root
├── scripts/check-i18n.mjs          # Bilingual output regression checks
├── src/
│   ├── components/HomePage.astro   # Shared homepage component
│   ├── content/
│   │   ├── blog/                   # Blog entries in Markdown or MDX
│   │   └── projects/               # Project entries in Markdown or MDX
│   ├── i18n/
│   │   ├── config.ts               # Locales and localized URL helpers
│   │   └── translations.ts         # Chinese and English page copy
│   ├── layouts/BaseLayout.astro    # Localized metadata, navigation, and footer
│   ├── pages/
│   │   ├── index.astro             # Default Chinese homepage
│   │   └── en/index.astro          # English homepage
│   ├── styles/global.css           # Design tokens and global styles
│   ├── content.config.ts           # Typed, language-aware content schemas
│   └── site.config.ts              # Shared site and author metadata
├── astro.config.mjs
└── tsconfig.json
```

## Internationalization

Simplified Chinese (`zh-CN`) is the default language and lives at the root path. English lives under `/en/`. The shared `HomePage.astro` component renders both versions from `src/i18n/translations.ts`, so structural changes only need to be made once.

`BaseLayout.astro` localizes the document language, navigation, footer, page metadata, and Open Graph locale. It also generates canonical URLs, reciprocal `hreflang` links, and an `x-default` link pointing to the Chinese page.

When adding another bilingual route:

1. Reuse one component for the shared structure.
2. Add both language versions of its copy to `translations.ts`.
3. Create the default Chinese route and its `/en/` counterpart.
4. Use `localizePath()` from `src/i18n/config.ts` for language-switch URLs.
5. Extend `scripts/check-i18n.mjs` with the new route.

## Content authoring

Content schemas live in `src/content.config.ts`. They validate titles, descriptions, dates, languages, tags, links, and publication metadata at build time.

Both collections accept `lang: 'zh-CN'` and `lang: 'en'`; omitted language fields default to `zh-CN`. For paired translations, use matching filenames with explicit language suffixes, such as `agent-memory.zh-CN.md` and `agent-memory.en.md`.

### Blog entry

Add a Markdown file under `src/content/blog/`:

```md
---
title: '文章标题'
description: '简要说明文章内容。'
publishedAt: 2026-12-14
tags: ['Agents']
lang: 'zh-CN'
draft: true
---

在这里撰写正文。
```

Keep `draft: true` while writing. The included welcome entry is intentionally a draft. Blog list and detail routes will be implemented in the next content milestone.

### Project entry

Add a Markdown file under `src/content/projects/`:

```md
---
title: 'Project name'
description: 'What the project does and why it matters.'
publishedAt: 2026-12-14
technologies: ['TypeScript']
lang: 'en'
repositoryUrl: 'https://github.com/SparkNJU/example'
demoUrl: 'https://sparknju.github.io/example'
featured: true
order: 1
draft: false
---

Describe the design, implementation, and outcome.
```

`repositoryUrl` and `demoUrl` are optional, so private projects and work without online demos use the same schema.

## Deployment

The workflow in `.github/workflows/deploy.yml` runs on every push to `main` and on manual dispatch. It installs dependencies with `npm ci`, runs all checks, builds `dist/`, and publishes the result with the official Pages Actions.

In the GitHub repository, open **Settings → Pages → Build and deployment** and select **GitHub Actions** as the source. No separate `gh-pages` branch is required.

The repository name matches the account name, so this is a root user site and does not need an Astro `base` path. See the [Astro GitHub Pages deployment guide](https://docs.astro.build/en/guides/deploy/github/) for details.

## Next milestones

1. Add blog list/detail pages, draft filtering, and RSS.
2. Render project collection entries and add dedicated project pages.
3. Extend bilingual routing and language-aware filtering to blog and project pages.
4. Add online demos for selected toy projects.
5. Add a sitemap, social preview images, and performance checks.
