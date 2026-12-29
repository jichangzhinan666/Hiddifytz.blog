// 用 src/data/providers 的数据重写 README 里的机场表格：npm run gen:readme
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, isMain, walk } from './lib.mjs';
import { PROVIDER_ORDER } from '../src/data/provider-order.mjs';
import { cheapestMonthly, cheapestYearly, maxMonthlyTraffic, perMonthText, yuan } from '../src/lib/pricing.mjs';

const START = '<!-- 机场表格开始：由 npm run gen:readme 生成，不要手工修改 -->';
const END = '<!-- 机场表格结束 -->';

export const loadProviders = () => {
  const all = walk(join(ROOT, 'src/data/providers')).map((f) => JSON.parse(readFileSync(f, 'utf8')));
  return PROVIDER_ORDER.map((slug) => all.find((p) => p.slug === slug));
};

const cell = (s) => String(s).replace(/\|/g, '\\|').replace(/\s*\n\s*/g, ' ');
const table = (head, rows) => [`| ${head.join(' | ')} |`, `|${head.map(() => '---').join('|')}|`, ...rows.map((r) => `| ${r.map(cell).join(' | ')} |`)].join('\n');
const logo = (p) => (p.logoPath ? `<img src="src/assets/logos/${encodeURIComponent(p.logoPath)}" width="72" alt=""><br>` : '');

const promo = (p) => (p.promotionCode
  ? [`\`${p.promotionCode}\` ${p.promotionDiscount}`, `适用：${p.promotionScope}`, p.promotionExcludes && `不适用：${p.promotionExcludes}`, p.promotionLimit].filter(Boolean).join('<br>')
  : '没有');
const yearly = (p) => {
  const y = cheapestYearly(p);
  return y ? `${yuan(y.priceCny)}/年<br>${perMonthText(y)}<br>每月 ${y.trafficGb} GB` : '没有';
};

export function renderProviders(list) {
  const main = table(['品牌与推广链接', '最低月付', '最低常规年付', '优惠码'], list.map((p) => {
    const low = cheapestMonthly(p);
    const go = p.affiliateUrl ? `<br>[前往${/^[A-Za-z0-9]/.test(p.name) ? ' ' : ''}${p.name}（推广）](${p.affiliateUrl})` : '';
    return [`${logo(p)}**${p.name}**${go}`, `${yuan(low.priceCny)}/月<br>${low.trafficGb} GB`, yearly(p), promo(p)];
  }));
  const more = table(['品牌', '最大月付档', '设备', '退款', '试用', '不太适合'], list.map((p) => {
    const max = maxMonthlyTraffic(p);
    return [`**${p.name}**`, `${max.trafficGb} GB<br>${yuan(max.priceCny)}/月`, p.deviceRule ?? '未写明', p.refundPolicy ?? '未写明', p.trial ?? '未写明', p.notSuitable?.join('；') ?? '资料没有写'];
  }));
  const days = [...new Set(list.map((p) => p.planCheckedAt))].sort();
  const late = list.filter((p) => p.planCheckedAt !== days[0]).map((p) => `${p.name} ${p.planCheckedAt}`);
  return [
    `共 ${list.length} 家。价格和优惠码由站长核实，核对日期 ${days[0]}${late.length ? `（${late.join('、')}）` : ''}。表里的价格没有折算优惠码，实付以结算页为准。`,
    main,
    `<details>\n<summary><b>展开看设备、退款、试用和不太适合的人</b></summary>\n\n${more}\n\n</details>`,
  ].join('\n\n');
}

/** 换掉两个标记之间的内容 */
export function fillReadme(text, list) {
  const a = text.indexOf(START), b = text.indexOf(END);
  if (a < 0 || b < a) throw new Error('README.md 里找不到机场表格的开始和结束标记');
  return `${text.slice(0, a + START.length)}\n\n${renderProviders(list)}\n\n${text.slice(b)}`;
}

if (isMain(import.meta.url)) {
  const file = join(ROOT, 'README.md');
  const list = loadProviders();
  writeFileSync(file, fillReadme(readFileSync(file, 'utf8').replace(/\r\n/g, '\n'), list));
  console.log(`README.md 的机场表格已更新，${list.length} 家`);
}
