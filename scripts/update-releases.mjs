// 从 GitHub 官方 API 读取 Hiddify App / Manager 的发布信息，写入 src/data/releases.json。
// 失败时保留上次成功的结果（页面显示的是该文件里的 checkedAt，不会误称“最新”）。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const FILE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../src/data/releases.json');
const get = async (url) => {
  const res = await fetch(url, { headers: { 'User-Agent': 'release-check', Accept: 'application/vnd.github+json' }, signal: AbortSignal.timeout(20000) });
  if (!res.ok) throw new Error(`${res.status} ${url}${[403, 429].includes(res.status) ? '（未登录时每小时限 60 次，过一会儿再试）' : ''}`);
  return res.json();
};

try {
  const [latest, list, manager] = await Promise.all([
    get('https://api.github.com/repos/hiddify/hiddify-app/releases/latest'),
    get('https://api.github.com/repos/hiddify/hiddify-app/releases?per_page=30'),
    get('https://api.github.com/repos/hiddify/Hiddify-Manager/releases/latest'),
  ]);
  const brief = (r) => ({ tag: r.tag_name, publishedAt: r.published_at.slice(0, 10), url: r.html_url });
  const real = list.filter((r) => /^v\d/.test(r.tag_name) && !r.draft);
  const data = {
    checkedAt: new Date().toISOString().slice(0, 10),
    source: 'https://api.github.com/repos/hiddify/hiddify-app/releases',
    stable: brief(latest),
    previousStable: real.filter((r) => !r.prerelease && r.tag_name !== latest.tag_name).slice(0, 3).map(brief),
    prerelease: real.filter((r) => r.prerelease && r.published_at > latest.published_at).slice(0, 4).map(brief),
    manager: brief(manager),
    assets: latest.assets.map((a) => ({ name: a.name, sizeMB: Math.round(a.size / 1048576), sha256: (a.digest ?? '').replace('sha256:', '') || null, url: a.browser_download_url })),
  };
  const old = fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, 'utf8')) : null;
  fs.writeFileSync(FILE, JSON.stringify(data, null, 2) + '\n');
  console.log(`稳定版 ${data.stable.tag}（${data.stable.publishedAt}），文件 ${data.assets.length} 个，核实日 ${data.checkedAt}`);
  if (old && old.stable.tag !== data.stable.tag)
    console.log(`注意：稳定版由 ${old.stable.tag} 变为 ${data.stable.tag}，请复核教程里的版本、系统要求与界面名称。`);
} catch (e) {
  console.error(`读取失败，保留原文件：${e.message}`);
  process.exitCode = 1;
}
