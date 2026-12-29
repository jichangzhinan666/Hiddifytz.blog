const cut = new Intl.Segmenter('zh', { granularity: 'word' });
/** 分词器会从中间切开的词 */
const KEEP = /(客户端|安装包|不通的原因)/;
/**
 * 把标题切成不该拆开的短语，模板在短语之间放 <wbr>，配合 word-break: keep-all，手机上就不会把“梯子”断成两行。
 * 标点跟前一段；单字跟后一段，句尾单字和“的、了、吗、呢”跟前一段。
 */
export const phrases = (text: string) => {
  const parts = text.split(KEEP).flatMap((s) => (KEEP.test(s) ? [s] : [...cut.segment(s)].map((x) => x.segment)));
  const out: string[] = [];
  let glue = false;
  parts.forEach((p, i) => {
    const single = /^[\u4e00-\u9fff]$/.test(p);
    const back = /^[\s，。？！、：；）”’》.,:;!?)]+$/.test(p) || (single && (i === parts.length - 1 || /[的了吗呢]/.test(p)));
    if (out.length && (glue || back)) out[out.length - 1] += p;
    else out.push(p);
    glue = /[（“‘《(]$/.test(p) || (single && !back);
  });
  return out;
};

/** 正文里的日期、短代码（.ovpn、vless://）和带连字符的名称不在中间换行 */
export const keepWhole = (html: string) => html
  .replace(/<code>([^<]{1,16})<\/code>/g, '<code class="nb">$1</code>')
  .split(/(<[^>]*>)/)
  .map((s) => (s.startsWith('<') ? s : s.replace(/\d{4}-\d{2}-\d{2}|SHA-256|sing-box|Wi-Fi/g, '<span class="nb">$&</span>')))
  .join('');
