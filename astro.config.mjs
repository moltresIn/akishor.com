// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://akishor.com',
  trailingSlash: 'never',
  build: {
    format: 'file', // /work/dns-lens.html → served as /work/dns-lens
    inlineStylesheets: 'always', // CSS is tiny; inline it to save a request
  },
  integrations: [mdx(), sitemap()],
  markdown: {
    shikiConfig: { theme: 'github-dark-default', wrap: false },
  },
});
