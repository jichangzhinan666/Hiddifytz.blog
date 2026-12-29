---
title: 'Hiddify iPhone 与 iPad 教程｜安装及订阅配置'
h1: 'iOS 设备使用指南'
navLabel: 'iPhone / iPad'
description: 'iPhone 和 iPad 安装 Hiddify：App Store 哪些地区能搜到、系统版本要求、首次连接的 VPN 授权、订阅添加方法，以及卡在“连接中”时怎么处理。'
section: guide
order: 4
primaryKeyword: 'Hiddify iOS'
searchIntent: '在 iPhone/iPad 上安装 Hiddify 并连接'
aliases: ['iPhone', 'iPad', '苹果', 'App Store', '搜不到', '美区', 'ipa', '始终开启 VPN']
publishedAt: 2026-12-27
updatedAt: 2026-12-29
verifiedAt: 2026-12-27
platforms: ['iOS 15.5 及以上', 'iPadOS 15.5 及以上']
appVersions: '5.9.15（App Store 版，简体中文界面）'
verification: source-checked
answer: 'iPhone 和 iPad 只从 App Store 安装，应用名是 <strong>Hiddify Proxy & VPN</strong>。2026-12-27 我们用苹果公开查询接口核对：中国大陆区没有上架，美国、香港、台湾、澳门、日本、新加坡、马来西亚区都能查到 5.9.15。'
sources:
  - { url: 'https://hiddify.com/app/How-to-install-Hiddify-app/', title: '官方安装说明 · iPhone 与 iPad', checkedAt: 2026-12-27, note: '系统要求，只通过 App Store 安装' }
  - { url: 'https://apps.apple.com/us/app/hiddify-proxy-vpn/id6596777532', title: 'App Store 页面（美国区）', checkedAt: 2026-12-27, note: '应用 ID 6596777532，最低系统 15.5' }
  - { url: 'https://itunes.apple.com/lookup?id=6596777532&country=us', title: '苹果 iTunes Lookup 接口', checkedAt: 2026-12-27, note: '逐区查询上架情况' }
  - { url: 'https://support.apple.com/zh-cn/118283', title: '苹果支持：更改 Apple 账户国家或地区', checkedAt: 2026-12-29, note: '改地区之前要满足的条件' }
  - { url: 'https://hiddify.com/app/Import-export-settings-and-edit-profile/', title: '官方配置编辑说明', checkedAt: 2026-12-27, note: '怎样分享配置，“导出”包含哪些内容' }
relatedSlugs: ['/config/subscription/', '/troubleshooting/', '/faq/']
faq:
  - { q: 'GitHub 上的 IPA 文件能直接装吗？', a: '不能像 APK 那样点开就装。官方安装说明里 iPhone 只给了 App Store 一种方式，普通用户不要折腾 IPA，更不要安装别人重新签名的版本。' }
  - { q: '可以借用别人的共享 Apple ID 下载吗？', a: '不建议。登录陌生人的 Apple ID 可能导致设备被锁定或资料泄露。请使用自己注册、自己掌握密码的账号。' }
---

## 安装前确认两件事

**系统版本。** 5.9.15 需要 iOS / iPadOS 15.5 或更高。在“设置 → 通用 → 关于本机”里查看。

**App Store 地区。** 官方说明里提到，这个应用不是每个国家和地区都有。下面是我们在 2026-12-27 查询的结果：

| 地区 | 是否查到 | 版本 |
|---|---|---|
| 中国大陆 | 没有 | — |
| 香港、澳门、台湾 | 有 | 5.9.15 |
| 日本、新加坡、马来西亚 | 有 | 5.9.15 |
| 美国 | 有 | 5.9.15 |

中国大陆区的账号搜不到是正常的，换关键词没有用。要在 iPhone 上安装，需要一个属于已上架地区、由你自己掌握密码的 Apple 账户。给现有账户改地区，苹果要求先用完余额，并取消会阻止更改的订阅，动手前先看[苹果官方的说明](https://support.apple.com/zh-cn/118283)。不想动账户，可以先在安卓手机或电脑上用 Hiddify，同一条订阅也能导入。

核对开发者名称也很重要：App Store 显示的卖家是 **Holistic Resilience**。名字相近但卖家不同的应用不是官方版本。

## 安装与首次授权

1. 在 App Store 打开 Hiddify Proxy & VPN，点“获取”，用面容、指纹或密码确认。
2. 打开应用，在欢迎页确认语言和地区，点“开始”。
3. 添加配置（方法见下一节），点大按钮连接。
4. 系统询问是否允许 Hiddify 添加 VPN 配置，点“允许”。
5. 输入 iPhone 锁屏密码确认。这一步只需要做一次。

*预期结果：状态栏或控制中心出现 VPN 标识，应用内显示“已连接”。*

## 添加订阅

iPhone 上最顺手的是两种方式：

- **剪贴板**：复制链接后点 **+ → 剪贴板**。系统会问是否允许粘贴，点允许。
- **二维码**：链接在电脑上时，把二维码显示在电脑屏幕，用 **+ → 二维码** 扫描。二维码里包含完整链接，不要让旁人拍到。

其他方式见[订阅导入教程](/config/subscription/)。

## 一直停在“连接中”

按钮一直写着“连接中…”，说明 VPN 还没有启动完成，这时也打不开代理列表。按从轻到重的顺序试：

1. 点一次按钮取消，再重新连接。
2. 到系统“设置 → 通用 → VPN 与设备管理”里，看有没有其他 VPN 正在使用，先关掉。
3. 重启手机后再试。
4. 仍不行，打开 Hiddify 的“设置”，滑到最底部点 **重置 VPN 配置文件**。它会删除系统里的 VPN 条目，下次连接时重新请求授权。官方说明写明，你自己的配置不会被删除。

如果按钮写的是“正在寻找自由…”或“连接失败”，情况不一样：VPN 已经启动，只是没有服务器回应，重置没有用。点配置卡片上的更新按钮，再换一个网络连接。同一条订阅在电脑上也连不上，就不要再折腾手机，去检查订阅是否到期。

## 三种常见情况怎么判断

| 现象 | 说明什么 | 做法 |
|---|---|---|
| 首次连接没有弹出授权，直接失败 | 设备可能装有公司或学校的管理描述文件 | 到“VPN 与设备管理”查看，向管理员确认 |
| Wi-Fi 能连，蜂窝网络不能 | 应用没有蜂窝数据权限，或该网络限制了服务器 | 系统设置里打开 Hiddify 的“无线数据”权限，再换服务器 |
| 显示已连接，国内应用正常，境外网站打不开 | VPN 已经建立，先从服务器查起 | 点配置卡片上的更新按钮；再打开代理列表测试延迟，换一台有数字的。每一步在哪里点，见[检查服务器](/troubleshooting/connected-no-internet/#第二步检查服务器) |

第三种最容易误判成“iPhone 不兼容”。状态栏有 VPN 标识，只说明系统接受了 VPN，和服务器是否可用没有关系。

## 更新与换机

App Store 版由商店自动更新，新版本上架可能比 GitHub 晚几天。换新手机时，登录同一个 Apple ID 重新下载，再导入订阅。旧手机清空之前，先在 Hiddify 主页点配置卡片，点这个配置旁的三个点 → “分享”：新手机扫里面的二维码就能添加，也可以复制“订阅链接”存好。两样都等于密码，不要发给别人。“设置”右上角菜单里的“导出”只保存应用选项，不包含订阅。

iPad 的步骤和 iPhone 相同。应用、授权和订阅都是每台设备单独一份，在 iPhone 上导入过，不会自动出现在 iPad 上。

## 希望断线后自动恢复

Hiddify 的“设置 → 通用”里有“始终开启 VPN”，打开后由系统负责重新连接。先确认当前配置能稳定连接再打开：如果服务器本身失效，手机会一直尝试重连，看起来就像没有网络。遇到这种情况，先把它关掉再排查。
