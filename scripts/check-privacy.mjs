import { existsSync, readFileSync } from 'node:fs';
import { extname, join } from 'node:path';
import { DIST, ROOT, isMain, rel, report, walk } from './lib.mjs';

const PUBLIC_IP = new Set(['127.0.0.1', '0.0.0.0', '8.8.8.8', '1.1.1.1', '223.5.5.5']);
const HOLDER = /example\.(invalid|com|org)|…|\.\.\./;
/** 返回文本里疑似凭据或个人信息的片段（已打码）；allow 是站长在 site.ts 里公开的联系邮箱 */
export function findSecrets(text, allow = null) {
  const out = [];
  const add = (kind, v) => out.push(`${kind}：${v.slice(0, 14)}…（${v.length} 字符）`);
  for (const m of text.matchAll(/(?<![\d.])(?:\d{1,3}\.){3}\d{1,3}(?![\d.])/g)) if (m[0].split('.').every((n) => +n < 256) && !PUBLIC_IP.has(m[0])) add('IP 地址', m[0]);
  for (const m of text.matchAll(/\b[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\b/gi)) add('UUID', m[0]);
  for (const m of text.matchAll(/\b(?:vless|vmess|trojan|ss|ssr|tuic|hy2|hysteria2?|anytls|ssh):\/\/[A-Za-z0-9+/=_@:.%-]{16,}/gi)) if (!HOLDER.test(m[0])) add('节点链接', m[0]);
  for (const m of text.matchAll(/https?:\/\/[^\s"'<>）]+(?:\/api\/v1\/client\/subscribe|\/sub\/|[?&](?:token|access_token|key|uuid)=)[^\s"'<>）]*/gi)) if (!HOLDER.test(m[0])) add('订阅地址', m[0]);
  for (const m of text.matchAll(/[\w.+-]+@[\w-]+\.[\w.]{2,}/g)) if (!/@(astrojs|types|eslint|\dx)|example\./.test(m[0]) && m[0].replace(/\.+$/, '') !== allow) add('邮箱', m[0]);
  for (const m of text.matchAll(/(?<!\d)1[3-9]\d{9}(?!\d)/g)) add('手机号', m[0]);
  for (const m of text.matchAll(/[A-Z]:\\Users\\[^\\\s"']+/g)) add('本机路径', m[0]);
  for (const m of text.matchAll(/-----BEGIN [A-Z ]*PRIVATE KEY-----|\bgh[pousr]_[A-Za-z0-9]{30,}|\bsk-[A-Za-z0-9-]{24,}/g)) add('密钥', m[0]);
  return out;
}

if (isMain(import.meta.url)) {
  const errors = [];
  const email = readFileSync(join(ROOT, 'src/lib/site.ts'), 'utf8').match(/contactEmail:\s*'([^']+)'/)?.[1] ?? null;
  const roots = ['src', 'public', 'docs', 'scripts', 'tests', 'dist'].map((d) => join(ROOT, d)).filter(existsSync);
  const files = [...roots.flatMap(walk), join(ROOT, 'README.md'), join(ROOT, 'package.json')].filter(existsSync);
  const texts = files.filter((f) => /\.(md|astro|ts|mjs|js|json|html|css|xml|txt|svg|webmanifest)$/.test(f) || !extname(f));
  for (const f of texts) {
    if (/tests[\\/]privacy\.test\.mjs$/.test(f)) continue; // 测试用的假样本
    // SHA-256 与文件哈希名不含分隔符，不会命中上述模式
    for (const s of findSecrets(readFileSync(f, 'utf8'), email)) errors.push(`${rel(f)} ${s}`);
  }
  const imgs = existsSync(DIST) ? walk(DIST).filter((f) => /\.(png|jpe?g|webp|avif|gif)$/.test(f)) : [];
  const unknown = imgs.filter((f) => !/[\\/](og[\\/][\w-]+\.jpg|icon-\d+\.png|_astro[\\/](connection-flow|\d\d_).+)$/.test(f));
  for (const f of unknown) errors.push(`${rel(f)} 不在已审图片范围内，请人工确认不含二维码或个人信息`);
  const js = existsSync(DIST) ? walk(DIST).filter((f) => f.endsWith('.js')).map((f) => readFileSync(f, 'utf8')).join('\n') : '';
  for (const [re, why] of [[/localStorage|sessionStorage|indexedDB/, '本地存储'], [/document\.cookie/, 'Cookie'], [/clipboard\.read/, '读取剪贴板'], [/sendBeacon|XMLHttpRequest|WebSocket/, '数据上报'], [/fetch\((?!["'`]\/search-index\.json)/, '非索引请求']]) if (re.test(js)) errors.push(`前端脚本使用了${why}`);
  report('隐私检查', errors, [], `扫描 ${texts.length} 个文本文件、${imgs.length} 张图片`);
}
