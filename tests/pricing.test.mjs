import assert from 'node:assert/strict';
import test from 'node:test';
import { annualMini, cheapestMonthly, cheapestYearly, maxMonthlyTraffic, perGb, perMonth, perMonthText, refreshLabel, splitNote, yuan } from '../src/lib/pricing.mjs';

const plan = (o) => ({ kind: 'cycle', period: 'month', periodMonths: 1, trafficGb: 100, trafficPeriod: 'month', refresh: null, priceCny: 20, conditions: null, ...o });
const year = (o) => plan({ period: 'year', periodMonths: 12, ...o });

test('折合月价 = 实付总价 ÷ 月数，保留两位', () => {
  assert.equal(perMonth(plan({ priceCny: 99, periodMonths: 12 })), 8.25);
  assert.equal(perMonth(plan({ priceCny: 79.9, periodMonths: 12 })), 6.66);
  assert.equal(perMonth(plan({ priceCny: 100, periodMonths: null })), null);
});
test('折合月价是算出来的，显示时一律带“约”', () => assert.equal(perMonthText(plan({ priceCny: 179, periodMonths: 12 })), '约 ¥14.92/月'));
test('年付比两次半年付贵时给出说明，否则没有', () => {
  const half = plan({ name: '基础', period: 'half-year', periodMonths: 6, priceCny: 120 });
  const dear = year({ name: '基础', priceCny: 250 }), fair = year({ name: '基础', priceCny: 216 });
  assert.equal(splitNote({ plans: [half, dear] }, dear), '半年付 ¥120，买 2 次共 ¥240，比这一档便宜');
  assert.equal(splitNote({ plans: [half, fair] }, fair), null);
  assert.equal(splitNote({ plans: [{ ...half, name: '别的档' }, dear] }, dear), null);
  assert.equal(splitNote({ plans: [{ ...half, conditions: '限时开放' }, dear] }, dear), null);
});
test('每 GB 成本区分周期套餐与不限时流量包', () => {
  assert.equal(perGb(plan({ priceCny: 99, periodMonths: 12, trafficGb: 60 })), 0.138);
  assert.equal(perGb(plan({ priceCny: 199, periodMonths: null, trafficGb: 150 })), 1.327);
  assert.equal(perGb(plan({ trafficGb: null })), null);
});
test('限时档与年付不会混进最低月付', () => {
  const p = { plans: [plan({ priceCny: 14.9, conditions: '限时开放' }), plan({ priceCny: 19.9, trafficGb: 150 }), year({ kind: 'annual-mini', priceCny: 79.9, trafficGb: 45 })] };
  assert.equal(cheapestMonthly(p).priceCny, 19.9);
  assert.equal(annualMini(p).priceCny, 79.9);
  assert.equal(maxMonthlyTraffic(p).trafficGb, 150);
});
test('最低常规年付不含年付小包、限时档和流量不够的档位', () => {
  const p = { plans: [year({ kind: 'annual-mini', priceCny: 79.9, trafficGb: 45 }), year({ priceCny: 120, conditions: '限时开放' }), year({ priceCny: 150, trafficGb: 60 }), year({ priceCny: 192, trafficGb: 150 }), plan({ priceCny: 20 })] };
  assert.equal(cheapestYearly(p).priceCny, 150);
  assert.equal(cheapestYearly(p, 100).priceCny, 192);
  assert.equal(cheapestYearly({ plans: [plan()] }), null);
});
test('流量刷新：资料没写就如实说明，不推断', () => {
  assert.equal(refreshLabel(plan({ refresh: '每 30 天刷新' })), '每 30 天刷新');
  assert.equal(refreshLabel(plan()), '按月计，重置日未写明');
  assert.equal(refreshLabel(plan({ kind: 'one-time', period: 'one-time', trafficPeriod: 'total' })), '不重置，用完为止');
});
test('缺数据返回 null 而不是 0', () => assert.equal(cheapestMonthly({ plans: [] }), null));
test('金额不补零也不四舍五入到整数', () => { assert.equal(yuan(20), '¥20'); assert.equal(yuan(19.88), '¥19.88'); });
