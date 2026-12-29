import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { DIST, ROOT, isMain, pages, rel, report, walk } from './lib.mjs';
import { find, prepare } from '../src/lib/search.mjs';

/** 不允许出现在面向读者文字里的说法 */
export const BANNED = [
  [/全网第一|排名第一|行业第一/, '排名宣称'], [/永久免费机场/, '夸大'], [/绝对安全|百分之百安全|100% ?安全/, '安全保证'], [/无限速度|永不断线|永不掉线/, '夸大'],
  [/亲测|我们实测|实测速度|实测延迟|实测结果显示/, '没有证据的实测'], [/最快的?机场|最稳的?机场|最便宜的?机场/, '绝对化'], [/神行云/, '品牌名应为神行加速'],
  [/五星|★|⭐|好评率|用户评分/, '评分'], [/不影响购买价格|价格完全一致/, '未核实的价格承诺'],
];
/** 站内搜索必须找得到的说法；写了地址的，该页要排进前三 */
const SEARCHES = [
  ['Hiddify下载', '/download/'], ['Hiddify-Windows-Setup-x64.exe', '/download/'], ['sha256', '/download/'], ['汉化版', '/download/'], ['共享 Apple ID', '/guide/ios/'],
  ['singbox', '/config/formats/'], ['Clash订阅', '/config/formats/'], ['TUN模式', '/config/routing/'], ['vless', '/glossary/#vless'], ['wifi'], ['url-test'],
  ['无效的URL', '/troubleshooting/import-failed/'], ['提供商拒绝', '/troubleshooting/import-failed/'], ['缺少VPN权限', '/troubleshooting/'], ['另一个VPN正在运行', '/troubleshooting/connected-no-internet/'],
  ['连接很慢', '/troubleshooting/'], ['掉线', '/troubleshooting/'], ['配置丢失', '/troubleshooting/'], ['订阅更新异常', '/troubleshooting/'], ['断线保护', '/updates/'],
  ['套餐', '/providers/'], ['设备数量', '/providers/multi-device/'], ['V2云', '/providers/#onlyrabbit'], ['飞V', '/providers/#flyv'],
];
export const cjk = (s) => (s.match(/[\u4e00-\u9fff]/g) ?? []).length;
/** 中文字数加英文单词数，与常见文字处理软件的统计口径接近（不含标点） */
export const words = (s) => cjk(s) + (s.replace(/[\u4e00-\u9fff]/g, ' ').match(/[A-Za-z0-9][A-Za-z0-9.+/_-]*/g) ?? []).length;
/** 页面可见的文章文字：直接回答 + 正文 + 问答 */
export const visible = (raw) => [raw.match(/^answer: '(.*)'$/m)?.[1] ?? '', strip(raw), ...[...raw.matchAll(/\{ q: '(.*?)', a: '(.*)' \}/g)].map((m) => m[1] + m[2])].join('\n').replace(/<[^>]+>/g, '');
export const strip = (md) => md.replace(/^---[\s\S]*?\n---\n/, '').replace(/```[\s\S]*?```/g, '').replace(/\]\([^)]*\)/g, ']').replace(/<[^>]+>/g, '');
export const shingles = (s, n = 12) => { const t = s.replace(/[^\u4e00-\u9fffA-Za-z0-9]/g, ''); const out = new Set(); for (let i = 0; i + n <= t.length; i++) out.add(t.slice(i, i + n)); return out; };
export const overlap = (a, b) => { let hit = 0; for (const x of a) if (b.has(x)) hit++; return hit / Math.min(a.size, b.size || 1); };

if (isMain(import.meta.url)) {
  const errors = [];
  const warnings = [];
  const src = walk(join(ROOT, 'src')).filter((f) => /\.(md|astro|ts|json)$/.test(f));
  const tomorrow = new Date(Date.now() + 864e5).toISOString().slice(0, 10);
  for (const f of src) {
    const t = readFileSync(f, 'utf8');
    for (const [re, why] of BANNED) { const m = t.match(re); if (m) errors.push(`${rel(f)} 出现“${m[0]}”（${why}）`); }
    for (const m of t.matchAll(/20\d\d-\d\d-\d\d/g)) if (m[0] > tomorrow) errors.push(`${rel(f)} 含未来日期 ${m[0]}`);
  }
  const arts = src.filter((f) => f.endsWith('.md')).map((f) => {
    const raw = readFileSync(f, 'utf8');
    const body = strip(raw);
    const n = words(visible(raw));
    const name = rel(f).replace('src/content/articles/', '');
    if (n < 800) errors.push(`${name} 正文只有 ${n} 字`);
    else if (n < 1000) warnings.push(`${name} 正文 ${n} 字，低于 1000（问题简单时可以接受）`);
    if (n > 2200) warnings.push(`${name} 正文 ${n} 字，偏长`);
    if ((body.match(/^## /gm) ?? []).length < 3) errors.push(`${name} 小标题少于 3 个`);
    if (!/^sources:/m.test(raw) || !/checkedAt/.test(raw)) errors.push(`${name} 没有来源`);
    const kw = raw.match(/primaryKeyword: '([^']+)'/)?.[1] ?? '';
    const density = ((body.match(/Hiddify/g) ?? []).length * 7) / body.length;
    if (density > 0.05) warnings.push(`${name} “Hiddify”出现过密（${(density * 100).toFixed(1)}%）`);
    return { name, n, kw, set: shingles(body) };
  });
  const kws = arts.map((a) => a.kw);
  for (const k of kws) if (kws.indexOf(k) !== kws.lastIndexOf(k)) errors.push(`主关键词重复：${k}`);
  let max = { v: 0 };
  arts.forEach((a, i) => arts.slice(i + 1).forEach((b) => { const v = overlap(a.set, b.set); if (v > max.v) max = { v, a: a.name, b: b.name }; if (v > 0.08) errors.push(`${a.name} 与 ${b.name} 重复 ${(v * 100).toFixed(1)}%`); }));
  console.log(arts.map((a) => `${a.name} ${a.n} 字`).join('\n'));
  // 已有构建结果时，再比较所有成品页面的正文；统一的声明和“接下来看”的标题摘要不计入
  let hub = '';
  if (existsSync(DIST)) {
    const built = pages().filter((p) => !p.root.querySelector('meta[name="robots"]')).map((p) => {
      const main = p.root.querySelector('main');
      for (const x of main.querySelectorAll('.links, .sources, .note, .facts, .crumbs, .side, .fold, nav, .pcard, table')) x.remove();
      return { name: p.route, set: shingles(main.text) };
    }).filter((p) => p.set.size > 100);
    const pairs = built.flatMap((a, i) => built.slice(i + 1).map((b) => ({ v: overlap(a.set, b.set), a: a.name, b: b.name }))).sort((x, y) => y.v - x.v);
    for (const p of pairs) if (p.v > 0.15) errors.push(`${p.a} 与 ${p.b} 正文重复 ${(p.v * 100).toFixed(1)}%`);
    const index = prepare(JSON.parse(readFileSync(join(DIST, 'search-index.json'), 'utf8')));
    for (const [q, want] of SEARCHES) {
      const hits = find(index, q).map((e) => e.p);
      if (!hits.length) errors.push(`站内搜索找不到“${q}”`);
      else if (want && !hits.slice(0, 3).includes(want)) errors.push(`搜“${q}”时 ${want} 没有排进前三：${hits.slice(0, 3).join('、')}`);
    }
    hub = `；搜索词 ${SEARCHES.length} 个；成品页面 ${built.length} 个，最高重复 ${(pairs[0].v * 100).toFixed(1)}%（${pairs[0].a} / ${pairs[0].b}）`;
  }
  report('内容检查', errors, warnings, `${arts.length} 篇文章；两两最高重复 ${(max.v * 100).toFixed(1)}%（${max.a} / ${max.b}）${hub}`);
}
