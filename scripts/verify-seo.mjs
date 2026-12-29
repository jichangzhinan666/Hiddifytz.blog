import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
import { DIST, ORIGIN, distHas, pages, report } from './lib.mjs';

const errors = [];
const warnings = [];
const all = pages();
const seen = { title: new Map(), description: new Map(), h1: new Map() };
const indexable = [];
const BAD_TYPES = ['SoftwareApplication', 'MobileApplication', 'WebApplication', 'Product', 'Offer', 'AggregateOffer', 'Review', 'AggregateRating', 'HowTo'];
/** 出现时必须带齐的字段 */
const REQUIRED = {
  Organization: ['@id', 'name', 'url', 'logo'], WebSite: ['@id', 'name', 'url', 'inLanguage', 'publisher'], WebPage: ['name', 'description', 'url', 'dateModified', 'publisher'],
  BreadcrumbList: ['itemListElement'], FAQPage: ['mainEntity'], Article: ['headline', 'description', 'inLanguage', 'mainEntityOfPage', 'datePublished', 'dateModified', 'author', 'publisher'],
};
/** 不同页面必须出现的类型 */
const expected = (route, root) => ['Organization', route === '/' ? 'WebSite' : 'BreadcrumbList', ...(root.querySelector('meta[property="og:type"]')?.getAttribute('content') === 'article' ? ['Article'] : [])];
const URL_KEYS = ['url', 'item', 'image', 'logo', 'mainEntityOfPage', '@id'];
const squash = (s) => s.replace(/\s+/g, '');
let ldCount = 0;

const types = (node, out = []) => {
  if (Array.isArray(node)) node.forEach((n) => types(n, out));
  else if (node && typeof node === 'object') { if (node['@type']) out.push(node['@type']); Object.values(node).forEach((v) => types(v, out)); }
  return out.flat();
};
/** 逐层检查地址是否为本站绝对地址、日期是否为 YYYY-MM-DD */
const formats = (node, bad = []) => {
  if (Array.isArray(node)) node.forEach((n) => formats(n, bad));
  else if (node && typeof node === 'object') for (const [k, v] of Object.entries(node)) {
    if (URL_KEYS.includes(k) && typeof v === 'string' && !v.startsWith(`${ORIGIN}/`)) bad.push(`${k} 不是本站绝对地址：${v}`);
    else if (/^date/.test(k) && !/^\d{4}-\d\d-\d\d$/.test(v)) bad.push(`${k} 日期格式不对：${v}`);
    else formats(v, bad);
  }
  return bad;
};

for (const { route, root, html } of all) {
  const err = (m) => errors.push(`${route} ${m}`);
  const one = (sel, what) => { const l = root.querySelectorAll(sel); if (l.length !== 1) err(`${what} 数量为 ${l.length}`); return l[0]; };
  const title = one('title', 'title')?.text.trim() ?? '';
  const description = one('meta[name="description"]', 'description')?.getAttribute('content') ?? '';
  const h1 = one('h1', 'h1')?.text.trim() ?? '';
  const noindex = /noindex/.test(root.querySelector('meta[name="robots"]')?.getAttribute('content') ?? '');
  if (root.querySelector('html')?.getAttribute('lang') !== 'zh-CN') err('html lang 不是 zh-CN');
  if (root.querySelector('[hreflang]')) err('出现 hreflang');
  if (/Hiddify\s*官方(中文)?(站|网)/.test(title)) err('标题含冒充官方的表述');

  const canon = root.querySelectorAll('link[rel="canonical"]');
  if (noindex) { if (canon.length) err('noindex 页面不应有 canonical'); } else {
    indexable.push(route);
    if (canon.length !== 1 || canon[0].getAttribute('href') !== ORIGIN + route) err(`canonical 不正确：${canon.map((c) => c.getAttribute('href')).join()}`);
    for (const [k, v] of Object.entries({ title, description, h1 })) {
      if (seen[k].has(v)) err(`${k} 与 ${seen[k].get(v)} 重复`);
      seen[k].set(v, route);
    }
    if (description.length < 40 || description.length > 160) warnings.push(`${route} description 长度 ${description.length}`);
    if (title.length > 60) warnings.push(`${route} title 长度 ${title.length}`);
    if (root.querySelector('meta[property="og:url"]')?.getAttribute('content') !== ORIGIN + route) err('og:url 不正确');
    const og = root.querySelector('meta[property="og:image"]')?.getAttribute('content') ?? '';
    const path = og.replace(ORIGIN, '');
    if (!distHas(path)) err(`OG 图不存在：${path}`);
    else { const m = await sharp(join(DIST, path)).metadata(); if (m.width !== 1200 || m.height !== 630) err(`OG 图尺寸 ${m.width}×${m.height}`); }
  }

  // JSON-LD：可解析、无禁用类型、与可见内容一致
  const visible = squash(root.querySelector('main')?.text ?? '');
  for (const s of root.querySelectorAll('script')) {
    if (s.getAttribute('type') === 'application/ld+json') {
      ldCount++;
      try {
        const data = JSON.parse(s.rawText);
        const bad = types(data).filter((t) => BAD_TYPES.includes(t));
        if (bad.length) err(`JSON-LD 含不应使用的类型 ${bad.join()}`);
        const nodes = data['@graph'] ?? [data];
        for (const t of noindex && route === '/404.html' ? ['Organization'] : expected(route, root)) if (!nodes.some((n) => n['@type'] === t)) err(`JSON-LD 缺少 ${t}`);
        for (const m of formats(data['@graph'] ?? data)) err(`JSON-LD ${m}`);
        for (const n of nodes) {
          for (const k of REQUIRED[n['@type']] ?? []) if (!n[k] || (Array.isArray(n[k]) && !n[k].length)) err(`JSON-LD ${n['@type']} 缺少 ${k}`);
          if (n['@type'] === 'FAQPage') for (const q of n.mainEntity) {
            if (!visible.includes(squash(q.name))) err(`FAQ 问题不可见：${q.name}`);
            if (!visible.includes(squash(q.acceptedAnswer.text).slice(0, 40))) err(`FAQ 答案与页面不一致：${q.name}`);
          }
          if (n['@type'] === 'BreadcrumbList') n.itemListElement.forEach((i, at) => { if (i.position !== at + 1 || !i.name) err('面包屑序号或名称不对'); if (!distHas(i.item.replace(ORIGIN, ''))) err(`面包屑指向不存在的页面 ${i.item}`); });
          if (['Article', 'TechArticle'].includes(n['@type'])) {
            if (n.headline !== h1 && n.headline !== title) err('Article headline 与页面不一致');
            const today = new Date(Date.now() + 864e5).toISOString().slice(0, 10);
            for (const k of ['datePublished', 'dateModified']) if (!n[k] || n[k] > today) err(`Article ${k} 缺失或在未来`);
            if (n.mainEntityOfPage !== ORIGIN + route) err('Article 指向的不是本页');
            if (!visible.includes(`发布：${n.datePublished}`) || !visible.includes(`本页修改于${n.dateModified}`)) err('Article 日期与页面显示的不一致');
            if (!visible.includes(`作者：${n.author?.name}`)) err('Article 作者与页面显示的不一致');
          }
        }
      } catch (e) { err(`JSON-LD 无法解析：${e.message}`); }
    } else if (!s.getAttribute('src')) err('存在内联脚本，会被 CSP 拦截');
  }

  // 结构与无障碍
  let last = 0;
  for (const h of root.querySelectorAll('main h1, main h2, main h3, main h4')) { const l = Number(h.tagName[1]); if (l > last + 1 && last) err(`标题层级从 h${last} 跳到 h${l}：${h.text.trim()}`); last = l; }
  for (const i of root.querySelectorAll('img')) { if (i.getAttribute('alt') === undefined) err(`图片缺少 alt：${i.getAttribute('src')}`); if (!i.getAttribute('width') || !i.getAttribute('height')) err(`图片缺少宽高：${i.getAttribute('src')}`); }
  for (const t of root.querySelectorAll('table')) if (!t.querySelector('th')) err('表格没有表头');
  const ids = root.querySelectorAll('[id]').map((e) => e.getAttribute('id'));
  const dup = ids.filter((x, i) => ids.indexOf(x) !== i);
  if (dup.length) err(`重复 id：${[...new Set(dup)].join()}`);
  for (const a of root.querySelectorAll('a')) {
    const href = a.getAttribute('href');
    if (!href || href === '#') err(`空链接：${a.text.trim()}`);
    if (!a.text.trim() && !a.getAttribute('aria-label')) err(`链接没有文字：${href}`);
    const r = a.getAttribute('rel') ?? '';
    if (/推广）/.test(a.text) && !(r.includes('sponsored') && r.includes('nofollow') && r.includes('noopener') && a.getAttribute('target') === '_blank')) err(`推广链接属性不完整：${href}`);
    if (a.getAttribute('target') === '_blank' && !r.includes('noopener')) err(`新窗口链接缺少 noopener：${href}`);
  }
  if (/opacity:\s*0[^.\d]/.test(html.match(/<main[\s\S]*<\/main>/)?.[0].replace(/<style[\s\S]*?<\/style>/g, '') ?? '')) err('正文内联样式含 opacity:0');
  if (/http-equiv="refresh"/i.test(html)) err('存在自动跳转');
  if (visible.length < 80) err('正文几乎为空');
}

// sitemap 与可索引页面必须完全一致
const xml = readFileSync(join(DIST, 'sitemap.xml'), 'utf8');
const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc><lastmod>([^<]+)<\/lastmod>/g)];
const listed = locs.map((m) => m[1].replace(ORIGIN, ''));
for (const r of indexable) if (!listed.includes(r)) errors.push(`sitemap 缺少 ${r}`);
for (const r of listed) if (!indexable.includes(r)) errors.push(`sitemap 多出 ${r}`);
if (new Set(listed).size !== listed.length) errors.push('sitemap 有重复地址');
for (const [, l, d] of locs) if (d > new Date(Date.now() + 864e5).toISOString().slice(0, 10)) errors.push(`${l} lastmod 在未来：${d}`);

const robots = readFileSync(join(DIST, 'robots.txt'), 'utf8');
if (!robots.includes(`Sitemap: ${ORIGIN}/sitemap.xml`)) errors.push('robots.txt 没有声明 sitemap');
if (/^Disallow:\s*\/\s*$/m.test(robots)) errors.push('robots.txt 禁止了整站');
if (!distHas('/404.html')) errors.push('缺少 404.html');
for (const f of ['/icon-192.png', '/icon-512.png', '/favicon.svg', '/site.webmanifest', '/_headers']) if (!distHas(f)) errors.push(`缺少 ${f}`);

report('SEO 检查', errors, warnings, `${all.length} 个页面，${indexable.length} 个可索引，sitemap ${listed.length} 条，JSON-LD ${ldCount} 段`);
