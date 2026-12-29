import assert from 'node:assert/strict';
import test from 'node:test';
import { findSecrets } from '../scripts/check-privacy.mjs';
import { BANNED, overlap, shingles } from '../scripts/check-content.mjs';

test('能发现节点链接、UUID、IP 与订阅地址', () => {
  const uuid = ['11111111', '2222', '4333', '8444', '555555555555'].join('-');
  assert.ok(findSecrets(`vless://${uuid}@host.test:443`).length >= 2);
  assert.equal(findSecrets('server 203.0.113.7 port').length, 1);
  assert.equal(findSecrets('https://a.test/api/v1/client/subscribe?token=abcdef').length, 1);
  assert.equal(findSecrets('someone@mail.test').length, 1);
  assert.deepEqual(findSecrets('写信到 someone@mail.test.', 'someone@mail.test'), []);
  assert.equal(findSecrets('other@mail.test', 'someone@mail.test').length, 1);
});
test('占位示例、版本号和公共 DNS 不误报', () => {
  assert.deepEqual(findSecrets('https://example.invalid/subscription vless://… 127.0.0.1 8.8.8.8 v5.9.15 14.2.0 10.0.19045'), []);
});
test('禁用表述会命中', () => assert.ok(BANNED.some(([re]) => re.test('绝对安全'))));
test('重复度计算', () => {
  const a = shingles('这是一段用来检查重复程度的普通中文句子，长度足够');
  assert.equal(overlap(a, a), 1);
  assert.equal(overlap(a, shingles('完全不同的另外一段文字，它谈论的是其他事情和内容')), 0);
});
