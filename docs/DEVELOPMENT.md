# 维护说明

怎样在本地运行、修改和发布这个网站。网站介绍、教程目录和机场表格见 [README](../README.md)。

## 开始

需要 Node.js 22.23.4 或更高版本。

```powershell
npm ci
npm run dev
```

生成正式文件到 `dist/`：

```powershell
npm run build
```

## 常用命令

| 命令 | 作用 |
|---|---|
| `npm run dev` | 本地开发 |
| `npm run build` | 构建 |
| `npm run preview` | 预览构建结果 |
| `npm run verify` | 依次运行全部检查和构建，有一步失败就停下 |
| `npm run check:links:external` | 逐个请求站外链接，需要联网 |
| `npm run update:releases` | 从 GitHub 接口更新 Hiddify 版本和校验值 |
| `npm run import:providers -- "资料库.md"` | 重新导入机场资料，见下文“更新机场资料” |
| `npm run gen:readme` | 根据品牌数据重写 README 里的机场表格 |
| `npm run gen:og` | 根据构建结果重新生成分享图，新增页面或改 H1 后运行 |
| `npm run indexnow:dry-run` | 查看哪些网址有变化，不提交 |
| `npm run indexnow:submit` | 正式提交，需要密钥 |

## 改内容去哪里

| 要改的内容 | 位置 |
|---|---|
| 教程 | `src/content/articles/` |
| 首页与栏目页的标题、描述、日期 | `src/lib/site.ts` |
| 联系邮箱、Bing 验证码、署名 | `src/lib/site.ts` 的 `SITE` |
| 常见问题、术语 | `src/data/faq.ts`、`src/data/glossary.ts` |
| 机场资料 | `src/data/providers/*.json` |
| 机场的默认顺序 | `src/data/provider-order.mjs`，移动行后运行 `npm run gen:readme` |
| GitHub 首页的介绍 | `README.md`；其中的机场表格由脚本生成，不要手工改 |
| 安全响应头 | `public/_headers` |

## 新增一篇教程

1. 复制一篇现有 Markdown，放到 `guide`、`config` 或 `troubleshooting` 目录。
2. 改 frontmatter。没有实机操作过，`verification` 就写 `source-checked`。
3. 在 `README.md` 的教程表里加上这一篇的链接，否则测试会提醒。
4. 运行 `npm run build`、`npm run gen:og`，再运行 `npm run verify`。

## 更新机场资料

`npm run import:providers` 会按资料库重写 `src/data/providers/` 里的 JSON：

- **会被覆盖**：套餐、价格、优惠码及核实日期、推广链接、设备与订阅规则、退款与试用说明、客服、线路、节点数、成立时间、商家提醒。要改这些，请先改资料库再导入。
- **会保留**：适配证据（`compatibility`）、推广关系（`relationship`）、适合与不适合、是否发布、官网、退款政策网址。

只想从另一份资料库补一两家，在命令后面加 `--only=品牌名`，其他品牌不会改动。新品牌要先在 `scripts/import-providers.mjs` 的 `SLUGS` 登记，再写进 `src/data/provider-order.mjs`。

导入后运行 `npm run gen:readme`，再运行 `npm run verify`。某个品牌做过 Hiddify 实测后怎样公开它的页面，见[机场品牌核实表](BRAND_VERIFICATION.md)。

## 联系邮箱

联系页公开的是 `contact@hiddifytz.blog`。**上线前要先给域名开通收信**，再从别的邮箱发一封试试，步骤见 [FINAL_AUDIT.md](FINAL_AUDIT.md) 第 9 节。

要换地址，改 `src/lib/site.ts` 的 `SITE.contactEmail`，并把本节和 `docs/FINAL_AUDIT.md` 里的旧地址一起改掉（隐私检查只放行当前公开的地址），再依次运行 `npm run build`、`npm run verify`。不要用私人邮箱。

## 发布到 Cloudflare Pages

构建命令 `npm run build`，输出目录 `dist`，Node 版本见 `.nvmrc`。部署和域名绑定需要站长操作，步骤见 [FINAL_AUDIT.md](FINAL_AUDIT.md)。

## 文档

- [实施计划](IMPLEMENTATION_PLAN.md)
- [官方资料核实记录](SOURCE_AUDIT.md)
- [内容地图](CONTENT_MAP.md)
- [机场品牌核实表](BRAND_VERIFICATION.md)
- [最终审计](FINAL_AUDIT.md)
- [SEO 维护](SEO_MAINTENANCE.md)

## 不要提交到仓库

真实订阅链接、token、UUID、二维码、账号、密钥。`npm run check:privacy` 会扫描常见形式，但不能代替人工检查。
