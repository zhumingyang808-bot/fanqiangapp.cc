---
title: "电脑重装或手机恢复出厂设置前必做备份清单｜翻墙应用指南"
h1: "电脑重装或手机恢复出厂设置前必做备份清单"
description: "重装 Windows/macOS 或手机恢复出厂设置、送修前必看：涵盖订阅链接、自建节点、分流规则、外区账号与离线安装包的完整备份核对清单。"
category: "备份规范"
summaryAnswer: "重装系统或恢复出厂设置前，真正必须备份的并不是体积庞大的软件本体或缓存，而是五大核心资产：纯文本订阅链接与服务商后台信息、自定义分流规则/覆写脚本、海外 Apple ID 归属记录、对应平台最新官方离线安装包，以及开发工具与系统网络的特殊配置。"
updatedAt: "2026-12-22"
sources:
  - "Microsoft Learn: Windows 重装前用户数据目录（%APPDATA%）迁移规范"
  - "Apple Support: 抹掉或送修 iPhone/Mac 前的备份核查清单"
  - "Android Developers: 应用备份边界与外部存储导出说明"
relatedLinks:
  - label: "更换Windows电脑或重装系统：客户端配置迁移指南"
    href: "/move/new-pc/"
  - label: "Intel Mac迁移至Apple芯片Mac：代理软件重建与配置导入"
    href: "/move/new-mac/"
  - label: "iPhone换机找不到已购应用与配置恢复方法"
    href: "/move/iphone-to-iphone/"
  - label: "旧手机丢失或损坏无法开机：订阅与应用资料恢复清单"
    href: "/move/old-phone-unavailable/"
faqs:
  - q: "把代理订阅链接直接存到普通网盘或微信收藏里安全吗？"
    a: "存在一定泄露风险。代理订阅 URL 通常包含你的专属 Token（鉴权令牌），任何人拿到链接都能直接刷光你的套餐流量。建议优先存放在开启主密码保护的密码管理器（如 Bitwarden、1Password、KeePass）或带强密码的加密压缩包（7z/zip）中。"
  - q: "为什么重装系统前一定要顺手存一份客户端离线安装包？"
    a: "因为系统重装或手机重置完成后，设备处于无代理的裸连状态，直接访问 GitHub 下载客户端安装包或打开服务商官网往往非常困难。U 盘或云盘里留一份离线包，能让你开机 1 分钟内直接装好软件导入订阅，彻底打破死循环。"
  - q: "清理旧设备准备二手出售或送修时，除了卸载客户端还需要注意什么？"
    a: "电脑端卸载前务必先关闭系统代理与 TUN 开关并手动删除 %APPDATA% 或 ~/Library/Application Support/ 下的残留配置目录；手机端送修若不抹机，建议先临时删除客户端或退出敏感配置，出售则务必执行完整的恢复出厂设置。"
---

## 为什么每次重装系统或重置手机，最容易丢的就是代理配置？

许多用户在重装 Windows、抹盘重装 macOS，或给手机恢复出厂设置、送售后换主板前，都会把照片、微信记录和办公文档备份得滴水不漏，却唯独漏掉了代理软件与网络资料。结果新系统开机后，连客户端下载页面都打不开，服务商网址也想不起来，甚至连以前花钱买的小火箭是哪个 Apple ID 下的都记不清。

下面这份 **跨平台通用备份核对清单**，按“核心必留 → 平台专项 → 离线应急 → 脱敏收尾”四个模块整理，每次动刀前花 5 分钟逐项打勾，即可保证 100% 无损重建。

---

## 一、全平台必做：五大核心数字资产清单（优先级最高）

无论你使用的是 Windows、macOS、iPhone 还是 Android，以下 5 项是真正不可再生的核心资料，建议统一录入加密密码管理器（如 Bitwarden / 1Password / KeePass）或加密压缩包：

- [ ] **1. 服务商官网地址、备用发布页与登录凭据**：记录主域名、免翻墙备用导航页、注册邮箱、登录密码及二步验证（2FA）恢复码。
- [ ] **2. 全部订阅链接（纯文本 URL）**：不要只依赖客户端专属的二进制备份包，务必把所有在用订阅链接按纯文本复制保存一份，跨平台、换客户端时通用。
- [ ] **3. 手工自建节点与服务器凭据**：导出所有未纳入订阅的自建节点分享链接（`vless://`、`trojan://`、`ss://`、`hy2://` 等），以及对应云服务器的 IP、SSH 密钥/密码和面板登录信息。
- [ ] **4. 自定义分流规则、覆写脚本与代理组偏好**：
  - Clash / Mihomo 系列的自定义 Override 脚本、规则覆写文件、自定义 `rules` 片段。
  - [Shadowrocket](/apps/shadowrocket/)、[Stash](/apps/stash/)、[Surge](/apps/surge/) 的自定义 `.conf` / `.yaml` 规则模块与去广告/重写脚本。
  - 特殊直连白名单（例如公司内网网段、校园网域名、NAS 局域网段）。
- [ ] **5. 离线安装包（防“先有鸡还是先有蛋”死循环）**：
  趁当前设备还能顺畅联网，提前从官方 GitHub Releases 下载一份最新稳定版离线安装包存入 U 盘、移动硬盘或可直连的私人网盘：
  - Windows：`x64`（或 `arm64`）安装版 `.exe` 或绿色便携版 `.zip`（如 [Clash Verge Rev](/apps/clash-verge-rev/)、[v2rayN](/apps/v2rayn/)、`SelfContained` 独立包）。
  - macOS：对应芯片的 `aarch64`（Apple Silicon）或 `x64`（Intel）`.dmg` 安装包。
  - Android：对应架构的 `arm64-v8a.apk` 或 `universal.apk`（如 [v2rayNG](/apps/v2rayng/)、[FlClash](/apps/flclash/)、[Hiddify](/apps/hiddify/)）。

---

## 二、桌面端专项备份清单（Windows / macOS）

### Windows 电脑重装前核对

- [ ] **导出客户端配置目录**（跳过 `logs/` 日志与 `EBWebView` 缓存）：
  - [Clash Verge Rev](/apps/clash-verge-rev/)：应用内“备份与恢复 → 导出本地备份”，或备份 `%APPDATA%\io.github.clash-verge-rev.clash-verge-rev\profiles\` 及核心 `.yaml` 文件。
  - [v2rayN](/apps/v2rayn/)：备份程序目录下的整个 `guiConfigs\` 文件夹。
  - [FlClash](/apps/flclash/) / [Hiddify](/apps/hiddify/)：使用内置导出功能或备份 `%APPDATA%` 下对应配置目录。
- [ ] **记录开发工具与浏览器代理配置**：
  - 备份 `C:\Users\<用户名>\.gitconfig`、`.ssh\config`、`C:\Windows\System32\drivers\etc\hosts`。
  - 导出 Chrome / Edge 代理扩展（如 SwitchyOmega / ZeroOmega）的 `.bak` 配置文件。
  - 记录你习惯使用的本地固定端口（例如 `7897` 或 `10808`）以及终端环境变量脚本。
- [ ] **提前备好离线运行库（可选但省心）**：如使用非独立版 v2rayN，提前存一份 `.NET 8 Desktop Runtime` 离线安装包。

### macOS 电脑抹盘重装前核对

- [ ] **备份配置目录**：前往 `~/Library/Application Support/` 复制对应客户端的配置文件夹（过滤掉日志和大缓存）；使用 [Surge](/apps/surge/) / [Stash](/apps/stash/) 时，确认已开启并完成最新一次 **iCloud Drive 同步**。
- [ ] **备份终端与网络配置**：保存 `~/.zshrc`、`~/.gitconfig`、`~/.ssh/config` 及 `/etc/hosts` 自定义条目。
- [ ] **记录内网特殊网络参数**：若公司或学校使用固定静态 IP、内网 DNS 或 PAC 自动脚本，提前截图留存，避免重装或重置网络后无法访问办公内网。

---

## 三、移动端专项备份清单（iPhone / Android）

### iPhone / iPad 恢复出厂设置前核对

- [ ] **核实海外 Apple ID 完整信息**：逐一确认每款付费应用（[Shadowrocket](/apps/shadowrocket/)、[Stash](/apps/stash/)、[Surge](/apps/surge/) 等）对应的海外 Apple ID 邮箱、密码，以及绑定用于接收双重认证验证码的手机号是否可用。
- [ ] **检查内购与独立许可证**：若使用独立邮箱授权（如 Surge License），确认授权邮箱可正常收信。
- [ ] **应用内主动导出配置**：开启 iCloud 同步并将自定义 `.conf` / `.yaml` 文件手动另存一份到 **iCloud 云盘（文件 App）**，不要只依赖单机本地存储。
- [ ] **截图记录常用设置**：如“按需连接（On Demand）”条件、自定义 DNS、跳过代理的局域网 IP 段。

### Android 手机恢复出厂设置前核对

- [ ] **应用内手动导出备份包**：Android 厂商云备份通常不会完整同步代理客户端私有数据，必须在 [v2rayNG](/apps/v2rayng/)、[FlClash](/apps/flclash/)、[NekoBox](/apps/nekobox/) 等客户端内部点击“备份配置”，并将生成的备份文件转移出手机内部存储（复制到电脑、U 盘或加密网盘）。
- [ ] **记录分应用代理（绕过）名单**：截图记录你勾选绕过代理的高流量国内 App 与银行类 App 列表，重置后可对照快速复原。
- [ ] **确认渠道一致性**：记录你平时是从 GitHub Releases、Google Play 还是 F-Droid 安装的客户端，重置后继续保持同一官方渠道，避免日后更新遭遇签名冲突。

---

## 四、操作前后的安全与回退注意事项

1. **校验备份文件可读性（最容易忽略）**：把备份拷贝到 U 盘或云盘后，**务必在目标存储介质上实际打开检查一次**，确认订阅文本不是乱码、压缩包能正常解压、离线 APK/EXE 体积完整（通常 15MB–80MB，不是几 KB 的损坏文件）。
2. **重装或送修前的网络还原与脱敏**：
   - 电脑在保留系统仅送修或交接他人前，先在客户端关闭“系统代理”与“TUN 模式”并正常退出（防止对方开机断网），再彻底删除配置目录中的订阅文件。
   - 若设备准备二手转售，在完成全部备份核验后执行完整的系统抹盘或恢复出厂设置，并在必要时于服务商后台 **重置一次订阅链接**，确保旧设备彻底失去访问权限。
3. **建立“WebDAV + 密码管理器”自动化习惯**：支持 WebDAV 备份的客户端（如 [Clash Verge Rev](/apps/clash-verge-rev/)、[FlClash](/apps/flclash/)）可绑定个人加密云盘，以后每次换机、重装甚至突发故障，都能一键拉回完整配置。

按你的具体换机路径，可继续查看对应实战教程：[Windows 换机重装迁移](/move/new-pc/)、[Intel 迁至 Apple 芯片 Mac](/move/new-mac/)、[iPhone 换机恢复](/move/iphone-to-iphone/) 或 [Android 换新机迁移](/move/android-to-android/)。
