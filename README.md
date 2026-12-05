# evanlau1798.com

Personal website for Evan Lau (`@Evanlau1798`), built with Astro and TypeScript as a static site deployed to GitHub Pages.

## Structure

- `src/data/profile.ts` — Single source of truth for bilingual (`en`, `zh-TW`) copy, personal notes (`ABOUT_NOTES`), selected projects (`PROJECTS`), merged upstream contributions (`CONTRIBUTIONS`), and stack lists.
- `src/components/HeroStage.astro` & `src/components/ShowcaseChapters.astro` — Portrait hero, desk status note, two-column about section, interactive project index, and polarity-inverted upstream list.
- `src/pages/index.astro` & `src/pages/zh-TW/index.astro` — Static English and Traditional Chinese entry pages.
- `src/pages/llms.txt.ts` & `src/pages/index.md.ts` — Pure-ASCII agent-readable and Markdown endpoints generated from `src/data/profile.ts`.
- `.github/workflows/deploy.yml` — Static build and GitHub Pages deployment workflow (configure custom domain `evanlau1798.com` in GitHub Settings > Pages).

## Development

```powershell
npm ci
npm run dev
npm run build
npm run preview
```
