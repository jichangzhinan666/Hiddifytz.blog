import releases from './releases.json';

const asset = (name: string) => {
  const a = releases.assets.find((x) => x.name === name);
  if (!a) throw new Error(`发布页没有这个文件：${name}`);
  return a;
};
export type Channel = { label: string; url: string; kind: 'store' | 'file'; file?: ReturnType<typeof asset>; fit: string };
export type Device = { id: string; name: string; requirement: string; pick: string; guide: string; icon: string; channels: Channel[] };
const file = (label: string, name: string, fit: string): Channel => { const f = asset(name); return { label, url: f.url, kind: 'file', file: f, fit }; };

/** 系统要求最近一次与官方安装说明核对的日期。复核之后手动改，不跟随 releases.json 自动变化 */
export const DEVICES_CHECKED = '2026-12-29';
/** 系统要求依据官方安装说明（5.9.15）；pick 是本站的建议，macOS、Linux 与官方首推的不同 */
export const DEVICES: Device[] = [
  {
    id: 'windows', name: 'Windows', requirement: 'Windows 10（1809）及以上，64 位', pick: 'Setup 安装包，或微软商店', guide: '/guide/windows/',
    icon: 'M3 5.5 10.5 4.4v7.1H3zM11.8 4.2 21 3v8.5h-9.2zM3 12.6h7.5v7.1L3 18.6zM11.8 12.6H21V21l-9.2-1.3z',
    channels: [
      file('Setup 安装包', 'Hiddify-Windows-Setup-x64.exe', '大多数人'),
      { label: '微软商店', url: 'https://apps.microsoft.com/detail/9ndgwm32bnxk', kind: 'store', fit: '希望自动更新' },
      file('MSIX 安装包', 'Hiddify-Windows-Setup-x64.Msix', '习惯 MSIX 的用户'),
      file('便携版 ZIP', 'Hiddify-Windows-Portable-x64.zip', '没有管理员权限，或不想安装时用，解压即用'),
    ],
  },
  {
    id: 'macos', name: 'macOS', requirement: 'macOS 12 及以上，Intel 与 Apple 芯片', pick: 'Apple 芯片用 App Store（中国大陆区未上架），其他情况用 DMG', guide: '/guide/macos/',
    icon: 'M4 5h16v11H4zM2 18h20v1.5H2z',
    channels: [
      { label: 'App Store', url: 'https://apps.apple.com/us/app/hiddify-proxy-vpn/id6596777532', kind: 'store', fit: 'Apple 芯片；中国大陆区未上架' },
      file('DMG 通用包', 'Hiddify-MacOS.dmg', 'Intel，或无法使用 App Store'),
      file('PKG 安装包', 'Hiddify-MacOS-Installer.pkg', '用终端命令安装'),
    ],
  },
  {
    id: 'android', name: 'Android', requirement: 'Android 7.0 及以上', pick: 'Google Play；没有谷歌服务用通用版 APK', guide: '/guide/android/',
    icon: 'M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm0 3v12h10V5zm4 13.5h2V20h-2z',
    channels: [
      { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=app.hiddify.com', kind: 'store', fit: '首选，自动更新' },
      file('APK arm64', 'Hiddify-Android-arm64.apk', '近几年的手机'),
      file('APK 通用版', 'Hiddify-Android-universal.apk', '不确定处理器时'),
      file('APK arm7', 'Hiddify-Android-arm7.apk', '较老的 32 位设备'),
      file('APK x86_64', 'Hiddify-Android-x86_64.apk', 'Intel/AMD 设备、模拟器'),
    ],
  },
  {
    id: 'ios', name: 'iPhone / iPad', requirement: 'iOS / iPadOS 15.5 及以上', pick: 'App Store（中国大陆区未上架）', guide: '/guide/ios/',
    icon: 'M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm0 2v16h8V4zm2.5 14h3v1h-3z',
    channels: [
      { label: 'App Store', url: 'https://apps.apple.com/us/app/hiddify-proxy-vpn/id6596777532', kind: 'store', fit: '官方安装说明给出的唯一方式' },
    ],
  },
  {
    id: 'linux', name: 'Linux', requirement: '64 位系统，x64 或 ARM64', pick: 'Debian 系用 deb，Fedora 系用 rpm', guide: '/guide/linux/',
    icon: 'M3 4h18v16H3zm2 2v12h14V6zm2 2 4 4-4 4-1.2-1.2L8.6 12 5.8 9.2zm5 7h5v1.6h-5z',
    channels: [
      file('deb x64', 'Hiddify-Debian-x64.deb', 'Debian、Ubuntu、Mint'),
      file('deb ARM64', 'Hiddify-Debian-arm64.deb', 'ARM64 的 Debian 系'),
      file('rpm x64', 'Hiddify-rpm-x64.rpm', 'Fedora、openSUSE'),
      file('rpm ARM64', 'Hiddify-rpm-arm64.rpm', 'ARM64 的 Fedora 系'),
      file('AppImage x64', 'Hiddify-Linux-x64.AppImage', '其他发行版'),
      file('AppImage ARM64', 'Hiddify-Linux-arm64.AppImage', '其他 ARM64 发行版'),
    ],
  },
];
