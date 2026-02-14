# Personal Growth Website

一个简洁精美的个人成长型网站，用于展示 AI 产品、Web 开发和项目实践的成果。

## 🌟 特性

- **简洁优雅的设计** - 极简风格，大量留白，卡片化布局
- **完整的页面结构** - Home, About, Projects, Notes, Resources, Now
- **响应式设计** - 完美适配 PC 和移动设备
- **易于维护** - 使用 TypeScript 和组件化架构
- **快速加载** - 基于 Next.js 的静态优化

## 📁 项目结构

```
personalWeb/
├── app/                          # Next.js app 目录
│   ├── layout.tsx               # 根布局
│   ├── page.tsx                 # 首页
│   ├── about/page.tsx           # 关于页面
│   ├── projects/page.tsx        # 作品页面
│   ├── notes/page.tsx           # 笔记页面
│   ├── resources/page.tsx       # 资源页面
│   ├── now/page.tsx             # 当前状态页面
│   └── globals.css              # 全局样式
├── components/                   # React 组件
│   ├── Navigation.tsx           # 导航菜单
│   └── Footer.tsx               # 页脚
├── package.json                  # 项目配置
├── tailwind.config.js           # Tailwind CSS 配置
├── tsconfig.json                # TypeScript 配置
└── next.config.js               # Next.js 配置
```

## 🚀 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 运行开发服务器

```bash
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000) 查看网站。

### 3. 编辑内容

所有页面都位于 `app/` 目录下，可以直接编辑对应的 `.tsx` 文件来更新内容。

## 📝 页面说明

### Home（首页）
- Hero 区 - 个人定位和核心信息
- 我在做什么 - 三个方向的卡片展示
- 精选作品 - 精选项目列表（含占位符）
- 最近更新 - 最近的文章和项目

### About（关于我）
- 个人介绍
- 当前方向和关注点
- 能力结构
- 成长时间线
- 联系方式

### Projects（作品）
- 项目列表
- 项目标签筛选（AI, Web, 产品）
- 项目详情（包含占位符）

### Notes（学习与思考）
- 文章列表
- 分类筛选
- 文章元信息（发布日期、阅读时间等）

### Resources（资源推荐）
- 推荐书单（AI 产品、Web、思维方式）
- 工具推荐（AI、Web、生产力）
- 代码和模板链接
- 学习路径

### Now（当前状态）
- 当前工作
- 学习重点
- 进行中的项目
- 短期和长期目标
- 联系方式

## 🎨 设计规范

- **颜色方案** - 黑色 + 灰度 + 蓝色链接
- **排版** - 系统字体栈，清晰的视觉层级
- **间距** - 统一的 Tailwind CSS 间距
- **组件风格** - 边框卡片 + 简洁按钮

## 📝 自定义指南

### 修改个人信息

1. **Navigation.tsx** - 修改导航菜单
2. **Footer.tsx** - 修改页脚中的社交媒体链接
3. **页面内容** - 直接编辑各页面的 `.tsx` 文件

### 添加项目

编辑 `app/projects/page.tsx` 中的 `projects` 数组：

```typescript
const projects = [
  {
    id: 1,
    title: '项目名称',
    description: '一句话描述',
    tags: ['AI'],
    content: '项目简介',
    demo: 'https://demo.com',
    github: 'https://github.com/...',
  },
  // 更多项目...
];
```

### 添加文章

编辑 `app/notes/page.tsx` 中的 `articles` 数组：

```typescript
const articles = [
  {
    id: 1,
    title: '文章标题',
    category: 'AI 产品理解',
    description: '文章描述',
    date: '2024-02-12',
    readTime: '5 分钟阅读',
    slug: '/articles/...',
  },
  // 更多文章...
];
```

## 🛠 技术栈

- **框架** - [Next.js 14](https://nextjs.org/)
- **语言** - [TypeScript](https://www.typescriptlang.org/)
- **样式** - [Tailwind CSS](https://tailwindcss.com/)
- **部署** - [Vercel](https://vercel.com/)

## 📦 构建和部署

### 构建

```bash
npm run build
```

### 本地测试

```bash
npm run start
```

### 部署到 Vercel

1. 将项目推送到 GitHub
2. 在 [Vercel](https://vercel.com) 上连接仓库
3. Vercel 会自动部署

## 📖 未来规划

- [ ] 集成 MDX 支持详细文章内容
- [ ] 添加订阅电子邮件功能
- [ ] 实现评论和互动功能
- [ ] 添加搜索功能
- [ ] 内容变现（模板、课程）

## 📄 许可证

MIT

## 🙏 支持

如有问题或建议，欢迎提出 Issue 或联系作者。

---

**注意** - 所有的占位符内容（[待填充]）都可以根据实际需要替换为真实的项目内容。
