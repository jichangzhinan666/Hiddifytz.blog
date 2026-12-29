/** 折合每月价格 = 实付总价 ÷ 周期月数。没有标准周期（不限时流量包）时返回 null。 */
export const perMonth = (plan) => (plan.periodMonths ? Math.round((plan.priceCny / plan.periodMonths) * 100) / 100 : null);

/** 每 GB 成本：周期套餐用折合月价 ÷ 每月流量，不限时流量包用总价 ÷ 总流量。 */
export const perGb = (plan) => {
  if (!plan.trafficGb) return null;
  const base = plan.periodMonths ? plan.priceCny / plan.periodMonths : plan.priceCny;
  return Math.round((base / plan.trafficGb) * 1000) / 1000;
};

export const yuan = (n) => `¥${Number.isInteger(n) ? n : String(Math.round(n * 100) / 100)}`;

/** 折合月价是算出来的数，一律带“约”；用到的地方要同时写出实付总额 */
export const perMonthText = (plan) => `约 ${yuan(perMonth(plan))}/月`;

export const PERIOD_LABEL = { day: '按天', month: '月付', quarter: '季付', 'half-year': '半年付', year: '年付', 'two-year': '两年付', 'three-year': '三年付', 'one-time': '一次性' };

/** 限时开放的套餐不参与“最低价”计算 */
export const isLimited = (plan) => /限时/.test(plan.conditions ?? '');

/** 流量多久恢复一次；资料没写时如实说明 */
export const refreshLabel = (plan) => (plan.kind === 'one-time' ? '不重置，用完为止' : plan.refresh ?? (plan.trafficPeriod === 'month' ? '按月计，重置日未写明' : '未写明'));

/** 最低常规年付：不含年付小包和限时档 */
export const cheapestYearly = (provider, minGb = 0) =>
  provider.plans.filter((p) => p.kind === 'cycle' && p.period === 'year' && !isLimited(p) && p.trafficGb >= minGb).sort((a, b) => a.priceCny - b.priceCny)[0] ?? null;

/** 最低实际月付：只看能按月购买的周期套餐。 */
export const cheapestMonthly = (provider) =>
  provider.plans.filter((p) => p.kind === 'cycle' && p.period === 'month' && !isLimited(p)).sort((a, b) => a.priceCny - b.priceCny)[0] ?? null;

/** 年度小包：每月固定小流量、按年付款。 */
export const annualMini = (provider) =>
  provider.plans.filter((p) => p.kind === 'annual-mini').sort((a, b) => a.priceCny - b.priceCny)[0] ?? null;

export const maxMonthlyTraffic = (provider) =>
  provider.plans.filter((p) => p.kind === 'cycle' && p.period === 'month' && !isLimited(p)).sort((a, b) => b.trafficGb - a.trafficGb)[0] ?? null;

/** 同一档分几次买更短的周期反而更便宜时，返回一句说明，否则返回 null */
export const splitNote = (provider, plan) => {
  const [best] = provider.plans
    .filter((p) => p.kind === plan.kind && p.name === plan.name && p.trafficGb === plan.trafficGb && p.periodMonths < plan.periodMonths && plan.periodMonths % p.periodMonths === 0 && !isLimited(p))
    .map((p) => ({ p, times: plan.periodMonths / p.periodMonths, total: Math.round(p.priceCny * plan.periodMonths / p.periodMonths * 100) / 100 }))
    .filter((x) => x.total < plan.priceCny).sort((a, b) => a.total - b.total);
  return best ? `${PERIOD_LABEL[best.p.period]} ${yuan(best.p.priceCny)}，买 ${best.times} 次共 ${yuan(best.total)}，比这一档便宜` : null;
};

export const oneTime = (provider) => provider.plans.filter((p) => p.kind === 'one-time');