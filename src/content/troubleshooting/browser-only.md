---
title: "浏览器正常但桌面软件或终端无法联网排查指南｜翻墙应用指南"
h1: "浏览器正常但桌面软件或终端无法联网排查"
description: "开启代理后浏览器可以正常打开海外网站，但 Git、npm、pip、Telegram、游戏客户端或终端命令行却连接超时？本文详解系统代理与 TUN 模式差异，提供全平台环境变量与虚拟网卡配置方案。"
category: "桌面故障"
summaryAnswer: "浏览器默认读取系统代理设置，而终端命令、开发工具和多数桌面客户端（如 Git、Docker、游戏启动器）会忽略系统代理。解决办法分为两类：开启代理客户端的 TUN 虚拟网卡模式接管全局流量，或为终端与特定软件单独配置 HTTP/SOCKS5 代理环境变量。"
updatedAt: "2026-12-22"
sources:
  - "Microsoft Learn: WinHTTP 与 WinINET 代理配置差异"
  - "Git Documentation: http.proxy 与 https.proxy 配置说明"
  - "Mihomo / sing-box 官方文档：TUN 模式与系统服务权限要求"
relatedLinks:
  - label: "手机正常但电脑无法联网怎么办？"
    href: "/fix/phone-only/"
  - label: "客户端退出后电脑无法联网怎么恢复？"
    href: "/fix/after-exit/"
  - label: "Clash Verge Rev 桌面端使用指南"
    href: "/apps/clash-verge-rev/"
  - label: "v2rayN 桌面端配置说明"
    href: "/apps/v2rayn/"
faqs:
  - q: "为什么浏览器能走代理，命令行里的 curl、git、ping 却不行？"
    a: "浏览器主动读取操作系统提供的代理接口（WinINET 或 macOS System Configuration），而大多数命令行工具和底层网络库默认直连网卡，只有显式设置环境变量或启用 TUN 虚拟网卡后才会进入代理通道。"
  - q: "开启 TUN 模式后，ping 命令为什么还是显示超时或延迟很低？"
    a: "传统 ICMP ping 协议本身不走 HTTP/SOCKS 代理；在 TUN 模式下，部分客户端会对 ICMP 返回本地虚拟应答（表现为 1ms 假延迟）或直接丢弃，因此排查连通性应使用 curl 测试 HTTP 响应而非依赖 ping。"
  - q: "同时设置终端环境变量和开启 TUN 模式会冲突吗？"
    a: "通常不会报错，但如果后续你关闭了代理客户端却忘了取消终端环境变量，命令行仍会尝试连接已失效的本地端口导致报错。日常建议二选一，优先使用 TUN 模式，或仅在当前终端会话中临时导出变量。"
---

## 现象

在 Windows、macOS 或 Linux 电脑上开启代理客户端后，出现明显的“应用分化”现象：

- Chrome、Edge、Safari 等浏览器可以流畅访问 GitHub、Google、YouTube 等海外站点。
- 在 PowerShell、CMD、Terminal 或 iTerm2 中执行 `git clone`、`npm install`、`pip install`、`brew update`、`curl` 或 `docker pull` 时，长时间卡住并报 `Connection reset by peer`、`Failed to connect` 或 `ETIMEDOUT`。
- Telegram Desktop、Discord、Steam、VS Code 插件市场、Notion 等桌面客户端提示“正在连接”或离线，无法加载远端资源。
- Windows 应用商店（Microsoft Store）或 UWP 应用在开启系统代理后直接断网，提示检查网络连接。

## 影响范围

- **操作系统**：Windows 10 / 11、macOS、Ubuntu / Arch 等 Linux 桌面发行版。
- **典型受影响程序**：命令行工具（Git、Curl、Wget、SSH、Homebrew、Node.js、Python pip）、容器与虚拟机（Docker Desktop、WSL2）、Electron 或原生桌面客户端（Discord、Telegram、Steam）、Windows UWP 应用。
- **涉及客户端**：[Clash Verge Rev](/apps/clash-verge-rev/)、[v2rayN](/apps/v2rayn/)、[FlClash](/apps/flclash/)、[Hiddify](/apps/hiddify/)、[sing-box](/apps/sing-box/) 等。

## 可能原因

1. **仅开启了“系统代理”而未启用 TUN 模式**：系统代理只是一份“建议名单”，由应用程序自行决定是否遵守。浏览器、系统设置通常会遵守，但绝大多数终端工具、游戏和底层开发框架默认忽略它。
2. **WinINET 与 WinHTTP 机制分离（Windows 特有）**：Windows 上常规“系统代理”属于 WinINET 层，而系统服务、PowerShell 部分模块以及 UWP 应用依赖 WinHTTP 或受限于网络环回隔离（Loopback Exemption），无法直接访问 `127.0.0.1` 本地代理端口。
3. **软件内置代理未同步端口**：Telegram、Discord、IDE（VS Code / JetBrains）或 Git 全局配置中曾经手动填写过旧的代理端口（例如 `1080`），而当前客户端实际监听端口为 `7897` 或 `10808`。
4. **TUN 服务权限不足或未安装服务模式**：桌面客户端以普通用户权限运行时无法创建系统级虚拟网卡，导致界面上的 TUN 开关无法开启或开启后并未真正接管路由表。
5. **UDP 流量未被转发**：语音通话（Discord）、在线游戏或 QUIC 协议依赖 UDP，而 HTTP 系统代理天生不支持 UDP 转发，必须依赖 SOCKS5 或支持 UDP 的 TUN 模式。

## 逐步检查

### 第一步：确认当前客户端的实际监听端口

打开代理客户端的“设置”或“核心设置”，记录当前的混合端口（Mixed Port）或 HTTP / SOCKS5 端口。常见默认端口参考：

- [Clash Verge Rev](/apps/clash-verge-rev/)：通常为 `7897`（早期 Clash 系列为 `7890`）。
- [v2rayN](/apps/v2rayn/)：通常为 `10808`（SOCKS）或 `10809`（HTTP），新版支持混合端口 `10808`。
- [Hiddify](/apps/hiddify/) / [FlClash](/apps/flclash/)：通常为 `12334` 或 `7890`，以软件设置页实际显示为准。

### 第二步：区分系统代理与 TUN 开关状态

检查客户端主界面或设置页：如果仅打开了“系统代理（System Proxy）”，而“虚拟网卡模式（TUN Mode）”处于关闭状态，那么终端和多数非浏览器软件走直连属于正常行为。

### 第三步：检查终端是否残留错误环境变量

- **Windows PowerShell**：运行 `Get-ChildItem Env: | Select-String -Pattern "proxy"`，查看是否存在指向错误端口的 `HTTP_PROXY`、`HTTPS_PROXY` 或 `ALL_PROXY`。
- **macOS / Linux**：运行 `env | grep -i proxy`，同时检查 `~/.gitconfig` 中是否残留了过期的 `[http]` 或 `[https]` 代理段落。

### 第四步：排查软件自身独立代理设置

打开无法联网的桌面软件（如 Telegram 的 `设置` → `高级` → `连接类型`，或 VS Code 的 `Settings` → 搜索 `http.proxy`），确认其没有被写死为一个已经停用的旧端口。

## 解决方法

根据你的使用习惯，推荐优先采用方案 A（全局省心）或方案 B（按需精准控制）。

### 方案 A：开启客户端 TUN（虚拟网卡）模式（推荐）

TUN 模式会在操作系统中创建一块虚拟网卡，在三层网络栈直接拦截所有 TCP/UDP 流量并交由代理内核按规则分流，从而让终端、桌面软件、游戏和 UWP 应用全部自动生效。

1. **Windows 操作**：
   - 在 [Clash Verge Rev](/apps/clash-verge-rev/) 中，先进入 `设置` → `服务模式`，点击安装系统服务（需要管理员 UAC 授权），服务显示运行中后，返回开启 `TUN 模式`。
   - 在 [v2rayN](/apps/v2rayn/) 中，以管理员身份运行程序，点击底部开关启用 `启用 Tun`，确保已选择 `sing-box` 或 `mihomo` 内核。
2. **macOS 操作**：
   - 在客户端设置中安装或授权辅助服务（Helper Service），输入管理员密码后即可开启 `TUN 模式`（部分客户端称为“增强模式”）。
3. **验证虚拟网卡**：开启后，Windows 在 `ipconfig` 中可看到 `Meta` / `sing-box` / `Wintun` 网卡，macOS 在 `ifconfig` 中可看到新建的 `utun` 接口。

### 方案 B：为终端与开发工具单独配置代理（无需管理员权限）

如果你不希望启用虚拟网卡（例如需要与公司 VPN 共存），可以仅在需要时为终端注入代理环境变量。以下示例以本地端口 `7897` 为例，请替换为你的实际端口：

- **Windows PowerShell（当前窗口临时生效）**：
  ```powershell
  $env:HTTP_PROXY="http://127.0.0.1:7897"
  $env:HTTPS_PROXY="http://127.0.0.1:7897"
  ```
- **Windows CMD（当前窗口临时生效）**：
  ```cmd
  set http_proxy=http://127.0.0.1:7897
  set https_proxy=http://127.0.0.1:7897
  ```
- **macOS / Linux（当前终端临时生效）**：
  ```bash
  export http_proxy="http://127.0.0.1:7897"
  export https_proxy="http://127.0.0.1:7897"
  export all_proxy="socks5://127.0.0.1:7897"
  ```
- **Git 单独配置（针对 GitHub 克隆/推送）**：
  ```bash
  git config --global http.https://github.com.proxy http://127.0.0.1:7897
  ```
  仅对 `github.com` 生效，避免影响国内 Gitee 或公司内网 Git 仓库。

### 方案 C：解决 Windows UWP 应用网络环回隔离

如果使用系统代理时仅 Microsoft Store 等 UWP 应用无法联网，可在 [Clash Verge Rev](/apps/clash-verge-rev/) 的 `设置` → `UWP 工具`（或 [v2rayN](/apps/v2rayn/) 的 `启用 UWP 代理` 工具）中勾选对应应用并保存，解除系统对 `127.0.0.1` 的环回访问限制。

### 方案 D：配置回退与清理

- 若不再需要终端代理，关闭当前命令行窗口即可自动清除临时变量；若写入了 `~/.zshrc`、`~/.bashrc` 或 Windows 系统环境变量，删除对应条目并重启终端即可回退。
- 取消 Git 代理配置命令：`git config --global --unset http.https://github.com.proxy`。
- 关闭 TUN 模式时，建议先在客户端界面手动拨回关闭开关，等待 2 秒让客户端自动恢复系统路由与 DNS 后再退出程序。

## 验证结果

1. **命令行 HTTP 验证**：在终端执行 `curl -I https://www.google.com`，若在 1-3 秒内返回 `HTTP/2 200` 或 `HTTP/1.1 200 OK`，说明终端流量已成功进入代理。
2. **Git 仓库验证**：执行 `git ls-remote https://github.com/torvalds/linux.git HEAD`，能够快速返回提交哈希即代表 Git 链路畅通。
3. **客户端连接日志验证**：打开代理客户端的“连接（Connections）”面板，搜索目标进程名（如 `git.exe`、`Telegram.exe`、`node`），确认其请求已被规则匹配并转发至目标节点。

## 仍未解决时的下一步

- 如果开启 TUN 模式后 **WSL2 或 Docker 容器** 依然无法联网，需检查客户端是否开启了“允许局域网连接（Allow LAN）”，并在 Windows 防火墙中放行虚拟交换机网段对代理端口的访问。
- 如果只有某一个软件（例如特定游戏或 SSH 22 端口）仍然连接失败，请检查代理规则中是否误将该软件进程或目标 IP 设为直连（DIRECT），或节点本身是否屏蔽了 22 端口与 UDP 转发。更多多设备与桌面网络问题，可查阅 [Windows 专区](/windows/)、[macOS 专区](/macos/) 或 [客户端退出后无法联网恢复指南](/fix/after-exit/)。
