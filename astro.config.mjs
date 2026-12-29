// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';

// Sitemap last-changed dates: each post's frontmatter date; the home page, which lists the posts, gets the newest.
// Work pages carry no date, so they get none.
const postDates = Object.fromEntries(
  readdirSync('./src/content/writing').flatMap((file) => {
    const fm = readFileSync(`./src/content/writing/${file}`, 'utf8').split('---')[1] ?? '';
    const date = fm.match(/^date:\s*(\S+)/m)?.[1];
    return date && !/^draft:\s*true/m.test(fm) ? [[`/writing/${file.replace(/\.mdx?$/, '')}`, new Date(date)]] : [];
  }),
);
const newestPost = Object.values(postDates).sort((a, b) => b.getTime() - a.getTime())[0];

export default defineConfig({
  site: 'https://akishor.com',
  trailingSlash: 'never',
  build: {
    format: 'file', // /work/dns-lens.html → served as /work/dns-lens
    inlineStylesheets: 'always', // CSS is tiny; inline it to save a request
  },
  integrations: [
    mdx(),
    sitemap({
      serialize(item) {
        const path = new URL(item.url).pathname;
        const lastmod = path === '/' ? newestPost : postDates[path];
        return lastmod ? { ...item, lastmod: lastmod.toISOString() } : item;
      },
    }),
  ],
  markdown: {
    shikiConfig: { theme: 'github-dark-default', wrap: false },
  },
});
