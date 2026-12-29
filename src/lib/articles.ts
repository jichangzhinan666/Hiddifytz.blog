import { getCollection, type CollectionEntry } from 'astro:content';
import { PAGES } from './site';

export type Article = CollectionEntry<'articles'>;
export const pathOf = (a: Article) => `/${a.id}/`;

/** 草稿不进入构建、列表、搜索与 sitemap */
export async function getArticles() {
  const all = await getCollection('articles', ({ data }) => !data.draft);
  return all.sort((a, b) => a.data.order - b.data.order);
}

/** 关联页面可以是文章，也可以是登记过的栏目页；写错路径会让构建失败 */
export const resolveRelated = (paths: string[], all: Article[], from: string) => paths.map((href) => {
  const art = all.find((x) => pathOf(x) === href);
  if (art) return { href, label: art.data.h1, desc: art.data.description };
  const p = PAGES.find((x) => x.path === href);
  if (!p) throw new Error(`${from} 的关联页面不存在：${href}`);
  return { href, label: p.h1, desc: p.description };
});
