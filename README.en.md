# Veil · 隐墨

Redact matching regions across a batch of screenshots and export a flattened PNG, right in your browser.

[中文](README.md) · [Demo](https://qw7778821-lgtm.github.io/Veil.html) · [Mac · Apple Silicon](https://github.com/qw7778821-lgtm/veil-desktop/releases/latest/download/Veil-Mac-arm64.zip)　·　[Windows x64](https://github.com/qw7778821-lgtm/veil-desktop/releases/latest/download/Veil.exe)　·　[HTML](https://github.com/qw7778821-lgtm/veil-desktop/releases/latest/download/Veil.html)

[![Demo](demo.gif)](https://qw7778821-lgtm.github.io/Veil.html)

## Getting started

1. Choose the example (试用示例) or open up to six PNG, JPEG or WebP files, at most 32 MB each and 42 million pixels combined.
2. Drag a rectangle over the first address, then choose 同位置遮盖 to repeat the mask across the batch.
3. Inspect every image at full size. Different layouts can move names or addresses outside the masks. Choose 检查并导出 to review and export.

There is no automatic detection. The output is a single raster PNG with opaque covers. Your originals remain unchanged. For sensitive files use the downloaded HTML offline. The desktop builds run on Apple Silicon macOS 14+ and Windows x64 with WebView2.

The Mac build is not notarized and the Windows build is unsigned. Verify the source before opening.

If this helped, a star makes the project easier to find again.

---

[Flow Island · 灵境岛](https://github.com/qw7778821-lgtm/flow-island)　·　[Parallax · 比照](https://github.com/qw7778821-lgtm/parallax-desktop)　·　[QW Studio](https://qw7778821-lgtm.github.io/)　·　[MIT](LICENSE)

### Joining and export checks

Run `node geometry.cjs` to exercise 8,000 layouts offline. With Playwright and Chromium, run `node check-preview.cjs` (set `VEIL_CHROME=1` for installed Chrome). The test delays a PNG callback, adds a second mask and checks that only the new preview can be saved. It uses built-in samples. If an edit interrupts encoding, review and export again.
