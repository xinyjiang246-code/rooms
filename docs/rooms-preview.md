# Rooms · 只读分享版

这是可以分享的**只读试玩**，不是已上线的网站。

- **巴黎，打烊以后**：中英示例对谈，加缪与萨特接着彼此的话。支持书页摘选、PNG／PDF 导出，也可以直接下载[手机分享图 PNG](../share/Rooms-Paris-Share.png)。
- **同读短场 · 《浮士德》**：同一段原文，两处停顿。点击萨特或加缪，分别高亮初版原文中的 `That`（今拼 `Tat`）或 `getrost`。可打开[歌德《浮士德》1808 年初版原文页](https://de.wikisource.org/wiki/Seite:Faust_I_(Goethe)_081.jpg)。两个短场也都能从「说过的话」进入。

- 两个短场都是预写示例，不是模型实时回答；原文、试译和角色演绎分别标注。
- 试玩不连接聊天服务、模型或数据库；打包只包含前端资源与两场示例所需素材。个人记录和完整模式留在本机。
- 试玩版入口是 [`web/preview/main.tsx`](../web/preview/main.tsx)。它和正式页面共用组件，但有独立的构建配置（`web/preview.config.ts`）和输出目录，只打包两场预写示例用到的素材，不连接聊天服务，也不会随源码更新自动上线。

## 下载试玩包

[Rooms-Share-Preview.zip](../share/Rooms-Share-Preview.zip) 是已经构建好的只读文件（约 12 MB）。解压并用本地静态服务器打开，不需要 Node.js、后端或模型密钥。例如，在下载目录运行：

```bash
mkdir -p rooms-preview-local/rooms
unzip Rooms-Share-Preview.zip -d rooms-preview-local/rooms
python3 -m http.server 4173 --bind 127.0.0.1 --directory rooms-preview-local
```

浏览器打开 `http://127.0.0.1:4173/rooms/`。本包使用支持 WOFF2 的现代浏览器，既不是网站发布，也不包含本地聊天数据。二进制包的 SHA-256 为 `386cfff8d10a9fc8b91f14099d32e1e8e3fe8029f125e3b12c36f7a56697b97d`。

## 从源码本地试跑

在项目根目录运行：

```bash
npm ci
cd web
npx vite build --config preview.config.ts
npx vite preview --config preview.config.ts --host 127.0.0.1
```

打开终端显示的预览地址下的 `/rooms/`。不用启动后端，也不用填模型 API key。构建输出在 `web/dist-preview/`。

验证：独立构建与类型检查通过；浏览器实际点过同读原文和角色高亮，确认 390px 下不横向溢出，也复查了巴黎书页预览。巴黎书页 PNG／PDF 导出已在上一个同构建流程实测。
