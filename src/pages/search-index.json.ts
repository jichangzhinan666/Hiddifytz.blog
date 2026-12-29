import type { APIRoute } from 'astro';
import { PAGES } from '../lib/site';
import { getArticles, pathOf } from '../lib/articles';
import { DEVICES } from '../data/devices';
import { FAQ_GROUPS } from '../data/faq';
import { GLOSSARY } from '../data/glossary';
import { CONFIG_TYPES, TROUBLE_STAGES } from '../data/pickers';
import { PROVIDERS, CATEGORY_LABEL, COMPAT_LABEL, RELATION_LABEL } from '../lib/providers';

/** 去掉 HTML 标签与 Markdown 标记；“sing-box”这类词中间的连字符要保留 */
const plain = (s: string) => s.replace(/<[^>]+>/g, '').replace(/```\w*/g, ' ').replace(/\]\([^)]*\)/g, ' ').replace(/[*`|[\]]+/g, ' ').replace(/(^|\s)[-#>:]+(?=\s|$)/g, '$1').replace(/\s+/g, ' ').trim();

/** 栏目页正文：取 .astro 模板里直接写出的文字，跳过脚本区、标签和花括号表达式 */
const written = (src: string) => {
  let out = '';
  let depth = 0;
  let tag = false;
  for (const c of src.replace(/^---[\s\S]*?\n---/, '').replace(/<(style|script)[\s\S]*?<\/\1>/g, ' ')) {
    if (c === '{') depth++;
    else if (c === '}') depth--;
    else if (depth) continue;
    else if (c === '<') tag = true;
    else if (c === '>') { tag = false; out += ' '; } else if (!tag) out += c;
  }
  return out;
};
const sources = import.meta.glob<string>('./**/*.astro', { query: '?raw', import: 'default', eager: true });
const text = new Map(Object.entries(sources).map(([f, src]) => [f.replace(/^\.|index\.astro$/g, '').replace(/\.astro$/, '/'), written(src)]));

/** 写在数据文件里、由模板循环输出的正文 */
const qa = (list: { q: string; a: string }[]) => list.map((f) => `${f.q} ${f.a}`).join(' ');
const picker = (list: { label: string; title: string; html: string }[]) => list.map((o) => `${o.label} ${o.title} ${o.html}`).join(' ');
const data: Record<string, string> = {
  '/download/': DEVICES.map((d) => `${d.name} ${d.requirement} ${d.pick} ${d.channels.map((c) => `${c.label} ${c.fit} ${c.file?.name ?? ''}`).join(' ')}`).join(' '),
  '/config/': picker(CONFIG_TYPES),
  '/troubleshooting/': picker(TROUBLE_STAGES),
  '/faq/': qa(FAQ_GROUPS.flatMap((g) => g.items)),
};

/** t 标题、s 标题后的说明、d 摘要、k 别名与报错、b 正文；仅供 /search/ 在浏览器本地查找，规则见 src/lib/search.mjs */
export const GET: APIRoute = async () => {
  const articles = await getArticles();
  const entries = [
    ...PAGES.map((p) => ({ p: p.path, t: p.h1, d: p.description, k: [p.title, ...(p.keywords ?? [])].join(' '), b: plain(`${text.get(p.path) ?? ''} ${data[p.path] ?? ''}`) })),
    ...articles.map((a) => ({ p: pathOf(a), t: a.data.h1, d: a.data.description, k: [a.data.title, a.data.primaryKeyword, ...a.data.aliases, ...a.data.platforms].join(' '), b: plain(`${a.data.answer} ${a.body ?? ''} ${qa(a.data.faq)}`) })),
    ...GLOSSARY.flatMap((g) => g.items).map((t) => ({ p: `/glossary/#${t.id}`, t: t.term, s: '术语', d: plain(t.text), k: (t.alias ?? []).join(' '), b: '' })),
    ...PROVIDERS.map((p) => ({ p: `/providers/#${p.slug}`, t: p.name, s: '套餐资料', d: `${p.relationship === 'site-owned' ? `${RELATION_LABEL[p.relationship]}；` : ''}${COMPAT_LABEL[p.compatibility.status]}；${p.deviceRule}`, k: [p.englishName, p.aliases, ...p.categories.map((c) => CATEGORY_LABEL[c])].filter(Boolean).join(' '), b: [...p.protocols, p.nodeRegions].join(' ') })),
  ];
  return new Response(JSON.stringify(entries), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
