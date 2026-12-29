import { SITE } from '@/config/site';
import { getPublishedPosts, getPublishedWork } from '@/lib/content';

// llms.txt (llmstxt.org): a plain summary of who this is, with links, for AI tools.
export async function GET() {
  const work = await getPublishedWork();
  const posts = (await getPublishedPosts()).filter((p) => p.data.date);
  const lines = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.description}`,
    '',
    `- Role: ${SITE.experience[0].role}, ${SITE.experience[0].org}`,
    `- Location: ${SITE.location}`,
    `- Stack: ${SITE.stack.join(', ')}`,
    `- Contact: ${SITE.email}`,
    '',
    '## Experience',
    '',
    ...SITE.experience.map((e) => `- ${e.role}, ${e.org} (${e.period})`),
    '',
    '## Work',
    '',
    ...work.map((w) => `- [${w.data.title}](${SITE.url}/work/${w.id}): ${w.data.summary}`),
    '',
    '## Writing',
    '',
    ...posts.map((p) => `- [${p.data.title}](${SITE.url}/writing/${p.id}): ${p.data.description}`),
    '',
    '## Elsewhere',
    '',
    `- [GitHub](${SITE.github})`,
    `- [LinkedIn](${SITE.linkedin})`,
    `- [akishor.os](${SITE.os}/)`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
