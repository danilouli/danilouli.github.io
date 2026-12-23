# danilouli.github.io

Personal website of Daniel Saadia — bilingual (EN / FR), built with Nuxt 4 SSG, `@nuxtjs/i18n`, and `@nuxt/content`.

## Local development

```bash
npm install
npm run dev
```

## Static build

```bash
npm run generate
```

Generates static routes under `/en/` and `/fr/`, plus a lightweight root `/` page that detects browser language (`localStorage` preference first, then `navigator.languages`, defaulting to `/en/` for crawlers and no-JS).

## Adding a post

Create a Markdown file in `content/en/posts/<slug>.md` and/or `content/fr/posts/<slug>.md`:

```md
---
title: My post title
description: Short one-line summary.
date: 2026-12-23
draft: false
tags: [typescript]
alsoOn:
  - label: X
    url: https://x.com/ddyods/status/...
---

Post content here...
```

The `Posts` nav link and homepage section appear automatically once at least one non-draft post exists in that locale.
