import type { APIRoute } from 'astro';
import {
  ABOUT_NOTES,
  CONTRIBUTIONS,
  PRIMARY_STACK,
  PROJECTS,
  SITE,
  UI_COPY,
  UPSTREAM_STACK,
} from '../data/profile';

export const GET: APIRoute = () => {
  const lines: string[] = [
    `# ${SITE.name} (${SITE.handle})`,
    '',
    `> ${UI_COPY.en.hero.bio}`,
    '',
    `- Website: ${SITE.url}`,
    `- Traditional Chinese: ${SITE.url}/zh-TW/`,
    `- Markdown Profile: ${SITE.url}/index.md`,
    `- GitHub: ${SITE.githubUrl}`,
    `- X: ${SITE.xUrl}`,
    `- Location: ${SITE.location.en}`,
    '',
    `## Now (${SITE.updatedMonth.en})`,
    '',
    UI_COPY.en.now.text,
    '',
    '## About',
    '',
    ...ABOUT_NOTES.map((n) => `- ${n.label.en}: ${n.body.en}`),
    '',
    "## Things I've Built",
    '',
    ...PROJECTS.map((p) => {
      const extra = [
        p.upstream ? `Fork of ${p.upstream}` : 'Personal project',
        p.siteUrl ? `Docs: ${p.siteUrl}` : null,
      ]
        .filter(Boolean)
        .join(' | ');
      return `- [${p.name}](${p.repoUrl}) - ${p.story.en} (${extra})`;
    }),
    '',
    '## Upstream Patches (Merged)',
    '',
    ...CONTRIBUTIONS.map(
      (c) => `- [${c.repo}#${c.prNumber}](${c.url}) (${c.language}, ${c.status}): ${c.summary.en}`,
    ),
    '',
    '## Languages',
    '',
    `- Main: ${PRIMARY_STACK.join(', ')}`,
    `- Upstream contributions: ${UPSTREAM_STACK.join(', ')}`,
    '',
  ];

  const body = lines.join('\n').replaceAll(' — ', ' - ').replaceAll('—', ' - ');
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
