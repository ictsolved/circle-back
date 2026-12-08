import type { APIRoute } from 'astro';
import { cast } from '../lib/cast.ts';
import { questions } from '../lib/faq.ts';
import { followLinks, pages, siteName, tagline } from '../lib/site.ts';

export const GET: APIRoute = ({ site }) => {
  const lines = [
    `# ${siteName}`,
    '',
    `> ${tagline}`,
    '',
    '## Pages',
    ...pages.map((page) => `- [${page.name}](${new URL(page.path, site).href})`),
    '',
    '## Characters',
    ...cast.map((member) => `- ${member.name}, ${member.age}, ${member.job}: ${member.intro}`),
    '',
    '## Questions',
    ...questions.flatMap(({ question, answer }) => [`### ${question}`, answer, '']),
    '## Watch and follow',
    ...followLinks.map((link) => `- [${link.name}](${link.url})`),
    '',
  ];
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
