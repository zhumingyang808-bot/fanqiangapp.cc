---
title: "安卓换苹果iPhone：代理应用替换与订阅迁移指南｜翻墙应用指南"
h1: "安卓换苹果iPhone：代理应用替换与订阅迁移"
description: "从安卓换到 iPhone，原 v2rayNG、FlClash 等 APK 无法直接安装怎么办？本文详解 iOS 平替客户端选择、外区账号准备与订阅迁移分流配置。"
category: "跨平台换机"
summaryAnswer: "安卓 APK 无法在 iPhone 安装，且系统换机不迁移代理配置。跨平台换机只需保留旧机纯文本订阅链接，在 iPhone 准备外区账号下载小火箭、Stash、Karing 或 sing-box 导入即可无缝衔接。"
updatedAt: "2026-12-22"
sources:
  - "Apple Support: 从安卓设备迁移到 iPhone 或 iPad（转移到 iOS）"
  - "Shadowrocket / Stash / Karing / sing-box 官方 iOS 订阅格式支持文档"
  - "Mihomo / Xray 通用订阅协议（Base64 / Clash YAML / sing-box JSON）规范"
relatedLinks:
  - label: "App Store搜不到小火箭等应用的原因与核查办法"
    href: "/fix/app-store-missing/"
  - label: "iOS 代理客户端选购与配置专区"
    href: "/ios/"
  - label: "Shadowrocket 小火箭使用说明"
    href: "/apps/shadowrocket/"
  - label: "苹果iPhone换安卓：已购记录边界与免费开源替代方案"
    href: "/move/iphone-to-android/"
faqs:
  - q: "我在安卓上用的是 v2rayNG 的订阅链接，直接粘到 iPhone 的小火箭（Shadowrocket）里能用吗？"
    a: "绝大多数情况下可以直接用！v2rayNG 使用的是标准 Base64 节点列表或通用协议链接，Shadowrocket 对这类格式原生兼容。如果你在安卓用的是 Clash/FlClash 的 YAML 订阅，则建议在 iPhone 上选 Stash、Shadowrocket（支持 Clash 订阅解析）或直接从服务商后台复制对应的 iOS/Clash 订阅地址。"
  - q: "安卓换 iPhone 后，必须花钱买小火箭吗？有没有免费正版的 iOS 客户端？"
    a: "不一定非要花钱。虽然 Shadowrocket（美区 $2.99 一次性买断）生态最成熟、省心，但如果你偏好免费开源方案，也可以在海外区 App Store 免费下载 Karing、sing-box VT 或 Hiddify 等客户端，它们同样支持主流协议。"
  - q: "以前在安卓上习惯用“分应用代理”让微信和抖音直连，iPhone 上怎么找不到这个功能？"
    a: "iOS 系统沙盒机制不向第三方代理应用开放“按 App 进程分流”的权限。在 iPhone 上实现相同效果的方式是开启“规则分流模式（Config / Rule）”，依靠内置的国内外域名与 IP 规则集自动让国内 App 流量走直连、海外 App 流量走代理，无需手动勾选 App。"
---

## 跨平台换机前必须了解的 3 个底层差异

从 Android 阵营切换到 iPhone 时，苹果官方的“转移到 iOS（Move to iOS）”工具只能迁移通讯录、照片、短信和部分常规商店应用，**完全不会迁移任何安卓代理客户端和节点配置**。更重要的是，安卓与 iOS 在代理机制上存在三处本质差异，提前了解可以少走 90% 的弯路：

1. **分发方式不同**：Android 习惯从 GitHub 直接下载开源免费 APK 侧载；iOS 不允许普通用户直接安装 APK，必须通过 **非中国大陆区 App Store**（海外 Apple ID）下载正版 iOS 客户端。
2. **分流方式不同**：Android 客户端普遍依赖“分应用代理（Per-App Proxy）”直接勾选哪些 App 绕过；iOS 系统不提供按应用分流接口，统一依靠 **域名/IP 规则分流（Rule Mode）** 实现国内外自动分流。
3. **后台保活机制不同**：Android 需要调教电池白名单和锁后台；iOS 则由系统托管 `NEPacketTunnelProvider` 网络扩展，不需要手动锁后台，但对规则集体积有约 **50MB 内存上限**，切忌照搬电脑端动辄几十万行的庞大规则集。

## 第一步：在旧安卓手机上整理“跨平台通用资料”

不要导出安卓客户端专属的 `.zip` 整包备份（例如 v2rayNG 或 NekoBox 的私有备份包），因为 iOS 客户端无法直接识别它们。在旧安卓手机上，请重点提取以下 **纯文本通用资产**：

1. **服务商后台账号与网址**：这是最保险的底牌。很多机场服务商在官网后台直接提供针对不同客户端的一键订阅链接（如“通用订阅”、“Clash 订阅”、“Shadowrocket 专用订阅”、“sing-box 订阅”）。
2. **订阅链接（Subscription URL）**：将旧安卓机里正在使用的全部订阅链接逐条复制出来，通过加密备忘录、密码管理器或微信“文件传输助手”（用完即撤回/删除）中转到新 iPhone。
3. **手工自建的单个节点**：如果旧安卓机里有自己搭建的 VLESS、Trojan、Shadowsocks、Hysteria2 节点，直接点开节点的 **二维码分享**，一会儿拿新 iPhone 的客户端摄像头一扫即可秒级导入，完全不用手工敲参数。

## 第二步：为新 iPhone 挑选对应的替换客户端

根据你在安卓端原来的使用习惯，可以直接按以下对照表选择 iOS 端最佳平替：

| 原安卓常用客户端 | 推荐 iOS 替换客户端 | 收费模式（外区商店） | 适配特点与迁移难度 |
| :--- | :--- | :--- | :--- |
| [v2rayNG](/apps/v2rayng/) / [NekoBox](/apps/nekobox/) | **[Shadowrocket](/apps/shadowrocket/)（小火箭）** | 一次性买断（美区 $2.99） | 支持 Base64、Clash、几乎所有主流协议，扫码导入最顺手 |
| [FlClash](/apps/flclash/) / Clash 系列 | **[Stash](/apps/stash/)** 或 **[Shadowrocket](/apps/shadowrocket/)** | Stash 买断制；小火箭 $2.99 | Stash 深度兼容 Clash YAML 规则与覆写；小火箭轻量易上手 |
| 偏好免费开源跨平台 | **[Karing](/apps/karing/)** / **[sing-box](/apps/sing-box/)** / **[Hiddify](/apps/hiddify/)** | 免费 | 无需绑定外区支付方式，支持订阅链接一键导入 |
| 极客 / 高级分流与脚本 | **[Surge](/apps/surge/)** | 免费下载 + 专业版授权 | 苹果生态旗舰级网络工具，支持 iCloud 多端同步 |

### 准备海外区 Apple ID 下载（不影响国区 iCloud）

中国大陆区 App Store 未上架上述工具。获取客户端时，**只需在 App Store 应用内部退出国区账号并登录海外区 Apple ID**（如美区、港区、日区），**切勿在系统“设置”顶部的 iCloud 账户处退出**，这样完全不会影响你的相册、备忘录和国区已购 App。下载完成后随时可在 App Store 内切回原账号。若在商店搜不到目标软件或担心遇到山寨应用，请先对照 [App Store搜不到小火箭等应用的原因与核查办法](/fix/app-store-missing/) 核验开发者名称。

## 第三步：将订阅导入新 iPhone 并配置规则分流

以最常见的新手与跨平台用户首选 **[Shadowrocket](/apps/shadowrocket/)** 为例（其他客户端逻辑完全一致）：

1. **导入订阅链接**：
   - 打开客户端，点击右上角 `+` 号 → 类型选择 **Subscribe（订阅）** → 在 URL 栏粘贴从旧安卓机复制过来的订阅链接 → 备注命名后点击右上角“完成”，软件会自动拉取全部节点。
   - 若旧安卓机有自建单个节点，点击左上角扫一扫图标，直接扫描旧安卓机屏幕上的节点二维码即可。
2. **开启规则分流（替代安卓的分应用代理）**：
   - 在首页将 **全局路由（Global Routing）** 设为 **配置（Config）**（切勿长期停留在“代理/Proxy”全局模式，否则国内微信、淘宝、网银会变慢且费电）。
   - 如果你的订阅链接本身不包含规则，可在底部 `配置` 标签页使用默认规则，或导入一份面向移动端的精简国内外分流规则，确保国内流量自动直连（DIRECT）。
3. **开启防断线设置与首次 VPN 授权**：
   - 点击顶部连接开关，在系统弹窗中选择 **允许** 并通过面容 ID 确认创建 VPN 配置。
   - 前往 `设置` → `按需连接`，按需开启自动重连，确保 5G 与 Wi-Fi 切换时不掉线。
   - 若你使用的是免费开源客户端如 [Karing](/apps/karing/) 或 [sing-box](/apps/sing-box/)，只需在服务商后台复制对应的通用订阅或 sing-box 订阅链接，在应用内点击“添加配置/订阅”即可一键完成分流设置。

## 第四步：新 iPhone 验收与旧安卓机善后

1. **双网验收**：分别在 Wi-Fi 和 5G 移动数据下测试国内 App（抖音、微信视频号、银行 App 应秒开且走直连）与海外站点（Google、YouTube、X 正常加载）。
2. **协议兼容性核查**：如果发现某些节点在旧安卓机能连、在新 iPhone 报错，检查该节点是否使用了较新的协议（如 Hysteria2、VLESS Reality），确保你的 iOS 客户端已更新至最新版本，或在服务商后台切换为对应客户端的专用订阅格式。
3. **清理旧安卓机**：确认新 iPhone 连续稳定使用 2–3 天无异常后，再对旧安卓机卸载代理客户端并恢复出厂设置，防止订阅链接外泄。

如需查看所有 iOS 客户端的横向能力对比，可前往 [iOS 代理客户端专区](/ios/) 或 [选型器](/picker/) 快速匹配。
