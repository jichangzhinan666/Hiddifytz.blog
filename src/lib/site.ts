import releases from '../data/releases.json';

export const SITE = {
  name: 'Hiddify 梯子',
  url: 'https://hiddifytz.blog',
  tagline: '独立的 Hiddify 中文指南与配置资料站',
  /** 全站署名：文章、栏目页和结构化数据都从这里取。改成个人署名时，authorType 一并改为 Person */
  author: '本站编辑部',
  authorType: 'Organization' as 'Organization' | 'Person',
  /** 公开的联系邮箱，用域名邮箱，不要写私人邮箱。改成 null 时，联系页写“尚未设置”，也不进入 sitemap */
  contactEmail: 'contact@hiddifytz.blog' as string | null,
  /** Bing Webmaster Tools 提供的验证码；留空不输出 meta */
  bingVerification: '',
};

export const RELEASES = releases;
export const STABLE = releases.stable;
export const CHECKED = releases.checkedAt;

export const abs = (p: string) => new URL(p, SITE.url).href;
export const iso = (d: Date) => d.toISOString().slice(0, 10);

export const NAV = [
  { href: '/', label: '首页' },
  { href: '/download/', label: '下载' },
  { href: '/guide/', label: '教程' },
  { href: '/config/', label: '配置中心' },
  { href: '/troubleshooting/', label: '故障排查' },
  { href: '/providers/', label: '兼容机场' },
  { href: '/updates/', label: '版本资讯' },
  { href: '/about/', label: '关于' },
];

export const SECTIONS = {
  guide: { label: '教程', href: '/guide/' },
  config: { label: '配置中心', href: '/config/' },
  troubleshooting: { label: '故障排查', href: '/troubleshooting/' },
} as const;

export const VERIFY_LABEL = {
  'source-checked': '已核对官方资料，未做本站实机测试',
  'hands-on': '本站实机操作过',
  pending: '待核实',
} as const;

/** 栏目页标题下的资料行。版本和日期只在重新逐条核对之后手动修改，不跟随 releases.json 自动变化 */
export const hubFacts: [string, string][] = [
  ['作者', SITE.author], ['版本', '5.9.15（稳定版，简体中文界面）'], ['核实日期', '2026-12-27'], ['核实方式', VERIFY_LABEL['source-checked']],
];

/** 问答的结构化数据；只用于页面上完整显示出来的问答 */
export const faqLd = (items: { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a.replace(/<[^>]+>/g, '') } })),
});

/** 非文章页面登记表：标题、描述、修改日期统一在这里维护，sitemap 与搜索索引共用 */
export type PageMeta = { path: string; title: string; h1: string; description: string; updated: string; keywords?: string[]; noindex?: boolean };
export const PAGES: PageMeta[] = [
  { path: '/', title: 'Hiddify 中文指南 2027｜软件下载、订阅配置与梯子推荐', h1: 'Hiddify，探索更简单的网络连接方式', description: 'Hiddify 梯子提供中文下载与安装指南、Windows/Android/iOS/macOS/Linux 使用教程、订阅导入、配置格式说明及连接故障排查，另附兼容机场服务的核实资料与费用比较。', updated: '2026-12-29', keywords: ['Hiddify', '首页'] },
  { path: '/download/', title: 'Hiddify 下载｜Android、iOS、Windows、Mac 与 Linux 官方渠道', h1: 'Hiddify 客户端下载中心', description: '按 Android、iOS、Windows、macOS、Linux 查找 Hiddify 官方安装渠道，了解设备架构、版本选择和安装文件来源核验方法。', updated: '2026-12-29', keywords: ['手机版', '电脑版', 'APK', '安装包', 'exe', 'dmg', 'deb', 'AppImage', 'SHA-256', 'sha256', '官网'] },
  { path: '/guide/', title: 'Hiddify 使用教程｜从第一次安装到日常连接', h1: 'Hiddify 中文使用教程', description: '按设备与任务查阅 Hiddify 中文教程，包括第一次安装、添加配置、连接验证、日常使用及常见问题。', updated: '2026-12-29', keywords: ['怎么用', '入门'] },
  { path: '/config/', title: 'Hiddify 配置中心｜订阅格式、配置类型与连接设置', h1: '找到你的 Hiddify 配置方式', description: '了解 Hiddify 订阅链接、单节点配置、文件导入和不同配置格式，按已有材料选择合适的路径。', updated: '2026-12-29', keywords: ['配置文件', '订阅', '节点', '怎么配置'] },
  { path: '/troubleshooting/', title: 'Hiddify 连不上怎么办？中文故障诊断中心', h1: 'Hiddify 连接问题排查', description: '根据订阅导入失败、连接中断或已连接但网络不通等问题，查找 Hiddify 的对应排查步骤。', updated: '2026-12-29', keywords: ['连接失败', '无法连接', '连接超时', '缺少权限', '权限不足', '报错', '很慢', '卡顿', '掉线', '断线', '闪退', '崩溃', '内存限制'] },
  { path: '/providers/', title: 'Hiddify 机场推荐与订阅适配指南｜套餐及兼容性比较', h1: 'Hiddify 兼容机场与梯子选择指南', description: '比较有可核实资料的 Hiddify 兼容机场服务，查看订阅格式、套餐周期、流量、设备限制和推广关系。', updated: '2026-12-29', keywords: ['机场推荐', '梯子推荐', 'VPN', '优惠码', '退款'] },
  { path: '/providers/budget/', title: 'Hiddify 低预算套餐怎么选？月付与年付成本比较', h1: '按预算寻找兼容服务', description: '把月付、常规年付、年付小包和不限时流量包放在一起算：每月实付多少、一次要掏多少、每 GB 多少钱，以及低价套餐常见的使用条件。', updated: '2026-12-29', keywords: ['便宜机场', '性价比', '年付'] },
  { path: '/providers/high-traffic/', title: 'Hiddify 大流量套餐比较｜流量、周期与限制', h1: '按流量需求比较机场', description: '列出每月 1000 GB 以上的机场套餐，比较月付价格、每 GB 成本、流量重置方式和用完之后怎么办，并说明怎样估算自己的用量。', updated: '2026-12-29', keywords: ['大流量机场', '1TB', '不限速', '倍率'] },
  { path: '/providers/multi-device/', title: 'Hiddify 多设备订阅选择｜设备数、格式与使用限制', h1: '多设备订阅服务怎么选', description: '解释“不限设备”实际限制了什么：共享流量、不限时流量包的台数上限，以及一条订阅放进多台设备的 Hiddify 时要注意的事。', updated: '2026-12-29', keywords: ['多设备机场', '设备数量', '同时在线', '共享', '路由器'] },
  { path: '/updates/', title: 'Hiddify 版本资讯｜稳定版更新与使用变化', h1: 'Hiddify 版本更新记录', description: '查看 Hiddify 官方版本记录、主要功能变化及教程适配状态，标明稳定版和核实日期。', updated: '2026-12-29', keywords: ['最新版本', '更新日志', '测试版', '5.9.15', '6.2'] },
  { path: '/faq/', title: 'Hiddify 常见问题｜安全吗、免费吗、怎么配置', h1: 'Hiddify 常见问题解答', description: '集中回答 Hiddify 是否收费、是否安全、和 VPN 及机场的关系、App Store 找不到、订阅能否共用、怎样退出和卸载等常见疑问。', updated: '2026-12-29', keywords: ['安全吗', '免费吗', 'Hiddify VPN'] },
  { path: '/glossary/', title: 'Hiddify 术语库｜代理、VPN、订阅与协议', h1: '网络配置术语解释', description: '用一两句话解释 Hiddify 界面和教程里出现的术语：配置文件、订阅、节点、TUN、系统代理、分流、VLESS、Hysteria2、IEPL 与倍率等。', updated: '2026-12-29', keywords: ['术语', '协议术语', 'VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria2', 'TUIC', 'WireGuard', 'IEPL', 'IPLC', '倍率', 'TUN'] },
  { path: '/about/', title: '关于 Hiddify 梯子：我们是谁、提供什么', h1: '关于本站', description: '说明 Hiddify 梯子的身份、内容范围、运营方式和与 Hiddify 官方项目的关系：本站是独立中文教程博客，不是官方站，收录的订阅服务都是推广合作。', updated: '2026-12-29' },
  { path: '/methodology/', title: '资料核实方法：版本、教程与机场数据怎么来的', h1: '资料核实方法', description: '公开本站的核实流程：官方资料怎么查、界面名称从哪里取、机场适配状态分几级、按什么条件分类、价格怎样换算，以及出错之后如何更正。', updated: '2026-12-29' },
  { path: '/disclosure/', title: '推广关系披露：哪些链接会带来佣金', h1: '推广关系披露', description: '说明哪些订阅服务和本站是推广合作、哪些链接会带来佣金，以及合作关系对收录范围、默认顺序、文字和下载链接有什么影响。', updated: '2026-12-29' },
  { path: '/privacy/', title: '隐私说明：本站收集与不收集什么', h1: '隐私说明', description: '本站没有账号系统和统计脚本，站内搜索与机场筛选只在浏览器里运行。这里写明托管日志、外部链接以及订阅链接安全方面的事项。', updated: '2026-12-29' },
  { path: '/contact/', title: '联系与纠错：不同问题该找谁', h1: '联系与纠错', description: '软件问题、订阅与退款问题、本站内容错误分别应该联系谁，以及反馈时需要准备哪些信息、哪些信息不要发出来。', updated: '2026-12-29', noindex: !SITE.contactEmail },
];
export const page = (path: string) => {
  const p = PAGES.find((x) => x.path === path);
  if (!p) throw new Error(`未登记页面：${path}`);
  return p;
};
