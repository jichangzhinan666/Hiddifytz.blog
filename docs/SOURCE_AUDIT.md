# 官方资料核实记录

首次核实：2026-12-27。复查：2026-12-29。

“已核实”指当天读取了官方页面、官方接口或官方仓库文件。**本项目没有在任何真实设备上安装或测试 Hiddify**，所以全站文章都标“已核对官方资料，未做本站实机测试”。

## 2026-12-29 复查结果

| 复查内容 | 结果 |
|---|---|
| 官网 App 说明 21 篇、Core 指南，仓库 README 中英文版与更新日志 | 与 2026-12-27 读取的内容逐行比较，没有变化 |
| 稳定版 | 仍是 v5.9.15；19 个文件的大小与 SHA-256 没有变化 |
| 新的预发布版 | v6.2.2.b2、v6.2.2.b3，都在 2026-12-28 发布 |
| Manager 指南目录页 | 文章分类有调整，不影响本站内容 |
| 应用内免费配置清单 | 7 项，其中 3 项适用于中国，没有变化 |

## 任务书列出的 14 个来源

| 来源 | 打开日期 | 用来核对什么 |
|---|---|---|
| https://hiddify.com/ | 2026-12-29 | 官方身份与入口；只参考信息分层，没有复制文字、图片和布局 |
| https://hiddify.com/app/ | 2026-12-29 | App 说明的目录，确认没有漏看主要文章 |
| https://hiddify.com/app/How-to-install-Hiddify-app/ | 2026-12-27，12-29 复查 | 系统要求、安装渠道、文件名 |
| https://hiddify.com/app/How-to-use-Hiddify-app/ | 2026-12-27，12-29 复查 | 导入、连接、更新、测速 |
| https://hiddify.com/app/Does-Hiddify-sell-VPN/ | 2026-12-27，12-29 复查 | 官方不销售订阅、流量和配置 |
| https://hiddify.com/manager/ | 2026-12-27，12-29 复查 | Manager 是服务器面板 |
| https://hiddify.com/core/ | 2026-12-27，12-29 复查 | 能识别的协议与格式 |
| https://github.com/hiddify/hiddify-app | 2026-12-27，12-29 复查 | 许可、语言文件、v5.9.15 源码 |
| https://github.com/hiddify/hiddify-app/blob/main/README_cn.md | 2026-12-27，12-29 复查 | 中文说明与功能列表 |
| https://github.com/hiddify/hiddify-app/releases | 2026-12-29 | 版本、日期、文件、校验值 |
| https://github.com/hiddify/hiddify-manager | 2026-12-29 | Manager 最新版 v14.2.0 |
| https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a | 2026-12-29 | 抓取、结构、链接与推广内容的要求，对照结果见 [SEO_MAINTENANCE.md](SEO_MAINTENANCE.md) |
| https://www.bing.com/webmasters/help/URL-Submission-62f2860b | 2026-12-29 | Bing 推荐用 IndexNow；后台也能手工提交网址 |
| https://www.indexnow.org/documentation | 2026-12-29 | 密钥格式、密钥文件位置、返回状态码，提交脚本按此实现 |

## 版本

| 项目 | 结果 | 来源 |
|---|---|---|
| App 稳定版 | v5.9.15，2026-11-19 发布 | GitHub Releases 接口 |
| App 预发布 | v6.2.2.b3（2026-12-28）、v6.2.2.b2（2026-12-28）、v6.2.2.b1（2026-12-26）、v6.2.1（2026-12-23） | 同上 |
| 旧稳定版 | v5.5.5（2026-11-04）、v4.1.1（2026-03-05）、v4.0.4（2026-02-19） | 同上 |
| Manager | v14.2.0（2026-11-06） | hiddify/Hiddify-Manager 仓库 |

重新获取：`npm run update:releases`，结果写入 `src/data/releases.json`。GitHub 对未登录访问每小时限 60 次，超过时脚本会报错并保留原数据。

## 渠道

| 平台 | 渠道 | 核实结果 | 说明 |
|---|---|---|---|
| Android | Google Play `app.hiddify.com`、GitHub APK | 2026-12-27 可访问 | |
| iOS / iPadOS | App Store `id6596777532` | 2026-12-27 查询 | 苹果查询接口中，美国、香港、台湾、日本、新加坡、澳门、马来西亚区有结果，中国大陆区没有 |
| Windows | Microsoft Store `9ndgwm32bnxk`、GitHub Setup / MSIX / 便携版 | 2026-12-27 可访问 | winget 包名仍是 `Hiddify.Next` |
| macOS | App Store、GitHub DMG / PKG | 2026-12-27 可访问 | |
| Linux | GitHub deb / rpm / AppImage、官方安装脚本 | 2026-12-27 可访问 | 包含 x64 与 ARM64 |

## 系统要求

来源都是[官方安装说明](https://hiddify.com/app/How-to-install-Hiddify-app/)，2026-12-29 复查没有变化。

| 平台 | 要求 |
|---|---|
| Android | 7.0 及以上 |
| iOS / iPadOS | 15.5 及以上 |
| Windows | Windows 10 1809 及以上，只有 x64 |
| macOS | 官方写 13 及以上，并说明 macOS 12 可用 5.9 或 6.0，所以本站对 5.9.15 写“12 及以上” |
| Linux | 64 位，x64 或 ARM64 |

## 安装包校验值（v5.9.15）

GitHub 接口给出的 SHA-256，19 个都已写入数据文件。下载页展示其中 15 个，也就是页面上提供下载的文件。

| 文件 | SHA-256 |
|---|---|
| `Hiddify-Android-arm64.apk` | `d769cc01418df7b3871f4930b57527c00b4bc58ea10522d674b30c35e37f8bd9` |
| `Hiddify-Android-arm7.apk` | `35a6e34def199e956387c043d1238f9fa8d319f32376033cb1befa719ca39929` |
| `Hiddify-Android-universal.apk` | `860f0855a46b218eb5d4c2b940dc2a067ab49857dfa145a6210fc205e063c259` |
| `Hiddify-Android-x86_64.apk` | `6935bb716317e7e7de6686b41a3f701fcf2893044dcd2a57933a432ea97f07de` |
| `Hiddify-Debian-arm64.deb` | `906566864e3017a1dae1639c6087484d98c96c53275836825ae33e213a733bab` |
| `Hiddify-Debian-x64.deb` | `f90762994b274e0b51c871739f4b6bc8ea7cda3139f897efc49e101fc5c00d77` |
| `Hiddify-iOS.ipa` | `4b65dcf42740134ec3b94aeb8546083ede97583012ce2b6be1923fa895287271` |
| `Hiddify-Linux-arm64.AppImage` | `809f1151521d7134660f0ce18f3ca933789321e4b86b3b17c7f2e4b458d91a86` |
| `Hiddify-Linux-arm64.AppImage.tar.gz` | `d7b1e7b2bfc95c3f424c1811032f2147b1591adb2e661d76730d18238f4ea219` |
| `Hiddify-Linux-x64.AppImage` | `07e6565e8479a6789ca6456924a91ce886e7167f83864f0ba20bc328e9b6e4cb` |
| `Hiddify-Linux-x64.AppImage.tar.gz` | `f5e60d9eb3189483f4901f6e9a2c4a5099317527213c78b54c8b88bd1c6ab644` |
| `Hiddify-MacOS-Installer.pkg` | `66984f8f20b6b44351f903bcc1b568c85cffa312a57edfd0b30056a9aa23fdb0` |
| `Hiddify-MacOS.dmg` | `5d095a63af1130535f3f2dc50342242df2c2ea5bc153151c8ef79923cc6cbd3f` |
| `Hiddify-rpm-arm64.rpm` | `baa0f2b1b7b0b078b91bd9a215a096496c653d6003d7f56becb0be6084a3c657` |
| `Hiddify-rpm-x64.rpm` | `1886aa0c795581a9eb5cac6e06db8313979a0109fb0a61d9d32c529eb3f883f0` |
| `Hiddify-Windows-Portable-x64.zip` | `3b1b15ba141dfc6103a6f0b11c11c845bcb3aad6fb0644376433006a31c9bcef` |
| `Hiddify-Windows-Setup-x64.exe` | `817bf87f2d0c268f4b5c1169784ac19c5acd60d59a006e928a8c44b685997164` |
| `Hiddify-Windows-Setup-x64.Msix` | `9a406fd860c1d491d6ea5d6a2acff71b6263a1b7e8db64f874a86340d9ca8902` |
| `install.sh` | `6eb936b0dc2ee1bf0e6bf60e86bb4c759b1b8df8df89d98a4ddb615809b8501e` |

## 配置格式

| 格式 | 结论 | 依据 |
|---|---|---|
| Clash / mihomo YAML | 能读，核心读取 `proxies` 部分 | [Core 指南](https://hiddify.com/core/) |
| V2Ray 类分享链接、Base64 列表 | 能读 | [使用说明](https://hiddify.com/app/How-to-use-Hiddify-app/)、[链接格式说明](https://hiddify.com/app/URL-Scheme/) |
| sing-box、Xray JSON | 能读 | [Core 指南](https://hiddify.com/core/) |
| WireGuard `.conf` | 能读 | [Core 指南](https://hiddify.com/core/) |
| OpenVPN `.ovpn` | 能读（按 5.9.15 核对） | [v5.9.15 发布说明](https://github.com/hiddify/hiddify-app/releases/tag/v5.9.15) |

“能读”不等于每个字段都会生效，也不等于某家机场的订阅一定可用。

## 界面名称

教程中的按钮和菜单名来自 v5.9.15 标签下的官方简体中文语言文件，不是自行翻译。

## 文章引用的来源（29 个地址）

| 来源 | 查阅日期 | 用在 |
|---|---|---|
| [官方订阅与链接格式说明](https://hiddify.com/app/URL-Scheme/) | 2026-12-27 | `/config/formats/` `/config/subscription/` `/troubleshooting/import-failed/` |
| [v5.9.15 中文 README](https://github.com/hiddify/hiddify-app/blob/v5.9.15/README_cn.md) | 2026-12-27 | `/config/formats/` |
| [官方 Core 指南](https://hiddify.com/core/) | 2026-12-27 | `/config/formats/` `/guide/app-vs-manager/` `/guide/hiddify-vs-clash/` `/guide/linux/` |
| [官方免费配置说明](https://hiddify.com/app/Free-profiles-in-Hiddify-app/) | 2026-12-27 | `/config/free-profiles/` |
| [应用实际读取的免费配置列表](https://github.com/hiddify/hiddify-app/blob/main/test.configs/free_configs) | 2026-12-27 | `/config/free-profiles/` |
| [官方：Hiddify 是否销售 VPN](https://hiddify.com/app/Does-Hiddify-sell-VPN/) | 2026-12-27 | `/config/free-profiles/` |
| [官方“链”功能说明](https://hiddify.com/app/Chain-Extra-security-and-Proxy-unblocker/) | 2026-12-29 | `/config/free-profiles/` |
| [官方路由说明](https://hiddify.com/app/Routing-in-Hiddify-app/) | 2026-12-27 | `/config/routing/` `/troubleshooting/connected-no-internet/` |
| [官方分应用路由说明](https://hiddify.com/app/Per-app-routing-in-Hiddify-app/) | 2026-12-27 | `/config/routing/` `/guide/android/` |
| [官方桌面端说明](https://hiddify.com/app/Hiddify-app-on-desktop/) | 2026-12-27 | `/config/routing/` `/guide/macos/` `/guide/windows/` |
| [官方使用说明](https://hiddify.com/app/How-to-use-Hiddify-app/) | 2026-12-27 | `/config/subscription/` `/guide/linux/` `/guide/start/` |
| [官方配置编辑说明](https://hiddify.com/app/Import-export-settings-and-edit-profile/) | 2026-12-27 | `/config/subscription/` `/guide/android/` `/guide/ios/` `/guide/macos/` |
| [官方故障排查](https://hiddify.com/app/Troubleshooting-in-Hiddify-app/) | 2026-12-27 | `/config/subscription/` `/troubleshooting/connected-no-internet/` `/troubleshooting/import-failed/` |
| [官方安装说明 · Android](https://hiddify.com/app/How-to-install-Hiddify-app/) | 2026-12-27 | `/guide/android/` `/guide/ios/` `/guide/linux/` `/guide/macos/` `/guide/start/` `/guide/windows/` |
| [官方设置说明](https://hiddify.com/app/Settings-of-Hiddify-app/) | 2026-12-27 | `/guide/android/` |
| [官方 Android TV 说明](https://hiddify.com/app/Hiddify-on-Android-TV/) | 2026-12-29 | `/guide/android/` |
| [官方 Manager 指南](https://hiddify.com/manager/) | 2026-12-27 | `/guide/app-vs-manager/` |
| [App 中文 README](https://github.com/hiddify/hiddify-app/blob/main/README_cn.md) | 2026-12-27 | `/guide/app-vs-manager/` |
| [Hiddify v5.9.15 发布页](https://github.com/hiddify/hiddify-app/releases/tag/v5.9.15) | 2026-12-27 | `/guide/hiddify-vs-clash/` `/guide/macos/` `/guide/windows/` |
| [Clash Verge Rev 发布页](https://github.com/clash-verge-rev/clash-verge-rev/releases) | 2026-12-27 | `/guide/hiddify-vs-clash/` |
| [FlClash 发布页](https://github.com/concord-net/FlClash/releases) | 2026-12-27 | `/guide/hiddify-vs-clash/` |
| [Clash Meta for Android 发布页](https://github.com/MetaCubeX/ClashMetaForAndroid/releases) | 2026-12-27 | `/guide/hiddify-vs-clash/` |
| [App Store 页面（美国区）](https://apps.apple.com/us/app/hiddify-proxy-vpn/id6596777532) | 2026-12-27 | `/guide/ios/` |
| [苹果 iTunes Lookup 接口](https://itunes.apple.com/lookup?id=6596777532&country=us) | 2026-12-27 | `/guide/ios/` |
| [苹果支持：更改 Apple 账户国家或地区](https://support.apple.com/zh-cn/118283) | 2026-12-29 | `/guide/ios/` |
| [官方更新记录](https://github.com/hiddify/hiddify-app/blob/v5.9.15/HISTORY.md) | 2026-12-27 | `/guide/linux/` |
| [v5.9.15 简体中文界面文本](https://github.com/hiddify/hiddify-app/blob/v5.9.15/assets/translations/zh-CN.i18n.json) | 2026-12-27 | `/guide/start/` `/troubleshooting/import-failed/` |
| [5.9.15 源码：数据目录](https://github.com/hiddify/hiddify-app/blob/v5.9.15/lib/core/directories/directories_provider.dart) | 2026-12-29 | `/guide/windows/` |
| [官方 DNS 与 TLS 技巧说明](https://hiddify.com/app/DNS-and-TLS-tricks-in-Hiddify-app/) | 2026-12-27 | `/troubleshooting/connected-no-internet/` |

## 冲突与不确定项

| 事项 | 处理 |
|---|---|
| 官方文档同时描述 5.9 与 6.x 功能 | 正文按 5.9.15 写，6.x 才有的功能单独注明 |
| 没有手动选过服务器时用哪个代理 | 官方说明以 6.x 的“自动选择”为主。5.9.15 源码里，列表最前面是 `lowest` 和 `balance`，默认用 `balance`，教程按源码写 |
| AppImage 多久授权一次 | 官方说明只写了 VPN 模式授权一次。5.9.15 源码里 AppImage 不安装后台服务，每次启动后首次连接都要授权，教程按源码写 |
| 命令行程序的名字 | 官方说明已把 HiddifyCli 改称 Hiddify Core，但文件名没有统一：Windows 上可能是 `HiddifyCli.exe` 或 `HiddifyCore.exe`，5.9.15 的 deb 包里是 `HiddifyCli`。教程把几种都写出 |
| 欢迎页的语言和地区怎样预选 | 官方文档没有写，教程按 5.9.15 源码写 |
| 分应用路由的“基于中国自动选择” | 官方仓库里“仅代理”列表有内容，“绕过”列表是空文件，界面会显示“此地区没有列表”，教程已写明 |
| 免费配置有几项 | 官方说明页列了 5 项，应用实际读取的清单有 7 项。教程按清单写，并注明会变 |
| 界面语言数量 | 主分支 README 写 31 种，v5.9.15 写 30 种，网站按 5.9.15 写 |
| OpenVPN 从哪一版开始支持 | v5.9.15 发布说明把它列为亮点，更新日志却显示 5.2.0 的文件选择器已接受 `.ovpn`。网站只写 5.9.15 支持，不写起始版本 |
| 部分界面词在中文语言文件里仍是英文 | 教程照实写英文名 |
| Android 官方说明提到可跳过 Play Protect 扫描 | 本站不建议跳过，改为建议先扫描并核对校验值。这是有意的差别 |
| 实际操作路径、弹窗顺序、各机型差异 | 没有实测，已在每篇文章页首标注 |
| 应用商店在各地区的上架情况 | 只代表 2026-12-27 的查询结果，可能变化 |
| 机场价格、优惠码、线路与节点数 | 来自站长的资料库。站长 2026-12-29 确认价格和优惠码已核实；本项目没有另外到品牌网站复查 |

## 名称与许可

以下内容核对于 2026-12-29。

- 稳定版 v5.9.15 的许可是“Hiddify Extended”：在 GPL v3 之上要求署名、非商业使用，并且不许在应用商店发布名称或界面与 Hiddify 相近的 App。官方在 2026-12-15 改用标准的 GPL v3，预发布版 v6.2.2.b2 和 v6.2.2.b3 已经不带这些附加条件。两种许可管的都是软件本身，没有写到网站和域名，GPL v3 也不授予商标权。本站没有复制其代码、图标和界面截图。
- 在欧盟知识产权局的 [TMview](https://www.tmdn.org/tmview/) 查名称包含“hiddify”的商标，结果是 0 条；用“nordvpn”对照能查到 29 条。它汇集了中国、美国、欧盟、世界知识产权组织等商标局的数据，但不是官方登记簿，也没有覆盖所有国家。**没有查到注册，不等于对方没有权利。**
- 官网首页和 App 页没有找到关于名称使用的规定。
- 域名和站名含有“Hiddify”。页眉页脚和关于页都写明本站非官方，但**名称使用的风险仍需要站长自行评估**，必要时咨询律师或联系项目方。
