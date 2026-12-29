// 从站长的机场资料库 MD 生成 src/data/providers/*.json。
// 用法：node scripts/import-providers.mjs "C:\\path\\机场资料库_前20家_2026-12-23.md"
// 从另一份资料库补个别品牌：在后面加 --only=U1S1（多家用逗号隔开），其他品牌不会改动。
// 只搬运资料里写明的字段；没有写的留 null，不推断 Hiddify 兼容性。
// 已存在的 JSON 中，人工维护的字段（compatibility、relationship、suitable、notSuitable、publish、officialUrl、refundPolicyUrl）会保留；
// 套餐、价格和其他字段以资料为准，会被覆盖。
// 资料里的速度说法单独放进 speedClaims，页面会标明“商家说明，本站未测”。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'src/data/providers');

const SLUGS = {
  灵动云: ['lingdongyun', '01_灵动云.webp'],
  暮光加速: ['twilight', '02_暮光加速.webp'],
  微风网络: ['breezenet', '03_微风网络_Breezenet.webp'],
  飞猫云: ['flycat', '04_飞猫云.webp'],
  大佬云: ['dalaoyun', '05_大佬云.webp'],
  飞V: ['flyv', '06_飞V.webp'],
  浪网: ['wavenet', '08_浪网_WaveNet.webp'],
  隐形人: ['invisible', '07_隐形人.webp'],
  梯子云: ['laddercloud', '15_梯子云_LadderCloud.webp'],
  无忧连接: ['wuyoulink', '09_无忧.webp'],
  Firefly: ['firefly', '10_Firefly.webp'],
  全球云: ['quanqiu', '11_全球云.webp'],
  唯兔云: ['onlyrabbit', '12_唯兔云_V2云.webp'],
  灵猫网络: ['civetnet', '13_灵猫.webp'],
  跨界云: ['kuajie', '29_跨界.webp'],
  闪跃: ['flashleap', '14_闪跃_FlashLeap.webp'],
  Sogo云: ['sogo', '21_Sogo云.webp'],
  星岛梦: ['stardream', '16_星岛梦_StarDream.webp'],
  光速云: ['lightspeed', '17_光速云_LightSpeed.webp'],
  U1S1: ['u1s1', '18_U1S1_有一说一.webp'],
  神行加速: ['shenxing', null],
};

const PERIODS = {
  月付: ['month', 1], 季付: ['quarter', 3], 半年付: ['half-year', 6],
  年付: ['year', 12], 两年付: ['two-year', 24], 三年付: ['three-year', 36],
};
const KIND_BY_GROUP = [
  [/^周期套餐/, 'cycle'], [/^长周期/, 'long'], [/^年付(小包|轻量版)/, 'annual-mini'],
  [/^不限时流量包/, 'one-time'], [/^独享/, 'custom'],
];

const gb = (s) => {
  const m = s.match(/([\d.]+)\s*(GB|TB)/);
  return m ? (m[2] === 'TB' ? Math.round(Number(m[1]) * 1000) : Number(m[1])) : null;
};
const splitItem = (line) => {
  const i = line.indexOf('：');
  return i < 0 ? null : [line.slice(0, i).trim(), line.slice(i + 1).trim()];
};
const conditionOf = (name, rest) => {
  const parts = [];
  const inName = name.match(/（(.+?)）/);
  if (inName) parts.push(inName[1]);
  for (const m of rest.matchAll(/（(.+?)）/g)) parts.push(m[1]);
  // 价格后面没有放进括号的说明，例如“¥680/月，细节以客服报价为准”
  const tail = rest.replace(/（.+?）/g, '').match(/¥[\d.]+(?:\/[月年])?[，,]\s*([^¥｜]+)$/);
  if (tail) parts.push(tail[1].trim());
  // 名称后的纯英文括注是套餐英文名，不是购买条件；IEPL、IPLC 例外，它们说明线路
  return parts.map((x) => (/^(IEPL|IPLC)$/.test(x) ? `${x} 专线` : x)).filter((x) => !/^[\x20-\x7e]+$/.test(x));
};
const cleanName = (name) => name.replace(/（.+?）/g, '').trim();

const RENEWAL = /续费|付费重置/;
const REFRESH = /刷新|重置/;
const SPEED = /限速|降速|[GM]bps/;
/** 把资料里的刷新说明缩成统一的短语；认不出时原样返回 */
export const refreshText = (s) => {
  const from = /购买/.test(s) && !/自然月/.test(s) ? '，从购买日算起' : /订单日/.test(s) ? '，按订单日' : '';
  if (/自然月/.test(s)) return /购买日/.test(s) ? '每月重置（自然月 1 日或购买日，以账户显示为准）' : '每自然月重置';
  if (/每 30 天/.test(s)) return `每 30 天刷新${from}`;
  if (/每月|按月/.test(s)) return `每月重置${from}`;
  return s;
};
/** 单个套餐的刷新周期：先看套餐自己的说明，再看点名它的规则，最后才用全品牌通用规则。资料没写就返回 null */
export const refreshOf = (plan, own, rules) => {
  if (plan.kind === 'one-time') return null;
  const list = rules.flatMap((r) => r.split('；')).filter((r) => REFRESH.test(r) && !/重置包|加油包|复购/.test(r));
  const named = list.find((r) => { const m = r.match(/^(.+?)(?:套餐)?(?:从购买日起)?每 30 天/); return m && !/^(周期|所有)/.test(m[1]) && (plan.name.includes(m[1]) || m[1].includes(plan.name)); });
  const more = named && refreshText(named);
  if (own) return more?.startsWith(refreshText(own)) ? more : refreshText(own);
  if (more) return more;
  if (plan.kind === 'custom') return null;
  const long = list.find((r) => /^季付及以上/.test(r));
  if (long) return plan.kind === 'cycle' && plan.periodMonths >= 3 ? refreshText(long) : null;
  const cycle = list.find((r) => /^(所有)?周期套餐/.test(r));
  if (cycle) return plan.kind === 'cycle' ? refreshText(cycle) : null;
  const all = list.find((r) => /^(流量从购买|按订单日|每 30 天|每自然月)/.test(r));
  return all ? refreshText(all) : null;
};

/** only 给出品牌名时只解析这几家，资料库里没登记 slug 的其他品牌会跳过 */
export function parseProviders(text, only = null) {
  const lines = text.split(/\r?\n/);
  const heads = [];
  for (let i = 1; i < lines.length; i++) if (/^={10,}$/.test(lines[i])) heads.push(i - 1);
  const sourceDate = text.match(/^更新日期：(\d{4}-\d{2}-\d{2})/m)?.[1] ?? null;
  const out = [];
  heads.forEach((start, n) => {
    const block = lines.slice(start, heads[n + 1] ?? lines.length);
    const field = (label) => {
      const l = block.find((x) => x.startsWith(`- ${label}：`) || x.startsWith(`- ${label}: `));
      return l ? l.slice(l.search(/[：:]/) + 1).trim() : null;
    };
    // 「八、客服与防骗」里同名条目出现两次（说明 + 字段），以最后一次为准
    const lastField = (label) => {
      const l = block.filter((x) => x.startsWith(`- ${label}：`)).at(-1);
      return l ? l.slice(l.indexOf('：') + 1).trim() : null;
    };
    // 名称后面括注的是别名，“别名”一栏里已经有了
    const name = field('中文名')?.replace(/（.+?）$/, '');
    if (!name || (only && !only.includes(name))) return;
    const map = SLUGS[name];
    if (!map) throw new Error(`未登记 slug：${name}`);
    const checkedAt = block.join('\n').match(/(\d{4}-\d{2}-\d{2}) 核对/)?.[1] ?? null;

    const plans = [];
    const ownRefresh = new Map();
    let kind = null;
    let inPlans = false;
    let inRules = false;
    const trafficRules = [];
    const longTerm = [];
    for (let i = 0; i < block.length; i++) {
      const l = block[i];
      if (/^-{10,}$/.test(block[i + 1] ?? '')) {
        inPlans = /^三、/.test(l); inRules = /^四、/.test(l); kind = null; continue;
      }
      if (inRules && l.startsWith('- ')) trafficRules.push(l.slice(2).trim());
      if (!inPlans) continue;
      const group = l.match(/^- (.+?)：\s*$/);
      if (group) { kind = KIND_BY_GROUP.find(([re]) => re.test(group[1]))?.[1] ?? null; continue; }
      if (!kind || !/^\s{2,}- /.test(l)) { if (/^\S/.test(l)) kind = null; continue; }
      const item = l.replace(/^\s*- /, '').trim();
      if (kind === 'long') {
        const kv = splitItem(item);
        if (!kv || !/¥/.test(item)) { longTerm.push(item); continue; }
        // 飞V：长周期价格单列一行，流量沿用同名月付套餐
        const base = plans.find((p) => p.name === kv[0]);
        if (!base) throw new Error(`长周期套餐找不到月付档：${name} ${kv[0]}`);
        for (const m of kv[1].matchAll(/(三年付|两年付|半年付|年付|季付)\s*¥([\d.]+)/g))
          plans.push({ ...base, period: PERIODS[m[1]][0], periodMonths: PERIODS[m[1]][1], priceCny: Number(m[2]) });
        continue;
      }
      const kv = splitItem(item);
      if (!kv) continue;
      const [rawName, rest] = kv;
      const parts = conditionOf(rawName, rest).flatMap((x) => x.split('；'));
      const renewal = parts.filter((x) => RENEWAL.test(x));
      const refresh = kind === 'one-time' ? [] : parts.filter((x) => REFRESH.test(x) && !RENEWAL.test(x));
      const kept = parts.filter((x) => !renewal.includes(x) && !refresh.includes(x));
      if (refresh.length) ownRefresh.set(cleanName(rawName), refresh[0]);
      // 定制套餐没有流量数字时，保留价格前面的说明，例如“流量按需定制，¥600/月”
      const head = rest.split('¥')[0].replace(/（.+?）/g, '').replace(/[，,\s]+$/, '').trim();
      if (kind === 'custom' && head && gb(head) === null) kept.unshift(head);
      const common = {
        name: cleanName(rawName), kind, trafficGb: gb(rest.split('¥')[0]),
        trafficPeriod: kind === 'one-time' ? 'total' : 'month', refresh: null,
        renewalPolicy: renewal.length ? renewal.join('；') : null, conditions: kept.length ? kept.join('；') : null,
        verifiedAt: checkedAt, sourceRef: `机场资料库 ${sourceDate} · ${name} · 三、套餐与价格`,
      };
      const add = (key, price) => plans.push({ ...common, period: PERIODS[key][0], periodMonths: PERIODS[key][1], priceCny: price });
      const multi = [...rest.matchAll(/(三年付|两年付|半年付|年付|季付|月付)\s*¥([\d.]+)/g)];
      if (kind === 'one-time') {
        plans.push({ ...common, period: 'one-time', periodMonths: null, priceCny: Number(rest.match(/¥([\d.]+)/)[1]) });
      } else if (multi.length) multi.forEach((m) => add(m[1], Number(m[2])));
      else {
        const m = rest.match(/¥([\d.]+)\/(月|年)/);
        if (!m) throw new Error(`无法解析：${name} ${item}`);
        add(m[2] === '月' ? '月付' : '年付', Number(m[1]));
      }
    }

    // 飞V、梯子云的线路类型写成下级列表，合并成一句
    const nested = (re) => {
      const i = block.findIndex((x) => re.test(x));
      if (i < 0) return null;
      const items = [];
      for (let j = i + 1; /^\s+- /.test(block[j] ?? ''); j++) items.push(block[j].trim().slice(2).replace(/\s*x\d+节点/, ''));
      return items.join('；');
    };
    for (const p of plans) p.refresh = refreshOf(p, ownRefresh.get(p.name), trafficRules);

    // 「二、线路与节点」：各地区节点数多数单列一行，飞V 写在线路类型的下级列表里；个别套餐另有一套节点
    const from = block.findIndex((x) => /^二、/.test(x));
    const to = block.findIndex((x, i) => i > from && /^三、/.test(x));
    const nodeLines = from < 0 ? [] : block.slice(from, to < 0 ? undefined : to);
    const counted = nodeLines.map((x) => x.match(/^\s+- (.+?)：.*x(\d+)节点$/)).filter(Boolean).map((m) => `${m[1]} ${m[2]}`);
    const planNodes = nodeLines.map((x) => x.match(/^- (.+?)节点：(.+)$/)).filter(Boolean).map((m) => `${m[1]}：${m[2].trim()}`);
    // 每家都有的“只通过官网注册购买”不用重复，只留这一家特有的提醒
    const cautions = block.filter((x) => x.startsWith('- 防骗提醒：')).map((x) => x.slice(7).trim()).filter((x) => !/^只通过官网注册购买/.test(x));

    // 速度类说法没有本站测速支持，从规则、倍率和线路说明里拆出来单独存放
    const speed = trafficRules.filter((r) => SPEED.test(r)).map((r) => r.replace(/（品牌说明）|^品牌资料写/g, ''));
    const strip = (s) => {
      if (!s || !SPEED.test(s)) return s;
      return s.split('；').map((seg) => {
        const bits = seg.split('，');
        const scope = seg.includes('为') && s.includes('；') ? seg.split('为')[0] : '';
        for (const b of bits.filter((x) => SPEED.test(x))) speed.push(scope ? `${b}（${scope}）` : b);
        return bits.filter((x) => !SPEED.test(x)).join('，');
      }).join('；');
    };
    const rules = trafficRules.filter((r) => !SPEED.test(r));
    const other = field('电视盒子、软路由等其他设备');
    const deviceRule = [field('设备数'), other && `电视盒子、软路由等其他设备${other}`].filter(Boolean).join('；') || null;
    const lineType = strip(field('线路类型') ?? nested(/^- .*线路类型.*：\s*$/));
    const multiplier = strip(field('倍率') ?? null);
    out.push({
      id: String(out.length + 1).padStart(2, '0'),
      name, slug: map[0], logoPath: map[1],
      englishName: field('英文名') ?? field('英文品牌'), aliases: field('别名'),
      founded: field('成立时间'),
      officialUrl: field('官网'),
      affiliateUrl: field('推广链接'),
      relationship: 'affiliate',
      promotionCode: field('优惠码'),
      promotionDiscount: field('折扣')?.match(/^[\d.]+ 折/)?.[0] ?? null,
      promotionScope: field('适用套餐'),
      promotionExcludes: field('不适用'),
      promotionLimit: field('使用限制'),
      // 站长核实资料库时价格和优惠码一起核对，所以用同一个日期
      promotionVerifiedAt: field('优惠码') ? checkedAt : null,
      planSource: `站长机场资料库（${sourceDate} 版）`,
      planCheckedAt: checkedAt,
      plans, longTermDiscount: longTerm.length ? longTerm.join('；') : null,
      compatibility: {
        status: 'unknown', formats: [], platforms: [], appVersion: null, testDate: null,
        importOk: null, connectOk: null, evidenceUrls: [], notes: '资料未提到 Hiddify，本站也没有用这家的订阅做过导入与连接测试。', checkedBy: null,
      },
      clashImport: field('可导入 Clash'), thirdPartyClients: field('第三方客户端'),
      subscriptionAccess: field('订阅链接获取'),
      linkRule: [field('提醒')].find((x) => /订阅链接/.test(x ?? '')) ?? null,
      lineType, multiplier, speedClaims: speed.length ? [...new Set(speed)] : null,
      protocols: (field('协议') ?? field('线路特点')?.match(/VLESS/)?.[0] ?? '').split(/[、,]/).map((s) => s.trim()).filter(Boolean),
      nodeRegions: field('节点地区')?.replace(/(\d)个/g, '$1 个') ?? null,
      nodeCounts: field('各地区节点数') ?? (counted.join('、') || null), nodeHistory: field('历史记录'), planNodes: planNodes.length ? planNodes : null,
      systems: field('支持系统'),
      deviceLimit: /不限/.test(deviceRule ?? '') ? 'unlimited' : null,
      // 只有资料写明“同时在线”才算说明了并发；“不限设备”本身不等于不限并发
      deviceRule, concurrencyLimit: /不限同时在线|可同时在线/.test(deviceRule ?? '') ? 'unlimited' : null,
      trafficRules: rules.length ? rules : null,
      refundPolicy: lastField('退款'), refundPolicyUrl: null,
      trial: lastField('试用'), payment: [lastField('付款方式'), field('付款提示')].filter(Boolean).join('；') || null,
      support: lastField('客服渠道'), supportHours: lastField('客服时间'),
      cautions: cautions.length ? cautions : null,
      suitable: null, notSuitable: null, categories: [], publish: false,
    });
  });
  return out;
}

/** 分类条件与页面上写出来的完全一致：见 src/lib/providers.ts 的 CATEGORY_RULE */
export function categorize(p) {
  const cycle = p.plans.filter((x) => x.kind === 'cycle' && !/限时/.test(x.conditions ?? ''));
  const monthly = cycle.filter((x) => x.period === 'month');
  const cats = [];
  if (monthly.some((x) => x.priceCny <= 20)) cats.push('budget');
  if (monthly.some((x) => x.trafficGb >= 1000)) cats.push('high-traffic');
  if (p.deviceLimit === 'unlimited' && p.concurrencyLimit === 'unlimited') cats.push('multi-device');
  if (cycle.some((x) => x.period === 'year') && p.refundPolicy && !/未公布|未公开|未见/.test(p.refundPolicy)) cats.push('long-term');
  return cats;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [src, ...flags] = process.argv.slice(2);
  if (!src) { console.error('缺少资料库路径'); process.exit(1); }
  const only = flags.find((x) => x.startsWith('--only='))?.slice(7).split(/[,，]/).filter(Boolean) ?? null;
  const list = parseProviders(fs.readFileSync(src, 'utf8'), only);
  const absent = only?.filter((n) => !list.some((p) => p.name === n)) ?? [];
  if (absent.length) { console.error(`资料库里没有：${absent.join('、')}`); process.exit(1); }
  fs.mkdirSync(OUT, { recursive: true });
  let lastId = Math.max(0, ...fs.readdirSync(OUT).filter((f) => f.endsWith('.json')).map((f) => Number(JSON.parse(fs.readFileSync(path.join(OUT, f), 'utf8')).id)));
  for (const p of list) {
    p.categories = categorize(p);
    const file = path.join(OUT, `${p.slug}.json`);
    if (fs.existsSync(file)) {
      const old = JSON.parse(fs.readFileSync(file, 'utf8'));
      p.id = old.id;
      p.compatibility = { ...p.compatibility, ...old.compatibility };
      for (const k of ['relationship', 'suitable', 'notSuitable', 'publish', 'refundPolicyUrl']) p[k] = old[k] ?? p[k];
      p.officialUrl = old.officialUrl ?? p.officialUrl;
    } else p.id = String(++lastId).padStart(2, '0');
    fs.writeFileSync(file, JSON.stringify(p, null, 2) + '\n');
    console.log(`${p.id} ${p.name} 套餐行 ${p.plans.length} 分类 ${p.categories.join(',')}`);
  }
  console.log(`共 ${list.length} 家`);
}
