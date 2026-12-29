import { DIST, ORIGIN, distHas, pages, report } from './lib.mjs';
import { existsSync } from 'node:fs';
import { join } from 'node:path';

const errors = [];
const warnings = [];
const all = pages();
const byRoute = new Map(all.map((p) => [p.route, p]));
const inbound = new Map(all.map((p) => [p.route, new Set()]));
const external = new Map();
let internal = 0;

for (const { route, root } of all) {
  const ids = new Map();
  const idsOf = (r) => { if (!ids.has(r)) ids.set(r, new Set(byRoute.get(r)?.root.querySelectorAll('[id]').map((e) => e.getAttribute('id')))); return ids.get(r); };
  for (const a of root.querySelectorAll('a[href]')) {
    const href = a.getAttribute('href');
    if (/^(mailto|tel):/.test(href)) continue;
    const url = new URL(href, ORIGIN + route);
    if (url.origin !== ORIGIN) { if (!external.has(url.href)) external.set(url.href, route); continue; }
    if (/^https?:/.test(href)) errors.push(`${route} 用绝对地址写站内链接 ${href}`);
    internal++;
    const path = decodeURIComponent(url.pathname);
    if (!distHas(path)) { errors.push(`${route} 死链 ${href}`); continue; }
    if (!path.endsWith('/') && !/\.\w+$/.test(path)) errors.push(`${route} 链接缺少结尾斜杠 ${href}`);
    if (url.hash && !idsOf(path).has(decodeURIComponent(url.hash.slice(1)))) errors.push(`${route} 锚点不存在 ${href}`);
    if (path !== route && a.closest('main') && !a.closest('.crumbs')) inbound.get(path)?.add(route);
  }
  for (const el of root.querySelectorAll('img, source, script[src], link[href]')) {
    const list = [el.getAttribute('src'), el.tagName === 'LINK' && !['canonical'].includes(el.getAttribute('rel')) ? el.getAttribute('href') : null, ...(el.getAttribute('srcset') ?? '').split(',').map((s) => s.trim().split(/\s+/)[0])];
    for (const u of list.filter(Boolean)) if (u.startsWith('/') && !existsSync(join(DIST, decodeURIComponent(u)))) errors.push(`${route} 资源不存在 ${u}`); else if (/^https?:/.test(u)) errors.push(`${route} 加载站外资源 ${u}`);
  }
}
for (const [r, from] of inbound) {
  if (r === '/' || r === '/404.html' || r === '/search/') continue;
  if (from.size === 0) errors.push(`${r} 是孤立页，正文里没有任何页面链接到它`);
  else if (from.size < 2) warnings.push(`${r} 正文内链来源只有 ${from.size} 个`);
}

if (process.argv.includes('--external')) {
  const queue = [...external];
  const counts = {};
  const get = async (url) => {
    // 先用 HEAD，非 200 再用 GET 复查一次，避免把临时限流当成失效
    for (let i = 0; i < 2; i++) {
      try {
        const r = await fetch(url, { method: i ? 'GET' : 'HEAD', redirect: 'follow', signal: AbortSignal.timeout(10000), headers: { 'User-Agent': 'Mozilla/5.0 (link check)', 'Accept-Language': 'en' } });
        await r.body?.cancel();
        if (r.status === 200 || i) return r.status;
        await new Promise((ok) => setTimeout(ok, 1500));
      } catch (e) { if (i) return e.name === 'TimeoutError' ? '超时' : `连接失败（${e.cause?.code ?? e.message}）`; }
    }
  };
  await Promise.all(Array.from({ length: 10 }, async () => {
    for (let item; (item = queue.shift());) {
      const s = await get(item[0]);
      counts[s] = (counts[s] ?? 0) + 1;
      if (s === 404 || s === 410) errors.push(`站外 ${s} ${item[0]}（见 ${item[1]}）`);
      else if (s !== 200) warnings.push(`站外 ${s} ${item[0]}`);
    }
  }));
  console.log('站外链接状态', counts);
}
report('链接检查', errors, warnings, `站内链接 ${internal} 条，站外地址 ${external.size} 个${process.argv.includes('--external') ? '已逐个请求' : '未请求（加 --external 才检查）'}`);
