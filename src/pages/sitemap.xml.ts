import type { APIRoute } from 'astro';
import { PAGES, abs, iso } from '../lib/site';
import { getArticles, pathOf } from '../lib/articles';
import { PROVIDERS, hasDetail } from '../lib/providers';

/** 只收录可索引、canonical 指向自身的页面；lastmod 取正文实质修改日期 */
export const GET: APIRoute = async () => {
  const urls = [
    ...PAGES.filter((p) => !p.noindex).map((p) => ({ loc: p.path, lastmod: p.updated })),
    ...(await getArticles()).map((a) => ({ loc: pathOf(a), lastmod: iso(a.data.updatedAt) })),
    ...PROVIDERS.filter(hasDetail).map((p) => ({ loc: `/providers/${p.slug}/`, lastmod: p.compatibility.testDate ?? p.planCheckedAt! })),
  ];
  const body = urls.map((u) => `  <url><loc>${abs(u.loc)}</loc><lastmod>${u.lastmod}</lastmod></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
