# Rooms · 巴黎短场（分享版）

这是可以分享的**只读试玩源码**，不是已上线的网站。它保留中英双语、巴黎对谈、「说过的话」中的精选示例，以及书页摘选和 PNG／PDF 导出。

- 巴黎对谈是预写示例，不是模型实时回答，也不是历史人物原话。
- 试玩不连接聊天服务、模型或数据库；打包只包含前端资源与巴黎短场素材。个人记录和完整模式留在本机。
- 源码在 `review/rooms-visitor-demo`，入口是 [`web/preview/main.tsx`](../web/preview/main.tsx)。这个分支不会触发站点部署。

## 本地试跑

在当前分支的项目根目录运行：

```bash
npm ci
cd web
npx vite build --config preview.config.ts
npx vite preview --config preview.config.ts --host 127.0.0.1
```

打开终端显示的预览地址下的 `/rooms/`。不用启动后端，也不用填模型 API key。构建输出在 `web/dist-preview/`。

验证：独立构建与类型检查通过；用浏览器走过门厅、巴黎短场和精选回看，实测从书页下载 PNG 和 PDF。
