import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { ROOT, rel, walk } from '../scripts/lib.mjs';
import { fillReadme, loadProviders } from '../scripts/make-readme.mjs';

const readme = readFileSync(join(ROOT, 'README.md'), 'utf8').replace(/\r\n/g, '\n');
const list = loadProviders();

test('README 的机场表格和品牌数据一致，不一致时运行 npm run gen:readme', () => assert.ok(fillReadme(readme, list) === readme));
test('README 列出每家的推广链接，并写明推广关系', () => {
  for (const p of list) assert.ok(readme.includes(`](${p.affiliateUrl})`), p.name);
  assert.match(readme, /部分第三方服务链接可能产生推广佣金/);
});
test('README 链接到全部教程，仓库内的链接和图片都存在', () => {
  const links = [...readme.matchAll(/\]\((?!https?:|mailto:|#)([^)#]+)[^)]*\)|src="([^"]+)"/g)].map((m) => decodeURIComponent(m[1] ?? m[2]));
  for (const l of links) assert.ok(existsSync(join(ROOT, l)), `没有这个文件：${l}`);
  for (const f of walk(join(ROOT, 'src/content/articles')).map(rel)) assert.ok(links.includes(f), `没有链接到 ${f}`);
});
