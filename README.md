# evanlau1798.com

Personal profile website for Evan Lau (`@Evanlau1798`), built with Astro and TypeScript as a pure static site deployed to GitHub Pages.

## Structure

- `src/data/profile.ts` — Single source of truth for bilingual (`en`, `zh-TW`) profile content, principles, domains, selected projects, merged upstream contributions, and `Now` items.
- `src/pages/index.astro` & `src/pages/zh-TW/index.astro` — Static English and Traditional Chinese profile pages.
- `src/pages/llms.txt.ts` & `src/pages/index.md.ts` — Build-time agent-readable and Markdown representations generated directly from `src/data/profile.ts`.
- `.github/workflows/deploy.yml` — Static build and GitHub Pages deployment workflow.

## Development

```powershell
npm ci
npm run dev
npm run build
npm run preview
```
