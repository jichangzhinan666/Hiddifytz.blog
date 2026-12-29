import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, isMain, report, walk } from './lib.mjs';
import { PROVIDER_ORDER } from '../src/data/provider-order.mjs';
import { nodeCountsFit } from '../src/lib/nodes.mjs';
import { cheapestMonthly, maxMonthlyTraffic, perMonth } from '../src/lib/pricing.mjs';
import { categorize } from './import-providers.mjs';

const MONTHS = { month: 1, quarter: 3, 'half-year': 6, year: 12, 'two-year': 24, 'three-year': 36, day: null, 'one-time': null };
const KINDS = ['cycle', 'annual-mini', 'one-time', 'custom', 'daily', 'unlimited'];
const day = /^\d{4}-\d\d-\d\d$/;

/** 返回一条品牌记录的全部错误；空数组表示通过 */
export function validate(p, today = new Date().toISOString().slice(0, 10)) {
  const e = [];
  const bad = (m) => e.push(`${p.name ?? '?'}：${m}`);
  if (!/^[a-z0-9-]+$/.test(p.slug ?? '')) bad('slug 不合法');
  if (!['site-owned', 'affiliate', 'none', 'unknown'].includes(p.relationship)) bad(`relationship 不合法 ${p.relationship}`);
  if (p.affiliateUrl) { if (!/^https:\/\//.test(p.affiliateUrl)) bad('推广链接不是 https'); if (p.relationship === 'none') bad('有推广链接却标为无商业关系'); }
  const c = p.compatibility ?? {};
  if (!['tested', 'documented', 'unknown', 'incompatible'].includes(c.status)) bad(`兼容状态不合法 ${c.status}`);
  const scope = c.appVersion && c.platforms?.length && c.formats?.length;
  if (c.status === 'tested') {
    if (!(scope && day.test(c.testDate ?? '') && c.checkedBy)) bad('标为已实测，但缺少版本、日期、平台、格式或测试人');
    if (c.importOk !== true || c.connectOk !== true) bad('标为已实测，但导入和连接没有分别记录为成功');
    if (!c.evidenceUrls?.length) bad('标为已实测，但没有脱敏证据');
  }
  if (c.status === 'documented') {
    if (!c.evidenceUrls?.length) bad('标为文档支持，但没有证据链接');
    if (!(c.platforms?.length && c.formats?.length)) bad('标为文档支持，但没写适用的平台和格式');
  }
  if (c.status === 'incompatible' && !(scope && day.test(c.testDate ?? '') && c.evidenceUrls?.length && c.notes)) bad('标为测试未通过，但缺少版本、平台、格式、日期、证据或范围说明');
  if (['unknown', 'incompatible'].includes(c.status) && p.publish) bad('没有兼容证据却设为发布');
  if (p.publish && !(p.suitable?.length && p.notSuitable?.length)) bad('准备发布，但没写适用与不适用条件');
  if (![null, 'unlimited'].includes(p.deviceLimit) && !(p.deviceLimit > 0)) bad('deviceLimit 不合法');
  if (![null, 'unlimited'].includes(p.concurrencyLimit) && !(p.concurrencyLimit > 0)) bad('concurrencyLimit 不合法');
  if (p.plans?.length && String(p.categories) !== String(categorize(p))) bad(`分类与条件不符，应为 ${categorize(p).join('、') || '空'}`);
  if (!p.plans?.length) bad('没有套餐');
  const seen = new Set();
  for (const x of p.plans ?? []) {
    const at = `${x.name}/${x.period}/${x.trafficGb}/${x.priceCny}`;
    if (seen.has(at)) bad(`套餐重复 ${at}`);
    seen.add(at);
    if (!(x.priceCny > 0)) bad(`${at} 价格无效`);
    if (!KINDS.includes(x.kind)) bad(`${at} 套餐类型无效 ${x.kind}`);
    if (!['month', 'total'].includes(x.trafficPeriod)) bad(`${at} 流量周期无效 ${x.trafficPeriod}`);
    if (!(x.period in MONTHS)) bad(`${at} 周期无效`);
    else if (x.periodMonths !== MONTHS[x.period]) bad(`${at} 周期月数应为 ${MONTHS[x.period]}`);
    if (!['custom', 'unlimited'].includes(x.kind) && !(x.trafficGb > 0)) bad(`${at} 缺少流量`);
    if (x.kind === 'unlimited' && x.trafficGb !== null) bad(`${at} 无限量套餐不应填写流量`);
    if ((x.kind === 'one-time') !== (x.period === 'one-time')) bad(`${at} 一次性套餐的类型与周期不一致`);
    if ((x.kind === 'daily') !== (x.period === 'day')) bad(`${at} 按天套餐的类型与周期不一致`);
    if (!day.test(x.verifiedAt ?? '') || x.verifiedAt > today) bad(`${at} 核实日期无效或在未来`);
    if (!x.sourceRef) bad(`${at} 没有来源`);
  }
  for (const k of ['planCheckedAt', 'promotionVerifiedAt']) if (p[k] && (!day.test(p[k]) || p[k] > today)) bad(`${k} 无效或在未来`);
  if (p.promotionCode && !p.promotionScope) bad('有优惠码但没写适用范围');
  // 长周期折合月价不应高于同名月付
  for (const x of (p.plans ?? []).filter((y) => y.kind === 'cycle' && y.periodMonths > 1)) {
    const m = p.plans.find((y) => y.kind === 'cycle' && y.name === x.name && y.trafficGb === x.trafficGb && y.period === 'month');
    if (m && perMonth(x) > m.priceCny) bad(`${x.name} ${x.period} 折合月价高于月付`);
  }
  if (!cheapestMonthly(p) || !maxMonthlyTraffic(p)) bad('算不出最低月付或最大流量');
  return e;
}

/** 默认顺序表必须和品牌一一对应 */
export const checkOrder = (list, order = PROVIDER_ORDER) => [
  ...list.filter((p) => !order.includes(p.slug)).map((p) => `${p.name}：没有写进 src/data/provider-order.mjs`),
  ...order.filter((s) => !list.some((p) => p.slug === s)).map((s) => `provider-order.mjs 里的 ${s} 没有对应的品牌资料`),
  ...order.filter((s, i) => order.indexOf(s) !== i).map((s) => `provider-order.mjs 重复写了 ${s}`),
];

if (isMain(import.meta.url)) {
  const list = walk(join(ROOT, 'src/data/providers')).map((f) => JSON.parse(readFileSync(f, 'utf8')));
  const errors = [...list.flatMap((p) => validate(p)), ...checkOrder(list)];
  const warnings = [];
  for (const k of ['id', 'slug', 'name']) { const v = list.map((p) => p[k]); if (new Set(v).size !== v.length) errors.push(`${k} 有重复`); }
  for (const p of list) if (p.logoPath && !existsSync(join(ROOT, 'src/assets/logos', p.logoPath))) errors.push(`${p.name} 标志文件不存在`);
  const age = (d) => Math.round((Date.now() - Date.parse(d)) / 864e5);
  for (const p of list) if (age(p.planCheckedAt) > 30) warnings.push(`${p.name} 价格已 ${age(p.planCheckedAt)} 天未核对`);
  for (const p of list) if (p.nodeCounts && !nodeCountsFit(p)) warnings.push(`${p.name} 的节点分项（${p.nodeCounts}）和总数、地区清单对不上，页面只显示总数；请向对方核实`);
  const missing = {};
  for (const p of list) for (const k of ['officialUrl', 'logoPath', 'refundPolicy', 'refundPolicyUrl', 'trial', 'payment', 'support', 'nodeRegions', 'notSuitable']) if (!p[k]) (missing[k] ??= []).push(p.name);
  for (const [k, v] of Object.entries(missing)) console.log(`缺失 ${k}：${v.length === list.length ? '全部' : v.join('、')}`);
  const plans = list.flatMap((p) => p.plans);
  console.log(`缺失续费规则：${plans.filter((x) => !x.renewalPolicy).length} / ${plans.length} 条套餐`);
  const count = (s) => list.filter((p) => p.compatibility.status === s).length;
  report('机场数据检查', errors, warnings, `${list.length} 家，${list.reduce((n, p) => n + p.plans.length, 0)} 条套餐；已实测 ${count('tested')}，文档支持 ${count('documented')}，待核实 ${count('unknown')}`);
}
