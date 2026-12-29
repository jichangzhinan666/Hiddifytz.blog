---
title: 'Hiddify Windows 使用教程｜安装、配置与常见问题'
h1: 'Windows 上如何使用 Hiddify'
navLabel: 'Windows'
description: 'Windows 10/11 安装 Hiddify：Setup、MSIX、便携版和商店版怎么选，怎样核对文件校验值，VPN 模式与系统代理的区别，以及缺少权限等提示的处理。'
section: guide
order: 2
primaryKeyword: 'Hiddify Windows'
searchIntent: '在 Windows 电脑上选对安装包并完成连接'
aliases: ['电脑版', 'exe', 'msix', '便携版', 'winget', '缺少权限', 'MSVCP140.dll', '管理员']
publishedAt: 2026-12-27
updatedAt: 2026-12-29
verifiedAt: 2026-12-27
platforms: ['Windows 10 1809 及以上', 'Windows 11']
appVersions: '5.9.15（稳定版，简体中文界面）'
verification: source-checked
answer: '大多数人下载 <strong>Hiddify-Windows-Setup-x64.exe</strong> 就行；想让系统自动更新，用微软商店版。第一次连接会问你用“VPN 模式”还是“系统代理”：想让 Telegram、游戏等所有程序都走 Hiddify，选 VPN 模式，需要授权一次管理员权限。'
sources:
  - { url: 'https://hiddify.com/app/How-to-install-Hiddify-app/', title: '官方安装说明 · Windows', checkedAt: 2026-12-27, note: '系统要求、几种安装方式与常见提示' }
  - { url: 'https://hiddify.com/app/Hiddify-app-on-desktop/', title: '官方桌面端说明', checkedAt: 2026-12-27, note: '服务模式与管理员权限' }
  - { url: 'https://github.com/hiddify/hiddify-app/blob/v5.9.15/lib/core/directories/directories_provider.dart', title: '5.9.15 源码：数据目录', checkedAt: 2026-12-29, note: '便携版把数据存在哪里' }
  - { url: 'https://github.com/hiddify/hiddify-app/releases/tag/v5.9.15', title: 'v5.9.15 发布页', checkedAt: 2026-12-27, note: '文件名与 SHA-256' }
relatedSlugs: ['/download/', '/config/subscription/', '/troubleshooting/connected-no-internet/']
faq:
  - { q: 'Windows 7 能用吗？', a: '不能。官方写明不支持 Windows 7 和 8，最低是 Windows 10 1809 的 64 位系统。' }
  - { q: 'ARM 处理器的 Windows 电脑有专用版吗？', a: '5.9.15 发布页里的 Windows 文件都是 x64，没有 ARM64 安装包。' }
  - { q: '关掉窗口以后还连着吗？', a: '看“设置 → 通用 → 关闭窗口时”的选项，可以每次询问、隐藏到托盘（保持连接）或直接退出。' }
---

## 四种安装方式怎么选

| 方式 | 适合谁 | 更新 | 注意 |
|---|---|---|---|
| Setup（`Hiddify-Windows-Setup-x64.exe`） | 大多数人，也是官方推荐的一种 | 应用内提示更新 | 可能弹出蓝色的“Windows 已保护你的电脑”（SmartScreen），处理方法见下面的安装步骤 |
| 微软商店 | 不想管更新的人 | 商店自动更新，新版本可能晚几天 | 需要能打开微软商店 |
| MSIX（`...Setup-x64.Msix`） | 习惯用 MSIX 管理软件的人 | 应用内不会提示，要自己下载新版安装 | — |
| 便携版（`...Portable-x64.zip`） | 没有管理员权限的电脑，或不想安装、放在 U 盘里用的人 | 手动覆盖，做法见文末 | 解压后再运行，不要在压缩包里直接双击 |

命令行用户也可以用 winget。包名仍是旧名 `Hiddify.Next`，装到的是当前的 Hiddify：

```powershell
winget install Hiddify.Next
```

## 安装前先核对文件

从 GitHub 下载的安装包没有经过商店审核，安装前核对一下校验值更稳妥。先到[下载中心](/download/#windows)下载对应的文件，再在下载文件夹的空白处（不要点在文件上）按住 Shift 点右键，选“在此处打开 Powershell 窗口”（Windows 11 上也可能叫“在终端中打开”），粘贴下面这行并回车：

```powershell
Get-FileHash .\Hiddify-Windows-Setup-x64.exe
```

把输出的 Hash 和[下载中心](/download/#hash)里列出的 SHA-256 对比。PowerShell 显示大写字母，下载中心用小写，这不要紧；字母和数字都相同，就说明文件在传输中没有被改动。对不上就删掉重新从官方发布页下载，不要继续安装。

## 安装步骤

1. 双击安装包。如果弹出蓝色的“Windows 已保护你的电脑”，说明系统还不熟悉这个程序。**先确认校验值一致**，再点“更多信息”→“仍要运行”；校验不一致就关掉。
2. 用户账户控制询问是否允许更改，点“是”。如果它要你输入管理员账号和密码，而你没有，就点“否”，改用下面说的便携版。
3. 选择安装语言，保留默认安装位置，一路“下一步”。
4. 附加选项里可以勾选桌面快捷方式和开机启动。
5. 完成后保留“运行 Hiddify”的勾，点“完成”。

*预期结果：Hiddify 打开并显示欢迎页。选语言和地区的方法见[新手入门](/guide/start/#欢迎页只有三个选项)。*

**没有管理员权限时用便携版。** 到[下载中心](/download/#windows)下载 `Hiddify-Windows-Portable-x64.zip`，核对校验值后右键选“全部解压缩”，再双击解压出来的 `Hiddify.exe`，旁边名字相近的文件不用管。又弹出蓝色提示，就按第 1 步处理。第一次连接时选“使用系统代理”，不需要管理员权限。公司电脑请先确认单位允许使用这类软件。

## 第一次连接：VPN 模式还是系统代理

连接之前要先添加配置：复制订阅链接，点主页的 **+ → 剪贴板**，其他方法见[订阅导入教程](/config/subscription/)。出现配置卡片后点中间的大按钮，应用会弹出“需要管理员权限”，给你两个选择：

| | 使用 VPN 模式（推荐） | 使用系统代理 |
|---|---|---|
| 哪些程序会走 Hiddify | 所有程序，包括 Telegram、游戏 | 浏览器和大多数遵循系统代理的程序 |
| 管理员权限 | 需要一次，用来安装后台服务 | 不需要 |
| 域名解析（DNS） | 也经过 Hiddify | 由各程序自己决定 |
| 适合 | 想省心、希望全部生效 | 公司电脑没有管理员权限，或要和其他网络工具共存 |

*预期结果：按钮显示“已连接”，任务栏托盘里有 Hiddify 图标，平时打不开的网站能打开。选了 VPN 模式的话，Telegram 也能连上。*

选错了没关系，主页底部的“快速设置”或“设置 → 入站 → 服务模式”随时能换。

## Windows 上常见的几种提示

- **连接失败，或一直显示“正在寻找自由…”**：Hiddify 已经启动，是服务器没有回应。点主页配置卡片上的更新按钮，再换一个网络试；还不行，看[故障诊断中心](/troubleshooting/#start-failed)。
- **缺少权限 / VPN 模式无法启动**：授权窗口被取消过。再点一次连接并允许；仍不行，先彻底退出（右键托盘图标退出），再右键桌面或“开始”菜单里的 Hiddify，选“以管理员身份运行”。没有管理员权限，就到“设置 → 入站 → 服务模式”改成“设置系统代理”，它不需要授权。
- **建议使用管理员权限**：这份订阅里有几项设置需要权限，和“需要管理员权限”不是同一个窗口。没有权限就点“不使用管理员权限继续”，那几项会在这次连接中关闭；不想每次都问，先勾选“不再为此配置文件询问”。
- **另一个 VPN 正在运行**：先断开其他 VPN 客户端，再连接。公司的 VPN 不能断开时，把服务模式改成“设置系统代理”。
- **浏览器能上，Telegram 不行**：当前是系统代理模式，换成 VPN 模式。没有管理员权限换不了，就在 Telegram 自己的代理设置里添加一个 SOCKS5 代理，服务器填 `127.0.0.1`，端口填 `12334`，并保持 Hiddify 连接。
- **提示缺少 `MSVCP140.dll` 之类的文件**：安装微软官方的 [Visual C++ Redistributable（x64）](https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist)后重开。不要到第三方网站单独下载这个 DLL 文件。

> 不要为了安装而关闭 Windows 安全中心或杀毒软件。如果安全软件拦截了文件，先核对来源和校验值，再决定要不要放行这一个文件。

## 怎么更新和退回

GitHub 版（MSIX 除外）会自己检查更新，也可以在“关于 → 检查更新”手动查。便携版会打开发布页，要自己换文件：从托盘退出，把新版解压出来的文件覆盖进原来的文件夹。不要删掉旧文件夹，你的订阅就存在里面的 `hiddify_portable_data`。“测试版更新”默认不要开，它会推送预发布版本。如果从新版装回旧版，应用可能提示保存的数据来自更新的版本，这时装回新版就能保留原来的配置。
