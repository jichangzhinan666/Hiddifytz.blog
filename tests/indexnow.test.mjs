import assert from 'node:assert/strict';
import test from 'node:test';
import { parse } from 'node-html-parser';
import { diff, fingerprint, liveProblems, submit } from '../scripts/indexnow.mjs';

const html = (text, title = '标题') => `<html><head><title>${title}</title><meta name="description" content="描述"></head><body><main>${text}</main></body></html>`;
const print = (text) => fingerprint(parse(html(text)));

test('只列出新增、修改和移除的地址', () => {
  assert.deepEqual(diff({ a: '1', b: '1', c: '1' }, { a: '1', b: '2', d: '1' }), { added: ['d'], changed: ['b'], removed: ['c'] });
});
test('只有核对日期变化不算内容更新，正文变化才算', () => {
  assert.equal(print('稳定版 v5.9.15，2026-12-27 核对'), print('稳定版 v5.9.15，2027-01-03 核对'));
  assert.notEqual(print('稳定版 v5.9.15'), print('稳定版 v6.2.2'));
});
test('429 时退避重试，成功后停止，并带回接口原文', async () => {
  const codes = [429, 429, 200];
  const waits = [];
  const r = await submit({}, { send: async () => ({ status: codes.shift(), text: async () => 'OK' }), wait: async (ms) => waits.push(ms) });
  assert.deepEqual(r, { status: 200, attempts: 3, response: 'OK' });
  assert.deepEqual(waits, [2000, 4000]);
});
test('一直 429 时达到上限就放弃', async () => {
  let n = 0;
  const r = await submit({}, { send: async () => { n++; return { status: 429 }; }, wait: async () => {} });
  assert.equal(n, 4);
  assert.equal(r.status, 429);
});
test('断网或超时会重试到上限，返回原因而不是中断脚本', async () => {
  let n = 0;
  const r = await submit({}, { send: async () => { n++; throw new Error('fetch failed'); }, wait: async () => {} });
  assert.equal(n, 4);
  assert.deepEqual(r, { status: 0, attempts: 4, response: '请求没有完成：fetch failed' });
});
test('403 不重试', async () => { assert.deepEqual(await submit({}, { send: async () => ({ status: 403 }) }), { status: 403, attempts: 1, response: '' }); });
test('线上不是新版本，或移除的页面还在，就不提交', async () => {
  const live = { 'https://x/a/': [200, html('新内容')], 'https://x/b/': [200, html('旧内容')], 'https://x/c/': [404, ''], 'https://x/d/': [200, html('还在')] };
  const get = async (u) => ({ status: live[u][0], text: async () => live[u][1] });
  const now = { 'https://x/a/': print('新内容'), 'https://x/b/': print('新内容') };
  const out = await liveProblems({ added: ['https://x/a/'], changed: ['https://x/b/'], removed: ['https://x/c/', 'https://x/d/'] }, now, get);
  assert.deepEqual(out, ['https://x/b/ 线上内容与本地构建不一致', 'https://x/d/ 已从本地移除，线上仍返回 200']);
});
