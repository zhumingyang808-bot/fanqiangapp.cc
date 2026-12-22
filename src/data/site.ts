export const SITE = {
  name: '翻墙应用指南',
  domain: 'fanqiangapp.cc',
  url: 'https://fanqiangapp.cc',
  tagline: '专用客户端，简单上手，电脑手机轻松使用。',
  defaultTitle: '翻墙软件推荐｜电脑手机梯子、翻墙App与专用客户端指南',
  defaultDescription:
    '翻墙应用指南提供电脑与手机翻墙软件推荐、梯子选购、机场套餐对比与专用客户端使用教程，覆盖Windows、Mac、安卓和苹果设备，帮助新手了解软件选择、使用费用、设备兼容与隐私保护。',
  locale: 'zh-CN',
  updatedAt: '2026-12-22',
};

/**
 * 仅当环境变量 PUBLIC_INDEXABLE 严格等于字符串 'true' 时允许生产索引。
 * 默认预览及本地开发均为 false（noindex），避免测试环境被误收录。
 */
export function isSiteIndexable(): boolean {
  return import.meta.env.PUBLIC_INDEXABLE === 'true';
}

export function canonicalUrl(pathname: string): string {
  const clean = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const withSlash = clean.endsWith('/') || clean.includes('.') ? clean : `${clean}/`;
  return `${SITE.url}${withSlash}`;
}

export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; desc: string }[];
}

export const PRIMARY_NAV: NavItem[] = [
  {
    label: '专用客户端',
    href: '/dedicated-clients/',
    children: [
      { label: '专用客户端推荐', href: '/dedicated-clients/', desc: '电脑与手机四端专用客户端总览' },
      { label: 'Windows 专用客户端', href: '/dedicated-clients/windows/', desc: 'Windows 10/11 安装与架构选择' },
      { label: 'Mac 专用客户端', href: '/dedicated-clients/macos/', desc: 'Apple 芯片与 Intel 机型兼容指南' },
      { label: '安卓专用客户端', href: '/dedicated-clients/android/', desc: '官方获取渠道与权限管理' },
      { label: '苹果 Nextin 使用指南', href: '/dedicated-clients/ios-nextin/', desc: 'App Store 核验与 iOS 使用指引' },
      { label: '客户端隐私保护', href: '/dedicated-clients/privacy/', desc: '减少配置转发与账户隐私清单' },
      { label: '专用与通用客户端对比', href: '/dedicated-clients/comparison/', desc: '上手门槛与使用场景区别' },
      { label: '客户端常见问题', href: '/dedicated-clients/faq/', desc: '安装、登录与更新高频解答' },
      { label: '通用客户端档案中心', href: '/apps/', desc: '12 款开源与商店客户端完整档案' },
    ],
  },
  {
    label: '电脑客户端',
    href: '/desktop/',
    children: [
      { label: '电脑专题总览', href: '/desktop/', desc: 'Windows、Mac、Linux 选型与对比' },
      { label: 'Windows 客户端', href: '/windows/', desc: 'Clash Verge Rev、v2rayN 与架构包说明' },
      { label: 'macOS 客户端', href: '/macos/', desc: 'Apple 芯片与 Intel 机型兼容指南' },
      { label: 'Linux 客户端', href: '/linux/', desc: '图形客户端与 Mihomo / sing-box 核心' },
    ],
  },
  {
    label: '手机应用',
    href: '/mobile/',
    children: [
      { label: '手机专题总览', href: '/mobile/', desc: '苹果与安卓主力客户端路线' },
      { label: 'iPhone / iPad', href: '/ios/', desc: 'Nextin、Shadowrocket、Stash 正版核验' },
      { label: 'Android 安卓', href: '/android/', desc: '专用客户端与开源 APK 来源辨别' },
    ],
  },
  { label: '应用对比', href: '/compare/' },
  { label: '机场推荐', href: '/ranking/' },
  { label: '套餐价格', href: '/plans/' },
  { label: '网络知识库', href: '/knowledge/' },
];

export const FOOTER_COLUMNS = {
  middle: [
    { label: '翻墙入门与概念指南', href: '/fanqiang/' },
    { label: '梯子推荐与选购指南', href: '/tizi/' },
    { label: '2027 梯子选购前瞻', href: '/tizi/2027/' },
    { label: '新手翻墙入门教程', href: '/guides/beginner/' },
    { label: '科学上网指南', href: '/science/' },
    { label: 'VPN 推荐与机场对比', href: '/vpn/' },
    { label: '专用客户端推荐', href: '/dedicated-clients/' },
    { label: '客户端隐私保护', href: '/dedicated-clients/privacy/' },
    { label: '电脑翻墙软件专题', href: '/desktop/' },
    { label: '手机翻墙App专题', href: '/mobile/' },
    { label: '通用客户端档案中心', href: '/apps/' },
    { label: '双设备应用选择器', href: '/picker/' },
    { label: '机场推荐排行', href: '/ranking/' },
    { label: '套餐价格与计费对比', href: '/plans/' },
    { label: '30家品牌数据库', href: '/brands/' },
    { label: '网络知识库', href: '/knowledge/' },
  ],
  right: [
    { label: '关于翻墙应用指南', href: '/about/' },
    { label: '资料核查与编辑方法', href: '/methodology/' },
    { label: '商业合作与推荐说明', href: '/disclosure/' },
    { label: '资料纠错与变更记录', href: '/corrections/' },
    { label: '隐私说明', href: '/privacy/' },
    { label: 'HTML 网站地图', href: '/sitemap/' },
    { label: 'RSS 订阅源', href: '/rss.xml' },
  ],
};
