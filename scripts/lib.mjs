import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parse } from 'node-html-parser';

export const ROOT = fileURLToPath(new URL('..', import.meta.url));
export const DIST = join(ROOT, 'dist');
export const ORIGIN = 'https://hiddifytz.blog';

export const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]));
export const rel = (f) => relative(ROOT, f).split(sep).join('/');
export const isMain = (url) => !!process.argv[1] && url === pathToFileURL(process.argv[1]).href;

/** 取 .text 时只含看得见的文字：不保留 style 内容，pre 里的高亮标签照常解析 */
export const VISIBLE = { comment: false, blockTextElements: { script: true, noscript: true, style: false } };
/** 读取 dist 里的全部 HTML；route 为站内路径 */
export function pages() {
  if (!existsSync(DIST)) { console.error('没有 dist，请先运行 npm run build'); process.exit(2); }
  return walk(DIST).filter((f) => f.endsWith('.html')).map((file) => {
    const route = `/${relative(DIST, file).split(sep).join('/')}`.replace(/index\.html$/, '');
    const html = readFileSync(file, 'utf8');
    return { file, route, html, root: parse(html, VISIBLE) };
  });
}
export const distHas = (path) => {
  const clean = decodeURIComponent(path.split(/[?#]/)[0]);
  const f = join(DIST, clean.endsWith('/') ? `${clean}index.html` : clean);
  return existsSync(f) && statSync(f).isFile();
};

export function report(name, errors, warnings = [], ok = '') {
  for (const w of warnings) console.log(`警告  ${w}`);
  for (const e of errors) console.log(`错误  ${e}`);
  console.log(`${name}：${errors.length ? `未通过，${errors.length} 个错误` : '通过'}${warnings.length ? `，${warnings.length} 个警告` : ''}${ok ? `。${ok}` : ''}`);
  process.exitCode = errors.length ? 1 : 0;
}
