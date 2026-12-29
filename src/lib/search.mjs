// 站内搜索的匹配规则。搜索页、单元测试和 check:content 共用这一份

/** 标题、别名与报错、摘要、正文各自的权重 */
const WEIGHT = [10, 8, 4, 1];

/** @typedef {{ p: string, t: string, s?: string, d: string, k: string, b: string }} Entry p 地址、t 标题、s 标题后的说明（不参与匹配）、d 摘要、k 别名、b 正文 */

/**
 * 索引和输入走同一套处理：全角转半角，忽略大小写和连字符，标点当作空格，中文与英文数字之间断开。
 * 所以“Wi-Fi”等于“wifi”，“TUN模式”等于“TUN 模式”；版本号和文件名里的点保留。
 * @param {string} s
 */
export const norm = (s) => s.normalize('NFKC').toLowerCase()
  .replace(/[\u2010-\u2015-]+/g, '')
  .replace(/\.(?![a-z0-9])/g, ' ')
  .replace(/[\s,;:!?"'“”‘’()[\]{}<>、。·|]+/g, ' ')
  .replace(/([\u4e00-\u9fff])(?=[a-z0-9])/g, '$1 ')
  .replace(/([a-z0-9])(?=[\u4e00-\u9fff])/g, '$1 ')
  .trim();

/** @param {Entry[]} list */
export const prepare = (list) => list.map((e) => ({ ...e, n: [e.t, e.k, e.d, e.b].map(norm) }));

/** 提问时常带、但对查找没有帮助的词 */
const FILLER = new Set(['怎么', '怎样', '如何', '为什么', '什么', '哪里', '哪个', '请问', '可以', '能', '能不能', '是', '有', '没有', '的', '了', '吗', '呢', '啊', '在', '和', '我', '要', '用']);
/** 把连写的中文按词拆开，例如“设备数量”拆成“设备”“数量”。浏览器不支持分词时原样返回 @param {string[]} words */
const split = (words) => {
  if (typeof Intl.Segmenter !== 'function') return words;
  const cut = new Intl.Segmenter('zh', { granularity: 'word' });
  return words.flatMap((w) => [...cut.segment(w)].map((x) => x.segment)).filter((w) => !FILLER.has(w));
};

/** 一个词在标题、别名、摘要、正文里出现的得分 @param {string[]} fields @param {string} w */
const hit = (fields, w) => fields.reduce((sum, f, i) => sum + (f.includes(w) ? WEIGHT[i] : 0), 0);

/**
 * 每个词都要出现才算命中；整句连在一起出现的排在前面。整句找不到时，再按中文词拆开找一次。
 * 返回全部结果，由页面决定显示多少
 * @param {ReturnType<typeof prepare>} entries
 * @param {string} raw
 */
export function find(entries, raw) {
  const phrase = norm(raw);
  const words = phrase.split(' ').filter(Boolean);
  /** @param {string[]} list */
  const match = (list) => (list.length ? entries : []).map((e) => {
    const each = list.map((w) => hit(e.n, w));
    if (each.includes(0)) return { e, score: 0 };
    return { e, score: each.reduce((a, b) => a + b, 0) + (list.length > 1 ? hit(e.n, phrase) * 2 : 0) };
  }).filter((h) => h.score).sort((a, b) => b.score - a.score).map((h) => h.e);
  const whole = match(words);
  return whole.length ? whole : match(split(words));
}

/**
 * 把一整段提示粘贴进来，往往没有一页包含全部的词。find 没有结果时再用它：
 * 按词拆开，命中一半以上（并且不少于两个词）的页面都算接近，命中词数多的在前
 * @param {ReturnType<typeof prepare>} entries
 * @param {string} raw
 */
export function nearest(entries, raw) {
  const words = [...new Set(split(norm(raw).split(' ').filter(Boolean)))];
  const need = Math.max(2, Math.ceil(words.length / 2));
  return entries.map((e) => { const each = words.map((w) => hit(e.n, w)).filter(Boolean); return { e, n: each.length, score: each.reduce((a, b) => a + b, 0) }; })
    .filter((h) => h.n >= need).sort((a, b) => b.n - a.n || b.score - a.score).map((h) => h.e);
}
