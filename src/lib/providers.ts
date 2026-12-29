import type { ImageMetadata } from 'astro';
import { PROVIDER_ORDER } from '../data/provider-order.mjs';
import { SITE, page } from './site';

export type Plan = {
  /** cycle 周期套餐；annual-mini 年付小包；one-time 不限时流量包；custom 定制；daily 按天；unlimited 不限流量（后两种目前没有品牌使用） */
  name: string; kind: 'cycle' | 'annual-mini' | 'one-time' | 'custom' | 'daily' | 'unlimited'; trafficGb: number | null; trafficPeriod: 'month' | 'total';
  /** 流量多久恢复一次；null 表示资料没有写 */
  refresh: string | null;
  renewalPolicy: string | null; conditions: string | null; verifiedAt: string; sourceRef: string;
  period: 'day' | 'month' | 'quarter' | 'half-year' | 'year' | 'two-year' | 'three-year' | 'one-time'; periodMonths: number | null; priceCny: number;
};
export type Category = 'budget' | 'high-traffic' | 'multi-device' | 'long-term';
/** 分类名称与准入条件，筛选器、品牌卡和方法页共用；判断逻辑在 scripts/import-providers.mjs 的 categorize */
export const CATEGORY_LABEL: Record<Category, string> = { budget: '低预算', 'high-traffic': '大流量', 'multi-device': '多设备', 'long-term': '长期使用' };
export const CATEGORY_RULE: Record<Category, string> = { budget: '常规月付不超过 ¥20', 'high-traffic': '有每月 1000 GB 以上的月付档', 'multi-device': '写明不限设备，也不限同时在线', 'long-term': '有常规年付，且“退款”一栏没写未公开、未公布或未见' };
export type Provider = {
  id: string; name: string; slug: string; logoPath: string | null; englishName: string | null; aliases: string | null; founded: string | null;
  officialUrl: string | null; affiliateUrl: string | null; relationship: 'site-owned' | 'affiliate' | 'none' | 'unknown';
  promotionCode: string | null; promotionDiscount: string | null; promotionScope: string | null; promotionExcludes: string | null; promotionLimit: string | null; promotionVerifiedAt: string | null;
  planSource: string | null; planCheckedAt: string | null; plans: Plan[]; longTermDiscount: string | null;
  compatibility: { status: 'tested' | 'documented' | 'unknown' | 'incompatible'; formats: string[]; platforms: string[]; appVersion: string | null; testDate: string | null; importOk: boolean | null; connectOk: boolean | null; evidenceUrls: string[]; notes: string; checkedBy: string | null };
  clashImport: string | null; /** 资料写明能导入哪些第三方客户端 */ thirdPartyClients: string | null; subscriptionAccess: string | null; /** 对方关于订阅链接的提醒 */ linkRule: string | null; lineType: string | null; multiplier: string | null; /** 商家的速度说法，本站没有测过 */ speedClaims: string[] | null; protocols: string[]; nodeRegions: string | null; nodeCounts: string | null; /** 资料另外记下的旧节点数，和现在的总数不同 */ nodeHistory: string | null; /** 节点和其他套餐不同的套餐，写成“套餐名：节点” */ planNodes: string[] | null; systems: string | null;
  deviceLimit: 'unlimited' | number | null; deviceRule: string | null; concurrencyLimit: 'unlimited' | number | null; trafficRules: string[] | null;
  refundPolicy: string | null; refundPolicyUrl: string | null; trial: string | null; payment: string | null; support: string | null; supportHours: string | null; /** 这一家特有的防骗提醒 */ cautions: string[] | null;
  /** 适合与不太适合的人，人工填写。notSuitable 改写自资料库的“不太适合谁”，不增减条目，品牌卡会显示；suitable 在发布详情页前补上 */
  suitable: string[] | null; notSuitable: string[] | null;
  categories: Category[]; publish: boolean;
};

const files = import.meta.glob<Provider>('../data/providers/*.json', { eager: true, import: 'default' });
/** 站长指定的默认顺序。比较表另按各页写明的指标排列，数字相同时沿用这个顺序 */
const place = (p: Provider) => { const i = PROVIDER_ORDER.indexOf(p.slug); return i < 0 ? PROVIDER_ORDER.length : i; };
export const PROVIDERS: Provider[] = Object.values(files).sort((a, b) => place(a) - place(b));

const logos = import.meta.glob<ImageMetadata>('../assets/logos/*.webp', { eager: true, import: 'default' });
export const logoOf = (p: Provider) => (p.logoPath ? logos[`../assets/logos/${p.logoPath}`] ?? null : null);

/** 详情页只在有兼容证据（已实测或服务商文档写明 Hiddify）且人工开启 publish 时生成 */
export const hasDetail = (p: Provider) => p.publish && (p.compatibility.status === 'tested' || p.compatibility.status === 'documented');

export const COMPAT_LABEL = { tested: '已实测', documented: '文档写明支持', unknown: 'Hiddify 适配待核实', incompatible: '测试未通过' } as const;
export const RELATION_LABEL = { 'site-owned': '站长自营', affiliate: '推广合作', none: '无商业关系', unknown: '关系待确认' } as const;
/** 站长自己经营的品牌，凡是出现在比较表里都要当场标明 */
export const OWNED = PROVIDERS.filter((p) => p.relationship === 'site-owned');
export const PARTNERS = PROVIDERS.filter((p) => p.relationship === 'affiliate');
/** 品牌名和汉字相接的一侧是英文或数字时补一个空格：“前往 Firefly”“飞V 只写明” */
export const afterHan = (s: string) => s.replace(/^[A-Za-z0-9]/, ' $&');
export const beforeHan = (s: string) => s.replace(/[A-Za-z0-9]$/, '$& ');
/** “退款”一栏的文字。只写“特殊商品不支持退款”的，补上读者该做什么 */
const partly = (p: Provider) => /.不支持退款/.test(p.refundPolicy ?? '');
const askFirst = '下单前先问客服你买的这款算不算';
export const refundText = (p: Provider) => (partly(p) ? `${p.refundPolicy}，${askFirst}` : p.refundPolicy ?? '未写明');
/** 哪几家不能退款，用在没有“退款”一栏的地方 */
export const REFUND_WARNING = [
  `${beforeHan(PROVIDERS.filter((p) => /^不支持/.test(p.refundPolicy ?? '')).map((p) => p.name).join('、'))}写明不支持退款`,
  ...PROVIDERS.filter(partly).map((p) => `${beforeHan(p.name)}写明“${p.refundPolicy}”，没说哪些算，${askFirst}`),
].join('；');
/** 价格核对日；各家不同日时显示起止 */
const span = (list: Provider[]) => { const d = list.map((p) => p.planCheckedAt!).sort(); return d[0] === d.at(-1) ? d[0] : `${d[0]} 至 ${d.at(-1)}`; };
export const PROVIDER_DATE = span(PROVIDERS);
/** 有适配证据的品牌数 */
export const VERIFIED = PROVIDERS.filter((p) => p.compatibility.status === 'tested' || p.compatibility.status === 'documented').length;
/** 机场栏目各页标题下的资料行 */
export const providerFacts = (path: string): [string, string][] => [
  ['作者', SITE.author], ['更新', page(path).updated], ['价格核对', PROVIDER_DATE],
  ['适配核实', VERIFIED ? `${VERIFIED} 家有证据，其余待核实` : `${PROVIDERS.length} 家都待核实，未做实测`],
];
/** 资料来自几版资料库就列几条；从另一版补进来的品牌要点名 */
const editions = [...new Set(PROVIDERS.map((p) => p.planSource!))].map((title) => ({ title, list: PROVIDERS.filter((p) => p.planSource === title) })).sort((a, b) => b.list.length - a.list.length);
export const PROVIDER_SOURCES = [
  ...editions.map(({ title, list }, i) => ({ title, checkedAt: span(list), note: i ? `只取了其中的 ${list.map((p) => p.name).join('、')}，同样由站长核实` : '套餐、价格、优惠码、设备规则、退款与客服渠道，由站长整理并核实' })),
  { title: 'Hiddify 官方：订阅与链接格式说明', url: 'https://hiddify.com/app/URL-Scheme/', checkedAt: '2026-12-27', note: 'Hiddify 能读取哪些格式' },
];