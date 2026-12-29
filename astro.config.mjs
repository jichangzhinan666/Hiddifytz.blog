import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://hiddifytz.blog',
  trailingSlash: 'always',
  output: 'static',
  build: { format: 'directory', inlineStylesheets: 'never' },
  // 脚本不内联，配合 public/_headers 里的 CSP（script-src 'self'）
  vite: { build: { assetsInlineLimit: 0 } },
  markdown: { shikiConfig: { theme: 'github-light', wrap: false } },
  devToolbar: { enabled: false },
});