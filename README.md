# sparknju.github.io

[![Deploy to GitHub Pages](https://github.com/SparkNJU/sparknju.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/SparkNJU/sparknju.github.io/actions/workflows/deploy.yml)

Spark Zhang’s personal site for selected projects, research interests, technical writing, and future interactive experiments.

Live site: **[sparknju.github.io](https://sparknju.github.io)**

## Tech stack

- [Astro 7](https://astro.build) with fully static output
- Strict TypeScript and Astro content collections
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

Astro serves the development site at `http://localhost:4321`.

### Available commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run check` | Check Astro and TypeScript diagnostics |
| `npm run build` | Generate the static site in `dist/` |
| `npm run check:all` | Run diagnostics and a production build |
| `npm run preview` | Preview the production build locally |

Run `npm run check:all` before every commit.

## Project structure

```text
/
├── .github/workflows/deploy.yml  # Check, build, and deploy to Pages
├── public/                       # Static assets served from the root
├── src/
│   ├── content/
│   │   ├── blog/                 # Blog entries in Markdown or MDX
│   │   └── projects/             # Project entries in Markdown or MDX
│   ├── layouts/BaseLayout.astro  # Shared document, navigation, and footer
│   ├── pages/index.astro         # Personal homepage
│   ├── styles/global.css         # Design tokens and global styles
│   ├── content.config.ts         # Typed content schemas
│   └── site.config.ts            # Site metadata and navigation
├── astro.config.mjs
└── tsconfig.json
```

## Content authoring

Content schemas live in `src/content.config.ts`. They validate titles, descriptions, dates, tags, links, and publication metadata at build time.

### Blog entry

Add a Markdown file under `src/content/blog/`:

```md
---
title: 'Post title'
description: 'A concise summary.'
publishedAt: 2026-12-14
tags: ['Agents']
lang: 'en'
draft: true
---

Write the article here.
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
3. Add Chinese/English content switching.
4. Add online demos for selected toy projects.
5. Add a sitemap, social preview images, and performance checks.
