import assert from 'node:assert/strict';
import test from 'node:test';
import { keepWhole, phrases } from '../src/lib/phrase.ts';

test('标题切分后拼回去与原文一致', () => {
  for (const t of ['Hiddify，探索更简单的网络连接方式', 'Hiddify 客户端下载中心', '已连接但网络不通的原因']) assert.equal(phrases(t).join(''), t);
});
test('常用词不会被切成两段', () => {
  assert.ok(phrases('Hiddify 客户端下载中心').some((p) => p.includes('客户端')));
  assert.ok(phrases('Hiddify 兼容机场与梯子选择指南').some((p) => p.includes('梯子')));
});
test('日期、短代码和连字符名称不换行，标签属性里的日期不动', () => {
  assert.equal(keepWhole('核对 SHA-256'), '核对 <span class="nb">SHA-256</span>');
  assert.equal(keepWhole('2026-12-27 查过'), '<span class="nb">2026-12-27</span> 查过');
  assert.equal(keepWhole('<a href="/x/2026-12-27/">看</a>'), '<a href="/x/2026-12-27/">看</a>');
  assert.equal(keepWhole('<code>.ovpn</code>'), '<code class="nb">.ovpn</code>');
  assert.equal(keepWhole('<code>https://example.invalid/subscription</code>'), '<code>https://example.invalid/subscription</code>');
});
test('标点不会出现在一段的开头', () => {
  for (const p of phrases('Hiddify，探索更简单的网络连接方式')) assert.doesNotMatch(p, /^[，。？！、：；）”]/);
});
