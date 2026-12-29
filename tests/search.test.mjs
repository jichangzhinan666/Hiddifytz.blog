import assert from 'node:assert/strict';
import test from 'node:test';
import { find, nearest, norm, prepare } from '../src/lib/search.mjs';

const index = prepare([
  { p: '/a/', t: '订阅添加失败如何检查', d: '导入报错', k: '无效的 URL', b: '缺少 VPN 权限 时重新连接 Hiddify-Windows-Setup-x64.exe' },
  { p: '/b/', t: 'TUN 模式', d: '虚拟网卡', k: 'Wi-Fi sing-box SHA-256', b: '' },
  { p: '/c/', t: '飞V', s: '套餐资料', d: '套餐', k: '', b: '' },
  { p: '/d/', t: '挑选服务', d: '比较套餐', k: '套餐', b: '飞猫云 vless' },
]);
const hits = (q) => find(index, q).map((e) => e.p);

test('连字符、大小写和全角不影响结果', () => {
  for (const q of ['Wi-Fi', 'wifi', 'WIFI', 'ｗｉｆｉ', 'sing-box', 'singbox', 'SHA256', 'sha-256']) assert.deepEqual(hits(q), ['/b/'], q);
  assert.deepEqual(hits('Hiddify-Windows-Setup-x64.exe'), ['/a/']);
});
test('中文和英文之间有没有空格都一样', () => {
  for (const q of ['无效的URL', '无效的 URL', '缺少VPN权限', '“缺少 VPN 权限”。']) assert.deepEqual(hits(q), ['/a/'], q);
  assert.deepEqual(hits('TUN模式'), ['/b/']);
});
test('每个词都要出现；整句相连的排在前面', () => {
  assert.deepEqual(hits('订阅 不存在的词'), []);
  assert.equal(hits('飞V')[0], '/c/');
  assert.deepEqual(hits('飞V'), ['/c/', '/d/']);
});
test('整句找不到时按中文词拆开再找，虚词不算', () => {
  assert.deepEqual(hits('怎么检查订阅失败'), ['/a/']);
  assert.deepEqual(hits('怎么'), []);
});
test('整段粘贴的提示：完全匹配没有结果时，给出最接近的页面', () => {
  const near = (q) => nearest(index, q).map((e) => e.p);
  assert.deepEqual(hits('无效的 URL，请检查订阅后重试一下别的'), []);
  assert.equal(near('无效的 URL，请检查订阅后重试一下别的')[0], '/a/');
  assert.deepEqual(near('套餐'), [], '只有一个词时不猜');
  assert.deepEqual(near('今天 天气 很好 出门'), []);
});
test('标题后的说明不参与匹配', () => assert.deepEqual(hits('套餐'), ['/d/', '/c/']));
test('只有标点或空白时没有结果，版本号里的点保留', () => {
  assert.deepEqual(hits(' 。-- '), []);
  assert.equal(norm('v5.9.15。'), 'v5.9.15');
});
