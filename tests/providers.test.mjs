import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { checkOrder, validate } from '../scripts/check-provider-data.mjs';
import { categorize, parseProviders, refreshOf, refreshText } from '../scripts/import-providers.mjs';
import { ROOT, walk } from '../scripts/lib.mjs';
import { nodeCountsFit } from '../src/lib/nodes.mjs';
import { PROVIDER_ORDER } from '../src/data/provider-order.mjs';

const list = walk(join(ROOT, 'src/data/providers')).map((f) => JSON.parse(readFileSync(f, 'utf8')));
const clone = () => structuredClone(list[0]);
const tested = (o) => ({ ...clone().compatibility, status: 'tested', formats: ['sing-box'], platforms: ['Windows'], appVersion: '5.9.15', testDate: '2026-12-01', importOk: true, connectOk: true, evidenceUrls: ['https://example.invalid/log'], checkedBy: '测试人', ...o });

test('现有品牌数据全部通过校验', () => { assert.ok(list.length); assert.deepEqual(list.flatMap((p) => validate(p)), []); });
test('没有证据不能标为已实测或文档支持', () => {
  const a = clone(); a.compatibility.status = 'tested';
  assert.match(validate(a).join(), /缺少版本/);
  const b = clone(); b.compatibility.status = 'documented'; b.compatibility.evidenceUrls = [];
  assert.match(validate(b).join(), /没有证据链接/);
});
test('导入成功但连接没有通过，不能标为已实测', () => {
  const p = clone();
  p.compatibility = tested();
  assert.deepEqual(validate(p), []);
  p.compatibility = tested({ connectOk: null });
  assert.match(validate(p).join(), /导入和连接没有分别记录为成功/);
});
test('待核实品牌不能发布', () => { const p = clone(); p.publish = true; assert.match(validate(p).join(), /没有兼容证据却设为发布/); });
test('已实测的品牌，没写适用与不适用条件也不能发布', () => {
  const p = clone(); p.compatibility = tested(); p.publish = true;
  assert.match(validate(p).join(), /没写适用与不适用条件/);
  p.suitable = ['条件一']; p.notSuitable = ['条件二'];
  assert.deepEqual(validate(p), []);
});
test('未来的核实日期会被拦下', () => { const p = clone(); p.plans[0].verifiedAt = '2099-01-01'; assert.match(validate(p).join(), /在未来/); });
test('有推广链接就必须披露关系', () => { const p = clone(); p.relationship = 'none'; assert.match(validate(p).join(), /无商业关系/); });
test('全部品牌都是推广合作，没有标成站长自营的', () => assert.deepEqual(list.filter((p) => p.relationship !== 'affiliate').map((p) => p.name), []));
test('默认顺序表和品牌一一对应，漏写、多写、重复都会报错', () => {
  assert.deepEqual(checkOrder(list), []);
  assert.match(checkOrder(list, PROVIDER_ORDER.slice(1)).join(), /灵动云：没有写进/);
  assert.match(checkOrder(list, [...PROVIDER_ORDER, 'nobody']).join(), /nobody 没有对应/);
  assert.match(checkOrder(list, [...PROVIDER_ORDER, 'flyv']).join(), /重复写了 flyv/);
});
test('分类由条件算出，手工改动会被拦下', () => {
  for (const p of list) assert.deepEqual(p.categories, categorize(p));
  const p = clone(); p.categories = [];
  assert.match(validate(p).join(), /分类与条件不符/);
  const q = clone(); q.concurrencyLimit = null;
  assert.ok(!categorize(q).includes('multi-device'), '没写能否同时在线，就不算多设备');
});
test('各地区节点数和总数、地区清单对得上（飞猫云的资料自相矛盾，等站长核实）', () => {
  for (const p of list) assert.ok(p.nodeCounts, `${p.name} 缺少节点数`);
  assert.deepEqual(list.filter((p) => !nodeCountsFit(p) && p.name !== '飞猫云').map((p) => p.name), []);
  const p = { nodeRegions: '香港、日本，共 2 个地区，30 个节点', nodeCounts: '香港 20、日本 10' };
  assert.ok(nodeCountsFit(p));
  assert.ok(!nodeCountsFit({ ...p, nodeCounts: '香港 20、日本 9' }), '相加不等于总数');
  assert.ok(!nodeCountsFit({ ...p, nodeRegions: '香港、日本、韩国等，共 30 个节点' }), '还有地区没写数量');
  assert.ok(nodeCountsFit({ nodeRegions: '香港、日本、韩国，共 30+ 个节点', nodeCounts: '香港 20、日本 10，另有韩国节点' }));
});
test('只保留这一家特有的提醒；通用的“只通过官网注册购买”不重复', () => {
  const cautions = list.flatMap((p) => p.cautions ?? []), rules = list.flatMap((p) => p.linkRule ?? []);
  assert.ok(cautions.length && rules.length);
  assert.deepEqual(cautions.filter((x) => x.startsWith('只通过官网注册购买')), []);
  assert.deepEqual(rules.filter((x) => !x.includes('订阅链接')), []);
});
test('优惠码和价格同一天核实，日期跟随资料库', () => { for (const p of list) assert.equal(p.promotionVerifiedAt, p.promotionCode ? p.planCheckedAt : null, p.name); });

test('刷新说明统一成短语，认不出就原样保留', () => {
  assert.equal(refreshText('从购买当日起按月重置'), '每月重置，从购买日算起');
  assert.equal(refreshText('每 30 天刷新'), '每 30 天刷新');
  assert.equal(refreshText('按周结算'), '按周结算');
  assert.equal(refreshText('每自然月自动重置流量'), '每自然月重置');
  assert.equal(refreshText('按月重置（自然月 1 日或购买日重置）'), '每月重置（自然月 1 日或购买日，以账户显示为准）');
});
test('刷新周期：不限时流量包不重置，点名的规则优先，没写就是空', () => {
  const plan = (o) => ({ kind: 'cycle', name: '入门', periodMonths: 1, ...o });
  assert.equal(refreshOf(plan({ kind: 'one-time' }), null, ['每 30 天刷新']), null);
  assert.equal(refreshOf(plan({ name: '穿云' }), '每 30 天刷新', ['穿云从购买日起每 30 天刷新']), '每 30 天刷新，从购买日算起');
  assert.equal(refreshOf(plan({ name: '其他' }), '每 30 天刷新', ['穿云从购买日起每 30 天刷新']), '每 30 天刷新');
  assert.equal(refreshOf(plan(), null, ['季付及以上每月重置']), null);
  assert.equal(refreshOf(plan({ periodMonths: 12 }), null, ['季付及以上每月重置']), '每月重置');
  assert.equal(refreshOf(plan(), null, ['重置包 ¥10']), null);
});
test('只导入指定的品牌：括注去掉，没登记的跳过，定制说明保留', () => {
  const line = '='.repeat(12), rule = '-'.repeat(12);
  const brand = (name) => [name, line, `- 中文名：${name}`, '- 价格：2026-12-09 核对', '三、套餐与价格', rule, '- 独享 / 定制线路：', '  - 定制包：流量按需定制，¥600/月', '四、流量规则', rule, '- 每自然月自动重置流量'];
  const md = ['更新日期：2026-12-19', ...brand('没登记的品牌'), ...brand('U1S1（有一说一）')].join('\n');
  const out = parseProviders(md, ['U1S1']);
  assert.deepEqual(out.map((p) => p.name), ['U1S1']);
  assert.equal(out[0].plans[0].conditions, '流量按需定制');
  assert.equal(out[0].plans[0].trafficGb, null);
  assert.throws(() => parseProviders(md), /未登记 slug/);
});
test('价格后面的附加说明进入条件，不会丢失', () => {
  const line = '='.repeat(12);
  const md = ['更新日期：2026-12-23', '灵动云', line, '- 中文名：灵动云', '- 价格：2026-12-09 核对', '三、套餐与价格', '-'.repeat(12), '- 独享：', '  - 专线：1 TB，¥680/月，细节以客服报价为准'].join('\n');
  const [p] = parseProviders(md);
  assert.equal(p.plans.length, 1);
  assert.equal(p.plans[0].priceCny, 680);
  assert.equal(p.plans[0].trafficGb, 1000);
  assert.match(p.plans[0].conditions, /细节以客服报价为准/);
});
