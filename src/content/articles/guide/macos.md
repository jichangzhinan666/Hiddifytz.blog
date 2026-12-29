---
title: 'Hiddify macOS 教程｜版本选择、安装及连接'
h1: 'Mac 上如何使用 Hiddify'
navLabel: 'macOS'
description: 'Mac 安装 Hiddify：App Store、DMG、PKG 三种方式的区别，macOS 12 用户该停在哪个版本，“已损坏”或“未打开”提示的原因与官方处理办法。'
section: guide
order: 5
primaryKeyword: 'Hiddify Mac'
searchIntent: '在 Mac 上选对安装方式并解决打不开的问题'
aliases: ['苹果电脑', 'dmg', 'pkg', '已损坏', '无法验证', 'Apple 芯片', 'Intel', 'xattr']
publishedAt: 2026-12-27
updatedAt: 2026-12-29
verifiedAt: 2026-12-27
platforms: ['macOS 12（限 5.9 / 6.0）', 'macOS 13 及以上']
appVersions: '5.9.15（稳定版，简体中文界面）'
verification: source-checked
answer: 'Apple 芯片（M1 及更新）的 Mac 优先从 <strong>App Store</strong> 安装，不会遇到“已损坏”的提示，但中国大陆区没有上架。Intel Mac 和用不了商店的 Mac 用官方 DMG；因为安装包没有苹果签名，第一次打开前要按官方说明解除隔离标记，操作前请先核对 SHA-256。'
sources:
  - { url: 'https://hiddify.com/app/How-to-install-Hiddify-app/', title: '官方安装说明 · macOS', checkedAt: 2026-12-27, note: '系统要求、DMG 与 PKG、解除隔离的命令' }
  - { url: 'https://hiddify.com/app/Hiddify-app-on-desktop/', title: '官方桌面端说明', checkedAt: 2026-12-27, note: '管理员授权、服务模式与菜单栏图标' }
  - { url: 'https://github.com/hiddify/hiddify-app/releases/tag/v5.9.15', title: 'v5.9.15 发布页', checkedAt: 2026-12-27, note: 'DMG 与 PKG 的 SHA-256' }
  - { url: 'https://hiddify.com/app/Import-export-settings-and-edit-profile/', title: '官方配置编辑说明', checkedAt: 2026-12-27, note: '怎样分享配置，“导出”包含哪些内容' }
relatedSlugs: ['/download/', '/config/subscription/', '/guide/start/', '/troubleshooting/']
faq:
  - { q: 'macOS 12 还能用吗？', a: '可以用 5.9 或 6.0。官方说明写的是：之后的版本要求 macOS 13 或更高，macOS 12 请停在这两个版本。' }
  - { q: '提示“已损坏”是中毒了吗？', a: '通常不是。下载的程序没有苹果签名时，系统会给出这个提示。但它也无法证明文件安全，所以要先核对 SHA-256，再决定是否解除隔离。' }
---

## 按芯片选安装方式

点屏幕左上角苹果图标 → “关于本机”，看“芯片”一栏。

| 你的 Mac | 建议 | 原因 |
|---|---|---|
| Apple 芯片（M 系列），能用非大陆区 App Store | App Store | 有苹果审核和签名，自动更新 |
| Apple 芯片，用不了 App Store | DMG | 通用安装包，同时支持两种芯片 |
| Intel | DMG | App Store 版只提供给 Apple 芯片 |
| 习惯用终端 | PKG | 用命令安装，不需要单独解除隔离；不要双击，双击一样会被拦下 |

App Store 和安装包的入口都在[下载中心](/download/#macos)。App Store 在哪些地区能找到，见[iOS 指南里的查询结果](/guide/ios/#安装前确认两件事)，Mac 与 iPhone 用的是同一个应用条目。

## 用 DMG 安装

1. 从[下载中心](/download/#macos)下载 `Hiddify-MacOS.dmg`。
2. 打开“终端”（按 Command + 空格，输入“终端”后回车；也可以在“应用程序 → 实用工具”里找到），核对校验值：

```bash
shasum -a 256 ~/Downloads/Hiddify-MacOS.dmg
```

3. 与下载中心列出的值一致后，双击 DMG，把 Hiddify 图标拖到“应用程序”文件夹。
4. 直接打开时，macOS 15 会提示未打开“Hiddify”，并说 Apple 无法验证它是否包含恶意软件；更早的系统会说“已损坏，无法打开”。点“完成”或“取消”，**不要点“移到废纸篓”**。
5. 官方给出的处理办法是移除隔离标记。这条命令只作用于 Hiddify 这一个应用：

```bash
sudo xattr -rd com.apple.quarantine /Applications/Hiddify.app
```

输入开机密码时屏幕不会显示字符，输完按回车即可。之后就能正常打开。

> 这条命令等于告诉系统“我确认这个文件可信”。只有在文件来自官方发布页、并且校验值一致时才执行。不要用它处理来路不明的软件，也不要按网上的办法关闭整个系统的 Gatekeeper。

## 用 PKG 安装

下载 `Hiddify-MacOS-Installer.pkg`，先在终端算校验值：

```bash
shasum -a 256 ~/Downloads/Hiddify-MacOS-Installer.pkg
```

和下载中心列出的值一致后，再运行安装命令：

```bash
sudo installer -pkg ~/Downloads/Hiddify-MacOS-Installer.pkg -target /
```

## 首次连接的权限

第一次打开是欢迎页：语言选“中文 (中国)”，人在国内的话地区选“中国 (cn)”，再点“开始”，说明见[新手入门](/guide/start/#欢迎页只有三个选项)。

连接之前要先添加配置：复制订阅链接，点主页的 **+ → 剪贴板**，其他方法见[订阅导入教程](/config/subscription/)。

桌面版从 5.9 起默认使用 VPN 模式。DMG 和 PKG 版第一次点击连接时会出现“需要管理员权限”：

- **使用 VPN 模式**：输入 Mac 密码授权一次，之后所有应用都经过 Hiddify。
- **使用系统代理**：不需要密码，浏览器和大多数应用会走代理，Telegram 等少数应用除外。

App Store 版不一样：它直接使用 VPN 模式，没有“系统代理”选项，也不会要求管理员密码。第一次连接时按系统提示允许 VPN 即可。

*预期结果：主页显示“已连接”，平时打不开的网站也能打开；菜单栏出现 Hiddify 图标，点它可以断开连接或切换服务模式。* 想多确认一步，看[四个判断标准](/guide/start/#怎样才算真的连上了)。

## 常见问题的处理顺序

**点了连接没反应或提示“缺少权限”。** 密码窗口可能被取消了，再点一次连接。还不行，最省事的是到“设置 → 入站 → 服务模式”改用“设置系统代理”，它不需要授权。

DMG 和 PKG 版一定要用 VPN 模式的话，先从菜单栏图标完全退出，再用官方给出的命令在终端里以管理员身份打开，使用期间不要关闭这个终端窗口：

```bash
sudo /Applications/Hiddify.app/Contents/MacOS/Hiddify
```

**App Store 版一直停在“连接中…”。** 点一次按钮取消，再重新连接。还不行，打开“设置”，滑到最底部点**重置 VPN 配置文件**，下次连接时重新允许 VPN，你自己的配置不会被删除。DMG 和 PKG 版没有这个选项。

**能连上但个别软件不走代理。** 看“设置 → 入站 → 服务模式”是不是系统代理，换成 VPN。

**终端里的命令不走代理。** 系统代理模式不影响大多数命令行工具，换成 VPN 模式最简单。

**更新之后又提示无法打开。** 从 GitHub 下载的新安装包会重新带上隔离标记，核对校验值后，再执行一次“用 DMG 安装”第 5 步的命令。

## 三种服务模式在 Mac 上的差别

| 模式 | 要不要密码 | 浏览器 | Telegram 等应用 | 终端 |
|---|---|---|---|---|
| VPN | 授权一次（App Store 版不要） | 走 | 走 | 走 |
| 设置系统代理（App Store 版没有） | 不要 | 走 | 多数不走 | 不走 |
| 仅代理服务 | 不要 | 需手动设置 | 可在应用内填代理 | 需手动设置 |

拿不准就用 VPN。公司电脑禁止安装后台服务，或者要和公司 VPN 同时使用，再考虑系统代理。“仅代理服务”适合只想让某一个程序走代理的人，地址填 `127.0.0.1`，端口填 `12334`。

## 开机启动和关闭窗口

在“设置 → 通用”里：

- **开机自启**：登录系统后自动打开应用。
- **关闭窗口时**：可以选每次询问、隐藏还是退出。选隐藏时连接会保持，从菜单栏图标可以再打开。

发现“关了窗口还在联网”，就是这一项设成了隐藏，并不是没有退出成功。

如果从 App Store 换到 DMG 版，或反过来，先退出并删除原来的应用，再安装另一个，避免两个版本同时占用 VPN。换之前先存好订阅链接（主页点配置卡片，点配置旁的三个点 → “分享” → 复制），新安装的版本可能需要重新导入。

## 卸载

退出 Hiddify，把“应用程序”里的图标拖到废纸篓。DMG 和 PKG 版用过 VPN 模式的，系统里还装过一个后台服务，官方没有给出单独移除它的方法。如果之前用的是系统代理模式，请先断开连接再退出，让应用把系统代理设置还原；忘了的话，到“系统设置 → 网络 → 详细信息 → 代理”里检查一下有没有残留。
