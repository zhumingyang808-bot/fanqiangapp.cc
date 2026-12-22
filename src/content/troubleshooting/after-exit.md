---
title: "客户端退出后电脑无法联网怎么恢复？系统代理与DNS修复指南｜翻墙应用指南"
h1: "客户端退出后电脑无法联网怎么恢复？"
description: "关闭或退出代理客户端后，电脑连国内网站都打不开并提示代理连接失败？本文提供 Windows 与 macOS 清除残留系统代理、还原 Fake-IP DNS 与重置虚拟网卡路由的完整恢复步骤。"
category: "桌面故障"
summaryAnswer: "客户端异常退出、强制结束进程或直接关机后，系统代理开关与虚拟网卡 DNS 来不及自动还原，导致所有请求继续发往已关闭的本地端口。只需手动关闭系统代理、将网卡 DNS 恢复为自动获取并刷新 DNS 缓存，通常 2 分钟内即可恢复上网。"
updatedAt: "2026-12-22"
sources:
  - "Microsoft Learn: Windows Internet Settings 注册表项与代理配置说明"
  - "Apple Support: 使用 networksetup 管理 macOS 网络服务与代理"
  - "Clash Verge Rev / v2rayN 官方常见问题：异常退出断网恢复"
relatedLinks:
  - label: "手机正常但电脑无法联网怎么办？"
    href: "/fix/phone-only/"
  - label: "电脑客户端升级后启动失败或闪退怎么处理？"
    href: "/fix/desktop-update/"
  - label: "浏览器正常但桌面软件或终端无法联网排查"
    href: "/fix/browser-only/"
  - label: "Windows 客户端选型与配置专区"
    href: "/windows/"
faqs:
  - q: "为什么每次直接点“关机”或者强制结束任务后，下次开机就上不了网？"
    a: "代理软件开启系统代理或 TUN 模式时修改了系统设置，正常情况下会在软件退出时执行清理动作。如果被任务管理器强杀、崩溃或 Windows 强制关机中断，清理逻辑没有执行，就会留下失效的代理地址。"
  - q: "重新打开代理客户端就能上网，一关掉就断网，这是正常的吗？"
    a: "不正常，这正是典型的“系统代理被锁死”现象。客户端打开时本地端口重新恢复监听，所以能上网；关掉后端口消失但系统设置仍指向该端口，需要彻底清理一次系统代理和注册表。"
  - q: "清理代理设置会影响客户端里保存的节点和订阅吗？"
    a: "不会。系统代理与网卡 DNS 属于操作系统网络设置，与代理客户端保存在用户目录下的配置文件完全独立。"
---

## 现象

当你关闭、卸载或强制退出桌面代理客户端（如 [Clash Verge Rev](/apps/clash-verge-rev/)、[v2rayN](/apps/v2rayn/)、[FlClash](/apps/flclash/)、[Hiddify](/apps/hiddify/)）后，电脑立刻失去全部网络连接，典型表现包括：

- 浏览器访问任何国内网站均报错 `ERR_PROXY_CONNECTION_FAILED`、`代理服务器拒绝连接` 或 `无法连接到代理服务器`。
- 浏览器不报代理错误，但一直卡在“正在解析主机”，最终提示 `DNS_PROBE_FINISHED_BAD_CONFIG` 或 `DNS_PROBE_FINISHED_NO_INTERNET`。
- 微信、QQ 等软件仍能收发文字消息，但浏览器打不开网页，且点击图片无法加载。
- 只要重新启动代理客户端，网络立刻恢复；一旦退出客户端，电脑再次彻底断网。

## 影响范围

- **操作系统**：Windows 10 / Windows 11、macOS（Ventura / Sonoma / Sequoia 及更早版本）。
- **高频触发场景**：任务管理器强制结束进程、客户端升级失败闪退、开启系统代理或 TUN 模式状态下直接重启/关机、在未关闭开关的情况下直接卸载软件。

## 可能原因

1. **系统 HTTP/SOCKS 代理开关残留**：操作系统仍将所有浏览器流量导向 `127.0.0.1:7890`、`127.0.0.1:7897` 或 `127.0.0.1:10808`，而代理程序已退出，本地端口无人监听。
2. **注册表或 PAC 自动配置脚本残留**：部分客户端或浏览器扩展（如 SwitchyOmega）写入了 `AutoConfigURL` 或强制代理策略，即使在系统设置界面关闭开关，重启浏览器后又会被覆盖。
3. **Fake-IP 虚拟 DNS 未还原**：客户端启用 TUN 模式或 DNS 接管后，会将主网卡的 DNS 服务器临时改写为 `198.18.0.2`、`127.0.0.1` 或 `198.18.0.1`。非正常退出时该地址未恢复为“自动获取”，导致所有域名解析失败。
4. **虚拟网卡默认路由或系统服务残留**：安装过服务模式（Service Mode）的客户端在崩溃后，后台残留的虚拟网卡或服务仍占用了默认路由表项。

## 逐步检查

### 第一步：快速区分是“代理残留”还是“DNS 残留”

打开系统终端（Windows 按 `Win + X` 选终端，macOS 打开“终端”），执行一次基于纯 IP 的测试或域名解析测试：

- 若浏览器明确提示 `ERR_PROXY_CONNECTION_FAILED`，直接定位为**系统代理或浏览器插件残留**。
- 若浏览器提示 `DNS_PROBE_FINISHED_*`，或在终端执行 `nslookup www.baidu.com` 看到服务器地址为 `198.18.0.2` 或 `127.0.0.1`，则定位为 **DNS 残留**。

### 第二步：检查浏览器是否安装了代理插件

如果你在 Chrome 或 Edge 中安装过 Proxy SwitchyOmega、ZeroOmega 等扩展，点击浏览器右上角插件图标，确认其已切换为“直接连接”或“系统代理”，避免插件在后台持续接管浏览器流量。

### 第三步：检查系统代理设置是否自动反弹

在系统设置中手动关闭代理后，关闭设置窗口再重新打开。如果发现“使用代理服务器”开关自己又变回开启状态，说明后台仍有残留的代理内核进程或开机自启服务在反复写入代理配置。

## 解决方法

请按照对应操作系统逐步执行。以下操作均提供可逆方案，不会破坏个人文件。

### Windows 系统恢复步骤

#### 1. 关闭图形界面系统代理

打开 `设置` → `网络和 Internet` → `代理`：
- 将 **使用设置脚本** 关闭。
- 将 **使用代理服务器** 点击“设置”并关闭，点击保存。

#### 2. 清理注册表与 WinHTTP 残留（关键）

以管理员身份打开 PowerShell，依次执行以下命令，一次性清除当前用户的 WinINET 代理键值、自动脚本地址以及 WinHTTP 代理：

```powershell
$regPath = "HKCU:\Software\Microsoft\Windows\CurrentVersion\Internet Settings"
Set-ItemProperty -Path $regPath -Name ProxyEnable -Value 0
Remove-ItemProperty -Path $regPath -Name ProxyServer -ErrorAction SilentlyContinue
Remove-ItemProperty -Path $regPath -Name AutoConfigURL -ErrorAction SilentlyContinue
netsh winhttp reset proxy
```

#### 3. 还原网卡 DNS 并刷新缓存

打开 `控制面板` → `网络和共享中心` → `更改适配器设置`：
- 右键当前正在使用的网卡（如 `WLAN` 或 `以太网`）→ `属性`。
- 双击 `Internet 协议版本 4 (TCP/IPv4)`，将 DNS 服务器选为 **自动获得 DNS 服务器地址**（若你原先手动使用公共 DNS，可改为 `223.5.5.5` 与 `119.29.29.29`）。
- 同理检查 `Internet 协议版本 6 (TCP/IPv6)`，确认 DNS 为自动获取。
- 回到管理员 PowerShell 刷新缓存：
  ```powershell
  ipconfig /flushdns
  ```

#### 4. 清理残留的虚拟网卡服务（仅在曾开启 TUN 时执行）

如果之前开启过 TUN 模式，检查 `设备管理器` → `网络适配器` 中是否残留 `Wintun`、`Meta`、`sing-box` 网卡且客户端已卸载；可在管理员 PowerShell 中运行 `Get-Service | Where-Object {$_.Name -match "clash|verge|mihomo|sing"}` 检查是否有残留服务，若软件已卸载可先停止该服务。

### macOS 系统恢复步骤

#### 1. 通过系统设置关闭代理与还原 DNS

- 打开 `系统设置` → `网络` → 选择当前连接的 `Wi-Fi`（或有线网络）→ `详细信息`。
- 在 **代理** 标签页中，关闭所有已启用的代理选项（包括自动代理配置、HTTP、HTTPS、SOCKS）。
- 在 **DNS** 标签页中，选中并删除列表中的 `198.18.0.2`、`127.0.0.1` 等本地虚拟地址（删除完后系统会自动恢复路由器分配的灰色默认 DNS）。

#### 2. 通过终端一键清理（高效推荐）

如果使用 Wi-Fi 联网，打开“终端”依次执行（若使用有线网卡，先运行 `networksetup -listallnetworkservices` 查看准确名称再替换 `"Wi-Fi"`）：

```bash
networksetup -setautoproxystate "Wi-Fi" off
networksetup -setwebproxystate "Wi-Fi" off
networksetup -setsecurewebproxystate "Wi-Fi" off
networksetup -setsocksfirewallproxystate "Wi-Fi" off
networksetup -setdnsservers "Wi-Fi" empty
sudo dscacheutil -flushcache
sudo killall -HUP mDNSResponder
```

### 恢复与回退说明

如果你所在的是公司内网或校园网，平时依赖管理员下发的固定 PAC 脚本或内部 DNS 解析内网域名，在执行上述清理前请先截图记录原 PAC 地址与 DNS IP。清理验证公网恢复后，若需重新访问内网系统，只需按原路径填回对应的 PAC 或内网 DNS 即可完整回退。

## 验证结果

1. **查看系统代理状态**：
   - Windows 运行 `Get-ItemProperty "HKCU:\Software\Microsoft\Windows\CurrentVersion\Internet Settings" | Select-Object ProxyEnable, ProxyServer, AutoConfigURL`，确认 `ProxyEnable` 为 `0` 且后两项为空。
   - macOS 运行 `scutil --proxy`，确认各协议的 `Enable` 字段均为 `0`。
2. **测试域名解析与网页访问**：在终端执行 `nslookup www.baidu.com`，确认返回的 DNS 服务器为路由器网关或常规公共 DNS；随后打开浏览器测试国内常见网站，确认加载流畅无代理报错。

## 仍未解决时的下一步

- 如果按照以上步骤清理后，重启电脑依然出现断网，请检查是否安装了其他未彻底卸载的加速工具、抓包软件（如 Fiddler、Charles、Proxifier）或杀毒软件网络防护模块。
- 日常养成“先在客户端内关闭系统代理与 TUN 开关，再右键托盘正常退出软件”的习惯，可从根源避免此类问题。若同时遇到升级后软件打不开，请继续查看 [电脑客户端升级后启动失败或闪退处理指南](/fix/desktop-update/) 或 [Windows 专区](/windows/)、[macOS 专区](/macos/)。
