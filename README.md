# ibstudy · 瀚海国际教育 IB 课程站

瀚海国际教育旗下 IB 体系内容发布网站：展示 IBDP 六大学科组、核心辅导服务、深港直营校区，并提供 IB 备考文章发布与管理后台。

## 功能

- **官网首页**：IB 六大学科组、五大核心辅导模块、常规补习 vs 瀚海对比、常见问答、校区信息
- **文章系统**：文章列表、专题分类、文章详情（Markdown 渲染，支持表格 / 图片 / FAQ）
- **管理后台** `/admin`：管理员登录、文章新建 / 编辑 / 发布 / 草稿、封面图上传
- **开放发稿 API**：`POST /api/open/articles`，供脚本批量发布文章
- **SEO / GEO**：sitemap、robots、JSON-LD 结构化数据、`/llms.txt` 与 `/llms-full.txt`
- **响应式布局**：适配手机、平板与桌面端

## 技术栈

- [Next.js 15](https://nextjs.org/)（App Router）+ React 19 + TypeScript
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Prisma 6](https://www.prisma.io/) + SQLite
- jose（JWT 会话）+ bcryptjs（密码哈希）

## 目录结构

```
├── prisma/
│   ├── schema.prisma        # 数据模型（文章、管理员）
│   └── seed.ts              # 初始化管理员与示例文章
├── public/
│   ├── images/              # 站点图片
│   ├── uploads/             # 后台上传的图片（不入库）
│   └── company-logo.jpg     # 公司 LOGO
├── src/
│   ├── app/                 # 页面与 API 路由
│   │   ├── admin/           # 管理后台
│   │   ├── api/             # 后台接口 / 开放发稿接口
│   │   ├── articles/        # 文章列表、专题、详情
│   │   └── about/           # 关于页
│   ├── components/admin/    # 后台组件
│   ├── config/site.config.ts# 站点配置（品牌、电话、校区、FAQ、专题等）
│   ├── lib/                 # 鉴权、Prisma、Markdown、JSON-LD
│   └── themes/editorial/    # 前台主题组件（导航、页脚、首页等）
└── data/                    # SQLite 数据库文件（不入库）
```

## 本地开发

环境要求：Node.js 18.18+（推荐 20 LTS）

```bash
# 1. 安装依赖
npm install

# 2. 配置环境变量：复制示例文件并填写
cp .env.example .env

# 3. 初始化数据库并写入管理员账号与示例文章
npm run db:push
npm run db:seed

# 4. 启动开发服务器（http://localhost:3000）
npm run dev
```

## 环境变量

在项目根目录创建 `.env`（**已被 .gitignore 忽略，切勿提交**）：

| 变量 | 说明 |
| --- | --- |
| `DATABASE_URL` | SQLite 数据库路径，默认 `file:../data/site.db` |
| `JWT_SECRET` | 后台登录会话签名密钥，请使用足够长的随机字符串 |
| `OPEN_API_KEY` | 开放发稿 API 的密钥（请求头 `x-api-key`） |
| `ADMIN_EMAIL` | 后台管理员邮箱（执行 seed 时创建） |
| `ADMIN_PASSWORD` | 后台管理员密码（执行 seed 时创建 / 重置） |

## 常用命令

| 命令 | 说明 |
| --- | --- |
| `npm run dev` | 启动开发服务器（端口 3000） |
| `npm run build` | 生产构建 |
| `npm run start` | 启动生产服务 |
| `npm run db:push` | 同步 Prisma 数据模型到数据库 |
| `npm run db:seed` | 初始化管理员与示例文章 |

## 站点内容修改

品牌名称、电话、地址、校区、FAQ、服务模块、文章专题等文案集中在 [`src/config/site.config.ts`](src/config/site.config.ts)，修改后刷新页面即可生效。

## 开放发稿 API

```http
POST /api/open/articles
x-api-key: <OPEN_API_KEY>
Content-Type: application/json

{
  "title": "文章标题",
  "slug": "article-slug",
  "topicSlug": "ib-math",
  "summary": "文章摘要",
  "content": "Markdown 正文",
  "coverImage": "/images/xxx.jpg",
  "keywords": "关键词1,关键词2",
  "faqs": [{ "question": "问题", "answer": "回答" }],
  "status": "PUBLISHED"
}
```

`title`、`slug`、`summary`、`content` 为必填；`slug` 已存在时更新该文章；`status` 可选 `PUBLISHED`（默认）或 `DRAFT`。

## 提交规范

提交信息使用 `类型: 中文说明`，例如：

- `feat: 新增文章搜索功能`
- `fix: 修复手机端导航菜单无法关闭`
- `style: 调整首页卡片间距`
- `docs: 更新 README`
- `chore: 升级依赖`
