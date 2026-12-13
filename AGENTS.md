# spinsirr.github.io

This repository contains Spencer Zhao’s personal site and field journal.

## Stack

- Astro with TypeScript, Markdown, and MDX
- Bun for packages and local commands
- GitHub Pages for hosting

## Commands

- Install dependencies with `bun install --frozen-lockfile`.
- Start the development server with `bun run dev`.
- Check types with `bun run check`.
- Build the site and search index with `bun run build`.
- Preview the build with `bun run preview`.

## Layout

- `src/pages/` contains routes and feeds.
- `src/content/blog/` contains articles.
- `src/layouts/` and `src/components/` contain page templates and shared components.
- `src/consts.ts` contains profile and project data.
- `PUBLISHING.md` describes how to publish articles.
