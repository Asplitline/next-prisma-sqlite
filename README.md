
# next-prisma-sqlite — Next.js + Prisma + SQLite (App Router)

一个开箱即跑的最小全栈样例：Next.js 14 App Router + Prisma ORM + SQLite。包含 `/api/todos` 接口与简易前端页面。

## 本地快速开始
```bash
# 1) 进入项目并复制环境变量
cd next-prisma-sqlite
cp .env.example .env

# 2) 安装依赖
pnpm i

# 3) 初始化数据库并生成 Prisma Client（会创建 dev.db）
pnpm prisma:migrate

# 4) 启动开发服务
pnpm dev
# 浏览器打开 http://localhost:3000
```

> 默认使用 SQLite：`DATABASE_URL="file:./dev.db"`。数据库文件会在项目根目录生成。

## 项目结构
```
app/
  page.tsx                 # 简单的前端页面（添加/展示 todos）
  api/todos/route.ts       # REST API：GET 列表、POST 创建
lib/db.ts                  # PrismaClient 单例（避免热重载多实例）
prisma/schema.prisma       # 数据模型定义
.env.example               # 环境变量模板
```

## 数据模型（Prisma）
`prisma/schema.prisma`
```prisma
model Todo {
  id        String   @id @default(cuid())
  title     String
  done      Boolean  @default(false)
  createdAt DateTime @default(now())
}
```

常用脚本：
- 迁移并生成：`pnpm prisma:migrate`
- 打开可视化管理（Studio）：`pnpm prisma:studio`
- 仅生成客户端：`pnpm prisma:generate`

## API 说明
- `GET /api/todos` → 返回所有 todos（按创建时间倒序）。
- `POST /api/todos` with JSON `{ "title": "xxx" }` → 创建一条 todo。

**示例：**
```bash
curl -s http://localhost:3000/api/todos | jq
curl -s -X POST http://localhost:3000/api/todos \
  -H 'content-type: application/json' \
  -d '{"title":"read docs"}'
```

## 可选：手写 SQL 初始化（SQLite）
若你想不用迁移、直接手建表（不推荐生产环境），可以执行：
```sql
CREATE TABLE "Todo" (
  "id" TEXT PRIMARY KEY NOT NULL,
  "title" TEXT NOT NULL,
  "done" INTEGER NOT NULL DEFAULT 0,
  "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
```

## 切换到 MySQL / Postgres（可选）
1. 修改 `.env` 的 `DATABASE_URL` 为目标数据库连接串。
2. 将 `prisma/schema.prisma` 中的 `datasource db { provider = "sqlite" }`
   改为 `postgresql` 或 `mysql`。
3. 重新迁移：`pnpm prisma:migrate`。

## 部署要点（阿里云/服务器）
- 生产环境建议使用 **Node.js Runtime**（Edge 中不直接使用 Prisma Client）。
- CI/CD 中先执行：`pnpm i && pnpm prisma:generate && pnpm build`。
- 运行：`pnpm start`（需提前准备 `.env` 和数据库）。
- 数据库放云上（RDS/自建 Postgres/MySQL）或持久化卷；SQLite 更适合开发/单机。

## 故障排查
- **Prisma Client 未生成**：运行 `pnpm prisma:generate` 或重新安装依赖。
- **连接失败**：检查 `DATABASE_URL`、安全组/白名单、网络连通性。
- **热重载报多实例**：确保使用了 `lib/db.ts` 的单例模式。
