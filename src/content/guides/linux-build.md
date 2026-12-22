---
title: "Linux发行版与软件包格式选择（DEB、RPM与AppImage）｜翻墙应用指南"
h1: "Linux发行版与软件包格式选择（DEB、RPM与AppImage）"
description: "梳理Ubuntu、Debian、Fedora、Arch等Linux发行版对应DEB、RPM、AppImage及AUR软件包的选型方法，附系统架构查看命令、桌面运行权限与TUN模式配置要点。"
category: "电脑安装教程"
summaryAnswer: "Ubuntu与Debian系优先选DEB包，Fedora与openSUSE选RPM包，跨发行版免安装或避开依赖冲突选AppImage，Arch系可用AUR。下载前务必先用uname -m核对x86_64或aarch64架构。"
updatedAt: "2026-12-22"
sources:
  - "AppImage 官方运行文档（FUSE 依赖说明）"
  - "Clash Verge Rev Linux 打包与权限说明"
  - "sing-box 官方 Linux 安装文档"
relatedLinks:
  - label: "Linux 客户端与核心总览"
    href: "/linux/"
  - label: "Mihomo 命令行核心介绍"
    href: "/apps/mihomo/"
  - label: "sing-box 应用与核心档案"
    href: "/apps/sing-box/"
  - label: "Clash Verge Rev 应用档案"
    href: "/apps/clash-verge-rev/"
faqs:
  - q: "Ubuntu 22.04 或 24.04 双击 AppImage 没反应怎么办？"
    a: "Ubuntu 22.04 起默认移除了旧版 libfuse2，而多数 AppImage 依赖它挂载运行。先给文件赋予执行权限（chmod +x），再通过终端执行 sudo apt install libfuse2t64（Ubuntu 24.04）或 sudo apt install libfuse2（Ubuntu 22.04）即可解决。"
  - q: "安装 DEB 包时应该用 dpkg -i 还是 apt install？"
    a: "更推荐使用 sudo apt install ./软件名.deb（注意前面的 ./）。相比 dpkg -i，apt 会自动补齐缺少的底层依赖库（如 WebKitGTK 或托盘库），减少安装中断的概率。"
  - q: "Linux 下只有命令行没有图形桌面（例如 VPS 或无头服务器）怎么选？"
    a: "无桌面环境不要下载 DEB/AppImage 图形客户端，应直接下载 Mihomo 或 sing-box 的原生命令行二进制包，配合 systemd 托管服务并配置本地代理端口。"
  - q: "为什么装好桌面客户端后，系统托盘看不到图标？"
    a: "在 GNOME 桌面（如新版 Ubuntu）上，默认隐藏第三方应用托盘图标。需要安装并启用 AppIndicator 扩展（gnome-shell-extension-appindicator），才能在顶栏正常显示客户端状态与快捷菜单。"
---

相比 Windows 和 macOS，Linux 世界的软件分发格式要丰富得多。打开一个开源代理客户端的 Linux 发布页，常见 `.deb`、`.rpm`、`.AppImage`、`.tar.gz` 甚至 Flatpak 等多种格式。选对了格式，一条命令就能装好且自动接入系统菜单；选错了格式，不是依赖报错就是双击毫无反应。

## 一、下载前必做的两步环境确认

在挑安装包格式之前，打开终端执行两条命令，同时确认 **发行版家族** 和 **CPU 架构**：

```bash
cat /etc/os-release | grep -E "^(NAME|ID|ID_LIKE)="
uname -m
```

- **看架构（`uname -m` 输出）**：
  - `x86_64`：标准 64 位 PC / 笔记本，对应下载文件名里的 `amd64` 或 `x86_64`。
  - `aarch64`：树莓派（64 位系统）、ARM 开发板或 ARM 笔记本，对应下载 `arm64` 或 `aarch64`。
- **看发行版家族（`ID` / `ID_LIKE` 输出）**：决定你该拿 DEB、RPM 还是其他格式。

## 二、主流 Linux 发行版与软件包格式对照表

| 发行版系列 | 常见代表系统 | 首选格式 | 备选格式 | 典型安装命令 |
| :--- | :--- | :--- | :--- | :--- |
| **Debian 系** | Ubuntu、Debian、Linux Mint、Pop!_OS、Deepin | `.deb` | `.AppImage` | `sudo apt install ./client_amd64.deb` |
| **Red Hat 系** | Fedora、RHEL、Rocky Linux、AlmaLinux | `.rpm` | `.AppImage` | `sudo dnf install ./client.x86_64.rpm` |
| **SUSE 系** | openSUSE Tumbleweed / Leap | `.rpm` | `.AppImage` | `sudo zypper install ./client.x86_64.rpm` |
| **Arch 系** | Arch Linux、Manjaro、EndeavourOS | AUR 仓库 | `.AppImage` | 使用 `yay` / `paru` 安装维护中的 `-bin` 包 |
| **通用桌面 / 不可变系统** | NixOS、Fedora Silverblue、SteamOS 等 | `.AppImage` / 发行版专属包 | 原生核心二进制 | 赋予执行权限后运行或按系统声明式配置 |

## 三、DEB、RPM 与 AppImage 的实际差异

### 1. DEB 与 RPM（系统原生安装包）

**优势**：与系统包管理器深度集成，安装时会自动创建应用程序菜单图标、声明桌面启动项，并自动检查和补全底层运行库（如 `libwebkit2gtk`、`libayatana-appindicator`）。后续卸载也十分干净（`sudo apt remove` 或 `sudo dnf remove`）。

**局限**：与当前发行版的系统库版本绑定较紧。例如为 Ubuntu 24.04 构建的 `.deb` 包，直接装在较老的 Debian 11 上，偶尔会出现 `glibc` 或 `webkit2gtk` 版本不匹配的依赖报错。

### 2. AppImage（跨发行版免安装单文件）

**优势**：把程序本体与大部分依赖打包进单个文件，不需要管理员权限即可放进任意目录运行，非常适合不想折腾依赖、或想同时保留新旧两个版本做对比测试的用户。

**使用步骤**：
1. 右键文件属性勾选“允许作为程序执行”，或在终端运行：
   ```bash
   chmod +x Clash.Verge_*.AppImage
   ```
2. 终端直接运行 `./Clash.Verge_*.AppImage` 启动，这样如果缺少库文件，终端会直接打印具体报错原因，比双击无反应更容易排查。

**常见坑点**：Ubuntu 22.04 及以上版本默认不带 FUSE 2，运行 AppImage 会报错 `dlopen(): error loading libfuse.so.2`。按系统版本补装 `libfuse2` 或 `libfuse2t64` 即可，也可以临时追加参数 `--appimage-extract-and-run` 绕过 FUSE 挂载直接运行。

### 3. 原生二进制包（`.tar.gz`）

如果你不需要图形界面，或者运行在无头服务器、WSL2 命令行环境里，直接下载 [Mihomo](/apps/mihomo/) 或 [sing-box](/apps/sing-box/) 的纯核心二进制包往往比图形客户端更轻量稳定。解压后配合 `systemd` 写成后台服务，内存占用通常只有几十兆。

## 四、Linux 桌面端开启代理与 TUN 模式的特殊注意事项

1. **系统代理的桌面环境差异**：GNOME（Ubuntu、Fedora 默认）和 KDE Plasma 对“系统代理”设置支持较好，客户端一键开启后，Chrome、Firefox 等浏览器通常能自动跟随；但如果你使用 i3、Hyprland、Sway 等平铺窗口管理器，系统代理开关往往不会自动生效，需要手动导出 `http_proxy` / `https_proxy` 环境变量，或直接启用 **TUN 虚拟网卡模式**。
2. **Wayland 下的界面与剪贴板问题**：部分基于 WebKitGTK 的桌面客户端在 Wayland 会话（特别是搭配 NVIDIA 闭源驱动时）可能出现窗口白屏或缩放模糊。如果遇到此类现象，可在启动命令前临时加上环境变量 `WEBKIT_DISABLE_DMABUF_RENDERER=1` 测试。
3. **TUN 模式的权限要求**：Linux 创建 `tun` 虚拟网卡需要 `CAP_NET_ADMIN` 权限。使用 `.deb` / `.rpm` 安装的客户端（如 [Clash Verge Rev](/apps/clash-verge-rev/)）通常会在安装脚本或服务模式中协助配置权限；而使用 AppImage 运行时，往往需要按官方文档单独为内核二进制赋予能力或启用服务模式，否则 TUN 开关无法打开。

## 五、安装后的快速自检与卸载维护流程

在 Linux 下装好代理软件后，建议养成“启动测试 → 权限确认 → 卸载留痕”的规范习惯，避免日后排查网络异常时找不到源头：

1. **验证本地代理端口是否已正常监听**：打开终端运行 `ss -tulpn | grep -E "7890|7897|10808"`（替换为你的客户端实际端口），确认内核进程已经成功绑定本地回环地址，没有被其他本地服务抢占端口。
2. **终端与浏览器分头测试**：在浏览器确认能正常分流访问后，再测试终端命令行（如 `git ls-remote` 或包管理器更新）。如果不想全局开启 TUN 模式，可以在 `~/.bashrc` 或 `~/.zshrc` 中编写一对简短的 `proxy_on` 与 `proxy_off` 函数，需要拉取海外代码仓库时再按需开启终端环境变量，平时保持直连最清爽。
3. **开机自启与桌面快捷方式**：通过 `.deb` 或 `.rpm` 安装的程序通常自带 `.desktop` 菜单项，可以直接在桌面环境的“开机启动应用程序”中勾选；如果你用的是 AppImage，可以借助 AppImageLauncher 工具自动集成到系统菜单，或手动在 `~/.config/autostart/` 下放置启动项。
4. **规范卸载避免残留代理**：卸载任何 Linux 图形客户端前，务必先在界面里手动关闭“系统代理”和“TUN 模式”再退出程序。若直接强制卸载，GNOME 或 KDE 的网络代理设置可能还停留在失效的本地端口，导致浏览器连国内网页都打不开，届时只需进入系统网络设置把代理切回“已禁用”即可恢复。

## 六、适用条件与限制说明

- **图形客户端对老旧发行版的限制**：现代桌面图形端依赖较新的 `glibc` 和 `WebKit2GTK 4.1`，在 CentOS 7、Ubuntu 18.04 等已停止维护的系统上基本无法直接运行图形界面，这类环境建议直接采用纯命令行核心。
- **切勿随意用 `sudo` 直接运行整个图形客户端**：以 root 身份启动浏览器内核驱动的桌面程序不仅存在安全风险，还会导致配置文件归属权变成 root，下次普通用户启动时报错无法读写配置。

如果你正在为 Linux 挑选合适的工具，可以前往 [Linux 客户端总览](/linux/) 查看完整适配列表，或者阅读 [Hiddify 与 sing-box 差异](/compare/hiddify-vs-sing-box/) 评估图形端与原生核心的取舍。
