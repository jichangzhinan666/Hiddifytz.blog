# Hiddify 梯子（hiddifytz.blog）

![Hiddify 梯子网站首页](docs/screenshots/desktop.webp)

独立的 Hiddify 简体中文指南：从官方下载、安装、导入订阅，到连不上时怎么排查，另附 21 家机场的套餐资料和推广链接。

> 本站不是 Hiddify 官方网站、官方中文版或授权代理。官方网站是 [hiddify.com](https://hiddify.com/)，源代码在 [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app)。Hiddify 是免费开源软件，官方不销售订阅、流量或配置。

网站还没有上线，下面的教程链接先指向仓库里的原稿。

## 目录

- [下载 Hiddify](#下载-hiddify)
- [第一次使用](#第一次使用)
- [中文教程](#中文教程)
- [订阅格式](#订阅格式)
- [连不上怎么办](#连不上怎么办)
- [机场品牌与推广链接](#机场品牌与推广链接)
- [常见问题](#常见问题)
- [网站栏目规划](#网站栏目规划)
- [资料来源与核实](#资料来源与核实)
- [维护这个网站](#维护这个网站)

## 下载 Hiddify

稳定版是 v5.9.15，系统要求对应这一版，2026-12-29 核对。发布页里标着 Pre-release 的 6.x 是测试版，日常使用不要选。

| 设备 | 系统要求 | 建议的安装方式 | 教程 |
|---|---|---|---|
| Windows | Windows 10（1809）及以上，64 位 | [发布页](https://github.com/hiddify/hiddify-app/releases/tag/v5.9.15)的 Setup 安装包，或[微软商店](https://apps.microsoft.com/detail/9ndgwm32bnxk) | [Windows 教程](src/content/articles/guide/windows.md) |
| macOS | macOS 12 及以上，Intel 与 Apple 芯片 | Apple 芯片用 [App Store](https://apps.apple.com/us/app/hiddify-proxy-vpn/id6596777532)（中国大陆区未上架），其他情况用[发布页](https://github.com/hiddify/hiddify-app/releases/tag/v5.9.15)的 DMG | [macOS 教程](src/content/articles/guide/macos.md) |
| Android | Android 7.0 及以上 | [Google Play](https://play.google.com/store/apps/details?id=app.hiddify.com)；没有谷歌服务用[发布页](https://github.com/hiddify/hiddify-app/releases/tag/v5.9.15)的通用版 APK | [Android 教程](src/content/articles/guide/android.md) |
| iPhone、iPad | iOS / iPadOS 15.5 及以上 | [App Store](https://apps.apple.com/us/app/hiddify-proxy-vpn/id6596777532)（中国大陆区未上架） | [iPhone 与 iPad 教程](src/content/articles/guide/ios.md) |
| Linux | 64 位系统，x64 或 ARM64 | [发布页](https://github.com/hiddify/hiddify-app/releases/tag/v5.9.15)的安装包：Debian 系用 deb，Fedora 系用 rpm | [Linux 教程](src/content/articles/guide/linux.md) |

只从应用商店或官方 GitHub 下载。本仓库不提供安装包。

## 第一次使用

1. **获取正版客户端**：按上面的表格下载。从 GitHub 下载的文件，装之前先核对校验值。
2. **准备一份配置**：订阅链接、单节点、文件都可以。软件本身不带付费线路。
3. **导入 Hiddify**：复制链接，点 +，再点“剪贴板”。出现配置卡片就是成功。
4. **验证连接**：按钮显示“已连接”，有延迟数字，并且目标网站能打开。

完整步骤见[新手入门](src/content/articles/guide/start.md)。

## 中文教程

| 想做什么 | 看这一篇 |
|---|---|
| 从安装到第一次连上 | [Hiddify 新手入门](src/content/articles/guide/start.md) |
| 分清 App、Manager、Core，别装错 | [App、Manager、Core 有什么不同](src/content/articles/guide/app-vs-manager.md) |
| 在 Hiddify 和 Clash 客户端之间选 | [Hiddify 与 Clash 客户端怎么选](src/content/articles/guide/hiddify-vs-clash.md) |
| 用链接、二维码或文件导入订阅 | [订阅怎么导入](src/content/articles/config/subscription.md) |
| 判断手里的配置能不能用 | [支持什么配置格式](src/content/articles/config/formats.md) |
| 让国内网站直连，或切换代理模式 | [分流设置](src/content/articles/config/routing.md) |
| 了解应用里的免费配置 | [免费配置与付费订阅的区别](src/content/articles/config/free-profiles.md) |

五个平台的安装教程在上面的下载表里。所有教程都已核对官方资料，但没有在真实设备上测试。

## 订阅格式

| 你看到的名称 | Hiddify 5.9.15 | 怎么导入 |
|---|---|---|
| Hiddify 或 sing-box 订阅 | 支持，有就优先选它 | 剪贴板、手动、文件 |
| V2Ray、通用、Base64 订阅 | 支持 | 剪贴板、手动 |
| Clash、mihomo 订阅 | 支持，分流改由 Hiddify 处理 | 剪贴板、手动、文件 |
| vless、vmess、trojan、ss、hysteria2、tuic 链接 | 支持，单节点不会自动更新 | 剪贴板 |
| WireGuard `.conf`、OpenVPN `.ovpn` | 支持 | 文件 |

客户端支持某种格式，不代表每一家服务商都兼容。订阅链接等同于密码，不要发给别人，也不要贴到 Issues 里。

## 连不上怎么办

| 看到的现象 | 先看这里 |
|---|---|
| 导入失败：无效的 URL、未找到订阅、提供商拒绝 | [导入失败排查](src/content/articles/troubleshooting/import-failed.md) |
| 显示“已连接”，网页却打不开 | [已连接但无法访问](src/content/articles/troubleshooting/connected-no-internet.md) |
| 点连接就报错 | 检查有没有给权限，以及另一个 VPN 是否正在运行 |
| 连上以后很慢 | 先换延迟更低的服务器，再检查[分流的地区选项](src/content/articles/config/routing.md) |

## 机场品牌与推广链接

“机场”是中文用户对付费订阅服务的俗称。Hiddify 是读取订阅的客户端，机场提供订阅，两者没有从属关系。

> **推广说明**：部分第三方服务链接可能产生推广佣金，关联关系见品牌卡与披露页。Hiddify 软件官方下载与第三方订阅购买相互独立，兼容结论以可核实资料和实际条件为准。
>
> 下表的品牌都是本站的推广合作方，标着“推广”的链接都带有本站的邀请码。排列顺序由本站编排，不代表实测名次，合作关系可能影响先后。

**付款前先确认：**

- **能不能在 Hiddify 使用**：资料写明这些品牌可以导入 Clash、小火箭等客户端，但没有一家提到 Hiddify，本站也没有实测。先问客服：“我用 Hiddify 5.9.15，可以提供通用、sing-box 或 Clash 订阅链接吗？”
- **先买月付**：在自己的设备和网络上用满一个月，再考虑年付。
- **看清退款条件**：付款前保存客服的答复。

“最低常规年付”不含每月流量很小的年付小包和限时套餐。

<!-- 机场表格开始：由 npm run gen:readme 生成，不要手工修改 -->

共 21 家。价格和优惠码由站长核实，核对日期 2026-12-09（无忧连接 2026-12-13）。表里的价格没有折算优惠码，实付以结算页为准。

| 品牌与推广链接 | 最低月付 | 最低常规年付 | 优惠码 |
|---|---|---|---|
| <img src="src/assets/logos/01_%E7%81%B5%E5%8A%A8%E4%BA%91.webp" width="72" alt=""><br>**灵动云**<br>[前往灵动云（推广）](https://varnexa.lingdongaff.com/#/?code=LUCcoYub) | ¥20/月<br>100 GB | ¥204/年<br>约 ¥17/月<br>每月 100 GB | `ld888` 8 折<br>适用：拂风、驭浪、破晓、凌霄四档周期套餐（含长周期）<br>不适用：穿云、不限时流量包、至尊私人定制 |
| <img src="src/assets/logos/02_%E6%9A%AE%E5%85%89%E5%8A%A0%E9%80%9F.webp" width="72" alt=""><br>**暮光加速**<br>[前往暮光加速（推广）](https://varnexa.twilightaff.com/#/?code=J541nwG0) | ¥20/月<br>120 GB | ¥204/年<br>约 ¥17/月<br>每月 120 GB | `mm88` 8 折<br>适用：周期套餐<br>不适用：年付轻量版 |
| <img src="src/assets/logos/03_%E5%BE%AE%E9%A3%8E%E7%BD%91%E7%BB%9C_Breezenet.webp" width="72" alt=""><br>**微风网络**<br>[前往微风网络（推广）](https://edp01.breezenetaff.com/#/?code=ERPDWCI0) | ¥25/月<br>200 GB | ¥240/年<br>约 ¥20/月<br>每月 200 GB | `weifeng90` 9 折<br>适用：乘风、破风、御风<br>不适用：清风、微风·不限时、信风·不限时、长风·不限时 |
| <img src="src/assets/logos/04_%E9%A3%9E%E7%8C%AB%E4%BA%91.webp" width="72" alt=""><br>**飞猫云**<br>[前往飞猫云（推广）](https://flycat1.flycatvipaff.cc/#/?code=Sy0560Tc) | ¥25/月<br>150 GB | ¥240/年<br>约 ¥20/月<br>每月 150 GB | `flycat888` 8 折<br>适用：季付及以上周期套餐<br>不适用：月付<br>新用户专享 |
| <img src="src/assets/logos/05_%E5%A4%A7%E4%BD%AC%E4%BA%91.webp" width="72" alt=""><br>**大佬云**<br>[前往大佬云（推广）](https://a01vipaff.dalaoyunaff.com/#/?code=VNBNRLZL) | ¥19.99/月<br>120 GB | ¥408/年<br>约 ¥34/月<br>每月 300 GB | `dly888` 7 折<br>适用：所有套餐<br>一次性使用 |
| <img src="src/assets/logos/06_%E9%A3%9EV.webp" width="72" alt=""><br>**飞V**<br>[前往飞V（推广）](https://varnexa.flyvaff.com/#/?code=RQu8TVtE) | ¥25/月<br>150 GB | ¥255/年<br>约 ¥21.25/月<br>每月 150 GB | `fly20` 8 折<br>适用：入门、进阶、高端、商业四档周期套餐（含长周期）<br>不适用：年付标准轻量版、不限时流量包、独享黄金专线<br>新用户首单专享，每个账号限用一次 |
| <img src="src/assets/logos/08_%E6%B5%AA%E7%BD%91_WaveNet.webp" width="72" alt=""><br>**浪网**<br>[前往浪网（推广）](https://varnexa.wavenetaff.com/#/?code=auP9Tve0) | ¥30/月<br>150 GB | ¥306/年<br>约 ¥25.5/月<br>每月 150 GB | `lw888` 8 折<br>适用：常规周期套餐<br>不适用：年付标准<br>新用户首单专享 |
| <img src="src/assets/logos/07_%E9%9A%90%E5%BD%A2%E4%BA%BA.webp" width="72" alt=""><br>**隐形人**<br>[前往隐形人（推广）](https://varnexa.invisibleaff.com/#/?code=EK3xs9ZO) | ¥24/月<br>144 GB | ¥244.8/年<br>约 ¥20.4/月<br>每月 144 GB | `yxr888` 8 折<br>适用：全部套餐（个别套餐无法使用时，需联系客服核对）<br>新用户限用一次 |
| <img src="src/assets/logos/15_%E6%A2%AF%E5%AD%90%E4%BA%91_LadderCloud.webp" width="72" alt=""><br>**梯子云**<br>[前往梯子云（推广）](https://tiziy01.ladderaff.com/#/?code=LGBPYVFE) | ¥25/月<br>125 GB | ¥255/年<br>约 ¥21.25/月<br>每月 125 GB | `tzy888` 8 折<br>适用：初阶网络·基础视界（125 GB/月） |
| <img src="src/assets/logos/09_%E6%97%A0%E5%BF%A7.webp" width="72" alt=""><br>**无忧连接**<br>[前往无忧连接（推广）](https://wep01.worryfreeaff.com/#/?code=FCliUHlf) | ¥25/月<br>160 GB | ¥240/年<br>约 ¥20/月<br>每月 160 GB | `wuyou666` 8 折<br>适用：舒心链接（160 GB/月，月付 ¥25）<br>不适用：MINI·年付链接 |
| <img src="src/assets/logos/10_Firefly.webp" width="72" alt=""><br>**Firefly**<br>[前往 Firefly（推广）](https://vip02.fireflyaff.com/#/?code=xoDD1QBg) | ¥25/月<br>150 GB | ¥240/年<br>约 ¥20/月<br>每月 150 GB | `firefly` 8 折<br>适用：Lite、Plus、Blaze、Nova<br>不适用：年付版<br>新用户专享 |
| <img src="src/assets/logos/11_%E5%85%A8%E7%90%83%E4%BA%91.webp" width="72" alt=""><br>**全球云**<br>[前往全球云（推广）](https://n3oplhjnm.quanqiugttt1.club/#/?code=dNDKX0yU) | ¥20/月<br>120 GB | ¥192/年<br>约 ¥16/月<br>每月 120 GB | `qq88` 8 折<br>适用：BGP 智能优化·入门方案（120 GB/月，月付 ¥20）<br>不适用：独享私人专线节点<br>新用户专享 |
| <img src="src/assets/logos/12_%E5%94%AF%E5%85%94%E4%BA%91_V2%E4%BA%91.webp" width="72" alt=""><br>**唯兔云**<br>[前往唯兔云（推广）](https://fast.v2yunvipaff.com/#/?code=j6Rl9xQZ) | ¥19.9/月<br>150 GB | ¥191.9/年<br>约 ¥15.99/月<br>每月 150 GB | `rabbit` 9 折<br>适用：普通版、进阶版、专业版、至尊版<br>不适用：年付版限量款、年付加强专线<br>新用户专享 |
| <img src="src/assets/logos/13_%E7%81%B5%E7%8C%AB.webp" width="72" alt=""><br>**灵猫网络**<br>[前往灵猫网络（推广）](https://vip02.civetaff.com/#/?code=V5tYYZpW) | ¥25/月<br>150 GB | ¥195/年<br>约 ¥16.25/月<br>每月 150 GB | `lingmao` 8 折<br>适用：Small、Big<br>不适用：年付小包 |
| <img src="src/assets/logos/29_%E8%B7%A8%E7%95%8C.webp" width="72" alt=""><br>**跨界云**<br>[前往跨界云（推广）](https://vip02.kuajieaff.com/#/?code=RRYaGiux) | ¥20/月<br>120 GB | ¥192/年<br>约 ¥16/月<br>每月 120 GB | `kuajie` 8 折<br>适用：全部周期套餐<br>新用户专享 |
| <img src="src/assets/logos/14_%E9%97%AA%E8%B7%83_FlashLeap.webp" width="72" alt=""><br>**闪跃**<br>[前往闪跃（推广）](https://vip02.flashleapaff.com/#/?code=lD8lLXqy) | ¥24/月<br>150 GB | ¥230/年<br>约 ¥19.17/月<br>每月 150 GB | `shanyue` 8 折<br>适用：闪动、飞跃、瞬移、跃迁<br>不适用：闪跃年付版 |
| <img src="src/assets/logos/21_Sogo%E4%BA%91.webp" width="72" alt=""><br>**Sogo云**<br>[前往 Sogo云（推广）](https://wzjc.sogoyunaff.cc/#/?code=NVvbkIIM) | ¥25/月<br>150 GB | ¥250/年<br>约 ¥20.83/月<br>每月 150 GB | `SOGO10000` 8 折<br>适用：基础版（150 GB/月，月付 ¥25） |
| <img src="src/assets/logos/16_%E6%98%9F%E5%B2%9B%E6%A2%A6_StarDream.webp" width="72" alt=""><br>**星岛梦**<br>[前往星岛梦（推广）](https://vip05.xdmaffvip.com/#/?code=hwCvKvoe) | ¥25/月<br>150 GB | ¥240/年<br>约 ¥20/月<br>每月 150 GB | `nmw888` 9 折<br>适用：超量150G（150 GB/月，月付 ¥25）<br>不适用：贴心小包<br>新用户专享 |
| <img src="src/assets/logos/17_%E5%85%89%E9%80%9F%E4%BA%91_LightSpeed.webp" width="72" alt=""><br>**光速云**<br>[前往光速云（推广）](https://eszqd.guangzssytt.cyou/#/?code=nnRRD56A) | ¥25/月<br>168 GB | ¥179/年<br>约 ¥14.92/月<br>每月 168 GB | `AMM` 8 折<br>适用：极速A版（168 GB/月，月付 ¥25）<br>不适用：年付；轻量B版、147 永久套餐官网标注不支持优惠打折<br>新用户专享 |
| <img src="src/assets/logos/18_U1S1_%E6%9C%89%E4%B8%80%E8%AF%B4%E4%B8%80.webp" width="72" alt=""><br>**U1S1**<br>[前往 U1S1（推广）](https://pkdj7.vipaff.cc/#/?code=YChFoeTg) | ¥20/月<br>120 GB | ¥192/年<br>约 ¥16/月<br>每月 120 GB | `U1S1` 8 折<br>适用：普通人真够了包（120 GB/月，月付 ¥20）<br>不适用：就是好用包 |
| **神行加速**<br>[前往神行加速（推广）](https://a01vipaff.shenxingaff.com/#/?code=jPcNagIs) | ¥19.88/月<br>100 GB | ¥190.88/年<br>约 ¥15.91/月<br>每月 100 GB | `sx0077` 7 折<br>适用：神行·性价比包、基础包、进阶包、尊享包<br>不适用：神行·年付特惠版、不限时流量包<br>新客专享（请勿与客户端识别码 xs0077 混淆） |

<details>
<summary><b>展开看设备、退款、试用和不太适合的人</b></summary>

| 品牌 | 最大月付档 | 设备 | 退款 | 试用 | 不太适合 |
|---|---|---|---|---|---|
| **灵动云** | 1500 GB<br>¥180/月 | 不限同时在线设备数 | 可申请退款与升级补差价，具体条件以平台指引为准 | 无免费试用 | 想先免费试用的人；要用香港、台湾、日本、新加坡、美国以外节点的人 |
| **暮光加速** | 1500 GB<br>¥180/月 | 不限同时在线设备数 | 提供退款，具体条件请先询问客服 | 无免费试用 | 习惯随时找在线客服的人（客服走工单）；想直接用微信或 USDT 付款的人（要先联系客服） |
| **微风网络** | 1200 GB<br>¥125/月 | 不限同时在线设备数，所有设备共用同一份流量 | 不支持退款 | 无免费试用 | 担心买错、希望能退款的人（不退款，也没有试用）；主要用台湾节点的人（只有 5 个，五个地区里最少） |
| **飞猫云** | 1000 GB<br>¥150/月 | 不限同时在线设备数 | 需联系客服，根据订单条款处理 | 无免费试用 | 想按月付又想用优惠码的人（季付及以上才能用）；想先免费试用的人 |
| **大佬云** | 600 GB<br>¥73/月 | 不限同时在线设备数 | 需联系客服申请退款 | 官方不提供试用 | 只能用微信或 USDT 付款的人（它只收支付宝）；想买半年付的人（没有这个周期） |
| **飞V** | 1800 GB<br>¥190/月 | 常规周期套餐不限同时在线设备数，所有设备共享同一套餐流量；电视盒子、软路由等其他设备请先咨询客服 | 联系客服确认订单退款条件 | 需联系客服 | 希望客服随时在线的人（工单在工作时间内处理）；一定要美国专线的人（美国节点是 BGP 直连优化，不是 IEPL 或 IPLC） |
| **浪网** | 2000 GB<br>¥200/月 | 不限同时在线设备数 | 需联系客服 | 需联系客服 | 只想花 ¥20 左右入门的人（月付从 ¥30 起）；付款前想看到明确退款和试用规则的人（两项都要问客服） |
| **隐形人** | 1600 GB<br>¥185/月 | 周期套餐不限设备；一次性流量包限 1 / 2 / 3 台 | 支持不满意退款，适用范围以条款为准 | 无免费试用 | 想买不限时流量包给多台设备用的人（三档分别限 1、2、3 台）；想先免费试用的人 |
| **梯子云** | 1600 GB<br>¥190/月 | 不限同时在线设备数 | 未见正式退款政策，以面板条款或客服书面答复为准 | 未见免费试用说明 | 想花入门价就用上专线的人（初阶档是中转线路）；看重退款保障的人（未见正式退款政策） |
| **无忧连接** | 1000 GB<br>¥117/月 | 不限同时在线设备数 | 依实际订单条件处理，以客服答复为准 | 无免费试用，可购买常规月付套餐体验 | 常用台湾节点的人（只有 5 个）；想先免费试用的人（只能买月付体验） |
| **Firefly** | 1000 GB<br>¥150/月 | 不限同时在线设备数 | 通过工单申请，以客服答复为准 | 无免费试用，可购买最低月付套餐体验 | 只用微信付款的人（它收支付宝和 USDT）；想买半年付的人（没有这个周期） |
| **全球云** | 1500 GB<br>¥180/月 | 不限同时在线设备数 | 以客服答复为准 | 需联系客服询问 | 需要香港、台湾、日本、新加坡、美国以外节点的人（要找客服增加）；想看到明文退款规则的人（以客服答复为准） |
| **唯兔云** | 1000 GB<br>¥119.9/月 | 不限同时在线设备数 | 依实际订单处理，不公布固定比例和期限 | 无免费试用，可购买普通版月付套餐体验 | 想靠优惠码省很多的人（优惠码是 9 折）；希望退款有明确标准的人（不公布固定比例和期限） |
| **灵猫网络** | 300 GB<br>¥45/月 | 不限同时在线设备数 | 未公布正式退款条款，需咨询客服 | 无免费试用 | 想在很多档位里细挑的人（主力套餐只有两档）；付款前想看到正式退款条款的人（没有公布，要问客服） |
| **跨界云** | 1800 GB<br>¥130/月 | 不限登录设备数 | 可通过工单申请，以客服答复为准 | 无免费试用 | 晚上或周末常要找客服的人（上班时间可咨询）；想按季买中高档套餐的人（跃云、凌云、无界没有季付） |
| **闪跃** | 1000 GB<br>¥134/月 | 全套餐不限设备 | 可通过工单申请，以客服答复为准 | 无免费试用 | 常用台湾节点的人（只有 5 个）；想先免费试用的人 |
| **Sogo云** | 1100 GB<br>¥150/月 | 不限同时在线设备数 | 不支持退款 | 无免费试用 | 担心买错、希望能退款的人（不退款，也没有试用）；习惯和在线客服即时聊天的人（客服走工单） |
| **星岛梦** | 1000 GB<br>¥130/月 | 不限设备，电脑、手机、路由器可同时在线 | 按订单及套餐条款执行，无固定无理由退款承诺 | 需联系客服询问能否试用 | 想靠优惠码省很多的人（9 折，用于入门档）；看重无理由退款的人（没有固定承诺，按订单和套餐条款执行） |
| **光速云** | 938 GB<br>¥138/月 | 不限设备，电脑、手机、路由器可同时在线 | 特殊商品不支持退款 | 无免费试用 | 想用优惠码买年付的人（年付不能用）；想先免费试用的人（没有试用，特殊商品还不支持退款） |
| **U1S1** | 1500 GB<br>¥180/月 | 不限同时在线设备数 | 需通过工单咨询 | 建议先联系客服，再购买小额套餐试用 | 资料没有写 |
| **神行加速** | 666 GB<br>¥68.88/月 | 全部套餐不限设备 | 退款条款未公开 | 不提供免费试用，可购买 ¥19.88/月、100 GB 的性价比包付费体验 | 看重退款保障的人（退款条款未公开，也没有免费试用）；对带宽上限要求高的人（官方标注最高 500 Mbps） |

</details>

<!-- 机场表格结束 -->

## 常见问题

**Hiddify 要付费吗？** 客户端免费且开源，没有会员版。可能要付费的是服务器，由机场或主机商收取。

**App Store 为什么搜不到？** 应用没有在每个地区上架。2026-12-27 查询时，中国大陆区没有，香港、台湾、澳门、日本、新加坡、美国等地区有。

**换设备要重新买订阅吗？** 不用，在新设备上重新导入同一条订阅即可。注意服务商是否限制同时在线的设备数。

**可以和 Clash 一起用吗？** 可以同时安装，不要同时开启，两者会互相干扰。

**订阅链接被别人看到了怎么办？** 尽快到服务商处重置订阅，再导入新链接。

## 网站栏目规划

| 栏目 | 网址 | 解决什么问题 | 状态 |
|---|---|---|---|
| 首页 | `/` | 了解 Hiddify，找到下载、教程和配置入口 | 已完成 |
| 下载 | `/download/` | 按设备找到官方安装渠道和校验值 | 已完成 |
| 教程 | `/guide/` | 五个平台的安装使用、新手入门、客户端选择，共 8 篇 | 已完成 |
| 配置中心 | `/config/` | 订阅导入、格式、分流、免费配置，共 4 篇 | 已完成 |
| 故障排查 | `/troubleshooting/` | 按现象找原因，另有 2 篇详细排查 | 已完成 |
| 兼容机场 | `/providers/` | 品牌资料、筛选，以及低预算、大流量、多设备三个比较页 | 已完成 |
| 版本资讯 | `/updates/` | 稳定版更新和对教程的影响 | 已完成 |
| 常见问题、术语库 | `/faq/`、`/glossary/` | 快速得到短答案 | 已完成 |
| 品牌详情页 | `/providers/品牌/` | 单个品牌在 Hiddify 里的实测结果 | 有实测后再公开 |
| 真机步骤与截图 | 各平台教程 | 补上实际操作画面 | 等设备或截图 |

每个页面的关键词和分工见[内容地图](docs/CONTENT_MAP.md)。

## 资料来源与核实

- Hiddify 的版本、下载、系统要求和格式，来自官方网站和官方 GitHub，逐项记录在[官方资料核实记录](docs/SOURCE_AUDIT.md)。
- 机场的套餐、价格和优惠码来自站长整理并核实的资料库，逐家情况见[机场品牌核实表](docs/BRAND_VERIFICATION.md)。
- 软件报错请到 [Hiddify 的 GitHub Issues](https://github.com/hiddify/hiddify-app/issues) 反馈；订阅、流量和退款请找卖给你订阅的服务商。

## 维护这个网站

安装、命令、改内容、更新机场资料和发布步骤，见[维护说明](docs/DEVELOPMENT.md)。
