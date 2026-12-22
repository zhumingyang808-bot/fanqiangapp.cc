import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const outDir = process.env.ASTRO_OUT_DIR || './dist';

export default defineConfig({
  site: 'https://fanqiangapp.cc',
  outDir,
  trailingSlash: 'always',
  compressHTML: true,
  build: {
    format: 'directory',
  },
  integrations: [
    sitemap({
      filter: (page) => {
        const excluded = ['/search/', '/404/', '/404.html'];
        return !excluded.some((path) => page.endsWith(path));
      },
      changefreq: 'weekly',
      priority: 0.7,
    }),
  ],
});
