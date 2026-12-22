import type { PlatformId } from './applications';

export interface PlatformPageSpec {
  id: PlatformId;
  slug: string;
  name: string;
  title: string;
  h1: string;
  description: string;
  eyebrow: string;
  summaryAnswer: string;
  architectureNotes: { label: string; detail: string }[];
  checklist: string[];
  relatedGuides: { label: string; href: string }[];
  relatedFixes: { label: string; href: string }[];
  deepSections?: { heading: string; paragraphs: string[]; bullets?: string[] }[];
  faqs: { q: string; a: string }[];
}

export const PLATFORM_SPECS: Record<PlatformId, PlatformPageSpec> = {
  windows: {
    id: 'windows',
    slug: 'windows',
    name: 'Windows',
    title: 'Windows翻墙软件推荐与安装指南｜x64/ARM64 与桌面客户端',
    h1: 'Windows翻墙软件推荐与安装指南',
    description: '整理 Windows 10/11 常用开源代理客户端（Clash Verge Rev、v2rayN、FlClash、Hiddify、Karing），对比系统代理与 TUN 模式、x64/ARM64 架构选择与重装备份方案。',
    eyebrow: 'Windows 10 / 11 桌面主力',
    summaryAnswer:
      '绝大多数 Windows 10/11 台式机与笔记本使用 x64（AMD64）架构：偏好规则分流与清爽界面优先看 Clash Verge Rev 或 FlClash；偏好绿色解压、多核切换与自定义路由优先看 v2rayN；希望与手机保持同一套界面可考虑 Hiddify 或 Karing。',
    architectureNotes: [
      { label: 'x64（AMD64）', detail: '95% 以上常规 Intel / AMD 处理器的 Windows 电脑应选择此版本。' },
      { label: 'ARM64', detail: '仅适用于搭载高通骁龙 X 等 ARM 处理器的 Surface 或 Windows on ARM 设备。' },
      { label: '安装版 vs 便携版', detail: '安装版（.exe / .msi）便于开机自启与服务安装；便携版（.zip）便于整目录备份与跨机迁移。' },
    ],
    checklist: [
      '先在“设置 → 系统 → 系统信息”核对系统类型（基于 x64 还是 ARM64 处理器）。',
      '仅从 GitHub 官方仓库 Releases 页面下载，避免搜索引擎广告位的第三方打包站。',
      '若浏览器可访问但游戏、终端或桌面 AI 应用无法联网，检查是否需要开启 TUN 虚拟网卡模式。',
      '卸载或关闭客户端前先关闭系统代理开关，防止残留本地代理端口导致整机断网。',
    ],
    relatedGuides: [
      { label: 'Windows 安装包架构选择详解', href: '/guides/windows-packages/' },
      { label: 'Windows 客户端更新前备份步骤', href: '/guides/windows-backup/' },
      { label: 'Clash Verge Rev 与 v2rayN 深度对比', href: '/compare/windows-clients/' },
      { label: '更换 Windows 电脑配置迁移清单', href: '/move/new-pc/' },
    ],
    relatedFixes: [
      { label: '手机正常但电脑无法联网排查', href: '/fix/phone-only/' },
      { label: '浏览器正常但桌面软件无法联网', href: '/fix/browser-only/' },
      { label: '客户端退出后电脑无法联网怎么恢复', href: '/fix/after-exit/' },
      { label: '电脑客户端升级后启动失败', href: '/fix/desktop-update/' },
    ],
    deepSections: [
      {
        heading: 'Windows 11 客户端选择逻辑：按使用习惯与维护成本决策',
        paragraphs: [
          '在 Windows 10 与 Windows 11 桌面环境中，主流代理客户端全部免费开源，选型的核心从来不是“哪一款绝对最强”，而是哪一款最契合你的日常工作流、订阅协议类型与后期维护习惯。桌面端最常见的分水岭在于：你是希望通过现成的 Clash 规则集开箱即用，还是需要频繁切换底层核心、精细调整单条路由与多协议节点。',
          '如果你的订阅提供标准 Clash YAML 配置，且希望在托盘菜单、规则覆写、连接监控与低内存占用之间取得平衡，Clash Verge Rev 与 FlClash 是目前最省心的选择。前者采用 Tauri 框架配合 Mihomo 内核，界面规整且对服务模式（Service Mode）支持成熟；后者采用 Flutter 跨端框架，视觉轻量且在 Windows 与 Android 之间能保持近乎一致的操作逻辑。若你习惯传统绿色软件、需要同时管理多种协议（如 VLESS、VMess、Trojan、Hysteria2）或在 Xray-core、sing-box 与 Mihomo 之间自由切换，v2rayN 的多核架构与极高的路由自由度更具优势。至于希望电脑和手机完全统一配置语法与操作界面的用户，基于 sing-box 的 Hiddify 与 Karing 则能显著减少多端适配成本。',
        ],
        bullets: [
          '规则驱动与日常办公主力：优先 Clash Verge Rev 或 FlClash，维护成本最低。',
          '多核切换、手动精细路由与绿色便携：优先 v2rayN（建议直接选用 Self-Contained 独立运行库版本）。',
          '跨平台统一界面与 sing-box 生态：优先 Hiddify 或 Karing。',
        ],
      },
      {
        heading: 'x64 与 ARM64 架构识别：避免下载错包与转译开销',
        paragraphs: [
          '在 GitHub Releases 页面面对十几个安装包时，第一步必须核对处理器的指令集架构。绝大多数搭载 Intel 酷睿或 AMD 锐龙处理器的 Windows 台式机与笔记本属于 x64（又称 AMD64 或 x86_64）；只有搭载高通骁龙 X 系列等 ARM 芯片的 Surface 或 Windows on ARM 轻薄本才需要选择 ARM64 版本。',
          '你可以打开“设置 → 系统 → 系统信息”，查看“系统类型”一栏确认是“基于 x64 的处理器”还是“基于 ARM 的处理器”；也可以在终端执行 echo %PROCESSOR_ARCHITECTURE%，返回 AMD64 对应 x64，返回 ARM64 则必须下载原生 ARM64 包。虽然 Windows on ARM 内置了仿真转译层可以勉强运行 x64 图形界面，但代理软件涉及持续的加密解密与内核级虚拟网卡驱动（Wintun），在 ARM64 设备上混用 x64 发行包不仅会增加 CPU 占用与发热，还极易导致 TUN 虚拟网卡无法加载。',
        ],
      },
      {
        heading: '安装版与便携版目录权限差异',
        paragraphs: [
          'Windows 客户端通常同时提供安装版（.exe / .msi）与便携压缩版（.zip / .7z）。两者并非只是解压方式不同，它们在文件系统权限、配置存储路径以及开机自启机制上存在本质区别。安装版默认写入 C:\\Program Files，受系统 UAC 写保护限制，因此用户配置文件、订阅缓存与运行日志通常被分离存放在 %APPDATA% 或 %LOCALAPPDATA% 目录下，优点是安装向导会自动注册卸载项、开始菜单快捷方式以及用于免弹窗开启 TUN 的系统服务。',
          '便携版（如 v2rayN 的压缩包或 Clash Verge Rev 的 portable 构建）则把内核、配置文件与运行数据集中放在同一个文件夹内。切忌将便携版直接解压到 Program Files、Windows 系统目录或路径包含特殊符号的受限位置，否则客户端在拉取订阅、写入本地日志或自动更新 GeoIP 数据库时会因权限不足静默失败。最佳实践是在非系统盘（如 D:\\Tools\\ProxyClient\\）建立独立英文目录存放便携版，这样既绕开了 UAC 写入限制，又能在重装系统时直接打包整目录带走。',
        ],
      },
      {
        heading: '系统代理与 TUN 虚拟网卡的作用范围',
        paragraphs: [
          'Windows 下的“系统代理”本质上是修改当前用户的 WinINET 注册表项，把本地回环地址（如 127.0.0.1 加上监听端口）写入系统代理设置。Chrome、Edge、Firefox（设为使用系统代理时）以及部分原生遵循 WinINET 接口的桌面软件会自动把流量交由客户端处理，但大量命令行工具、游戏客户端、部分 Electron 桌面应用、Docker 容器以及使用自定义网络栈的软件并不会主动读取系统代理设置，因而会绕过客户端直接连接公网。',
          'TUN 模式则是在操作系统网络层注册一块基于 Wintun 驱动的虚拟网卡，并自动接管系统三层路由表与 DNS 查询（通常配合 Fake-IP 或内置 DNS 分流）。开启 TUN 后，无论应用本身是否支持代理协议，只要它发出 TCP 或 UDP 数据包，都会按路由规则统一进入代理核心判断直连或转发。日常仅用浏览器查阅资料时，系统代理足够轻量；一旦涉及终端开发、桌面 AI 客户端、游戏联机或 UDP 流量转发，就需要开启 TUN 模式（或同时配合服务模式以避免每次弹出 UAC 确认框）。',
          '在同时使用公司内网域名、WSL2 开发者子系统或 Hyper-V 虚拟机的 Windows 11 机器上，启用 TUN 模式还需要额外关注 Fake-IP 与多网卡路由交互。若发现开启 TUN 后公司内部系统打不开，可在规则覆写中将企业内网域名后缀加入 fake-ip-filter 列表，让这类域名直接返回真实内网 IP；对于 WSL2 环境，在 Windows 11 上启用镜像网络模式（mirrored networking）配合客户端 TUN 或允许局域网连接，可大幅减少子系统内部无法继承宿主机代理的排障成本。',
        ],
      },
      {
        heading: '浏览器正常但桌面软件或终端异常的定位思路',
        paragraphs: [
          '“网页能打开，但 Git、npm、pip、PowerShell、Telegram 桌面版或某些 AI 客户端连不上”是 Windows 桌面端最高频的问题之一。出现这种割裂现象，通常意味着代理节点本身完全健康，只是这些程序没有命中你当前开启的系统代理链路。',
        ],
        bullets: [
          '命令行终端（PowerShell / CMD / Git Bash）：默认不继承 Windows 图形界面的系统代理，除非你在客户端开启 TUN 模式，或在终端显式设置 HTTP_PROXY、HTTPS_PROXY 与 ALL_PROXY 环境变量指向本地监听端口。',
          'Windows 应用商店 UWP 应用：受系统网络回环隔离（Loopback Exemption）安全机制限制，默认禁止访问 127.0.0.1 本地代理端口，需要在客户端内置的“UWP 回环解除”工具中勾选放行，或直接改用 TUN 模式绕过回环限制。',
          '桌面软件独立代理设置：部分开发工具、IDE（如 VS Code、JetBrains 系列）或下载器带有独立的内置代理配置，若此前手动填过旧端口，即使系统代理已更新，软件仍会向失效端口发包导致超时。',
        ],
      },
      {
        heading: '客户端退出后系统代理残留的快速恢复',
        paragraphs: [
          '如果客户端在开启系统代理的状态下被任务管理器强行结束、发生崩溃，或系统突然蓝屏断电，它来不及把注册表中的系统代理开关复原。重启后你会发现浏览器提示“代理服务器拒绝连接”或“ERR_PROXY_CONNECTION_FAILED”，仿佛整台电脑彻底断网，但其实物理网络完全正常。',
          '遇到此类情况无需重装网卡驱动或重置系统网络，只需打开“设置 → 网络和 Internet → 代理”，在“手动设置代理”中点击编辑并将“使用代理服务器”关闭即可立刻恢复联网。如果图形界面开关灰显或反复自动回弹，可按 Win + R 输入 regedit，定位到 HKEY_CURRENT_USER\\Software\\Microsoft\\Windows\\CurrentVersion\\Internet Settings，将 ProxyEnable 的数值改为 0 并清空异常的 ProxyServer 字段，再重启浏览器即可。养成先在托盘关闭系统代理再退出的习惯，可以从源头避免残留问题。',
        ],
      },
      {
        heading: 'Windows 更新后的防火墙拦截与 Wintun 驱动兼容',
        paragraphs: [
          'Windows 累积更新或功能大版本升级后，常会出现“昨天还能正常开启 TUN，今天启动报错或所有流量超时”的情况。这通常由两类底层变动引起：一是系统更新重算了可执行文件签名或重置了 Windows Defender 防火墙入站/出站放行策略，导致代理核心（mihomo.exe、xray.exe、sing-box.exe）的本地回环或外连请求被静默拦截；二是客户端升级或系统更新造成 Wintun 虚拟网卡驱动实例残留、服务模式版本与主程序不匹配。',
          '排查时建议先打开“Windows 安全中心 → 防火墙和网络保护 → 允许应用通过防火墙”，确认客户端主程序及底层核心在专用网络与公用网络均已放行；若启用了 TUN 模式却无法建立虚拟网卡，可在客户端设置中先卸载服务模式（Service Mode），以管理员身份重启软件后重新安装服务，必要时在设备管理器“网络适配器”中清理残留的异常虚拟网卡实例后再重新启用。',
        ],
      },
      {
        heading: '重装系统与更换 Windows 电脑的配置迁移规范',
        paragraphs: [
          '更换主力机或重装 Windows 前，最稳妥的做法是“只迁移纯文本配置与订阅凭证，在新系统重新下载官方最新版客户端”。对于便携版用户，虽然可以直接把整个软件目录复制到 U 盘，但旧目录中往往夹杂着绑定旧路径的缓存、过期的 Geo 数据库与旧版内核文件，跨大版本直接运行容易埋下隐患。',
          '标准迁移清单应包含四项内容：仍在有效期内的原始订阅链接、本地自定义的分流规则与覆写脚本（YAML 或 JSON 路由文件）、客户端导出的数据备份包（如支持 WebDAV 或本地 zip 导出），以及你常用的 DNS 与端口习惯记录。在新电脑安装官方对应架构（x64 或 ARM64）的客户端后，按“导入订阅 → 拉取节点 → 测试国内直连与海外分流 → 启用服务模式与 TUN → 配置开机自启”的顺序逐项校验，通常十分钟内即可完整复原原有桌面环境。',
          '若新电脑启用了 OneDrive 自动同步“桌面”或“文档”文件夹，建议不要把便携版客户端的整个运行目录放在 OneDrive 同步路径下，以免客户端频繁写入运行日志、缓存数据库与锁文件触发云盘反复同步冲突，进而造成配置损坏或内核意外退出。',
        ],
      },
    ],
    faqs: [
      {
        q: 'Windows 11 开启 TUN 模式为什么提示需要管理员权限？',
        a: 'TUN 模式需要在系统层面创建虚拟网络适配器并接管三层路由表，Windows 必须由管理员权限或已安装的系统服务完成网卡注册与路由写入。',
      },
      {
        q: 'v2rayN 选 Self-Contained 还是普通压缩包？',
        a: '如果电脑未预先安装对应版本的 .NET Desktop Runtime，直接下载带 Self-Contained（独立运行库）的发行包可省去手动补装运行库的麻烦。',
      },
    ],
  },
  macos: {
    id: 'macos',
    slug: 'macos',
    name: 'macOS',
    title: 'Mac翻墙软件推荐与苹果电脑梯子指南｜Apple芯片与Intel兼容',
    h1: 'Mac翻墙软件推荐与苹果电脑梯子指南',
    description: '针对 macOS（M1/M2/M3/M4 Apple Silicon 与 Intel 芯片）整理 Clash Verge Rev、FlClash、Hiddify、Stash、Surge 等客户端的架构差异、授权方式与迁移要点。',
    eyebrow: 'macOS · Apple Silicon / Intel',
    summaryAnswer:
      'Mac 用户第一步应点击左上角苹果图标 →“关于本机”确认芯片类型：M 系列芯片下载 arm64（Apple Silicon）包，Intel 机型下载 x64（Intel）包。免费开源主力可看 Clash Verge Rev、FlClash、v2rayN 与 Hiddify；需要深度苹果生态同步或抓包调试可评估 Stash 与 Surge。',
    architectureNotes: [
      { label: 'Apple Silicon (arm64 / M1–M4)', detail: '下载标注 arm64 或 aarch64 的 DMG；部分 iOS 商店应用（如 Shadowrocket）亦可在 M 系列 Mac 上兼容运行。' },
      { label: 'Intel (x64 / x86_64)', detail: '下载标注 x64 或 intel 的 DMG，避免误装仅支持 arm64 的版本导致无法打开。' },
      { label: '首次打开安全提示', detail: '未在 App Store 上架的开源软件首次启动时，可能需要在“系统设置 → 隐私与安全性”中确认允许运行。' },
    ],
    checklist: [
      '确认芯片架构（arm64 与 x64），优先选择原生架构版本以降低内存与电量开销。',
      '注意商业软件（如 Surge、Stash）在 iOS 与 macOS 端可能采用独立授权计费，购买前请核对官网条款。',
      '从 Intel Mac 迁移至 Apple 芯片 Mac 时，切勿直接拷贝旧版 x64 客户端二进制文件，应重新下载 arm64 安装包并仅导入配置文件。',
    ],
    relatedGuides: [
      { label: 'Mac 芯片与安装包区别指南', href: '/guides/mac-build/' },
      { label: 'Mac 客户端选择与横向对比', href: '/compare/mac-client-choice/' },
      { label: 'Intel Mac 迁移至 Apple 芯片完整步骤', href: '/move/new-mac/' },
      { label: '电脑和手机使用同一服务的检查清单', href: '/guides/dual-check/' },
    ],
    relatedFixes: [
      { label: '浏览器正常但终端/应用不走代理', href: '/fix/browser-only/' },
      { label: '客户端退出后 Mac 无法联网恢复', href: '/fix/after-exit/' },
      { label: '桌面客户端升级后闪退排查', href: '/fix/desktop-update/' },
    ],
    deepSections: [
      {
        heading: 'Apple Silicon (M1–M4) 与 Intel 架构差异及 Rosetta 损耗',
        paragraphs: [
          'macOS 桌面端选型的首要前提是严格区分处理器架构。搭载 M1、M2、M3、M4 系列芯片的 Mac 属于 Apple Silicon（arm64 / aarch64）架构，而早期搭载 Intel 处理器的机型属于 x64（x86_64）架构。下载开源客户端（如 Clash Verge Rev、FlClash、v2rayN、Hiddify）时，GitHub Releases 通常会同时提供 arm64 与 x64 两套 DMG 安装包，少数软件也会提供合并双架构的 Universal 通用包。',
          '虽然 Apple Silicon Mac 可以通过 Rosetta 2 转译运行 Intel 版应用，但代理客户端属于全天候后台常驻的网络基础设施，持续承担 TLS 加密握手、规则正则匹配与虚拟网卡数据包转发。如果在 M 系列芯片上误装了 x64 版本，不仅会带来额外的内存占用与电池续航损耗，在加载系统级网络扩展（Network Extension）或底层内核子进程时还可能出现架构不匹配导致的崩溃或权限异常。打开“活动监视器”，在“种类”一列确认客户端主进程与底层核心均显示为“Apple”而非“Intel”，是验证原生运行的直观方法。',
          '对于仍在使用 Intel 芯片 MacBook Pro 或 iMac 的用户，同样要留意客户端对旧版 macOS 系统的最低兼容要求。部分现代客户端依赖较新的系统 WebKit 组件或网络框架，如果旧机型停留在较早的 macOS 大版本，更新客户端前务必先阅读发布页的平台说明并备份当前可正常运行的 DMG 与配置目录，防止盲目覆盖升级后出现打不开或界面白屏。此外，若同一台 Mac 上曾试用过多款代理软件，卸载旧软件时应同步清理登录项与残留的系统代理配置，以免多套后台进程争抢同一本地监听端口。',
        ],
      },
      {
        heading: '系统代理与增强模式（Network Extension）的权限与作用边界',
        paragraphs: [
          '在 macOS 上，客户端同样提供“系统代理”和“增强模式 / TUN”两种接管层级。开启系统代理时，客户端会调用 macOS 系统网络配置接口（等效于修改“系统设置 → 网络 → 当前 Wi-Fi/以太网 → 详细信息 → 代理”中的 HTTP、HTTPS 与 SOCKS 代理项）。Safari、Chrome 等遵循系统代理的浏览器会立即生效，且不需要额外的系统级特权。',
          '然而，macOS 是开发者高度集中的桌面系统，日常高频使用的 Terminal、iTerm2、Homebrew、Git、Python、Node.js、Docker Desktop 以及部分跨平台桌面软件默认并不读取 macOS 图形界面的系统代理设置。若希望终端命令与全系统流量都能按规则自动分流，就需要开启增强模式（基于 macOS Network Extension 或 utun 虚拟接口）。开启该模式时，系统会要求输入管理员密码以安装特权辅助工具（Helper Tool）或授权系统网络扩展；一旦接管成功，客户端会接管底层 DNS 与三层路由，终端工具无需再反复手动 export 环境变量，也能稳定走分流规则。',
        ],
        bullets: [
          '仅网页浏览与常规办公：开启系统代理即可，切换无感且对电池与权限零侵入。',
          '开发终端、包管理、容器与桌面客户端全接管：开启增强模式 / TUN，并在规则中确保局域网段与本地回环地址直连。',
          '临时调试单条命令：若不想开启全局 TUN，可在客户端菜单复制终端代理命令，在当前 Shell 会话临时导出 HTTP_PROXY 与 HTTPS_PROXY。',
        ],
      },
      {
        heading: 'macOS 大版本升级后的扩展重授权与隔离属性处理',
        paragraphs: [
          '每逢 macOS 年度大版本更新或重大安全补丁升级，开源代理客户端常会遇到两类典型问题：一是未通过 Mac App Store 分发的应用首次启动或更新后，触发 Gatekeeper 安全拦截，提示“无法验证开发者”或“文件已损坏”；二是升级系统后，原有的 Network Extension 网络扩展或特权 Helper 被系统挂起，表现为客户端能打开、节点延迟正常，但开启增强模式毫无反应或反复弹窗要求输入密码。',
          '针对 Gatekeeper 提示，应首先确认安装包来自官方 GitHub Releases 仓库，再前往“系统设置 → 隐私与安全性”底部点击“仍要打开”；对于系统升级后的增强模式失效，建议先在客户端内关闭增强模式与系统代理，随后进入“系统设置 → 通用 → 登录项与扩展 → 网络扩展”中检查对应客户端的扩展开关是否被重置。若辅助工具状态异常，可先在客户端设置中卸载并重新安装特权组件，必要时重启一次 Mac 让系统重新注册 utun 路由，切忌在未清理旧代理状态时直接强杀进程导致断网。',
          '此外，macOS 在外接雷雳扩展坞有线网卡、办公室 Wi-Fi 与手机个人热点之间频繁切换时，系统代理配置可能仅写入了其中一个网络服务接口，或者旧的本地 DNS 缓存尚未刷新，导致切网后短时间网页打不开。养成在“系统设置 → 网络”中核对当前活跃接口代理状态、必要时刷新系统 DNS 缓存的习惯，能快速排除大部分假性断流。',
        ],
      },
      {
        heading: '免费开源客户端与 Stash / Surge 商业授权的真实边界',
        paragraphs: [
          'macOS 是所有桌面平台中同时拥有高质量免费开源方案与成熟商业工具的系统，很多用户在“免费开源够不够用”和“要不要花钱买 Stash 或 Surge”之间犹豫不决。其实二者的定位边界非常清晰，完全可以按实际需求划界，不必为用不到的专业能力盲目付费。',
          '对于绝大多数日常翻墙办公、查阅文档、使用海外 AI 服务与开发工具的 Mac 用户而言，Clash Verge Rev、FlClash、Hiddify 或 v2rayN 已经完整覆盖了规则分流、TUN 接管、多协议支持与稳定后台运行，且完全免费开源、社区迭代迅速。商业软件的价值集中在更深度的苹果生态整合与网络调试能力上：例如 Stash 在 Clash 规则兼容性与 iCloud 跨端配置同步上体验精致；而 Surge Mac 的核心竞争力在于专业的网络抓包、HTTPS MITM 解密调试、HTTP Rewrite/Scripting 脚本重写、网关模式（让局域网其他设备通过 Mac 转发流量）以及极高的长连接稳定性。',
          '需要特别留意的是授权计费方式：Stash 与 Surge 在 iOS 端和 macOS 端通常采用独立授权或分设备档位计费，在 iPhone 上购买过移动端应用并不自动等于拥有 macOS 桌面版授权。购买任何商业客户端前，务必在官网核对当前平台的授权设备台数、是否区分大版本升级费用以及退款政策。',
        ],
        bullets: [
          '预算优先与常规办公/开发：直接选用 Clash Verge Rev、FlClash、Hiddify 或 v2rayN，零软件成本且社区更新活跃。',
          '苹果全生态 Clash 规则同步：倾向极简原生体验与 iCloud 配置同步时再评估 Stash 的跨端组合。',
          '专业网络抓包、HTTP 脚本重写与局域网网关：仅当你明确需要 MITM 调试或长期网关转发时，再考虑 Surge Mac 的商业授权。',
        ],
      },
      {
        heading: '从 Intel Mac 迁移到 Apple Silicon 的纯净重建步骤',
        paragraphs: [
          '不少用户从旧款 Intel Mac 换到 M 系列芯片 Mac 时，习惯使用系统自带的“迁移助理”把所有应用程序与系统配置一键拷贝到新电脑。对于普通办公软件这很省事，但对代理客户端却是最容易埋雷的做法：迁移助理往往会把旧版 x64 架构客户端、残留的 launchd 守护进程配置、旧版特权 Helper 甚至失效的系统网络代理设置一并搬到新机，导致新 Mac 在 Rosetta 转译下运行异常，或刚开机就出现网络代理冲突。',
          '更稳妥的做法是执行“数据迁移、程序重建”的纯净流程：在旧 Mac 上仅备份仍在使用的订阅地址、自定义 YAML/JSON 分流规则与覆写脚本，并提前关闭旧机系统代理。在新款 Apple Silicon Mac 上，直接前往官方项目页下载原生 arm64（Apple Silicon）版本安装包拖入“应用程序”文件夹，首次启动后导入订阅与规则，再按需为新机重新授予网络扩展权限。这样既能确保百分百原生架构运行，又能彻底摆脱旧系统遗留的网络配置垃圾。',
          '如果你同时开启了苹果 iCloud+ 附带的“专用代理（Private Relay）”功能，在 Safari 浏览网页时可能会与本地代理客户端的分流规则产生叠加或冲突，表现为部分网站加载缓慢、地区识别错乱或无法命中本地规则日志。建议在使用独立代理客户端期间，在“系统设置 → Apple 账户 → iCloud → 专用代理”中按需关闭该开关，让全部出站流量由同一套分流策略统一调度，排障路径也会更加清晰。',
        ],
      },
    ],
    faqs: [
      {
        q: 'M 芯片 Mac 可以直接安装 iPhone 上买过的 Shadowrocket 吗？',
        a: '登录同一已购外区 Apple 账户后，部分 M 系列 Mac 可在 App Store“已购项目 → iPhone 与 iPad App”中找到兼容版本；但桌面端日常办公与终端分流仍建议优先使用原生 macOS 客户端。',
      },
      {
        q: 'macOS 系统代理与增强模式（TUN）怎么选？',
        a: '仅浏览器和常见桌面应用上网，开启系统代理即可；如果同时使用命令行工具（curl、git、npm）或非系统代理应用，开启增强模式/TUN 更省心。',
      },
    ],
  },
  linux: {
    id: 'linux',
    slug: 'linux',
    name: 'Linux',
    title: 'Linux 翻墙软件与代理客户端推荐｜图形界面与 Mihomo / sing-box 核心指南',
    h1: 'Linux 翻墙软件与代理核心怎么选？发行版打包与配置指南',
    description: '整理 Ubuntu、Debian、Fedora、Arch 等 Linux 发行版常用的图形客户端（Clash Verge Rev、FlClash、Hiddify、v2rayN）与命令行核心（Mihomo、sing-box）安装格式与权限要点。',
    eyebrow: 'Linux 桌面与终端环境',
    summaryAnswer:
      'Linux 桌面环境（Ubuntu/Debian/Fedora/Arch）优先选择提供原生 .deb、.rpm 或 AppImage 的 Clash Verge Rev、FlClash 或 Hiddify；无桌面服务器或极简环境则优先直接部署 Mihomo 或 sing-box 核心并配合 systemd 服务运行。',
    architectureNotes: [
      { label: '.deb（Debian / Ubuntu / Mint）', detail: '适合通过 apt 或 dpkg 安装，自动注册桌面图标与依赖。' },
      { label: '.rpm（Fedora / RHEL / openSUSE）', detail: '适合 RedHat 系发行版，使用 dnf / rpm 管理更新。' },
      { label: 'AppImage / Tarball', detail: '跨发行版便携运行，适合快速测试或不想污染系统依赖的场景。' },
    ],
    checklist: [
      '使用 uname -m 确认架构（x86_64 还是 aarch64），避免下载错误二进制。',
      '桌面环境（GNOME / KDE）支持系统代理变量，终端工具通常需要同时配置 HTTP_PROXY / HTTPS_PROXY 或启用 TUN。',
      '启用 TUN 模式时按官方文档为内核授予最小必要网络权限（如 cap_net_admin），尽量避免全程以 root 图形界面运行。',
    ],
    relatedGuides: [
      { label: 'Linux 发行版与软件包格式详解', href: '/guides/linux-build/' },
      { label: 'Mihomo 核心与图形客户端关系', href: '/apps/mihomo/' },
      { label: 'sing-box 核心与配置特点', href: '/apps/sing-box/' },
      { label: '系统代理与 TUN 作用范围解析', href: '/knowledge/system-scope/' },
    ],
    relatedFixes: [
      { label: '浏览器正常但终端无法联网', href: '/fix/browser-only/' },
      { label: '客户端退出后无法联网恢复', href: '/fix/after-exit/' },
    ],
    deepSections: [
      {
        heading: 'DEB、RPM、AppImage 与 Tarball 打包格式差异与选型',
        paragraphs: [
          'Linux 桌面生态发行版众多，开源代理客户端在 Releases 页面通常会同时放出多种打包格式。选错格式不仅会导致安装报错，还会影响后续系统升级与图标菜单集成。下载前先执行 uname -m 确认架构（常规 PC 与服务器为 x86_64，树莓派或 ARM 服务器为 aarch64），再按发行版体系选择对应包类型：',
        ],
        bullets: [
          '.deb（Debian / Ubuntu / Linux Mint / Pop!_OS）：通过 apt install ./xxx.deb 安装，能够自动补齐共享库依赖、注册桌面菜单项并纳入系统包管理卸载记录，是 Debian 系桌面的首选格式。',
          '.rpm（Fedora / RHEL / Rocky / openSUSE）：通过 dnf install ./xxx.rpm 安装，与发行版依赖树紧密结合，适合 RedHat 系桌面用户日常维护。',
          'AppImage（跨发行版便携单文件）：自带大部分运行时依赖，赋予可执行权限（chmod +x）即可直接启动，无需改动系统库；但需注意部分新版 Ubuntu/Fedora 默认未预装 FUSE 兼容库，且 AppImage 升级时通常需要手动替换文件。',
          'Tarball（.tar.gz 二进制归档）：常见于 Mihomo、sing-box、Xray 等纯命令行核心或绿色版客户端，适合无桌面服务器、容器环境以及习惯手动管理路径与 systemd 单元的高级用户。',
        ],
      },
      {
        heading: '桌面环境变量与 Shell 终端代理的隔离机制',
        paragraphs: [
          'Linux 下最容易困扰新手的现象是“在图形客户端里打开了系统代理，Chrome/Firefox 已经能正常访问，但终端里的 curl、git、apt、pip、docker 却全部超时或直连”。这是因为 Linux 桌面并没有像 Windows 那样统一的全局注册表代理总线：GNOME（通过 gsettings）或 KDE（通过 kwriteconfig）写入的系统代理仅被支持桌面标准的 GUI 程序与部分浏览器读取，而已经打开的 Bash、Zsh、Fish 会话并不会动态重载这些图形设置。',
          '此外，不同工具读取代理变量的大小写与配置位置并不一致：多数命令行程序识别 http_proxy、https_proxy、all_proxy 及 no_proxy（建议同时导出小写与大写版本以兼顾不同语言生态）；而 apt、dnf 等以 sudo 运行的包管理器会默认清理普通用户的环境变量，需要显式配置包管理器代理文件或使用 sudo -E；Docker 守护进程拉取镜像则是独立的后台服务，必须在其 systemd drop-in 配置中单独指定代理，或在主机层面启用 TUN 虚拟网卡统一接管三层路由。如果采用终端环境变量方案，切记在关闭客户端后同步 unset 代理变量，否则终端请求会持续指向已关闭的本地端口而报错。',
          '对于习惯在终端高频工作的 Linux 用户，可以在 ~/.bashrc 或 ~/.zshrc 中封装两个简短的辅助函数（例如 proxy_on 与 proxy_off），一键导出或清空 http_proxy、https_proxy、all_proxy 以及将 localhost、127.0.0.1 与内网网段写入 no_proxy。这样既能在需要拉取海外仓库时精准走代理，又不会在本地调试微服务或访问局域网接口时误将内网请求送进代理端口。',
        ],
      },
      {
        heading: 'TUN 模式与 cap_net_admin 最小权限原则',
        paragraphs: [
          '为了免去逐个配置终端、IDE 与容器代理的繁琐，许多 Linux 桌面用户会启用客户端的 TUN 模式。创建 TUN 虚拟网卡并写入内核路由表需要网络管理特权，但千万不要图省事直接用 sudo 或 root 身份启动整个图形界面客户端。以 root 运行基于 WebView/Electron/Flutter 的图形程序不仅违背最小权限原则、扩大安全攻击面，还会导致配置文件落盘到 /root 目录、桌面主题错乱、托盘图标无法显示以及 Wayland/X11 显示鉴权失败。',
          '符合 Linux 安全规范的做法，是让图形界面保持普通用户身份运行，仅通过 Linux Capabilities 机制为核心二进制文件（例如 mihomo 或 sing-box 可执行文件）授予必需的网络能力：cap_net_admin（用于创建虚拟网卡与操作路由）以及按需授予 cap_net_bind_service（用于监听 53 等低位 DNS 端口）。通过 setcap 授权后，普通用户启动客户端即可无感拉起 TUN 网卡，既保证了系统安全边界，又避免了每次开关代理都要输入管理员密码的干扰。需要注意，每次覆盖升级底层核心二进制文件后，Capabilities 标记会被重置，需要重新授予一次或由客户端内置服务自动维护。',
          '在现代 Ubuntu、Fedora 或 Arch 桌面上启用 TUN 与内置 DNS 接管时，还应留意 systemd-resolved 对 127.0.0.53:53 端口的占用。如果客户端配置强行监听 0.0.0.0:53 而未避开系统解析器，核心启动时会报地址已被占用错误；通常只需在内核配置中改用非 53 本地端口配合 TUN 自动劫持 DNS 流量，或按发行版规范配置分流解析，即可避免破坏宿主机原本的 /etc/resolv.conf 链路。对于使用 NetworkManager 管理无线与有线多网卡的工作站，还可在规则中将本地局域网段与公司内网后缀设为直连，避免内网主机名解析被误送到远端节点导致延迟升高或访问失败。',
        ],
      },
      {
        heading: '将 Mihomo 或 sing-box 作为 systemd 服务长期运行',
        paragraphs: [
          '在无桌面环境的 Linux 服务器、开发工作站、旁路网关或长期开机的个人主机上，直接部署 Mihomo 或 sing-box 纯核心并用 systemd 托管，比运行一整套图形前端更轻量、更稳定。你可以将核心二进制放置在 /usr/local/bin/，将配置文件与规则数据库统一存放在 /etc/mihomo/ 或 /etc/sing-box/ 目录，并编写独立的 systemd service 单元文件来管理生命周期。',
          '标准的 systemd 服务配置应包含：使用独立的低权限系统用户配合 AmbientCapabilities=CAP_NET_ADMIN CAP_NET_BIND_SERVICE 运行，设置 After=network-online.target 确保物理网卡就绪后再拉起核心，配置 Restart=on-failure 与合理的重试间隔实现异常自愈。日常运维时，无需重启整机，只需通过 systemctl status 查看运行状态、通过 journalctl -u 服务名 -f 实时追踪连接与路由报错，并在修改配置后通过内核控制接口或重载命令平滑生效。若希望在局域网内可视化切换节点，还可仅在本地回环或内网地址开放外部控制接口，配合网页版控制面板进行远程管理。',
          '对于采用 Wayland 显示协议的 Linux 桌面环境（如新版 GNOME 或 KDE Plasma），如果图形客户端最小化后找不到系统托盘图标，通常是因为桌面环境默认未启用 AppIndicator 托盘扩展，而非软件崩溃。安装对应桌面的托盘扩展或在客户端中改用用户级 systemd 后台托管核心、按需打开图形窗口管理节点，是兼顾稳定性与桌面整洁度的实用方案。',
        ],
        bullets: [
          '权限最小化：永远避免以 root 直接运行图形界面，利用 AmbientCapabilities 或 setcap 仅向核心进程授予网络管理能力。',
          '配置与二进制分离：将配置文件与规则数据库放在 /etc/ 或用户配置目录，便于核心二进制平滑升级而不覆盖个人规则。',
          '日志与健康检查：善用 journalctl 查看 DNS 解析与路由匹配报错，并在修改 YAML/JSON 后先用核心自带校验命令检查语法再重载。',
          '远程管理安全：若开启外部控制面板（External Controller），务必设置强密钥（secret）并限制仅在本地回环或受信内网段监听，防止局域网未授权访问。',
        ],
      },
    ],
    faqs: [
      {
        q: 'Linux 下终端 git、curl 为什么不走桌面客户端代理？',
        a: '许多 Linux 桌面代理开关只写入 GNOME/KDE 环境设置，不自动影响已打开的 Shell 会话。需要在终端导出代理环境变量，或直接开启客户端 TUN 模式。',
      },
    ],
  },
  ios: {
    id: 'ios',
    slug: 'ios',
    name: 'iPhone / iPad',
    title: '苹果手机翻墙软件推荐与应用指南｜Nextin、小火箭与正版核验',
    h1: '苹果手机翻墙软件推荐与应用指南',
    description: '对比 iPhone / iPad 常用代理应用（Shadowrocket 小火箭、Stash、Surge、Hiddify、Karing、sing-box），重点讲解外区 App Store 开发者核查、已购记录与换机恢复。',
    eyebrow: 'iOS / iPadOS 苹果移动端',
    summaryAnswer:
      '大多数 iPhone / iPad 用户一次买断 Shadowrocket（小火箭）即可覆盖绝大多数订阅协议；如果电脑端长期使用 Clash 规则并希望手机延续同一套配置，可看 Stash；仅在有抓包、脚本重写等开发者需求时再考虑高价专业工具 Surge。',
    architectureNotes: [
      { label: 'App Store 地区限制', detail: '上述代理应用均不在中国大陆区 App Store 上架，需通过外区 Apple 账户在官方商店获取。' },
      { label: '正版开发者核验', detail: '切勿仅看应用图标或中文标题，务必核对开发者名称（如 Shadowrocket 开发者为 Shadow Launch Technology Limited）。' },
      { label: '已购记录绑定账户', detail: '付费 App 归属原购买 Apple 账户，换机或重装时在“已购项目”中恢复，切勿在系统设置登录来源不明的共享账户以防设备被锁。' },
    ],
    checklist: [
      '下载前核对官方 App Store ID 与开发者名称，警惕高价订阅制仿冒软件。',
      '购买应用只支付一次软件授权费，仍需另行配置合规的网络订阅服务。',
      '换机前记录已购 Apple 账户并开启 iCloud 或手动导出本地配置文件。',
    ],
    relatedGuides: [
      { label: 'iPhone 正版开发者核查步骤', href: '/guides/ios-developer/' },
      { label: 'Shadowrocket 与 Stash 横向对比', href: '/compare/shadowrocket-vs-stash/' },
      { label: 'Surge 与 Shadowrocket 费用与边界对比', href: '/compare/surge-vs-shadowrocket/' },
      { label: 'iPhone 换机找不到已购应用怎么办', href: '/move/iphone-to-iphone/' },
    ],
    relatedFixes: [
      { label: 'App Store 搜不到小火箭等应用原因', href: '/fix/app-store-missing/' },
      { label: '已购买应用又提示重新付款怎么处理', href: '/fix/purchase/' },
      { label: '手机后台自动停止与耗电排查', href: '/fix/background/' },
    ],
    deepSections: [
      {
        heading: 'iOS Network Extension 内存限制与防断流配置要点',
        paragraphs: [
          'iPhone 与 iPad 上的所有合规代理应用（包括 Shadowrocket、Stash、Surge、Hiddify、Karing 等）都必须通过苹果系统的 Network Extension（NEPacketTunnelProvider）接管网络流量。与桌面系统不同，iOS 对该后台扩展进程施加了非常严格的内存上限；一旦扩展进程的内存占用超过系统阈值，iOS 会在没有任何提示的情况下直接将其回收，用户在界面上看到的现象就是“状态栏 VPN 图标突然消失”或“锁屏一段时间后彻底断流”。',
          '导致内存飙升的最常见原因并非客户端本身不稳定，而是导入了过于庞大的规则集（如数万条冗余域名规则、未精简的广告拦截列表）、同时加载过多 GeoIP/GeoSite 大文件，或开启了大量复杂的正则表达式重写脚本。想要在 iPhone 上获得类似原生系统的全天候稳定体验，建议优先选用精简版规则集、关闭不需要的 MITM 抓包与重型去广告模块，并在切换 Wi-Fi 与 5G 蜂窝网络时保持“按需连接”处于合理策略。',
          '日常模式切换上，绝大多数移动端场景应保持在“配置 / 规则分流模式”，让国内常用应用、支付接口与本地视频直连，仅将海外域名与目标服务送入代理隧道；切勿长期停留在“全局代理模式”，否则不仅会白白消耗订阅流量，还会导致国内网银、打车、地图定位与外卖应用响应变慢甚至触发异常风控。',
        ],
      },
      {
        heading: '外区 App Store 账户隔离原则：防锁机与防数据混同步',
        paragraphs: [
          '由于代理类应用均不在中国大陆区 App Store 提供，使用外区 Apple 账户获取应用是绕不开的步骤。操作时务必牢记一条不可逾越的安全红线：只在 App Store 应用商店内部切换外区账户用于下载和更新软件，绝对不要在系统“设置”最顶部的 iCloud 入口登录非本人完全掌控的外区账户。',
          '一旦在系统设置中登录他人共享账户，设备可能会被开启“查找我的 iPhone”并远程锁定，同时你的本地相册、通讯录、备忘录也可能与陌生账户发生数据混合或同步覆盖。正确的做法是保持系统 iCloud 始终登录自己的主力国区账户，仅在打开 App Store 后点击右上角头像退出商店账号、登录自建的外区账户下载正版应用，下载完成后即可切换回日常商店账号；后续应用需要更新时，再次短暂登录对应已购账户更新即可。',
        ],
      },
      {
        heading: '一次性买断、订阅制仿冒与跨平台授权边界',
        paragraphs: [
          '在外区 App Store 搜索代理工具时，搜索结果顶部经常混杂着名称相似、图标几乎一模一样的高价仿冒应用。正版工具的收费模式非常透明：例如 Shadowrocket 属于一次性买断制，购买后无需再向开发者按月续费；Stash 同样提供买断授权，并针对 Clash 规则生态优化；Surge 则是面向专业开发者的高阶网络工具，包含按平台划分的授权体系。',
          '下载前请务必核对三个要素：开发者主体名称是否与官网公示完全一致、价格栏是否标注了“应用内按周/按月自动续订”陷阱，以及是否通过官方项目页或官网直链跳转进入商店页面。同时请分清软件授权与网络服务的边界——在 App Store 支付的费用仅用于购买客户端软件本身，不包含任何代理节点与流量，仍需自行导入合规订阅链接才能正常使用。',
        ],
        bullets: [
          'Shadowrocket（小火箭）：一次性买断，协议兼容面广，适合绝大多数 iPhone 与 iPad 日常使用。',
          'Stash：主打 Clash 规则体系与苹果生态界面，适合电脑端主力使用 Clash Verge Rev / FlClash 的用户。',
          'Surge：面向网络开发者与重度折腾用户，提供抓包、脚本重写与高级策略组，选购前请先核对价格梯度。',
        ],
      },
      {
        heading: 'iPhone 换机与多设备协同恢复流程',
        paragraphs: [
          '更换新 iPhone 时，很多用户发现通过旧机迁移恢复后，应用图标显示云朵无法下载，或应用打开后节点全部清空。这是因为“应用安装权限”绑定在原购买所用的外区 Apple 账户下，而“本地订阅配置与自定义规则”存储在应用沙盒或 iCloud 同步目录中。',
          '换机前建议先在旧手机记录购买过代理应用的对应 Apple 账户邮箱，并手动导出订阅链接与关键配置文件（或确认 Stash/Shadowrocket 的 iCloud 同步已完成）。在新机激活后，先在 App Store 登录原外区账户进入“已购项目”重新拉取正版应用，再将桌面端已验证正常的订阅链接通过二维码或系统剪贴板导入手机，即可实现电脑与手机规则口径完全一致。',
          '如果在 iPhone 上同时订阅了 iCloud+ 并开启了“专用代理（Private Relay）”，或在“设置 → 通用 → VPN 与设备管理”中残留了旧的描述文件与其他代理配置，可能会与当前正在使用的客户端发生路由争抢。新机初始化完毕后，建议清理不再使用的旧 VPN 配置条目，并关闭重叠的系统隐私转发开关，确保每次切换网络环境时隧道都能迅速重连。',
        ],
      },
    ],
    faqs: [
      {
        q: '为什么搜索 Shadowrocket 看到好几个长得几乎一样的 App？',
        a: '商店中存在名称与图标高度相似的仿冒或订阅制工具。请务必通过官网链接跳转或核对开发者 Shadow Launch Technology Limited 及真实售价。',
      },
    ],
  },
  android: {
    id: 'android',
    slug: 'android',
    name: 'Android',
    title: '安卓翻墙软件推荐与客户端选择｜专用端与开源APK来源核验',
    h1: '安卓翻墙软件推荐与客户端选择',
    description: '整理 Android 常用开源翻墙客户端（v2rayNG、FlClash、Hiddify、Karing、sing-box、NekoBox），说明 arm64-v8a 选包、官方 GitHub 核验、后台保活与签名冲突处理。',
    eyebrow: 'Android 开源移动端',
    summaryAnswer:
      'Android 平台主流客户端全部免费开源：追求轻量省电与通用协议首选 v2rayNG；希望与电脑 Clash 体系保持一致优先选 FlClash；想在电脑和安卓用同一套界面可选 Hiddify 或 Karing。下载 APK 时优先选择 GitHub 官方 Releases 的 arm64-v8a 版本。',
    architectureNotes: [
      { label: 'arm64-v8a', detail: '近几年绝大多数安卓手机（64 位 ARM 处理器）应优先选择此体积更小、原生优化的 APK。' },
      { label: 'armeabi-v7a / universal', detail: '仅老旧 32 位安卓设备选择 v7a；不确定芯片时可选体积较大的 universal 通用包。' },
      { label: '安装签名一致性', detail: 'GitHub Release 与 Google Play 或第三方修改版的签名不同，混装会触发“应用未安装 / 签名冲突”报错。' },
    ],
    checklist: [
      '认准 GitHub 官方仓库 Releases 或 Google Play 官方开发者页面，拒绝来历不明的网盘聚合包。',
      '国产定制系统（MIUI/HyperOS、ColorOS、HarmonyOS、OriginOS）需为客户端设置“无限制”电池策略并允许后台运行，避免息屏断流。',
      '更新版本前先导出配置备份，防止签名冲突被迫卸载时丢失本地订阅记录。',
    ],
    relatedGuides: [
      { label: '安卓应用安装来源与签名核验', href: '/guides/android-source/' },
      { label: 'v2rayNG 与 FlClash 安卓对比', href: '/compare/v2rayng-vs-flclash/' },
      { label: 'Android 换机与配置迁移注意事项', href: '/move/android-to-android/' },
    ],
    relatedFixes: [
      { label: '安卓提示安装失败或解析包错误', href: '/fix/android-install-error/' },
      { label: '应用更新签名冲突怎么解决', href: '/fix/update-conflict/' },
      { label: '安卓后台自动停止连接排查', href: '/fix/background/' },
      { label: '手机应用耗电异常原因与设置', href: '/fix/battery/' },
    ],
    deepSections: [
      {
        heading: 'APK 架构（ABI）选择与构建签名一致性说明',
        paragraphs: [
          'Android 客户端全部以开源免费为主，用户通常从 GitHub 官方 Releases 或 Google Play 获取安装包。打开 GitHub Releases 时常会看到多个后缀不同的 APK 文件：近几年上市的绝大多数中高端与主流 64 位安卓手机应优先下载 arm64-v8a 版本，它体积最小、原生指令集效率最高；仅老旧 32 位安卓设备才选择 armeabi-v7a；x86_64 面向安卓模拟器或平板电脑；如果不确定设备处理器架构，则可下载包含全架构的 universal 通用包。',
          '另一个常见报错是更新版本时提示“应用未安装”或“与现有安装包签名冲突”。Android 系统强制要求覆盖安装的新旧 APK 必须使用完全相同的开发者私钥签名。如果你此前在 Google Play、F-Droid、第三方搬运站安装了同名应用，后续直接下载 GitHub 官方 Release 覆盖就会因签名不一致被系统拒绝。遇到签名冲突时，切勿强行覆盖，应先在旧版客户端导出订阅与配置备份，彻底卸载旧版后，再安装官方统一渠道的 APK 并恢复配置。',
        ],
      },
      {
        heading: 'Android VpnService 独占机制与分应用代理配置',
        paragraphs: [
          '与桌面端不同，Android 系统在非 Root 环境下为代理客户端提供的是 VpnService 虚拟通道接口，并且操作系统规定同一时刻只能有一个应用持有系统 VPN 通道。这意味着一旦你在手机上开启了企业办公 VPN、本地抓包工具或基于本地 VPN 实现的广告拦截软件，代理客户端的通道就会被系统强制顶掉而断开连接。',
          '为了兼顾日常流畅度与国内应用兼容性，强烈建议善用 Android 客户端自带的“分应用代理（Per-App Proxy）”功能。在“绕过模式（黑名单）”下，你可以将国内网银、政务服务、本地支付、视频流媒体以及对代理敏感的金融类 App 加入直连排除列表，让它们完全绕过虚拟通道直连公网；既能避免触发风控校验或验证码异常，又能显著降低代理核心的转发负担与电量消耗。',
          '另一个常被忽略的系统设置是 Android 的“私人 DNS（Private DNS）”。如果手机在系统网络设置里手动指定了海外加密 DNS 地址，而又启用了客户端自带的 Fake-IP 或规则分流 DNS，两者叠加容易导致部分国内域名解析绕远路或海外域名解析超时。排查安卓端“节点延迟正常但网页打不开”时，先将系统私人 DNS 临时改回“自动”或“关闭”再复测，往往能迅速定位问题。',
        ],
      },
      {
        heading: '国产定制系统后台保活与息屏断流治理',
        paragraphs: [
          '在 HyperOS/MIUI、ColorOS、OriginOS、HarmonyOS 等国产定制安卓系统上，系统为了延长待机续航，会对后台常驻网络进程实施严格的冻结与清理策略。很多用户反映“亮屏时一切正常，锁屏十分钟后再解锁就断网”，根源往往不是节点掉线，而是客户端后台服务被系统的省电机制暂停或回收了。',
        ],
        bullets: [
          '电池优化策略：在系统“应用信息 → 电池/耗电管理”中将代理客户端设为“无限制”或关闭智能后台省电优化。',
          '自启动与后台弹出：开启“允许自启动”与“允许关联启动”，防止系统重启或切换网络后后台隧道无法自动拉起。',
          '多任务卡片加锁：在最近任务视图中下拉或点击菜单锁定客户端卡片，避免一键清理内存时顺手杀掉代理进程。',
          '保持常驻通知：不要在系统设置中强行禁用客户端的前台服务通知通道，因为 Android 依赖前台服务通知来维持 VpnService 进程的高优先级存活。',
        ],
      },
      {
        heading: '安卓换机与桌面端配置同步策略',
        paragraphs: [
          '由于 Android 平台开源客户端生态与电脑端高度互通，最省心的用法是“电脑端验证，移动端同步”。如果你在 Windows 或 macOS 上使用 Clash Verge Rev 或 FlClash，安卓端选用 FlClash 即可无缝复用同一套 Clash YAML 订阅与规则习惯；若电脑端使用 v2rayN，安卓端搭配 v2rayNG 可通过二维码扫描或剪贴板批量导入节点与路由配置；若追求跨平台界面完全一致，Hiddify 与 Karing 则能在桌面与安卓之间保持统一配置结构。',
          '更换安卓新机前，避免依赖手机厂商自带“一键换机”盲目迁移旧版 APK（容易带入损坏的签名或残留缓存），建议直接导出 JSON/YAML 备份文件或保存原始订阅链接，在新机从官方 GitHub Releases 安装对应 arm64-v8a 最新版后再导入恢复。',
          '此外，主流安卓客户端大多支持“允许来自局域网的连接”，当你出差在外只有手机配置好代理，或者需要将代理临时共享给同一 Wi-Fi 下的平板、电子书阅读器或游戏主机时，可在客户端开启局域网共享并在目标设备的 Wi-Fi 高级设置中填入手机局域网 IP 与对应端口；使用完毕后记得及时关闭局域网共享开关，避免在公共 Wi-Fi 环境下暴露本地代理端口。',
        ],
        bullets: [
          '渠道统一：固定从 GitHub 官方 Releases 或 Google Play 单一渠道更新，彻底避免安装签名冲突。',
          '分流优先：将国内金融、网银与本地高频应用加入分应用绕过列表，兼顾安全风控与待机续航。',
          '备份习惯：每次大版本更新或刷机换机前先导出配置备份，防止本地自定义分流规则丢失。',
        ],
      },
    ],
    faqs: [
      {
        q: '安卓安装 APK 提示“风险应用”或“与现有安装包签名冲突”怎么办？',
        a: '“签名冲突”通常是因为先前安装了不同渠道构建的同名应用，需先备份订阅配置、卸载旧版后再安装官方包；系统管家对开源代理工具的通用提醒需先核对 SHA256 与官方仓库来源后再决定。',
      },
    ],
  },
};
