# Rooms · 对话间

和历史里的人坐一桌，一人一句地聊下去。

27 位人物，三个房间，三种坐法。不用先挑：进门，坐下，就开口。中英双语。

## 三个房间

- **第一间 · 一对一** — 只请一个人，一人一句，慢慢谈下去；从 TA 的开篇、书房和人物卡开始。
- **第二间 · 一桌客** — 一张桌，最多六个人。桌上有台灯、咖啡、书、笔记本和面包；可以抽一桌，也可以自己选座。桌上摊着一本书，从这一页读起。
- **第三间 · 城市** — 巴黎的街角咖啡馆、北京的冬日胡同口、东京雨停后的小巷。点亮街景里的一个物件，从它聊起；可以“站起来看”舞台版，也可以坐到明信片那桌听他们说话、接一句。

另外还有：

- **人物册**（`/people`）— 27 本封面，一人一本，翻开是人物页和书房。
- **说过的话**（`/said`）— 每间房说过的话按时间收在这里，可以回看、摘选、分享。
- **搜索**（`⌘K` / 顶栏「搜索」）— 搜人、书、以及所有说过的话。
- **分享页**（`/line`）— 把单句或一段对话排成一张可以打印/存下的书页。

## 技术栈

- `web/` — React 19 + Vite + React Router 7，纯手写 CSS
- `server/` — Hono + `node:sqlite`（Node 内置 SQLite）
- npm workspaces，根目录一条 `npm run dev` 同时起前后端

## 运行

```bash
npm install
cp server/.env.example server/.env   # 默认 placeholder，不填 key 也能打开页面
npm run dev
```

- web → http://127.0.0.1:5173
- server → http://127.0.0.1:8787（vite 代理 `/api`）

数据库 `server/data/rooms.db` 在服务启动时自动建表、按 `server/src/seed.ts` 播种；书摘原文在 `server/data/books/`。

### 接真模型

在 `server/.env` 里：

```
MODEL_PROVIDER=minimax
MODEL_API_KEY=你的 key
MODEL_NAME=MiniMax-M3
MINIMAX_REGION=cn
```

`MODEL_PROVIDER=placeholder` 时不调用任何模型，页面和离线占位回复照常可用。

### 其他脚本

```bash
npm run build       # 构建 web
npm run typecheck   # 检查 web 与 server 的类型
```

## 目录

```
web/src/pages      各个页面：门厅、第一间、第二间、城市、舞台、人物册、说过的话、分享页
web/src/components 桌子、书、舞台、聊天、搜索、人物头像等
web/src/lib        会话、i18n、搜索、分享、声音等
server/src/seed.ts 人物、城市、作品的种子数据
server/src/chat/   提示词、单人与多人回合、模型 provider
server/data/books  书摘原文（txt）
docs/              人物设定、城市设定等文档
```

## English

**Rooms** is a bilingual (Chinese / English) reading-and-talking site: sit at a table with 27 writers and philosophers and talk to them one line at a time. Room one is a one-to-one conversation; room two is a table of up to six guests with a book, a lamp, a cup of coffee and a notebook on it; room three is a city street (Paris, Beijing, Tokyo) where you talk with whoever is sitting at the table. Everything said is kept in "What was said" and can be searched, revisited and shared as a printed page. Built with React 19 + Vite and Hono + `node:sqlite`; run `npm install && npm run dev`, put your model key in `server/.env` to enable real replies.