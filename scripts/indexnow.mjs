// 默认只演练：列出相对上次成功提交有变化的 URL，不联网。
// 正式提交：设置环境变量 INDEXNOW_KEY，并先让 https://hiddifytz.blog/<KEY>.txt 可访问，再运行 npm run indexnow:submit
// 提交前会逐条核对线上页面与本地构建是否一致，新版本没有部署完就停止。
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'node-html-parser';
import { DIST, ORIGIN, ROOT, VISIBLE, isMain, pages } from './lib.mjs';

const STATE = join(ROOT, '.indexnow-state.json');
const API = 'https://api.indexnow.org/indexnow';
const LIMIT = 20000;

/** 页面内容的指纹：标题、描述与正文。样式、构建哈希和单纯的日期变化不算内容更新 */
export function fingerprint(root) {
  const parts = [root.querySelector('title')?.text ?? '', root.querySelector('meta[name="description"]')?.getAttribute('content') ?? '', root.querySelector('main')?.text ?? ''];
  return createHash('sha256').update(parts.join('\n').replace(/\d{4}-\d{2}-\d{2}/g, '').replace(/\s+/g, ' ')).digest('hex').slice(0, 16);
}

/** 比较两次快照；removed 也要通知，搜索引擎会因此重新抓取并看到 404 */
export function diff(before, now) {
  return {
    added: Object.keys(now).filter((u) => !(u in before)),
    changed: Object.keys(now).filter((u) => u in before && before[u] !== now[u]),
    removed: Object.keys(before).filter((u) => !(u in now)),
  };
}

/** 429、5xx、断网和超时按指数退避重试，次数有上限；其他状态直接返回。结果带接口原文，便于记录 */
export async function submit(body, { send = fetch, wait = (ms) => new Promise((r) => setTimeout(r, ms)), max = 4 } = {}) {
  for (let i = 1; ; i++) {
    let status = 0;
    let response;
    let after = 0;
    try {
      const r = await send(API, { method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, body: JSON.stringify(body), signal: AbortSignal.timeout(LIMIT) });
      status = r.status;
      after = Number(r.headers?.get?.('retry-after')) || 0;
      response = String((await r.text?.()) ?? '').slice(0, 500);
    } catch (e) { response = `${status ? '响应正文没有读完' : '请求没有完成'}：${e.message}`; }
    const retry = status === 0 || status === 429 || status >= 500;
    if (!retry || i >= max) return { status, attempts: i, response };
    await wait(Math.min(Math.max(after * 1000, 2 ** i * 1000), 60000));
  }
}

/** 逐条核对线上：新增和修改的页面要能打开且内容与本地一致，移除的要返回 404 或 410。返回问题清单 */
export async function liveProblems({ added, changed, removed }, now, get = fetch) {
  const out = [];
  const load = async (u) => { try { const r = await get(u, { signal: AbortSignal.timeout(LIMIT) }); return { status: r.status, html: r.status === 200 ? await r.text() : '' }; } catch (e) { return { status: 0, html: '', error: e.message }; } };
  for (const u of [...added, ...changed]) {
    const r = await load(u);
    if (r.status !== 200) out.push(`${u} 线上返回 ${r.status || r.error}`);
    else if (fingerprint(parse(r.html, VISIBLE)) !== now[u]) out.push(`${u} 线上内容与本地构建不一致`);
  }
  for (const u of removed) { const r = await load(u); if (![404, 410].includes(r.status)) out.push(`${u} 已从本地移除，线上仍返回 ${r.status || r.error}`); }
  return out;
}

export function snapshot() {
  const listed = new Set([...readFileSync(join(DIST, 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
  return Object.fromEntries(pages().filter((p) => listed.has(ORIGIN + p.route)).map((p) => [ORIGIN + p.route, fingerprint(p.root)]));
}

if (isMain(import.meta.url)) {
  const stop = (m) => { console.error(m); process.exit(1); };
  const now = snapshot();
  const state = existsSync(STATE) ? JSON.parse(readFileSync(STATE, 'utf8')) : { urls: {}, history: [] };
  const d = diff(state.urls, now);
  const urlList = [...d.added, ...d.changed, ...d.removed];
  console.log(`上次成功提交：${state.history.findLast((h) => h.ok)?.at ?? '无'}`);
  console.log(`新增 ${d.added.length}，修改 ${d.changed.length}，移除 ${d.removed.length}`);
  for (const u of urlList) console.log(`  ${u}`);
  if (!process.argv.includes('--submit')) { console.log('演练模式：没有联网，没有提交，也没有改动状态文件。'); process.exit(0); }
  if (!urlList.length) { console.log('没有变化，不提交。'); process.exit(0); }
  const key = process.env.INDEXNOW_KEY ?? '';
  if (!/^[A-Za-z0-9-]{8,128}$/.test(key)) stop('INDEXNOW_KEY 未设置或格式不对，已停止。');
  const keyLocation = `${ORIGIN}/${key}.txt`;
  const probe = await fetch(keyLocation, { signal: AbortSignal.timeout(LIMIT) }).then(async (r) => r.ok && (await r.text()).trim() === key, () => false);
  if (!probe) stop('线上密钥文件不可访问或内容不一致，已停止。');
  const problems = await liveProblems(d, now);
  if (problems.length) stop(`线上还不是这次构建的版本，已停止：\n${problems.map((p) => `  ${p}`).join('\n')}`);
  const r = await submit({ host: new URL(ORIGIN).host, key, keyLocation, urlList });
  const ok = r.status === 200 || r.status === 202;
  state.history = [...state.history, { at: new Date().toISOString(), ok, status: r.status, attempts: r.attempts, response: r.response, urls: urlList }].slice(-50);
  if (ok) state.urls = now;
  writeFileSync(STATE, `${JSON.stringify(state, null, 2)}\n`);
  console.log(ok ? `接口返回 ${r.status}：已接收 ${urlList.length} 条。接收不等于收录。` : `提交失败，状态 ${r.status}，尝试 ${r.attempts} 次：${r.response}`);
  process.exit(ok ? 0 : 1);
}
