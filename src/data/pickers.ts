/** 配置类型选择。title 和 html 用在配置中心，写完整做法；brief 用在首页，说清这是什么并指到对应教程 */
export const CONFIG_TYPES = [
  { id: 'sub', label: '一条 https:// 链接', title: '这是订阅链接，用“剪贴板”导入',
    brief: { title: '订阅链接：导入一次，以后自动更新', html: '<p>步骤和保管方法见<a href="/config/subscription/">订阅导入教程</a>。</p>' },
    html: '<ol><li>完整复制链接。</li><li>Hiddify 主页点 <strong>+</strong>，再点 <strong>剪贴板</strong>。</li><li>主页出现配置卡片后点中间的大按钮连接。</li></ol><p>它会自动更新服务器列表，是最省事的一种。<a href="/config/subscription/">查看订阅导入教程</a></p>' },
  { id: 'node', label: 'vless://、ss:// 之类的链接', title: '这是单节点链接，也用“剪贴板”',
    brief: { title: '单节点链接：一条只对应一台服务器', html: '<p>对方换了地址，就要重新向他要。先看<a href="/config/formats/">这种协议能不能用</a>。</p>' },
    html: '<p>复制后点 <strong>+ → 剪贴板</strong>。不要填进“手动”输入框，那里只接受 http(s) 链接，会提示“无效的 URL”。</p><p>单节点不会自动更新，服务器更换后要重新索取。<a href="/config/formats/">看看支持哪些协议</a></p>' },
  { id: 'file', label: '一个文件', title: '用“文件”导入，先看扩展名',
    brief: { title: '配置文件：能不能用，先看扩展名', html: '<p>对照<a href="/config/#entry">五个导入入口</a>，看看它在不在“文件”那一行里。</p>' },
    html: '<p>支持 .txt、.json、.yaml/.yml、.conf（WireGuard）、.ovpn（OpenVPN）和 .zip。点 <strong>+ → 文件</strong> 选择即可。</p><p>打开后提示“配置无效”，说明内容或格式不对。<a href="/troubleshooting/import-failed/">排查导入失败</a></p>' },
  { id: 'qr', label: '一张二维码', title: '手机扫码，电脑建议改用链接',
    brief: { title: '二维码：手机直接扫，电脑先换成链接', html: '<p>稳定版的电脑端还没有扫码入口。<a href="/config/subscription/#二维码">两种设备的做法</a></p>' },
    html: '<p>手机上点 <strong>+ → 二维码</strong>。二维码里包含完整链接，扫完不要转发截图。</p><p>5.9.15 的电脑版没有二维码入口，请直接复制链接。识别屏幕上的二维码从 6.1 开始提供。<a href="/config/subscription/">其他添加方式</a></p>' },
  { id: 'server', label: '自己的服务器', title: '先在服务器上生成链接，再用 App 导入',
    brief: { title: '自己的服务器：App 只管连接，不管搭建', html: '<p>服务器那一头要另外装软件。先看 <a href="/guide/app-vs-manager/">App、Manager、Core 各管什么</a>，再决定装哪一个。</p>' },
    html: '<p>Hiddify App 是客户端，不能把服务器变成节点。服务器端要另外部署，例如官方的 Hiddify Manager，它会为每个用户生成订阅链接。</p><p><a href="/guide/app-vs-manager/">弄清 App、Manager 和 Core 的分工</a></p>' },
  { id: 'none', label: '什么都没有', title: '可以先试应用内的免费配置',
    brief: { title: '还没有配置：先分清应急还是长期用', html: '<p>应急，看<a href="/config/free-profiles/">内置的免费配置能用到什么程度</a>；长期用，去<a href="/providers/">比较付费服务</a>。</p>' },
    html: '<p>点 <strong>+</strong> 后打开 <strong>免费</strong> 开关。标明适用于中国的几项都基于 WARP 或 Psiphon，定位是应急，不保证可用。<a href="/config/free-profiles/">免费配置的使用边界</a></p><p>需要长期稳定使用时，再考虑付费订阅。<a href="/providers/">怎样挑选服务</a></p>' },
];

/** 故障诊断第一步：卡在哪个环节 */
export const TROUBLE_STAGES = [
  { id: 'import', label: '添加订阅时报错', title: '问题在链接、网络或格式', html: '<ol><li>重新完整复制一次链接。</li><li>换一个网络（Wi-Fi 与手机流量互换）再添加。</li><li>按报错原文查原因。</li></ol><p><strong>怎样算修好：</strong>主页顶部出现配置卡片。服务器列表要连接后才能看到。</p><p><a href="/troubleshooting/import-failed/">逐条对照导入报错</a></p>' },
  { id: 'start', label: '点连接后失败', title: '先看写的是“无法连接”还是“连接失败”', html: '<ol><li><strong>无法连接</strong>：Hiddify 没能启动，点“错误详情”。提示“缺少权限”或“缺少 VPN 权限”，重新连接并允许授权；提示“另一个 VPN 正在运行”，退出其他 VPN 或代理软件。</li><li><strong>连接失败</strong>：已经启动，但所有服务器都没有回应。更新配置，再换一个网络。</li></ol><p><strong>怎样算修好：</strong>按钮显示“已连接”。</p><p><a href="#start-failed">查看各平台的处理方法</a></p>' },
  { id: 'nonet', label: '已连接但打不开网页', title: '先换服务器，再查模式和规则', html: '<ol><li>断开 Hiddify，确认本地网络正常。</li><li>重新连接，点大按钮下方的代理卡片打开代理列表，再点右下角的闪电按钮测试延迟，换一个有数字的服务器。</li><li>只有部分程序不通：电脑上把服务模式改成 VPN；安卓手机先看有没有开“分应用路由”。</li></ol><p><strong>怎样算修好：</strong>能打开目标网站，而不只是显示“已连接”。</p><p><a href="/troubleshooting/connected-no-internet/">按现象逐项排查</a></p>' },
  { id: 'slow', label: '能用但很慢', title: '先分清是服务器慢还是本地慢', html: '<ol><li>断开后测一下本地网速。</li><li>连接后点大按钮下方的代理卡片打开代理列表，测试延迟，换一个数字更小的服务器，或选最上面的 <code>lowest</code>，让应用自动用最快的。</li><li>晚上慢、白天正常，可能是线路高峰拥挤，改客户端设置作用有限。</li></ol><p><strong>怎样算修好：</strong>同一时段、同一网站，换服务器后加载时间有明显变化。</p><p><a href="#slow">查看完整步骤</a></p>' },
  { id: 'drop', label: '经常断开', title: '手机先查省电，电脑先查休眠和冲突', html: '<ol><li>Android：打开“关闭电池优化”，并允许自启动。</li><li>iPhone：配置能稳定连接后，可以打开“设置 → 通用 → 始终开启 VPN”，断开后由系统自动重连。</li><li>电脑：从休眠恢复后断开，重新连接一次；再确认没有第二个代理软件在运行。</li><li>只在某个 Wi-Fi 下断开，是那个网络的问题。</li></ol><p><strong>怎样算修好：</strong>锁屏或闲置十分钟后仍保持连接。</p><p><a href="#drop">查看完整步骤</a></p>' },
  { id: 'app', label: '应用打不开、闪退或配置丢失', title: '先别急着重装', html: '<ol><li>macOS 提示“已损坏”：看安装说明里的处理办法。</li><li>提示“已保存的数据来自更新的版本”：装回之前那个较新的版本，就能保留配置。</li><li>反复闪退：打开“设置 → 通用 → 内存限制”再试。</li><li>重装前先存好订阅链接：还能打开就用配置菜单里的“分享”复制，打不开就确认服务商那里还能取到。</li></ol><p><strong>怎样算修好：</strong>应用能打开，主页有配置卡片。</p><p><a href="#app-data">查看完整步骤</a></p>' },
];
