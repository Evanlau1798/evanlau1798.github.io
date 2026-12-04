import type { APIRoute } from 'astro';
import {
  CONTRIBUTIONS,
  CORE_STACK,
  DOMAINS,
  NOW_ITEMS,
  PRINCIPLES,
  PROJECTS,
  SITE,
  UI_COPY,
} from '../data/profile';

export const GET: APIRoute = () => {
  const lines: string[] = [
    `# ${SITE.name} (${SITE.handle})`,
    '',
    `> ${UI_COPY.en.tagline}`,
    '',
    `- Website: ${SITE.url}`,
    `- Traditional Chinese: ${SITE.url}/zh-TW/`,
    `- Markdown Profile: ${SITE.url}/index.md`,
    `- GitHub: ${SITE.githubUrl}`,
    `- X: ${SITE.xUrl}`,
    `- Location: ${SITE.location.en}`,
    '',
    '## About',
    '',
    ...UI_COPY.en.aboutParagraphs.flatMap((p) => [p, '']),
    '## How I Build',
    '',
    ...PRINCIPLES.map((p) => `- **${p.title.en}**: ${p.body.en}`),
    '',
    '## Domains & Curiosity',
    '',
    ...DOMAINS.map((d) => `- **${d.name.en}** (${d.tags.join(', ')}): ${d.thesis.en}`),
    '',
    '## Selected Projects (Snapshots in Practice)',
    '',
    ...PROJECTS.map((p) => {
      const extra = [
        p.upstream ? `Fork of ${p.upstream}` : 'Original',
        p.siteUrl ? `Docs: ${p.siteUrl}` : null,
      ]
        .filter(Boolean)
        .join(' | ');
      return `- [${p.name}](${p.repoUrl}) — ${p.oneLiner.en} (${extra})`;
    }),
    '',
    '## Merged Upstream Contributions',
    '',
    ...CONTRIBUTIONS.map(
      (c) => `- [${c.repo}#${c.prNumber}](${c.url}) (${c.language}, ${c.status}): ${c.summary.en}`,
    ),
    '',
    `## Current Focus (${SITE.updatedMonth.en})`,
    '',
    ...NOW_ITEMS.en.map((n) => `- ${n}`),
    '',
    '## Core Stack',
    '',
    CORE_STACK.join(', '),
    '',
  ];

  const body = lines.join('\n').replaceAll(' — ', ' - ').replaceAll('—', ' - ');
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
