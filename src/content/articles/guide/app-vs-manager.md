---
title: 'Hiddify App、Manager、Core 有什么不同？'
h1: '分清 Hiddify 的三个组成部分'
navLabel: 'App / Manager / Core'
description: 'Hiddify App 是装在手机和电脑上的客户端，Manager 是装在服务器上的管理面板，Core 是底层连接引擎。用任务对照表判断你需要哪一个。'
section: guide
order: 7
primaryKeyword: 'Hiddify Manager'
searchIntent: '弄清 Hiddify 名下几个产品的区别，避免装错'
aliases: ['面板', 'Hiddify Panel', '自建', '服务端', 'HiddifyCli', 'hiddify-core', 'Hiddify Next']
publishedAt: 2026-12-27
updatedAt: 2026-12-27
verifiedAt: 2026-12-27
platforms: ['客户端', '服务器']
appVersions: 'App 5.9.15 / Manager 14.2.0'
verification: source-checked
answer: '只是想在自己的手机或电脑上连接网络，装 <strong>Hiddify App</strong> 就够了。<strong>Manager</strong> 是给租了服务器、想自己当提供者的人用的；<strong>Core</strong> 是命令行引擎，已经包含在 App 里，普通用户不需要单独下载。'
sources:
  - { url: 'https://hiddify.com/manager/', title: '官方 Manager 指南', checkedAt: 2026-12-27, note: '14.2.0、支持的服务器系统' }
  - { url: 'https://hiddify.com/core/', title: '官方 Core 指南', checkedAt: 2026-12-27, note: 'Core 装在哪里、怎样运行' }
  - { url: 'https://github.com/hiddify/hiddify-app/blob/main/README_cn.md', title: 'App 中文 README', checkedAt: 2026-12-27, note: 'App 支持的平台，免费开源' }
relatedSlugs: ['/guide/start/', '/download/', '/config/formats/']
faq:
  - { q: 'Hiddify Next 是什么？', a: '是 Hiddify App 以前的名字。winget 里的包名仍是 Hiddify.Next，装到的是现在的 Hiddify。' }
  - { q: '用 App 一定要搭配 Manager 吗？', a: '不用。App 可以读取多种通用订阅格式，来源可以是任何面板或服务商。' }
---

## 一张表看懂

| | Hiddify App | Hiddify Manager | Hiddify Core |
|---|---|---|---|
| 是什么 | 图形界面客户端 | 服务器管理面板 | 命令行连接引擎 |
| 装在哪里 | 手机、平板、电脑 | 一台 VPS（租来的服务器） | 服务器、路由器、无桌面的电脑 |
| 谁来用 | 想连接网络的人 | 想给自己、家人搭建服务的人 | 会用命令行的人 |
| 产出什么 | 一个可用的连接 | 给每个用户的订阅链接 | 本地代理或整机 VPN |
| 系统要求 | Windows、macOS、Linux、Android、iOS | Ubuntu 24.04 或 26.04（推荐），amd64 或 arm64 | Linux、OpenWrt、Windows，也有 Docker 镜像 |
| 费用 | 免费开源 | 软件免费，服务器自己付费 | 免费开源 |
| 核实到的版本 | 5.9.15 | 14.2.0 | 随 App 内置，也单独发布 |

三者的关系可以这样理解：Manager 在服务器上**生成**连接，App 在你手里的设备上**使用**连接，Core 是 App 内部真正干活的部分。

## 按任务对号入座

**“朋友给了我一条链接，我想用起来。”**
装 App。链接背后是不是 Manager 搭的都没关系，按[订阅导入教程](/config/subscription/)添加即可。

**“我买了机场，想换成 Hiddify 客户端。”**
还是装 App。需要确认的是服务商给不给通用订阅、是什么格式，见[订阅格式对照表](/config/formats/)。

**“我有一台海外服务器，想自己搭。”**
看 Manager。它会在服务器上部署服务，并为每个用户生成一个页面和订阅链接。安装前请先读官方的[前置要求](https://hiddify.com/manager/installation-and-setup/Installation-prerequisites/)，尤其是系统版本：Ubuntu 20.04 已经不再支持。

**“我想在路由器上跑，让全家设备都能用。”**
看 Core 的 [OpenWrt 指南](https://hiddify.com/app/How-to-use-HiddifyCli-on-OpenWrt/)。这需要一定的 Linux 基础。

**“我只想要一个没有界面的客户端。”**
用 Core 的 `run` 命令，它可以直接读取链接文件、订阅地址或 Clash/Xray 配置。

## 看下载页面分辨有没有找错

搜索“Hiddify 下载”时，三个项目的 GitHub 页面都可能出现。看一眼仓库名和文件名就能分清：

| 你看到的 | 属于 | 普通用户要不要下载 |
|---|---|---|
| 仓库 `hiddify-app`，文件有 `.exe`、`.dmg`、`.apk` | App | 要，这就是客户端 |
| 仓库 `Hiddify-Manager`，页面给出一条服务器命令 | Manager | 不要，除非你有服务器 |
| 仓库 `hiddify-core`，文件是 `.tar.gz` | Core | 不要，App 里已经包含 |

把 Manager 的安装命令拿到自己的电脑上运行是没有意义的，它面向一台专门的 Ubuntu 服务器，会改动系统上的服务和网络配置。也不要在已经运行着网站的服务器上直接安装，先用一台干净的机器试。

App 和 Manager 各自发布版本，号码互不对应。App 是 5.9.15，Manager 是 14.2.0，并不代表谁更新、谁落后，也不需要凑成一套来用。

## 三种常见误会

**误会一：装了 Manager 就能上网。**
Manager 是服务端，自己的设备上仍然需要一个客户端。

**误会二：App 里应该自带线路。**
App 不包含付费服务器。应用里的免费配置来自公共资源，官方定位是应急使用，见[免费配置的使用边界](/config/free-profiles/)。

**误会三：某个机场“支持 Hiddify Manager”等于支持 App。**
这是两件事。你要确认的是服务商能否提供 App 可以读取的订阅，而不是对方用什么面板。

## 名称变化

官方从 5.9 起把命令行程序从 **HiddifyCli** 改名为 **hiddify-core**，命令用法不变。不过文件名不一定跟着改：Windows 上可能是 `HiddifyCli.exe` 或 `HiddifyCore.exe`，Linux 的 deb 包里仍是 `/opt/hiddify/HiddifyCli`。搜到旧教程里的 `HiddifyCli` 命令，把开头的程序名换成你手里那个文件的名字就行，其余以 Core 指南的现行写法为准。

## 自建之前先算清楚

自己搭建的好处是线路由自己掌握，代价是要维护：服务器费用、域名、系统更新、被封锁后的更换都要自己处理。如果只是一两个人偶尔使用，又不熟悉 Linux，先用现成的订阅会更省事；需要长期给多人使用、并且愿意学习维护，再考虑 Manager。
