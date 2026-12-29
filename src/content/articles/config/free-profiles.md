---
title: 'Hiddify 免费配置与付费订阅有什么区别？'
h1: '免费配置的使用边界'
navLabel: '免费配置'
description: '说明 Hiddify 应用内“免费”开关里有什么、在国内该选哪几项、官方为什么说只适合应急，以及免费配置、付费订阅和自建服务器各自适合谁。'
section: config
order: 4
primaryKeyword: 'Hiddify 免费配置'
searchIntent: '想知道 Hiddify 能不能免费用、免费配置靠不靠谱'
aliases: ['免费节点', '免费机场', 'WARP', 'Psiphon', '免费订阅', '免费吗']
publishedAt: 2026-12-27
updatedAt: 2026-12-29
verifiedAt: 2026-12-27
platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS']
appVersions: '5.9.15（稳定版，简体中文界面）'
verification: source-checked
answer: 'Hiddify <strong>软件</strong>免费、开源，应用里也有几个<strong>免费配置</strong>可以一键添加。但官方的原意是应急：很多人共用，不保证能用。我们在 2026-12-27 核对时，列表里标明适用于中国的有 3 项，都基于 WARP 或 Psiphon 这两种公共服务。'
sources:
  - { url: 'https://hiddify.com/app/Free-profiles-in-Hiddify-app/', title: '官方免费配置说明', checkedAt: 2026-12-27, note: '添加步骤与使用提醒' }
  - { url: 'https://github.com/hiddify/hiddify-app/blob/main/test.configs/free_configs', title: '应用实际读取的免费配置列表', checkedAt: 2026-12-27, note: '共 7 项，2026-12-20 更新' }
  - { url: 'https://hiddify.com/app/Does-Hiddify-sell-VPN/', title: '官方：Hiddify 是否销售 VPN', checkedAt: 2026-12-27, note: '官方不销售订阅、流量和配置' }
  - { url: 'https://hiddify.com/app/Chain-Extra-security-and-Proxy-unblocker/', title: '官方“链”功能说明', checkedAt: 2026-12-29, note: '“额外安全”的选项，Psiphon 怎样选服务器地区' }
relatedSlugs: ['/config/subscription/', '/providers/budget/', '/guide/app-vs-manager/']
faq:
  - { q: '打开“免费”开关后看不到免费配置？', a: '列表从 GitHub 加载。显示“加载失败”，换个网络再试；提示没有找到你所在地区的免费订阅，检查“设置 → 路由 → 地区”是否选对。' }
  - { q: '网上分享的“免费节点订阅”能导入吗？', a: '技术上能，但你不知道服务器由谁运营。不要在这种连接上登录重要账号。' }
---

## 免费的到底是什么

- **软件免费**：Hiddify App 是开源软件，不收费，也没有会员版。如果有人以 Hiddify 官方的名义向你收取软件费、会员费，那是假的，官方明确说过不为应用、面板、流量或订阅收费。
- **线路不一定免费**：服务器要花钱租、带宽要花钱买，总得有人承担。免费配置由 Cloudflare、Psiphon 或你不认识的运营者承担，付费订阅由你承担，自建服务器由你直接付给主机商。

## 在应用里添加免费配置

1. 主页点 **+**，打开面板底部的 **免费** 开关。
2. 列表里会出现几项免费配置。在国内先试 **WARP & Psiphon**，不行再试下表里另外两项标着“中国”的。
3. 阅读说明。用到 WARP 或 Psiphon 的，会列出对应服务的条款，同意后点“继续”。
4. 添加后像普通配置一样点击连接。

*预期结果：主页出现这个配置的卡片，按钮最终显示“已连接”。先停在“正在寻找自由…”是正常的，它在找可用的入口。*

列表从网上加载，不更新应用也会变。下面是 2026-12-27 应用实际读取的内容，其中 Aether 和 Anonymous Psiphon 是 12 月才加的，官网说明页还没有写进去：

| 名称 | 标注地区 | 是什么 |
|---|---|---|
| WARP & Psiphon | 伊朗、中国及其他地区 | Cloudflare WARP 与 Psiphon 两种公共服务 |
| Aether | 伊朗、中国及其他地区 | 用另外几种方式连接 WARP，部分会经过第三方的公共网关 |
| Anonymous Psiphon (Multi-CDN) | 伊朗、中国及其他地区 | 通过多家 CDN 寻找 Psiphon 的入口 |
| Patterniha、Anonymous、Mahsa | 伊朗 | 经过收集和测试的公开配置，由你不认识的人运营 |
| Anonymous Serverless | 伊朗 | 不经过中间服务器的直连技巧，只对部分网站有效 |

只要其中有适合你所在地区的，5.9.15 就会把整份列表都显示出来。所以地区选了“中国”，也会看到给伊朗网络准备的那几项，它们在国内连不上是正常的。

网络限制较严时，WARP 和 Psiphon 会先寻找可用的入口，可能要等几分钟。如果一个都没连上，应用会弹出英文提示“Keep searching?”（要继续找吗）。点“Deep search”会不限时间地找下去，可能要几个小时，也很耗电；点“Not now”先停下，下次连接时会再问。你也可以换个网络或时间再试。

## 三种来源放在一起比较

| | 免费配置 | 付费订阅（机场） | 自建服务器 |
|---|---|---|---|
| 花费 | 0 | 按月或按年付给服务商 | 服务器费用 |
| 稳定性 | 不保证 | 取决于服务商 | 取决于线路和自己的维护 |
| 谁能看到你的流量去向 | 公共服务或陌生的运营者 | 服务商 | 主机商 |
| 出问题找谁 | 没有人 | 服务商客服 | 自己 |
| 需要的技术 | 无 | 无 | Linux 基础 |
| 适合 | 应急、体验软件 | 经常使用、不想维护 | 愿意学习，给固定的几个人用 |

**先用免费的完全可以。** 如果只是偶尔查个资料，免费配置能连上就够了，没有必要为此付费。连续几天都需要、又常常连不上，再考虑另外两种。

## 用免费配置时怎样降低风险

1. 不要通过它登录网银、支付或存有重要资料的账号。
2. 只访问 `https://` 的网站。
3. 公开配置由陌生人运营，可以打开“快速设置 → 额外安全”，让流量再经过一层 WARP 或 Psiphon。代价是速度变慢。
4. 不要安装所谓“内置免费节点的破解版 Hiddify”。官方版本不需要破解，被改过的安装包没有办法确认内容。

## 什么时候该换方案

出现下面任何一种情况，说明免费配置已经不适合你：每次都要反复重连、要长时间看视频或传文件、多台设备都要用。

只是想换一个出口国家，先不用付费。到“设置 → 链”，在“额外安全”里选 Psiphon（第一次选要先同意它的许可协议），再用“选择服务器地区”选日本、新加坡、美国等国家，然后重新连接。网站看到的会是 Psiphon 在那个国家的 IP，速度会慢一些，能不能连上同样不保证。

需要比较付费服务时，请先看[低预算套餐怎么算](/providers/budget/)，弄清一次要付多少钱、每月折合多少，再决定。
