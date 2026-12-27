# Veil · 隐墨

给一组聊天截图遮住同一个名字。框选一次，把实色遮盖应用到其他截图，逐张检查后拼成 PNG。

Redact matching regions across a batch of screenshots and export a flattened PNG, right in your browser. [English →](README.en.md)

**[在线试用](https://qw7778821-lgtm.github.io/Veil.html)**　·　[Mac · Apple Silicon](https://github.com/qw7778821-lgtm/veil-desktop/releases/latest/download/Veil-Mac-arm64.zip)　·　[Windows x64](https://github.com/qw7778821-lgtm/veil-desktop/releases/latest/download/Veil.exe)　·　[HTML](https://github.com/qw7778821-lgtm/veil-desktop/releases/latest/download/Veil.html)

[![给一组聊天截图遮住同一个名字。框选一次，把实色遮盖应用到其他截图，逐张检查后拼成 PNG。](demo.gif)](https://qw7778821-lgtm.github.io/Veil.html)

### 从示例开始

打开「试用示例」，在第一个邮箱上拖出黑框，点「同位置遮盖」。切换横排或竖排，点「检查并导出」。点击预览可以按原始尺寸检查。确认后保存 PNG。

- Apple 芯片 Mac，macOS 14 及以上，解压打开 Veil.app。
- Windows x64，运行 Veil.exe。需要 Microsoft Edge WebView2 Runtime。
- 也可直接下载 Veil.html，在现代浏览器离线打开。系统限制复制时，请保存 PNG。

### 分享之前

所有遮盖均需手动框选。按比例复制的位置可能与其他图片中的文字不一致，请放大检查四周，尤其是长图。最多导入 6 张 PNG、JPEG 或 WebP，单张文件不超过 32 MB，总计不超过 4200 万像素。长边或总面积过大时成图会缩小。

本地画布以不透明色覆盖所选位置，再编码为单层 PNG。原文件保持不变。应用无上传功能，关闭后不会保存可编辑项目。保存或复制的成图由系统和目标应用管理。

### Build

Mac 使用命令行开发工具执行 `bash build-mac.sh`。Windows 使用 .NET 10 执行 `dotnet publish Veil.csproj -c Release -o dist`。两个版本均支持 `--verify`，使用虚构示例验证导出。像素回归测试使用 Node 和 @napi-rs/canvas，运行 `node verify.cjs`。

个人开源构建，未经商业签名或 Apple 公证。请核对下载来源。

Veil is an offline screenshot compositor with manual opaque masks, repeat positioning and a flattened PNG preview. No OCR or cloud service.

如果它帮你少打了几次码，欢迎点 Star。反馈问题时请用虚构截图。

---

[Flow Island · 灵境岛](https://github.com/qw7778821-lgtm/flow-island)　·　[Parallax · 比照](https://github.com/qw7778821-lgtm/parallax-desktop)　·　[QW Studio](https://qw7778821-lgtm.github.io/)　·　[MIT](LICENSE)

### 拼接边界与导出时序

运行 `node geometry.cjs` 可离线检查 8,000 组拼接设置。另有 Playwright 与 Chromium 时，运行 `node check-preview.cjs`。使用已安装的 Chrome 可设置环境变量 `VEIL_CHROME=1`。测试只读取内置示例，模拟生成 PNG 期间追加遮盖，确认旧快照被丢弃，再解码新图检查两处遮盖。实际使用中若提示内容变化，请重新检查并导出。
