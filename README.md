<div align="center">

# Easy Starlight Doc Starter

**A production-capable Astro Starlight starter for Markdown-first documentation sites.**

[![Use this template](https://img.shields.io/badge/use%20this%20template-2EA44F?logo=github&logoColor=white)](https://github.com/FonijBuild/easy-starlight-doc-starter/generate)
[![License: MIT](https://img.shields.io/badge/license-MIT-yellow.svg)](LICENSE)
[![Live Demo](https://img.shields.io/badge/live%20demo-GitHub%20Pages-222222?logo=githubpages&logoColor=white)](https://fonijbuild.github.io/easy-starlight-doc-starter/)

![Astro](https://img.shields.io/badge/Astro-BC52EE?logo=astro&logoColor=white)
![Starlight](https://img.shields.io/badge/Starlight-5B45FF)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![pnpm](https://img.shields.io/badge/pnpm-F69220?logo=pnpm&logoColor=white)

[Contribute](https://github.com/FonijBuild/.github/blob/main/CONTRIBUTING.md) · [Discussions](https://github.com/orgs/FonijBuild/discussions) · [Issues](https://github.com/FonijBuild/easy-starlight-doc-starter/issues)

</div>

> “What do we build for, if not to lessen each other’s hardship?”

## Best for

✅ Developer and API documentation

✅ Product documentation and help centers

✅ Knowledge bases and team handbooks

**Not for:** CMS-driven publishing platforms, Interactive web applications and dashboards, Sites requiring a server-side runtime

## Features

- Markdown and MDX content
- Built-in search, responsive navigation, and syntax highlighting
- Customizable light and dark themes
- Internationalization with English, Persian (RTL), and other languages
- SEO metadata and sitemap generation
- Reusable Astro components and Starlight UI overrides
- Strict TypeScript and Biome formatting and linting
- Pre-commit hooks and GitHub Actions CI
- Static builds and GitHub Pages deployment
- Spec-driven AI agent guidelines (`AGENTS.md`)

## Quick start

**Using Fonij CLI (recommended):**

```bash
npx @fonijbuild/cli create my-doc
```

**Using GitHub CLI:**

```bash
gh repo create my-doc \
  --template FonijBuild/easy-starlight-doc-starter \
  --private --clone

cd my-doc
pnpm install
pnpm dev
```
