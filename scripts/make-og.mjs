// 依据 dist 里的 H1 生成 1200×630 分享图和 PNG 图标，写入 public/（同时放进 dist，免去二次构建）
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
import { DIST, ORIGIN, ROOT, pages } from './lib.mjs';

const esc = (s) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const width = (s) => [...s].reduce((n, c) => n + (/[\u2e80-\uffef]/.test(c) ? 1 : 0.56), 0);
const cut = new Intl.Segmenter('zh', { granularity: 'word' });
/** 按词断行；末行太短时收窄行宽重排，避免只剩一两个字 */
function wrap(text, max) {
  const units = [...cut.segment(text)].map((s) => s.segment);
  const lay = (limit) => {
    const lines = [''];
    for (const u of units) {
      if (width(lines.at(-1) + u) > limit && !/^[，。？！、：）”]$/.test(u)) lines.push(u.trim()); else lines[lines.length - 1] += u;
    }
    return lines.filter(Boolean);
  };
  const first = lay(max);
  for (let limit = max; first.length > 1 && limit > max * 0.6; limit -= 0.5) { const l = lay(limit); if (l.length === first.length && width(l.at(-1)) >= 4) return l; }
  return first;
}
const FONT = 'Microsoft YaHei UI, Microsoft YaHei, PingFang SC, Noto Sans CJK SC, sans-serif';
const bg = await sharp(join(ROOT, 'src/assets/hero/connection-flow.webp')).resize(1200, 630, { fit: 'cover', position: 'right' }).toBuffer();
mkdirSync(join(ROOT, 'public/og'), { recursive: true });
mkdirSync(join(DIST, 'og'), { recursive: true });
let n = 0;
for (const { root } of pages()) {
  const og = root.querySelector('meta[property="og:image"]')?.getAttribute('content');
  if (!og) continue;
  const name = og.replace(`${ORIGIN}/og/`, '');
  const h1 = root.querySelector('h1').text.trim();
  let size = 68;
  let lines = wrap(h1, 1000 / size);
  while (lines.length > 3) { size -= 6; lines = wrap(h1, 1000 / size); }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><defs><linearGradient id="g"><stop offset="0" stop-color="#081328" stop-opacity=".97"/><stop offset=".6" stop-color="#081328" stop-opacity=".84"/><stop offset="1" stop-color="#081328" stop-opacity=".35"/></linearGradient></defs>
<rect width="1200" height="630" fill="url(#g)"/><g font-family="${FONT}" fill="#fff"><text x="80" y="118" font-size="32" font-weight="700">Hiddify 梯子</text>
${lines.map((l, i) => `<text x="80" y="${330 - ((lines.length - 1) * size * 1.32) / 2 + i * size * 1.32}" font-size="${size}" font-weight="700">${esc(l)}</text>`).join('')}
<text x="80" y="556" font-size="27" fill="#b4c4de">独立中文教程，非 Hiddify 官方网站</text></g></svg>`;
  const out = join(ROOT, 'public/og', name);
  await sharp(bg).composite([{ input: Buffer.from(svg) }]).jpeg({ quality: 80, mozjpeg: true }).toFile(out);
  copyFileSync(out, join(DIST, 'og', name));
  n++;
}
for (const s of [192, 512]) {
  const out = join(ROOT, `public/icon-${s}.png`);
  await sharp(join(ROOT, 'public/favicon.svg'), { density: 72 * (s / 32) }).resize(s, s).png().toFile(out);
  copyFileSync(out, join(DIST, `icon-${s}.png`));
}
console.log(`生成 ${n} 张分享图和 2 个图标`);
