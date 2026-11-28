import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE } from '@/config/site';
import { getPublishedPosts } from '@/lib/content';

export async function GET(context: APIContext) {
  const posts = (await getPublishedPosts()).filter((p) => p.data.date);
  return rss({
    title: `${SITE.name} — Writing`,
    description: SITE.tagline,
    site: context.site!,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.date,
      link: `/writing/${p.id}`,
    })),
  });
}
