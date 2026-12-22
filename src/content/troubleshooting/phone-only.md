---
title: "手机正常但电脑无法联网怎么办？多设备排查与恢复指南｜翻墙应用指南"
h1: "手机正常但电脑无法联网怎么办？逐步排查清单"
description: "同一Wi-Fi或同一订阅下手机可以正常上网，电脑却无法联网或代理失效？本文提供从系统代理、TUN虚拟网卡、时间同步到DNS与防火墙的完整逐步排查清单，并附网络重置回退方案。"
category: "多设备故障"
summaryAnswer: "手机正常而电脑断网，90%以上源于电脑端残留了失效的系统代理端口、TUN虚拟网卡路由冲突、系统时间偏差超过90秒，或客户端内核被杀毒软件拦截。优先关闭系统代理验证直连，再依次排查内核进程、时间与DNS配置。"
updatedAt: "2026-12-22"
sources:
  - "Microsoft Learn: Windows 代理服务器设置与 WinINET / WinHTTP 机制文档"
  - "Apple Support: macOS 网络设置与代理配置指南"
  - "Mihomo / sing-box 官方文档：TUN 模式与系统路由表说明"
relatedLinks:
  - label: "客户端退出后电脑无法联网怎么恢复？"
    href: "/fix/after-exit/"
  - label: "浏览器正常但桌面软件或终端无法联网排查"
    href: "/fix/browser-only/"
  - label: "Windows 客户端选型与配置专区"
    href: "/windows/"
  - label: "macOS 代理应用与系统代理指南"
    href: "/macos/"
faqs:
  - q: "为什么手机用同一个节点没问题，电脑却连不上？"
    a: "手机端采用系统级 VPN 托管接口（NEPacketTunnelProvider 或 VpnService），退出即自动清理路由；而电脑端涉及注册表系统代理、虚拟网卡路由、防火墙和本地端口占用，任何一项残留都会导致断网。"
  - q: "电脑能打开国内网站但打不开海外网站，也属于这类故障吗？"
    a: "属于。这通常意味着电脑基础链路正常，但代理内核未成功启动、系统时间误差过大导致 TLS/VMess 鉴权失败，或本地规则分流把目标域名错误归类。"
  - q: "重置电脑网络配置会删除已保存的 Wi-Fi 密码或代理订阅吗？"
    a: "使用 netsh winsock reset 不会删除代理客户端里的订阅配置文件，但 Windows 设置中的“网络重置”会清除已保存的 Wi-Fi 密码并重装网卡驱动，操作前建议先记录关键网络参数。"
---

## 现象

在同一局域网环境下，手机开启代理客户端后可以正常访问国内外网页、收发消息与加载视频，但切换到 Windows 或 macOS 电脑后却出现以下典型表现之一：

- 浏览器打开任意网页均提示 `ERR_PROXY_CONNECTION_FAILED`、`ERR_CONNECTION_TIMED_OUT` 或 `DNS_PROBE_FINISHED_NXDOMAIN`。
- 电脑能够正常打开国内常用网站，但所有需要走代理的海外站点全部超时，客户端日志持续报握手失败或 `EOF`。
- 客户端界面显示“已连接”，系统托盘图标正常，但延迟测试全部为超时（Timeout）或 `-1`。
- 关闭代理客户端后，电脑依然无法恢复直连上网，甚至连路由器管理页都无法打开。

这类“手机正常、电脑异常”的对比现象非常有价值：它已经帮你排除了宽带线路彻底中断以及订阅服务商全线宕机的可能性，问题大概率集中在电脑本机网络栈、客户端运行环境或协议同步状态上。

## 影响范围

- **操作系统**：Windows 10 / Windows 11、macOS（Intel 与 Apple Silicon）、桌面版 Linux。
- **常见客户端**：[Clash Verge Rev](/apps/clash-verge-rev/)、[v2rayN](/apps/v2rayn/)、[FlClash](/apps/flclash/)、[Hiddify](/apps/hiddify/)、[Karing](/apps/karing/) 等依赖本地端口或 TUN 虚拟网卡的桌面端工具。
- **波及应用**：所有依赖系统代理的浏览器（Chrome、Edge、Safari），以及开启 TUN 模式后的全部桌面软件、游戏启动器与命令行工具。

## 可能原因

1. **系统代理残留或端口错配**：电脑上次非正常关机、客户端崩溃或切换不同代理软件后，系统仍指向旧端口（例如 `127.0.0.1:7890` 或 `127.0.0.1:10808`），而当前并没有程序在该端口监听。
2. **TUN 虚拟网卡与默认路由冲突**：同时安装过多款代理工具或企业 VPN（如 Cisco AnyConnect、WireGuard、Tailscale），导致路由表中存在多条高优先级 `0.0.0.0/0` 规则，数据包被送入黑洞网卡。
3. **系统时间偏差过大**：VMess、VLESS（配合 TLS/Reality）与 Trojan 等现代协议对本地系统时间高度敏感，Windows 双系统切换或主板电池老化常导致时间误差超过 90 秒，直接触发服务端拒绝握手。
4. **安全软件拦截核心进程**：Windows Defender 或第三方杀毒软件将 `mihomo.exe`、`xray.exe`、`sing-box.exe` 隔离或限制其访问公用网络，导致图形界面还在运行但内核早已退出。
5. **本地 DNS 缓存污染或 Fake-IP 残留**：客户端异常退出后，网卡 DNS 仍停留在 `198.18.0.2` 等虚拟 DNS 地址，导致所有域名无法解析。
6. **订阅同步滞后或设备数超限**：手机端已刷新最新节点配置，电脑端仍在使用过期配置；或当前套餐同时在线设备数已达上限，新接入的电脑被服务端拒绝。

## 逐步检查

建议严格按照“先验证直连、再排查代理”的顺序执行，每完成一步即测试一次网页访问，避免同时改动多项配置造成干扰。

### 第一步：关闭客户端并检查系统代理状态

先彻底退出电脑上正在运行的代理软件（注意右键托盘图标选择“退出”，而非仅点击窗口关闭按钮）。

- **Windows 路径**：打开 `设置` → `网络和 Internet` → `代理`，确认“自动检测设置”可保持开启，“使用设置脚本”与“使用代理服务器”均处于**关闭**状态。也可按 `Win + R` 输入 `regedit`，检查注册表路径 `HKCU\Software\Microsoft\Windows\CurrentVersion\Internet Settings` 下的 `ProxyEnable` 是否为 `0`。
- **macOS 路径**：打开 `系统设置` → `网络` → 选择当前连接的 Wi-Fi 或以太网 → `详细信息` → `代理`，确认网页代理（HTTP）、安全网页代理（HTTPS）与 SOCKS 代理全部关闭；或在终端执行 `scutil --proxy` 查看 `HTTPEnable`、`HTTPSEnable`、`SOCKSEnable` 是否均为 `0`。

关闭代理后尝试访问一个国内门户网站。如果此时国内网页能正常打开，说明电脑底层网络完好，问题出在代理客户端本身；如果依然无法打开，请先排查 DNS 与虚拟网卡残留。

### 第二步：核对网卡 DNS 与虚拟网卡路由

- **Windows 检查**：打开 `控制面板` → `网络和共享中心` → `更改适配器设置`，查看是否存在名为 `Meta`、`Clash`、`sing-box`、`Wintun` 等残留虚拟网卡。右键当前主网卡（WLAN 或以太网）→ `属性` → `Internet 协议版本 4 (TCP/IPv4)`，确认 IP 与 DNS 均为“自动获得”，避免残留 `127.0.0.1` 或 `198.18.0.2`。
- **macOS 检查**：在终端运行 `networksetup -getdnsservers Wi-Fi`（有线网络替换为对应服务名），若看到 `198.18.0.2` 或 `127.0.0.1`，说明 Fake-IP DNS 未还原。

### 第三步：校准电脑系统时间

- **Windows**：打开 `设置` → `时间和语言` → `日期和时间`，开启“自动设置时间”并点击“立即同步”。注意核对时区是否正确（例如 UTC+08:00）。
- **macOS**：打开 `系统设置` → `通用` → `日期与时间`，开启“自动设定时间和日期”，或在终端执行 `sudo sntp -sS time.apple.com` 强制同步。

### 第四步：确认内核进程与防火墙放行状态

重新启动代理客户端后，打开任务管理器（Windows）或活动监视器（macOS），确认核心进程（如 `mihomo`、`xray`、`sing-box`、`clash-verge-service`）确实处于运行状态且未被杀毒软件隔离。在 Windows 中可前往 `Windows 安全中心` → `病毒和威胁防护` → `保护历史记录`，检查最近是否误删了内核可执行文件。

### 第五步：对比手机与电脑的订阅更新时间

在电脑客户端中手动点击“更新订阅”，核对节点数量、端口以及协议版本是否与手机端一致。如果电脑端直接拉取订阅失败，可先检查系统代理是否仍占用了下载通道，或尝试用手机开启个人热点供电脑短暂更新配置。

## 解决方法

针对上述检查定位到的不同原因，可对应采取以下修复措施：

### 方案 A：清除残留代理并重置 DNS 缓存

- **Windows（管理员 PowerShell / 命令提示符）**：
  ```powershell
  netsh winhttp reset proxy
  ipconfig /flushdns
  ```
  如果仍存在网卡路由紊乱，可执行：
  ```powershell
  netsh winsock reset
  netsh int ip reset
  ```
  执行后需重启电脑使网络协议栈生效。
- **macOS（终端）**：
  ```bash
  networksetup -setwebproxystate "Wi-Fi" off
  networksetup -setsecurewebproxystate "Wi-Fi" off
  networksetup -setsocksfirewallproxystate "Wi-Fi" off
  networksetup -setdnsservers "Wi-Fi" empty
  sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder
  ```

### 方案 B：恢复被拦截的内核并添加排除项

在 `Windows 安全中心` → `病毒和威胁防护` → `管理设置` → `排除项` 中，将代理客户端安装目录（如 `C:\Program Files\Clash Verge\` 或绿色版 `v2rayN` 文件夹）加入白名单，然后重新解压或修复安装客户端，确保核心二进制文件完整。

### 方案 C：解决多款 VPN/TUN 冲突

同一时间只保留一个代理工具接管系统网络。若电脑同时装有公司 VPN 或其他代理客户端，请先在客户端设置中关闭“TUN 模式 / 虚拟网卡模式”，仅使用“系统代理”测试连通性；确认恢复后再按需启用单一工具的 TUN 服务。

### 方案 D：恢复与回退说明

在修改注册表、网卡 DNS 或执行 `netsh` 重置前，建议先记录公司内网或校园网原先的静态 IP、固定 DNS 及 PAC 脚本地址。若重置网络后发现原本依赖特定内部 DNS 的办公系统无法解析，只需在网卡 IPv4 属性或 `networksetup -setdnsservers` 中重新填回原 DNS 地址即可完整回退，不会影响客户端本地配置文件。

## 验证结果

完成修复后，按以下三步确认电脑网络已彻底恢复正常：

1. **直连验证**：关闭客户端代理开关，打开任意国内常用网站，确认页面秒开且延迟稳定。
2. **代理链路验证**：重新开启客户端系统代理，在浏览器中访问常用海外测试页，同时在客户端“连接”或“日志”面板中观察是否有实时流量与 `200 OK` 握手记录。
3. **DNS 与协议验证**：在终端执行 `nslookup github.com` 或 `curl -I https://www.google.com`（开启 TUN 或配置终端代理后），确认域名解析正常且无证书或时间校验报错。

## 仍未解决时的下一步

如果完成上述所有步骤后，电脑依然无法联网而手机保持正常，建议按以下方向继续缩小范围：

- 将电脑改连手机个人热点进行交叉测试：若连热点后立刻恢复正常，说明问题出在路由器对电脑 MAC 地址的限速、IPv6 分配异常或局域网防火墙策略。
- 尝试更换一个支持当前订阅协议的桌面客户端（例如从旧版客户端切换至 [Clash Verge Rev](/apps/clash-verge-rev/) 或 [FlClash](/apps/flclash/)），排除内核过旧不支持 Reality、Hysteria2 等新协议的情况，可参考 [客户端退出后无法联网恢复指南](/fix/after-exit/) 与 [桌面软件或终端无法联网排查](/fix/browser-only/) 进一步定位。
