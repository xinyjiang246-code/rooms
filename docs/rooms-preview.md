# Rooms · 巴黎短场（分享版）

这是可以分享的**只读试玩源码**，不是已上线的网站。它保留中英双语、巴黎对谈、「说过的话」中的精选示例，以及书页摘选和 PNG／PDF 导出。

- 巴黎对谈是预写示例，不是模型实时回答，也不是历史人物原话。
- 试玩不连接聊天服务、模型或数据库；打包只包含前端资源与巴黎短场素材。个人记录和完整模式留在本机。
- 源码在 `review/rooms-visitor-demo`，入口是 [`web/preview/main.tsx`](../web/preview/main.tsx)。这个分支不会触发站点部署。

## 下载试玩包

[Rooms-Share-Preview.zip](../share/Rooms-Share-Preview.zip) 是已经构建好的只读文件（约 12 MB）。解压并用本地静态服务器打开，不需要 Node.js、后端或模型密钥。例如，在下载目录运行：

```bash
mkdir -p rooms-preview-local/rooms
unzip Rooms-Share-Preview.zip -d rooms-preview-local/rooms
python3 -m http.server 4173 --bind 127.0.0.1 --directory rooms-preview-local
```

浏览器打开 `http://127.0.0.1:4173/rooms/`。本包使用支持 WOFF2 的现代浏览器，既不是网站发布，也不包含本地聊天数据。二进制包的 SHA-256 为 `85b7921190ea451e1e2d35ad9b5471e3c89e4568c913716b128338e2257a62ea`。

## 从源码本地试跑

在当前分支的项目根目录运行：

```bash
npm ci
cd web
npx vite build --config preview.config.ts
npx vite preview --config preview.config.ts --host 127.0.0.1
```

打开终端显示的预览地址下的 `/rooms/`。不用启动后端，也不用填模型 API key。构建输出在 `web/dist-preview/`。

验证：独立构建与类型检查通过；用浏览器走过门厅、巴黎短场和精选回看，实测从书页下载 PNG 和 PDF。
