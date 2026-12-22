---
title: "苹果iPhone换安卓：已购记录边界与免费开源替代方案｜翻墙应用指南"
h1: "苹果iPhone换安卓：已购记录边界与免费开源替代方案"
description: "从 iPhone 换到安卓手机，以前在 App Store 买的小火箭、Stash、Surge 能带走吗？本文明确跨平台已购边界，提供免费开源安卓平替与订阅迁移步骤。"
category: "跨平台换机"
summaryAnswer: "苹果与安卓生态独立，iPhone 上购买的小火箭、Stash、Surge 授权无法转移到安卓且无官方安卓版。安卓端拥有成熟免费开源方案（v2rayNG、FlClash、Hiddify 等），导出旧机订阅链接即可零成本衔接。"
updatedAt: "2026-12-22"
sources:
  - "Apple Support: App Store 购买项目跨平台使用范围说明"
  - "v2rayNG / FlClash / Hiddify / NekoBox / Karing 官方 GitHub 文档"
  - "Android Developers: VpnService 与分应用代理（Per-App VPN）机制"
relatedLinks:
  - label: "Android 代理客户端选购与下载专区"
    href: "/android/"
  - label: "安卓安装APK失败或提示解析包错误排查"
    href: "/fix/android-install-error/"
  - label: "手机后台自动停止断开怎么设置保活？"
    href: "/fix/background/"
  - label: "安卓换苹果iPhone：代理应用替换与订阅迁移"
    href: "/move/android-to-iphone/"
faqs:
  - q: "我在 iPhone 上买过正版 Shadowrocket（小火箭），去安卓应用商店能免费领一个安卓版吗？"
    a: "不能！而且要特别警惕：Shadowrocket 官方从未推出过任何 Android 版本。你在网上或第三方应用市场搜到的所谓“小火箭安卓版 APK”几乎全部是借名引流、植入广告甚至携带恶意代码的山寨软件，切勿下载安装。"
  - q: "那我在 iPhone 上买的 Stash、Surge、Quantumult X 或 Loon 呢？"
    a: "这些均为苹果生态专属软件（iOS / iPadOS / macOS），官方均没有 Android 版本，购买记录会永久保留在你的海外 Apple ID 中（未来买 iPad 或 Mac 仍可免费重下），但无法迁移到安卓手机上。"
  - q: "我旧 iPhone 里的订阅链接直接粘到安卓免费开源软件里，节点和套餐流量需要重新买吗？"
    a: "不需要！你的节点订阅是服务商账号资产，与手机品牌无关。只要把旧 iPhone 里的订阅链接复制到安卓客户端（如 FlClash、v2rayNG、Hiddify）中，原有的节点和剩余流量即可 100% 继续使用。"
---

## 先划清边界：哪些能带走，哪些带不走？

从 iPhone 换到 Android 手机（小米、OPPO、vivo、华为、荣耀、三星、一加或 Pixel），在代理软件迁移上最容易踩的两个坑是：**盲目寻找“小火箭安卓版”下到木马**，以及**误以为连节点订阅都要重新买**。

其实边界非常清晰：

- **带不走的（仅限苹果生态）**：你在 App Store 为 [Shadowrocket](/apps/shadowrocket/)、[Stash](/apps/stash/)、[Surge](/apps/surge/)、Quantumult X、Loon 支付的应用买断费或内购授权，全部绑定在 Apple ID 上，既没有官方安卓版，也无法跨系统折现。不过这些购买记录永久保存在你的 Apple 账户里，日后如果你保留了 iPad 或 Mac 依然可以继续用。
- **100% 能带走的（跨平台资产）**：你的 **订阅链接（Subscription URL）**、**服务商后台账号与剩余流量**、**手工自建节点（VLESS / VMess / Trojan / Shadowsocks / Hysteria2）**，以及绝大多数 **Clash YAML 规则思路**。

更棒的是，Android 端在代理客户端领域拥有非常强大的**免费、开源、无广告**生态，你完全不需要在新安卓手机上再花一分钱买软件。

## 第一步：从旧 iPhone 提取纯文本订阅与节点

不要在旧 iPhone 上直接导出 `.conf` 专属配置文件指望安卓能直接读懂（Surge / Shadowrocket / Quantumult X 的私有 `.conf` 语法与安卓客户端不通用）。请在旧 iPhone 上提取以下通用资料：

1. **复制全部订阅链接**：
   - 在 [Shadowrocket](/apps/shadowrocket/) 首页，找到订阅分组右侧的 `i` 图标，完整复制 `URL` 栏的链接。
   - 在 [Stash](/apps/stash/) 或 [Surge](/apps/surge/) 中，进入配置管理页复制远程订阅 URL，或直接登录你的服务商官网后台，准备好“通用订阅”或“Clash / Mihomo 订阅”链接。
2. **保留自建单个节点**：若旧 iPhone 里有自建节点，点开节点信息将其展示为 **分享二维码**，一会儿拿新安卓手机直接扫码即可录入。
3. **提前把安卓官方 APK 传给新机（避开新机裸连打不开 GitHub）**：
   趁旧 iPhone 现在还能正常联网，可以直接在旧 iPhone 浏览器访问对应项目的官方 GitHub Releases，下载目标安卓客户端的 **`arm64-v8a`**（或 `universal`）`.apk` 文件，然后通过数据线、局域网互传或私密云盘传给新安卓机，这一步能帮你省去新机刚开机下不到软件的麻烦。

## 第二步：选一款最顺手的免费开源安卓替代客户端

根据你以前在 iPhone 上用惯了哪款应用，按下面这张“体验无缝衔接表”挑选即可：

| 原 iPhone 常用应用 | 推荐免费开源安卓替代 | 推荐理由与上手体验 |
| :--- | :--- | :--- |
| [Shadowrocket](/apps/shadowrocket/)（简洁实用派） | **[v2rayNG](/apps/v2rayng/)** 或 **[Hiddify](/apps/hiddify/)** | v2rayNG 轻量省电、协议全、扫码极快；Hiddify 界面现代，一键自动适配多种订阅 |
| [Stash](/apps/stash/) / [Surge](/apps/surge/)（规则分流派） | **[FlClash](/apps/flclash/)** 或 **[Karing](/apps/karing/)** | 原生支持 Clash/Mihomo 规则集与策略组，UI 美观且支持跨平台规则习惯 |
| 多协议自建与极客玩家 | **[NekoBox](/apps/nekobox/)** / **[sing-box](/apps/sing-box/)** | 基于 sing-box 内核，支持丰富的新兴协议与精细路由规则 |

> **安全警示**：切勿在搜索引擎或国内第三方应用商店下载名为“小火箭安卓版”“Shadowrocket Android”“破解版加速器”的 APK，坚持仅从官方 GitHub Releases 或 Google Play / F-Droid 官方页面获取。

## 第三步：在新安卓手机上安装、导入并发挥安卓专属优势

### 1. 安装官方 APK

将下载好的 `arm64-v8a.apk` 放入新手机 `Download` 文件夹，使用手机自带“文件管理”点击安装。如遇国产定制系统纯净模式弹窗，确认来源为官方 GitHub 后单次授权继续安装即可（若报解析错误，参见 [安卓安装APK失败排查](/fix/android-install-error/)）。

### 2. 导入订阅与节点

- 打开安装好的 [FlClash](/apps/flclash/)、[v2rayNG](/apps/v2rayng/) 或 [Hiddify](/apps/hiddify/)，粘贴旧 iPhone 复制过来的订阅 URL 并点击更新订阅。
- 自建单个节点直接点击右上角 `+` 号选择“扫描二维码”，对准旧 iPhone 屏幕即可秒速导入。
- 点击连接按钮，首次启动在系统弹窗中确认授权创建 VPN 连接。

### 3. 必做两项“安卓特色设置”（iPhone 上没有但安卓必调）

从 iPhone 转到安卓，有两件事千万不要漏掉，否则体验会大打折扣：

1. **开启“分应用代理（绕过模式）”——安卓独门省电利器**：
   在客户端设置中打开“分应用代理 / 按应用代理”，选择 **绕过模式（黑名单）**，把抖音、微信、支付宝、B站、淘宝、银行 App 以及系统更新勾选为“绕过代理”。这样这些高流量国内 App 直接走本地网卡，既不会误触风控，又能让续航和网速大幅提升。
2. **配置后台防杀保活——避免锁屏断线**：
   安卓不像 iOS 自动托管 VPN 扩展，国产定制系统默认会清理后台进程。务必进入新手机的 `应用信息` 将代理客户端设为 **电池无限制 / 允许后台运行 / 允许自启动**，并在系统 `设置` → `VPN` 中开启 **始终开启的 VPN**。具体各品牌设置路径见 [手机后台自动停止断开怎么设置保活？](/fix/background/)。

## 第四步：验证连通性与新机适应

1. 分别在 Wi-Fi 与 5G 蜂窝网络下打开海外网页与应用，确认节点延迟正常；再打开已设绕过的国内 App，确认加载迅速无卡顿。
2. 锁屏待机 30 分钟后解锁，观察顶部状态栏 VPN/钥匙图标是否保持常驻，验证保活配置生效。
3. 确认新安卓机一切稳定后，再处理旧 iPhone（如果旧 iPhone 要出售或赠送，记得彻底抹掉数据并退出 Apple ID；若留作备用机，则保留原有海外已购应用即可）。

更多安卓客户端横向对比与选型建议，可前往 [Android 代理客户端专区](/android/) 查看。
