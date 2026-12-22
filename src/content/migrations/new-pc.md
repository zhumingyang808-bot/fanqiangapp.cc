---
title: "更换Windows电脑或重装系统：客户端配置迁移指南｜翻墙应用指南"
h1: "更换Windows电脑或重装系统：客户端配置迁移指南"
description: "更换 Windows 电脑或重装系统，如何完整迁移 Clash Verge Rev、v2rayN、FlClash 的订阅链接、自定义规则与 TUN 服务？附导出目录与新机部署清单。"
category: "电脑迁移"
summaryAnswer: "更换 Windows 电脑或重装系统时，切勿直接整包拷贝安装目录。应先在旧机备份离线安装包、纯文本订阅与配置目录，新机补齐运行库纯净安装后导入配置，再重新授权 TUN 服务与 UWP 豁免。"
updatedAt: "2026-12-22"
sources:
  - "Microsoft Learn: Windows 用户配置文件与 %APPDATA% 目录规范"
  - "Microsoft Learn: .NET Desktop Runtime 与 WebView2 运行时部署说明"
  - "Clash Verge Rev / v2rayN / FlClash 官方配置备份与迁移文档"
relatedLinks:
  - label: "电脑重装或手机恢复出厂设置前必做备份清单"
    href: "/move/backup-checklist/"
  - label: "Windows 客户端选型与配置专区"
    href: "/windows/"
  - label: "客户端退出后电脑无法联网怎么恢复？"
    href: "/fix/after-exit/"
  - label: "浏览器正常但桌面软件或终端无法联网排查"
    href: "/fix/browser-only/"
faqs:
  - q: "重装 Windows 前，我把整个 C:\\Program Files 里的客户端文件夹拷到 U 盘，新电脑直接打开能用吗？"
    a: "对于安装版客户端（如 Clash Verge Rev、Hiddify），直接拷 Program Files 往往无法保留订阅，因为真正的配置文件存放在 %APPDATA% 目录下，而且 TUN 服务与注册表项也未在新系统注册。绿色便携版（如 v2rayN）虽然可以整目录拷贝，但新电脑仍需补装 .NET 8 Desktop Runtime 才能启动。"
  - q: "换新电脑后，旧电脑上没退出的代理客户端会影响新电脑连接吗？"
    a: "如果旧电脑已经格式化或不再联网，则无影响；如果旧电脑还在继续使用，需留意你的订阅套餐是否有“同时在线设备数”限制，避免多台设备同时在线触发限速或断连。"
  - q: "新电脑刚装好系统，连 GitHub 都打不开，怎么下载客户端安装包？"
    a: "最省心的方法是在旧电脑格式化之前，直接把最新版客户端的离线安装包（.exe/.msi/.zip）连同配置备份一起存进 U 盘或移动硬盘，新机开机即可离线安装，彻底避开“先有鸡还是先有蛋”的下载困境。"
---

## 迁移核心原则：先备离线安装包，再备配置，新机纯净重装

更换一台全新的 Windows 10 / Windows 11 电脑，或对当前主力机进行 C 盘格式化重装系统时，很多用户只记得备份文档和照片，等到新系统装好才发现：不仅代理客户端和订阅链接全丢了，而且新电脑裸连根本打不开 GitHub 下载客户端安装包，也进不去服务商后台页面。

为了避免陷入“没有代理就下不到客户端”的死循环，Windows 换机与重装必须遵循 **“旧机先存离线包与配置 → 新机先装运行库与客户端 → 导入配置并重设系统网络权限”** 的三步法。切忌将旧系统的安装目录、缓存文件与系统服务脚本生搬硬套进新系统。

## 第一阶段：旧电脑导出与备份清单

在格式化旧系统或交接旧电脑前，请按你所使用的客户端类型，依次备份以下四类关键资产，并统一存入 U 盘、加密网盘或移动硬盘的 `Proxy-Migration` 文件夹中：

### 1. 准备新机离线安装包（最关键）

提前从官方 GitHub Releases 下载一份最新稳定版离线安装包存进 U 盘（优先选择 `x64` 安装包；若新电脑为骁龙 ARM64 笔记本，则下载 `arm64` 版本）：
- [Clash Verge Rev](/apps/clash-verge-rev/)：下载 `Clash.Verge_x.x.x_x64-setup.exe`
- [v2rayN](/apps/v2rayn/)：下载包含内核的 `v2rayN-windows-64-SelfContained.zip`（自带运行时，新机解压即用，最省事）
- [FlClash](/apps/flclash/) / [Hiddify](/apps/hiddify/) / [Karing](/apps/karing/)：下载对应 Windows 安装程序。

### 2. 导出订阅链接与自建节点（纯文本兜底）

无论客户端是否支持整包备份，**强烈建议将所有订阅 URL、节点分享链接（`vless://`、`ss://`、`trojan://` 等）以及服务商官网备用域名/账号**整理进密码管理器（如 Bitwarden、KeePass）或加密压缩包中。即使新机换用了全新客户端，只要手头有订阅链接，1 分钟内就能重建全部节点。

### 3. 备份客户端核心配置目录（保留自定义规则与分组）

按 `Win + R` 打开运行框，根据你使用的软件定位并复制核心配置（**跳过 `logs` 日志目录与 `EBWebView` 缓存目录**，减小体积且避免把旧缓存带进新系统）：

- **[Clash Verge Rev](/apps/clash-verge-rev/)**：
  - 路径：`%APPDATA%\io.github.clash-verge-rev.clash-verge-rev\`
  - 优先使用软件内置的 `设置` → `备份与恢复` → `导出本地备份`（或配置 WebDAV 同步）；也可手动备份该目录下的 `profiles/` 文件夹以及 `clash-verge.yaml`、`profiles.yaml`。
- **[v2rayN](/apps/v2rayn/)**：
  - 路径：绿色版解压目录下的 `guiConfigs\` 文件夹（包含 `guiNConfig.json`、节点数据库与自定义路由规则）。
- **[FlClash](/apps/flclash/)**：
  - 路径：`%APPDATA%\com.follow.clash\`，或直接通过应用内置的“备份与恢复”导出配置文件。
- **[Hiddify](/apps/hiddify/)**：
  - 通过应用内“导出配置/订阅链接”备份，配置目录通常位于 `%APPDATA%\Hiddify\`。

### 4. 记录额外的系统级网络与开发工具设置

如果你平时在旧电脑上做了开发或高级网络配置，记得顺手记录或导出以下文件：
- Git 代理配置：`C:\Users\<用户名>\.gitconfig`
- SSH 代理配置：`C:\Users\<用户名>\.ssh\config`
- 终端环境变量（PowerShell `$PROFILE` 或系统环境变量中的 `HTTP_PROXY` / `HTTPS_PROXY`）
- 浏览器扩展设置（如 SwitchyOmega / ZeroOmega 导出的 `.bak` 规则文件）
- Windows Hosts 文件自定义记录：`C:\Windows\System32\drivers\etc\hosts`

### 5. 旧电脑交接前的清理与脱敏（如旧机转售或归还公司）

若旧电脑需要交还公司或二手出售，务必先**关闭代理客户端的系统代理与 TUN 模式**，再卸载客户端并彻底删除 `%APPDATA%` 下的配置目录，防止他人读取你的订阅链接（订阅 URL 本质等同于账户密码，一旦泄露他人可直接盗用你的流量）。

## 第二阶段：新 Windows 电脑部署与配置导入

### 1. 校准系统时间与补齐基础运行库

全新安装的 Windows 系统偶尔会出现时区偏差或缺少运行库，导致客户端闪退或 TLS 握手失败：
- 打开 `设置` → `时间和语言` → `日期和时间`，确认时区为 `UTC+08:00` 并点击 **立即同步**。
- 若使用非独立打包版 [v2rayN](/apps/v2rayn/)，提前安装 `.NET 8.0 Desktop Runtime`；若使用 Tauri 框架客户端，确认 Windows 11/10 已自带 `Microsoft Edge WebView2 Runtime`。

### 2. 添加 Windows Defender 排除项并安装客户端

许多新装 Windows 在首次解压或运行开源代理内核（`mihomo.exe`、`xray.exe`、`sing-box.exe`）时会触发 Defender 误报隔离：
1. 提前规划好统一的安装目录（例如 `D:\Tools\Proxy\` 或默认 `C:\Program Files\Clash Verge\`）。
2. 打开 `Windows 安全中心` → `病毒和威胁防护` → `管理设置` → `添加或删除排除项`，将安装目录加入排除列表。
3. 从 U 盘运行准备好的离线安装包完成安装。

### 3. 导入配置与重新授权系统网络组件

1. **导入订阅与规则**：打开新安装的客户端，优先使用“导入备份”功能恢复配置，或直接粘贴订阅 URL 点击更新订阅，再将旧机保存的自定义分流规则（Override / 覆写脚本）逐一导入。
2. **重新安装 TUN 系统服务（如需要）**：TUN 虚拟网卡服务无法直接拷贝，必须在新机客户端内手动重新授权：
   - 在 [Clash Verge Rev](/apps/clash-verge-rev/) 中进入 `设置` → `服务模式` 点击安装，通过 UAC 管理员确认后开启 `TUN 模式`。
   - 在 [v2rayN](/apps/v2rayn/) 中以管理员身份运行并勾选 `启用 Tun`。
3. **重新配置 UWP 环回豁免与端口设置**：若新机需要使用 Microsoft Store 等 UWP 应用走系统代理，在客户端内打开 `UWP 工具` 重新勾选保存；同时检查本地混合监听端口（如 `7897` 或 `10808`）是否与你的 Git、IDE 配置一致。

> 恢复与回退说明：如果新机导入旧配置后出现内核启动失败或系统断网，不要慌张——先关闭系统代理与 TUN 开关（必要时在管理员 PowerShell 运行 `netsh winhttp reset proxy; ipconfig /flushdns`），将新机配置目录重命名为 `.bak`，随后改用纯订阅 URL 重新拉取一份干净配置即可无损回退。

## 第三阶段：新机连通性验证清单

完成迁移后，按以下 4 项快速验收，确保新电脑进入稳定工作状态：

1. **节点延迟与订阅更新**：手动点击一次“更新订阅”并执行全量延迟测试，确认订阅拉取正常、节点无时间校验报错。
2. **浏览器分流验证**：开启系统代理，分别访问国内常用站点（确认直连低延迟）与海外站点（确认代理生效）。
3. **终端与桌面软件验证**：若开启了 TUN 模式，在 PowerShell 中运行 `curl -I https://www.google.com` 并打开 Telegram / Git / VS Code 测试连通性（如遇浏览器正常但终端不通，参见 [桌面软件或终端无法联网排查](/fix/browser-only/)）。
4. **重启与退出恢复测试**：关闭客户端代理开关并正常退出软件，确认国内直连网络立即无缝恢复；再重启一次电脑验证开机自启是否正常。

如需将电脑迁移经验同步应用到手机换机，可继续查看 [电脑重装或手机恢复出厂设置前必做备份清单](/move/backup-checklist/) 或 [Windows 客户端专区](/windows/)。
