---
title: 'Hiddify Linux 使用指南｜版本选择、安装和排查'
h1: 'Linux 设备使用指南'
navLabel: 'Linux'
description: 'Linux 安装 Hiddify：先查 x64 还是 ARM64，再按发行版选 deb、rpm 或 AppImage，附 FUSE 报错、VPN 服务安装命令和无桌面环境的替代方案。'
section: guide
order: 6
primaryKeyword: 'Hiddify Linux'
searchIntent: '在 Linux 发行版上选对包类型并跑起来'
aliases: ['Ubuntu', 'Debian', 'Fedora', 'deb', 'rpm', 'AppImage', 'FUSE', 'libfuse2', 'arm64', '命令行']
publishedAt: 2026-12-27
updatedAt: 2026-12-29
verifiedAt: 2026-12-27
platforms: ['64 位 Linux（x64 / ARM64）']
appVersions: '5.9.15（稳定版，简体中文界面）'
verification: source-checked
answer: 'Debian、Ubuntu、Mint 用 <strong>.deb</strong>，Fedora、openSUSE 用 <strong>.rpm</strong>，其他发行版用 <strong>AppImage</strong>。deb/rpm 装好后，VPN 模式只需授权一次；AppImage 每次启动都要授权。'
sources:
  - { url: 'https://hiddify.com/app/How-to-install-Hiddify-app/', title: '官方安装说明 · Linux', checkedAt: 2026-12-27, note: '各发行版用哪种包、FUSE 与安装脚本' }
  - { url: 'https://hiddify.com/app/How-to-use-Hiddify-app/', title: '官方使用说明', checkedAt: 2026-12-27, note: '后台服务安装命令' }
  - { url: 'https://hiddify.com/core/', title: '官方 Core 指南', checkedAt: 2026-12-27, note: '无桌面环境的用法' }
  - { url: 'https://github.com/hiddify/hiddify-app/blob/v5.9.15/HISTORY.md', title: '官方更新记录', checkedAt: 2026-12-27, note: '5.9.1 修正 deb 升级时删除配置的问题' }
relatedSlugs: ['/download/', '/config/subscription/', '/guide/app-vs-manager/', '/troubleshooting/']
faq:
  - { q: '32 位 Linux 能用吗？', a: '桌面应用只提供 x64 和 ARM64 的文件，32 位系统没有对应安装包。' }
  - { q: '服务器没有桌面，能用 Hiddify 吗？', a: '桌面应用需要图形界面。官方提供单独的 hiddify-core 命令行程序，适合服务器和路由器。' }
---

## 先查架构和发行版

```bash
uname -m
cat /etc/os-release
```

`x86_64` 对应文件名里的 `x64`，`aarch64` 对应 `arm64`。看 `ID` 或 `ID_LIKE` 判断发行版系列：

| 系列 | 文件 | 安装后的更新方式 |
|---|---|---|
| Debian / Ubuntu / Linux Mint | `Hiddify-Debian-x64.deb` 或 `-arm64.deb` | 按应用内提示更新，或下载新包覆盖安装 |
| Fedora / openSUSE | `Hiddify-rpm-x64.rpm` 或 `-arm64.rpm` | 应用内会提示新版本，要到发布页下载新包覆盖安装 |
| 其他（Arch 系等） | `Hiddify-Linux-x64.AppImage` 或 `-arm64.AppImage` | 按应用内提示更新，或下载新文件替换旧的 |

从 5.9.1 之前的 deb 升级，先[把订阅链接存好](/config/subscription/#导入之后常用的操作)。官方更新记录写明：旧包升级时会把配置和设置一起删掉，5.9.1 起已经修正。

## 安装 deb 或 rpm

到[下载中心](/download/#linux)下载对应的文件。下面的命令以 x64 为例，ARM64 电脑把文件名里的 `x64` 都换成 `arm64`。打开终端，先进入下载文件夹。中文系统叫“下载”，英文系统叫 Downloads，下面这行两种都能用：

```bash
cd ~/下载 2>/dev/null || cd ~/Downloads
```

算出校验值，和下载中心列出的[校验值](/download/#hash)比对：

```bash
sha256sum Hiddify-Debian-x64.deb
```

一致再单独运行安装命令。开头的 `./` 不能省，否则 apt 会到软件源里找同名包；输入密码时屏幕不会显示字符，输完按回车：

```bash
sudo apt install ./Hiddify-Debian-x64.deb
```

Fedora 把文件名换成 `Hiddify-rpm-x64.rpm`，安装命令换成 `sudo dnf install ./Hiddify-rpm-x64.rpm`；openSUSE 用 `sudo zypper install ./Hiddify-rpm-x64.rpm`，如果提示软件包没有签名，先确认校验值一致，再决定是否继续。

*预期结果：应用菜单里出现 Hiddify，打开后是欢迎页。* 语言选“中文 (中国)”，人在国内的话地区选“中国 (cn)”，再点“开始”，说明见[新手入门](/guide/start/#欢迎页只有三个选项)。接着直接看[VPN 模式的授权](#vpn-模式的授权)，中间的 AppImage 和安装脚本两节可以跳过。

想确认包装好了，只运行自己系统的那一条，能看到名称和版本号就行：

- Debian、Ubuntu、Mint：`dpkg -l | grep -i hiddify`
- Fedora、openSUSE：`rpm -qa | grep -i hiddify`

## 使用 AppImage

先用上面的 `cd` 命令进入下载文件夹，同样核对校验值，再运行：

```bash
chmod +x Hiddify-Linux-x64.AppImage
./Hiddify-Linux-x64.AppImage
```

双击没有反应，或终端报与 **FUSE** 有关的错误，是缺少运行 AppImage 的系统库，按系统版本装一个：

- Ubuntu 22.04：`sudo apt install libfuse2`
- Ubuntu 24.04 及更新，包名改了：`sudo apt install libfuse2t64`

AppImage 运行后会自己添加到应用菜单，但不会随系统软件包一起更新。长期使用、系统又属于 Debian 或 Fedora 系，换成 deb 或 rpm 更省事：VPN 模式只需要授权一次。

## 关于一键安装脚本

官方提供 `install.sh`，会自动识别系统、下载对应的包并校验。它很方便，但直接把网上的脚本交给终端执行，等于完全信任它。更稳妥的做法是先下载下来看一遍，用方向键翻页，看完按 `q` 退出（提示找不到 curl 时，先运行 `sudo apt install curl`）：

```bash
curl -fsSLO https://github.com/hiddify/hiddify-app/releases/latest/download/install.sh
less install.sh
```

确认没有问题，再单独运行：

```bash
bash install.sh
```

在 Debian 和 Ubuntu 上，它会用英文问 `Choose 1-2 [1]`，直接按回车就是官方推荐的 deb 包，然后输入登录密码。看到 `Done. Start Hiddify from the app menu.` 就装好了。

只使用 `github.com/hiddify/hiddify-app` 下的地址，不要运行别人转发的“改良版”脚本。

## VPN 模式的授权

连接之前要先添加配置，做法见[订阅导入教程](/config/subscription/)。

第一次点连接时，Hiddify 会先弹出“需要管理员权限”。选“使用 VPN 模式”，再在系统弹出的窗口里输入登录密码，用来安装后台服务。暂时不想授权，就选“使用系统代理”，但终端里的程序和部分应用不会跟着走代理。

选了 VPN 模式却没有弹出密码窗口，常见原因是从终端或 SSH 启动了应用。先完全退出，从应用菜单打开（AppImage 直接双击），再连接一次。

还是没有弹窗，deb 包可以手动装一次服务：

```bash
sudo /opt/hiddify/HiddifyCli admin_bgservice install $USER
```

装好后回到应用重新点连接，不需要用 `sudo` 启动整个应用。官方只给了 deb 的命令，rpm 版不要照抄，先改用“设置系统代理”。

AppImage 也不用这条命令，它每次启动后第一次连接都要输一次密码。一直没有弹窗，就完全退出，在终端进入文件所在的文件夹，用 `sudo` 运行：

```bash
sudo ./Hiddify-Linux-x64.AppImage
```

*预期结果：输入密码后，按钮显示“已连接”，用浏览器能打开平时打不开的网站。* 想多确认一步，看[四个判断标准](/guide/start/#怎样才算真的连上了)。

## 判断问题出在哪一层

| 现象 | 更可能的位置 | 先做什么 |
|---|---|---|
| 应用打不开，终端报 FUSE | 系统缺库 | 装上面对应的 libfuse2 包 |
| 能打开，提示“缺少权限” | 没有完成授权，或后台服务没装上 | 重新连接并输入密码；没有弹窗，按上面“VPN 模式的授权”一节处理 |
| 能连接，浏览器正常但终端不通 | 使用了系统代理模式 | 换成 VPN 模式 |
| 全部服务器无响应 | 配置或网络 | 更新配置，换网络再试 |

最后一种和 Linux 无关，重装没有用，先确认订阅没有过期。

## 终端程序怎样走代理

VPN 模式下，终端里的 `git`、`curl` 等程序会自动经过 Hiddify，不用设置。使用系统代理或“仅代理服务”时，要自己告诉终端。Hiddify 在本机 12334 端口同时提供 HTTP 和 SOCKS5 代理，只对当前终端窗口生效的写法是：

```bash
export https_proxy=http://127.0.0.1:12334
export http_proxy=http://127.0.0.1:12334
curl -I https://github.com
```

*预期结果：最后一条返回 `HTTP/2 200` 之类的状态行。* 不再需要时关闭这个终端窗口，或执行 `unset https_proxy http_proxy`。不要把这两行写进开机配置，否则 Hiddify 没启动时，终端会一直连不上网。

## 桌面环境的差异

- 托盘图标在 GNOME 上可能不显示，这取决于桌面是否支持托盘扩展，不影响连接。
- 系统代理模式依赖桌面环境的代理设置。换了桌面后浏览器不走代理，先检查浏览器是不是设成了“使用系统代理”。
- 应用更新：从 GitHub 安装的版本会自己检查更新，也可以在“关于 → 检查更新”手动查看。

日志和排查都没有头绪时，继续看[故障诊断中心](/troubleshooting/)。

## 路由器模式适合谁

Linux 版多一个“路由器（整个网络）”模式，让经过这台电脑的所有设备都走 Hiddify。它要求这台机器已经配置成网关，普通桌面用户用 VPN 模式就够了。
