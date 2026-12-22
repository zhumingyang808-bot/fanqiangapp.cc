import type { APIRoute } from 'astro';
import { SITE, isSiteIndexable } from '@data/site';

export const GET: APIRoute = () => {
  const indexable = isSiteIndexable();
  const body = indexable
    ? [
        'User-agent: *',
        'Allow: /',
        'Disallow: /search/',
        '',
        `Sitemap: ${SITE.url}/sitemap-index.xml`,
        '',
      ].join('\n')
    : [
        '# Preview / non-production environment',
        '# Pages serve meta noindex so crawlers can read noindex directives.',
        'User-agent: *',
        'Allow: /',
        '',
      ].join('\n');

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
