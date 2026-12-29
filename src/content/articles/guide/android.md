---
title: 'Hiddify Android 教程｜安全下载、安装和配置'
h1: 'Android 设备使用指南'
navLabel: 'Android'
description: 'Android 手机安装 Hiddify：优先用 Google Play，不能用时怎样选 arm64 或通用 APK、核对来源，如何授权 VPN、关闭电池优化和设置分应用路由。'
section: guide
order: 3
primaryKeyword: 'Hiddify 安卓'
searchIntent: '在安卓手机上安全安装 Hiddify 并添加配置'
aliases: ['APK', '安卓', 'arm64', 'arm7', 'Google Play', '后台断开', '息屏断开', '电视']
publishedAt: 2026-12-27
updatedAt: 2026-12-29
verifiedAt: 2026-12-27
platforms: ['Android 7.0 及以上']
appVersions: '5.9.15（稳定版，简体中文界面）'
verification: source-checked
answer: '能用 Google Play 就从 Google Play 装，更新最省心。用不了再到官方 GitHub 发布页下载 APK：近几年的手机选 <strong>arm64</strong>，不确定就选 <strong>universal</strong>（通用版，体积大但都能装）。不要从网盘、论坛附件或来路不明的“汉化版”下载，官方版本自带简体中文。'
sources:
  - { url: 'https://hiddify.com/app/How-to-install-Hiddify-app/', title: '官方安装说明 · Android', checkedAt: 2026-12-27, note: '系统要求、商店与 APK 的选择' }
  - { url: 'https://hiddify.com/app/Per-app-routing-in-Hiddify-app/', title: '官方分应用路由说明', checkedAt: 2026-12-27, note: '“绕过”和“仅代理”两种方式' }
  - { url: 'https://hiddify.com/app/Settings-of-Hiddify-app/', title: '官方设置说明', checkedAt: 2026-12-27, note: '该页按 6.1 编写，电池优化选项在 5.9.15 界面文本中同样存在' }
  - { url: 'https://hiddify.com/app/Hiddify-on-Android-TV/', title: '官方 Android TV 说明', checkedAt: 2026-12-29, note: '从手机把订阅发到电视' }
  - { url: 'https://hiddify.com/app/Import-export-settings-and-edit-profile/', title: '官方配置编辑说明', checkedAt: 2026-12-27, note: '怎样分享配置，“导出”包含哪些内容' }
relatedSlugs: ['/download/', '/config/subscription/', '/config/routing/', '/troubleshooting/']
faq:
  - { q: '通用版和 arm64 版功能一样吗？', a: '一样。通用版把几种处理器的文件都打包进去，所以约 179 MB；arm64 版只含一种，约 64 MB。' }
  - { q: '有没有汉化版？', a: '不需要。官方 5.9.15 自带 30 种界面语言，包含简体中文。第三方“汉化版”无法确认改动过什么，不建议安装。' }
---

## 选哪个安装来源

1. **Google Play（推荐）**：从[下载中心](/download/#android)的 Google Play 入口进入，不要自己在商店里搜名字，避免装到名字相近的应用。想核对的话，用浏览器打开那个页面，网址里 `id=` 后面应该是 `app.hiddify.com`。
2. **官方 GitHub 发布页的 APK**：手机没有 Google 服务时使用。

| APK 文件 | 适合的设备 |
|---|---|
| `Hiddify-Android-arm64.apk` | 近几年的绝大多数手机和平板 |
| `Hiddify-Android-arm7.apk` | 较老的 32 位手机、部分电视盒子 |
| `Hiddify-Android-x86_64.apk` | 使用 Intel/AMD 处理器的设备、模拟器 |
| `Hiddify-Android-universal.apk` | 不确定时选它 |

直链和校验值见[下载中心](/download/#android)。

## 用 APK 安装的步骤

1. 在手机浏览器里打开下载中心，点对应的 APK，等下载完成。
2. 从通知栏或手机的“下载”文件夹里点开这个文件。系统提示“来自未知来源的应用可能有风险”时，先确认它是从下载中心点下来的，再点“继续”；有的手机会要求为浏览器打开“允许来自此来源的应用”，打开后返回上一页就行。这项权限只对当前浏览器生效，装完可以关回去。
3. 点“安装”，完成后点“打开”。

如果 Google Play 保护机制提出扫描，**让它扫描**。官方发布页也为各个 APK 附了 VirusTotal 检测结果。如果被明确标记为有害，先停下来，不要安装，删掉这个文件，从[下载中心](/download/#android)重新下载。想核对校验值，要把 APK 传到电脑上，用[下载中心的命令](/download/#hash)算出来再比对。

## 添加配置并授权

1. 第一次打开会看到欢迎页：核对语言和地区（人在国内选“中国 (cn)”），点“开始”。三个选项的说明见[新手入门](/guide/start/#欢迎页只有三个选项)。还没有订阅链接，先看[配置中心](/config/)。
2. 复制订阅链接，回到 Hiddify，点 **+** → **剪贴板**。
3. 点中间的大按钮。应用可能先请求发送通知，点“允许”，之后可以在通知栏看到连接状态。
4. Android 弹出“连接请求”，说明 Hiddify 想建立 VPN 连接，点“确定”。

*预期结果：按钮变为“已连接”，状态栏出现钥匙或 VPN 图标。*

如果误点了拒绝，应用会提示“缺少 VPN 权限”，再点一次连接就会重新询问。提示“缺少通知权限”，就到手机系统设置里找到 Hiddify，打开通知，再点连接。

## 息屏后断开怎么办

这通常不是节点问题，而是系统为了省电结束了后台应用。

1. 在 Hiddify 里打开“设置 → 通用 → 关闭电池优化”。
2. 在手机系统设置里找到 Hiddify，允许自启动和后台运行。各品牌叫法不同，常见的有“自启动管理”“应用启动管理”。
3. 锁屏十分钟再看是否还连着。

## 让部分应用不走代理

有些银行、支付应用会拒绝境外地址。可以用“分应用路由”把它们排除：

1. 打开“设置 → 路由 → 分应用路由”。
2. 模式选 **绕过**：勾选的应用不走 VPN，其余都走。反过来只想让几个应用走 VPN，就选 **仅代理**。
3. 点“选择应用”勾选。也可以试试“基于中国自动选择”，它会自动勾选一份现成的应用列表。如果开关下方显示“此地区没有列表”，就只能自己勾选。
4. 返回后立即保存。如果某个应用还是老样子，断开重连一次。

更多规则写法见[路由和连接模式](/config/routing/)。

## 节点很多，为什么只有几个在运行

订阅里超过 20 个代理时，Hiddify 只让最快的 5 个保持运行，其余显示为“休眠中”，这样更省电、省流量。它们没有丢，也不是失效。

在代理列表里可以这样调整：

- 点一个休眠的代理，它会被唤醒并测试。
- 长按可以固定，让它一直保持运行。
- 点卡片上的“更改数量”，选择保留几个，或按地区保留。

手机上不建议选“全部”。所有节点一起运行，耗电、流量和内存占用都会上升。

## 更新与换手机

- Google Play 版由商店更新，可能比 GitHub 晚几天。
- APK 版在“设置 → 关于 → 检查更新”里查看。“测试版更新”保持关闭。
- 从 APK 换到 Google Play 版，或反过来，如果系统提示签名不一致或无法安装，需要先卸载旧版。卸载会清除应用数据，动手前先存好订阅链接：主页点配置卡片，点这个配置旁的三个点 → “分享”，复制里面的“订阅链接”。
- 换手机时，在旧手机上用同一个“分享”显示二维码，新手机点 **+ → 二维码** 扫一下就能添加。二维码和链接等于密码，不要发给别人。“设置”右上角菜单里的“导出”只保存应用选项，不包含订阅。

## 装在电视上

Android TV 也能用。用遥控器输入长链接很麻烦，“添加配置文件”里有“从手机添加”：电视显示二维码，手机扫码后把链接发过去，再在电视上点“导入”确认。手机的 Hiddify 里已经有这条配置时更省事：点配置旁的三个点 → “分享” → “发送到电视”，扫一下电视上的二维码。手机和电视要在同一个 Wi-Fi 下。
