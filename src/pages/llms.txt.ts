import type { APIRoute } from 'astro';
import {
  CONTRIBUTIONS,
  CORE_STACK,
  NOW_ITEMS,
  PIPELINE_STEPS,
  PROJECTS,
  SITE,
  UI_COPY,
} from '../data/profile';

export const GET: APIRoute = () => {
  const lines: string[] = [
    `# ${SITE.name} (${SITE.handle})`,
    '',
    `> ${UI_COPY.en.heroLead}`,
    '',
    `- Website: ${SITE.url}`,
    `- Traditional Chinese: ${SITE.url}/zh-TW/`,
    `- Markdown Profile: ${SITE.url}/index.md`,
    `- GitHub: ${SITE.githubUrl}`,
    `- X: ${SITE.xUrl}`,
    `- Location: ${SITE.location.en}`,
    '',
    '## Identity & Mindset',
    '',
    UI_COPY.en.mindset.summary,
    '',
    ...PIPELINE_STEPS.map((s) => `- ${s.num} ${s.title.en}: ${s.caption.en}`),
    '',
    '## Selected Projects (Proof Points)',
    '',
    ...PROJECTS.map((p) => {
      const extra = [
        p.upstream ? `Fork of ${p.upstream}` : 'Original',
        p.siteUrl ? `Docs: ${p.siteUrl}` : null,
      ]
        .filter(Boolean)
        .join(' | ');
      return `- [${p.name}](${p.repoUrl}) - ${p.oneLiner.en} (${extra})`;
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
