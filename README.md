# DPaste

[![Latest release](https://img.shields.io/github/v/release/lvshu-is-666/DPaste)](https://github.com/lvshu-is-666/DPaste/releases/latest)
[![Downloads](https://img.shields.io/github/downloads/lvshu-is-666/DPaste/total)](https://github.com/lvshu-is-666/DPaste/releases)

> **Cross-platform clipboard manager** for Windows, macOS and Android
> Auto-saved history · 20 built-in transforms + 30+ formatting tools · one-shortcut search · DPastel AI · pin to screen · direct LAN sync

[Official site](https://lvshu.cc.cd) ｜ [English site](https://lvshu.cc.cd/en/) ｜ [Changelog](https://lvshu.cc.cd/en/changelog/)

> **This repository is the official release mirror**: it ships installers and release notes only, **no source code**.
> For downloads, updates and documentation, please use the official website; please file feedback in Issues.

## Download

Installers are published on the official release pages. The links below **always point to the latest version** — no version numbers involved:

- Official download page (reads the latest release automatically): <https://lvshu.cc.cd/en/download/>
- Gitee releases (faster in mainland China): <https://gitee.com/lvshu-wangping-WP/dpaste/releases/latest>
- GitHub releases (mirror): <https://github.com/lvshu-is-666/DPaste/releases/latest>

| Platform | Requirements | Installer name |
| --- | --- | --- |
| Windows | Windows 10 1809 or newer · x64 | `DPaste_<version>_x64-setup.exe` |
| Windows (portable) | Same as above | `release.zip` (unzip and run) |
| macOS | macOS 12.0 or newer · Apple Silicon | `DPaste_<version>_aarch64_unsigned.dmg` |
| Android | Android 8.0 or newer · arm64-v8a / armeabi-v7a | `androidApp-release.apk` ([stable GitHub link](https://github.com/lvshu-is-666/DPaste/releases/latest/download/androidApp-release.apk)) |

> The portable build runs from the unzipped folder, but its data still lives in the system app-data directory — it is not a data-portable "green" build. The installer requires administrator rights.

> Latest-release metadata for scripts (JSON, always the newest version):
> `https://github.com/lvshu-is-666/DPaste/releases/latest/download/latest.json` ·
> `https://gitee.com/lvshu-wangping-WP/dpaste/releases/download/latest/latest.json`

## Features

### Desktop (Windows / macOS)

- **Automatic history**: text, images, files and HTML are recorded as you copy — searchable, filterable and taggable.
- **One shortcut, whole machine**: press Alt+Space to search clipboard history, installed apps, local files, DPaste settings, the web, emoji and calculations in one panel, then press Enter to act.
- **20 built-in transforms + 30+ formatting tools**: deduplicate, sort, strip formatting and convert case or naming style; right-click tools format JSON and SQL, convert timestamps, colours and number bases, and paste as plain text or a file path.
- **DPastel AI**: seven skills including summarise, translate, explain code, rewrite and extract data; bring your own provider or endpoint, ask follow-ups or about an image, keep a knowledge base, and save answers as clipboard items.
- **Screenshots, annotation and OCR**: 12 annotation tools plus a blackboard mode; three OCR engines (system, WeChat, Apple Vision) with QR detection and generation.
- **Pin to screen**: keep text, images and addresses on the desktop with a window pool and position memory; paste with one click.
- **Advanced file preview**: PDF, Word, Excel, PowerPoint, audio, video, archives and email open inside the list.
- **Plugins on demand**: smart paste, aggregate search, screenshots, annotation, file preview, DPastel and a games pack can each be switched off.
- **Migration and cleanup**: import from CopyQ, Ditto, TieZ, QuickClipboard and Windows clipboard history; scan and merge duplicates; back up to and restore from `.dpbak`.
- **Sensitive content filtering (off by default)**: once enabled, private keys, secrets and credentials are dropped before saving; apps you trust can be excluded.

### Android

- **Saved and searchable**: everything you copy is kept, with full-text and regex search plus filters by type, source and date.
- **LAN and WebDAV**: pair on the same Wi-Fi for direct transfer, or write encrypted logs to your own WebDAV when apart.
- **Offline Chinese OCR and document scanning**: a bundled ML Kit model that needs no Google services; crop, detect edges and dewarp.
- **AI assistant**: multiple providers and custom endpoints, streaming answers, deep thinking; save results as items or tags.
- **Save without switching apps**: one tap in the notification, a quick-settings tile or one of three home-screen widgets.
- **Screenshots and sharing**: new screenshots are captured automatically; share text or images to DPaste from any app.
- **Import and export**: JSON, CSV and encrypted `.dpex` backups, merge or replace.

### Sync and privacy

- **Direct over LAN**: peer-to-peer on the same network, paired by a 6-digit code or a shared LAN password.
- **WebDAV**: connect your own server; what leaves the device is already encrypted.
- **End-to-end encryption**: keys live only on paired devices.
- **Not through our servers**: clipboard content is never uploaded to our servers; the 6-digit code only exchanges the public information needed to pair. See the [Privacy Policy](https://lvshu.cc.cd/en/privacy/).

## Installation notes

- **Windows closes right after launch**: the installer fetches WebView2 automatically. If the app still closes right after launch, install Visual C++ 2022 Redistributable (x64) and try again. The installer needs administrator rights.
- **macOS reports an unverified developer**: click "Open Anyway" under System Settings → Privacy & Security. If it says the app is damaged, do not move it to the bin — run `xattr -cr /Applications/DPaste.app` in Terminal and open it again. The macOS build is Apple Silicon only and currently unsigned.
- **Android installation blocked**: allow "install unknown apps", and uninstall any older build first to avoid signature conflicts.

## About

- Completely free: no in-app purchases, no subscriptions, no advertising.
- Privacy first: clipboard content stays on your devices and paired devices, never uploaded to any cloud — see the [Privacy Policy](https://lvshu.cc.cd/en/privacy/).

---

# DPaste

> **跨平台剪贴板管理器** · Windows / macOS / Android
> 自动保存复制历史 · 20 个内置转换 + 30 余项格式工具 · 一个热键搜遍全机 · 贴灵 AI · 钉在屏幕 · 局域网直连

[官网](https://lvshu.cc.cd) ｜ [中文站](https://lvshu.cc.cd/cn/) · [English](https://lvshu.cc.cd/en/) ｜ [更新日志](https://lvshu.cc.cd/cn/changelog/)

![DPaste](https://lvshu.cc.cd/og-image.jpg)

> **本仓库是官方安装包发布仓库**：只提供安装包与更新说明，**不包含源代码**。
> 下载、更新与文档请以官网为准；反馈请走 Issues。

## 下载

安装包统一发布在官方发布页，以下链接**永远指向最新版本**，无需关心版本号：

- 官网下载页（自动读取最新版，推荐）：<https://lvshu.cc.cd/cn/download/>
- Gitee Releases（国内更快）：<https://gitee.com/lvshu-wangping-WP/dpaste/releases/latest>
- GitHub Releases（镜像）：<https://github.com/lvshu-is-666/DPaste/releases/latest>

| 平台 | 系统要求 | 安装包文件名 |
| --- | --- | --- |
| Windows | Windows 10 1809 及以上 · x64 | `DPaste_<版本>_x64-setup.exe` |
| Windows（免安装） | 同上 | `release.zip`（解压即运行） |
| macOS | macOS 12.0 及以上 · Apple Silicon | `DPaste_<版本>_aarch64_unsigned.dmg` |
| Android | Android 8.0 及以上 · arm64-v8a / armeabi-v7a | `androidApp-release.apk`（[GitHub 最新版直链](https://github.com/lvshu-is-666/DPaste/releases/latest/download/androidApp-release.apk)） |

> 免安装版解压即可运行，但数据仍保存在系统应用目录，**不是数据随身的绿色版**。安装版需要管理员权限。

> 供自动化脚本读取的最新版本信息（JSON，同样永远指向最新版）：
> `https://github.com/lvshu-is-666/DPaste/releases/latest/download/latest.json` ·
> `https://gitee.com/lvshu-wangping-WP/dpaste/releases/download/latest/latest.json`

## 功能

### 桌面端（Windows / macOS）

- **自动保存复制历史**：文本、图片、文件与 HTML 自动记录，可搜索、可分类、可打标签。
- **一个热键搜遍全机**：默认 Alt+Space 唤起聚合搜索，同时搜剪贴板历史、已安装应用、本地文件、DPaste 设置、网页、Emoji 与算式单位换算，回车直接执行。
- **20 个内置转换 + 30 余项格式工具**：去重复、排顺序、清格式、大小写与命名风格转换；右键还能美化 JSON / SQL、转换时间戳与颜色、换算进制、粘贴为纯文本或文件路径。
- **贴灵 AI（DPastel）**：摘要、翻译、代码解释、写作改写、数据提取等 7 项能力；可接多家服务商或自定义接口，支持多轮追问、图片提问与知识库，回答可直接存成条目。
- **截图、批注与 OCR**：12 种批注工具与黑板模式；系统 / 微信 / Apple Vision 三种 OCR 引擎，支持二维码识别与生成。
- **钉在屏幕**：把常用文字、图片、地址钉在桌面，支持窗口池与位置记忆，点一下即粘贴。
- **高级文件预览**：PDF、Word、Excel、PPT、音视频、压缩包与邮件在列表内直接查看。
- **插件按需开关**：智能粘贴、聚合搜索、截图、屏幕批注、高级文件预览、贴灵 AI、休闲一刻等均可单独启停。
- **数据迁移与整理**：从 CopyQ、Ditto、TieZ、QuickClipboard 与 Windows 剪贴板历史一键导入；重复条目可扫描合并；支持 `.dpbak` 备份导入导出。
- **敏感内容过滤（默认关闭）**：开启后私钥、密钥、登录凭据等在保存前被丢弃，并可排除指定应用。

### 移动端（Android）

- **自动留存与搜索**：复制内容自动保存，支持全文 / 正则搜索，按类型、来源、日期筛选。
- **局域网直连与 WebDAV**：同一 Wi-Fi 下直连互传；离开局域网后，加密日志写入你自建的 WebDAV，回到同一网络自动补齐。
- **离线中文 OCR 与文档扫描**：ML Kit 离线模型，不依赖 Google 服务；拍照或相册导入后可裁剪、识边、去弯曲。
- **AI 助手**：多服务商与自定义接口、流式输出、深度思考，结果可存为条目或写入标签。
- **不打断的保存**：通知栏一键保存当前剪贴板，快捷设置磁贴与桌面小组件（3 种尺寸）也能就地保存。
- **截图与分享**：截图自动入库；任意应用「分享 → DPaste」直接接收文本与图片。
- **导入导出**：JSON、CSV 与加密 `.dpex` 备份，支持合并去重或清空替换。

### 同步与隐私

- **局域网直连**：同一网络内点对点传输，6 位配对码或局域网共享密码均可配对。
- **WebDAV 同步**：连接你自己的 WebDAV，写入的是加密数据，适合不在同一网络的场景。
- **端到端加密**：密钥只存在已配对的设备上。
- **不经过我们的服务器**：剪贴板内容不上传我们的服务器；6 位配对码只交换配对所需的公开信息。详见[隐私政策](https://lvshu.cc.cd/cn/privacy/)。

## 安装提示

- **Windows 启动后一闪而过**：安装器会自动下载 WebView2；若启动后仍一闪而过，多为缺少运行库，请补装 Visual C++ 2022 Redistributable (x64) 后重试。安装程序需要管理员权限。
- **macOS 提示「无法验证开发者」**：在「系统设置 → 隐私与安全性」中点击「仍要打开」；若提示「已损坏」，请勿移到废纸篓，在终端执行 `xattr -cr /Applications/DPaste.app` 后重新打开。当前 macOS 安装包仅提供 Apple Silicon 版本且未做代码签名。
- **Android 无法安装**：请允许「安装未知来源应用」；已装旧版本时先卸载再安装，避免签名冲突。

## 关于

- 完全免费：无内购、无订阅、无广告。
- 隐私优先：剪贴板内容只保存在你的设备与已配对设备上，不上传云端；详见[隐私政策](https://lvshu.cc.cd/cn/privacy/)。
- 使用须知见[服务条款](https://lvshu.cc.cd/cn/terms/)。
- 反馈与交流：[官网联系页](https://lvshu.cc.cd/cn/contact/) · QQ 群 1087465782。
- See the [Terms of Service](https://lvshu.cc.cd/en/terms/).
- Feedback: [contact page](https://lvshu.cc.cd/en/contact/) · support@d-paste.com · QQ group 1087465782.
