---
title: 'Hiddify 支持什么配置格式？Clash、V2Ray 与 sing-box'
h1: 'Hiddify 订阅格式对照表'
navLabel: '订阅格式'
description: 'Hiddify 能读取 Clash/mihomo、V2Ray 链接、sing-box、Xray、WireGuard 与 OpenVPN 配置。解释格式和协议的区别、服务商给多种链接时选哪条，以及兼容的边界。'
section: config
order: 2
primaryKeyword: 'Hiddify Clash 订阅'
searchIntent: '判断手里的订阅格式 Hiddify 能不能读、该选哪一条'
aliases: ['Clash 订阅', 'V2Ray 订阅', 'sing-box', 'Base64', 'yaml', 'json', '协议支持', '支持哪些协议', 'SSR']
publishedAt: 2026-12-27
updatedAt: 2026-12-29
verifiedAt: 2026-12-27
platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS']
appVersions: '5.9.15（稳定版）'
verification: source-checked
answer: '服务商同时给出多种链接时，优先选写着 <strong>Hiddify</strong> 或 <strong>sing-box</strong> 的；没有就选 <strong>V2Ray / 通用（Base64）</strong>；只有 <strong>Clash</strong> 也可以导入，但里面自带的分流规则和策略组不要指望原样生效。'
sources:
  - { url: 'https://hiddify.com/app/URL-Scheme/', title: '官方订阅与链接格式说明', checkedAt: 2026-12-27, note: '官方注明已对照 5.9.15 代码检查' }
  - { url: 'https://github.com/hiddify/hiddify-app/blob/v5.9.15/README_cn.md', title: 'v5.9.15 中文 README', checkedAt: 2026-12-27, note: '客户端列出的协议与订阅格式' }
  - { url: 'https://hiddify.com/core/', title: '官方 Core 指南', checkedAt: 2026-12-27, note: '核心能直接读取的配置类型' }
relatedSlugs: ['/config/subscription/', '/troubleshooting/import-failed/', '/guide/hiddify-vs-clash/', '/glossary/']
faq:
  - { q: 'Hiddify 支持 SSR 吗？', a: '官方列出的链接类型里没有 ssr://，只有 ss（Shadowsocks）。手里只有 SSR 节点时，请向服务商索取其他协议。' }
  - { q: '需要用订阅转换网站吗？', a: '通常不需要，Hiddify 能直接读多种格式。转换网站会拿到你的完整订阅链接，不建议使用陌生站点。' }
---

## 格式和协议是两层东西

可以把订阅想成一封信：**格式**是信封和排版，**协议**是信里写的语言。

- 格式决定“客户端看不看得懂这份文件”，例如 Clash YAML、sing-box JSON。
- 协议决定“客户端能不能和服务器通话”，例如 VLESS、Trojan、Hysteria2。

两层都要对上才能用。一份 Clash 格式的文件里可能装着 VLESS 节点，也可能装着 Shadowsocks 节点。只听说“支持 VLESS”，并不能推出某家的订阅一定能导入。

## 能读取哪些格式

| 格式 | 怎么辨认 | Hiddify 5.9.15 | 说明 |
|---|---|---|---|
| 分享链接列表（明文或 Base64，常叫 V2Ray 订阅、通用订阅） | 打开是一串字母，或每行一个 `vless://` | 支持 | 兼容面最广 |
| sing-box | JSON，含 `outbounds` | 支持 | 与 Hiddify 的核心同源 |
| Clash / mihomo | YAML，含 `proxies:` | 支持 | 节点可读，规则由 Hiddify 自己处理 |
| Xray | JSON，含 `outbounds` 与 `protocol` | 支持 | — |
| WireGuard | `.conf` 文件 | 支持 | 用“文件”导入 |
| OpenVPN | `.ovpn` 文件或 `ovpn://` | 支持 | 文件用“文件”导入，`ovpn://` 链接用“剪贴板” |

官方文档特别写明，这份清单对照过 5.9.15 的代码。更旧的版本支持范围可能小一些，导入异常时先看看应用版本。

## 能识别哪些协议

常见的有：VLESS（含 Reality）、VMess、Trojan、Shadowsocks、Hysteria、Hysteria2、TUIC、WireGuard、AmneziaWG、SSH、AnyTLS、Snell、Naive、Mieru、SOCKS 和 HTTP。常用协议的含义见[术语库](/glossary/)。

协议名称相同，参数也可能不同。例如同为 VLESS，加密方式、传输方式不一样，对客户端版本的要求也不一样。如果导入成功，但某几个节点一直没有延迟，先看它们是不是“休眠中”：休眠的代理不会继续测试，点一下会唤醒并测试。不是休眠的，长按这个节点查看“失败原因”，再决定要不要更新应用。

## 服务商给了一堆链接，选哪条

1. 有 **Hiddify** 专用链接：用它。
2. 没有，但有 **sing-box**：用它。
3. 再没有，选 **V2Ray / 通用 / Base64 / Shadowrocket（小火箭）** 之类的通用链接。
4. 只有 **Clash / mihomo**：可以试，连接后打开代理列表，看节点数量是否和用户中心一致。
5. 只有自家客户端登录，不给链接：先问客服能不能提供第三方订阅。拿不到就用不了 Hiddify。

以上顺序是依据“离核心越近、转换越少”得出的建议，不是官方规定。如果某一条导入后节点缺失，换下一条试。

## 导入后节点数量对不上

先别急着判断为不兼容，按下面的顺序看：

1. **是不是在休眠。** 超过 20 个代理的订阅，Hiddify 默认只运行最快的 5 个，其余标为“休眠中”。不用逐个数：运行中的代理下方有一张卡片，测试完会写着“5 / 210 运行中”这样的数字，后面那个就是总数。没有这张卡片、要自己数的话，最上面的 `lowest` 和 `balance` 不是服务器，不要算进去。
2. **是不是混进了说明文字。** 有的服务商把“剩余流量”“官网地址”做成假节点放在列表里，它们不能连接，数量自然对不上。
3. **是不是格式不同。** 同一个套餐，通用链接和 Clash 链接返回的节点可能不一样。两条都导入，对比哪一条更完整。
4. **还是少。** 少的如果都是同一种协议，可能是当前版本不认识它的参数。先更新应用，还是少就把协议名告诉服务商。

## 客服怎么问才有用

把下面这段改一改发给客服，比“支持 Hiddify 吗”更容易得到确切答复：

> 我用 Hiddify 5.9.15（Windows / iPhone）。请问有没有通用（Base64）或 sing-box 格式的订阅链接？这条链接有没有设备数限制？节点用的是哪些协议？

得到答复后，用月付套餐验证一次再决定长期购买。客服说“支持 Clash”，只能说明有 Clash 格式的链接，不等于在 Hiddify 上测试过。

## 兼容的边界

即使格式正确，下面几种情况仍可能用不了：

- 服务商按客户端名称返回不同内容，或只允许自家客户端访问。
- 订阅限制了设备数或绑定了设备。
- 订阅里只有客户端尚不支持的新协议参数。

判断方法很简单：连接后先看节点数量，再看延迟，最后实际打开网站。三项都通过，才能说这条订阅在**你的设备、这个版本**上可用。本站给机场标“已实测”时，会分别记录导入是否成功、连接后能不能打开目标网站，见[资料核实方法](/methodology/#compat)。
