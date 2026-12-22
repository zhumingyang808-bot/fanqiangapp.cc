import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '@data/site';

export async function GET(context: APIContext) {
  const [knowledge, guides, comparisons, troubleshooting, migrations, dedicated, topics] = await Promise.all([
    getCollection('knowledge'),
    getCollection('guides'),
    getCollection('comparisons'),
    getCollection('troubleshooting'),
    getCollection('migrations'),
    getCollection('dedicated'),
    getCollection('topics'),
  ]);

  const topicLinkMap: Record<string, string> = {
    fanqiang: '/fanqiang/',
    tizi: '/tizi/',
    'tizi-2027': '/tizi/2027/',
    beginner: '/guides/beginner/',
    science: '/science/',
    vpn: '/vpn/',
  };

  const items = [
    ...topics.map((e) => ({
      title: e.data.h1,
      description: e.data.description,
      link: topicLinkMap[e.id] || `/${e.id}/`,
      pubDate: new Date(e.data.updatedAt),
    })),
    ...dedicated.map((e) => ({
      title: e.data.h1,
      description: e.data.description,
      link: `/dedicated-clients/${e.id}/`,
      pubDate: new Date(e.data.updatedAt),
    })),
    ...knowledge.map((e) => ({
      title: e.data.h1,
      description: e.data.description,
      link: `/knowledge/${e.id}/`,
      pubDate: new Date(e.data.updatedAt),
    })),
    ...guides.map((e) => ({
      title: e.data.h1,
      description: e.data.description,
      link: `/guides/${e.id}/`,
      pubDate: new Date(e.data.updatedAt),
    })),
    ...comparisons.map((e) => ({
      title: e.data.h1,
      description: e.data.description,
      link: `/compare/${e.id}/`,
      pubDate: new Date(e.data.updatedAt),
    })),
    ...troubleshooting.map((e) => ({
      title: e.data.h1,
      description: e.data.description,
      link: `/fix/${e.id}/`,
      pubDate: new Date(e.data.updatedAt),
    })),
    ...migrations.map((e) => ({
      title: e.data.h1,
      description: e.data.description,
      link: `/move/${e.id}/`,
      pubDate: new Date(e.data.updatedAt),
    })),
  ];

  return rss({
    title: `${SITE.name}｜全站内容更新`,
    description: SITE.defaultDescription,
    site: context.site || SITE.url,
    items,
    customData: '<language>zh-cn</language>',
  });
}
