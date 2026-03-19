# Time Annual App - 项目文档

**Time Annual App** 是一个基于最新现代 Web 技术栈构建的前端应用端项目。

## 🛠 技术栈 (Tech Stack)

该项目使用了最新的前端技术生态，主要包括：

- **核心框架:** [Next.js 16](https://nextjs.org/) (使用 App Router 架构)
- **UI 库:** [React 19](https://react.dev/)
- **语言:** [TypeScript](https://www.typescriptlang.org/) (提供强类型检查)
- **样式方案:** [Tailwind CSS v4](https://tailwindcss.com/) (实用优先的 CSS 框架)
- **组件库:** 
  - [shadcn/ui](https://ui.shadcn.com/) (可定制的 UI 组件，例如基础 Button)
  - [@base-ui/react](https://base-ui.com/) 
- **状态管理:** [Zustand](https://github.com/pmndrs/zustand) (轻量级且快速的 React 状态管理)
- **图标:** [Lucide React](https://lucide.dev/)
- **动画:** tw-animate-css (结合 Tailwind 的动画方案)

## 📁 目录结构 (Project Structure)

主要的业务逻辑和代码都集中在 `src/` 目录下：

```text
time-annual-app/
├── src/
│   ├── app/                # Next.js App Router 目录 (包含页面和布局)
│   │   ├── globals.css     # 全局样式文件
│   │   ├── layout.tsx      # 根布局组件 (Root Layout)
│   │   └── page.tsx        # 首页组件 (Home Page)
│   ├── components/         # 可复用的通用 UI 组件库
│   │   └── ui/             # 存放 shadcn/ui 基础组件 (如 button.tsx)
│   └── lib/                # 工具函数和公共逻辑
│       └── utils.ts        # 常用的简易工具函数 (如处理 Tailwind class 的合并)
├── public/                 # 静态资源目录 (图片、字体、图标等)
├── package.json            # 项目依赖和脚本配置
├── next.config.ts          # Next.js 配置文件
├── tsconfig.json           # TypeScript 配置文件
└── eslint.config.mjs       # ESLint 代码规范检查配置
```

## 🚀 核心架构与功能说明

1. **App Router 页面路由机制**：该项目采用 Next.js 最新的 App Router（`src/app`），提供更强的嵌套路由布局和 React Server Components (RSC) 的默认支持。
2. **状态管理**：引入了 `zustand` 库，为应用的全局或复杂的组件状态管理提供了轻量化解决方案，避免了繁杂的 Context 或 Redux 模板代码。
3. **UI 与样式**：采用了 `Tailwind CSS 4.x` 构建原子化样式，结合 `shadcn/ui` 及 `@base-ui/react` 高效构建复用度高、可访问性强的 UI 组件，同时保证整体设计一致性与灵活性。例如项目初期已经安装和配置好对各类基本 UI 进行自由封装的准备。
4. **代码规范**：配置了极严格的类型检查 (TypeScript) 及基于最新 ESLint 9 的代码静态检查。

## 💻 本地开发指南 (Getting Started)

### 安装依赖

首先，请确保使用 Node.js >= 20，推荐使用 `npm` 或者 `pnpm`。

```bash
# 进入项目目录
cd time-annual-app

# 安装所有的 node_modules 依赖
npm install 
# 或者 yarn install / pnpm install
```

### 启动开发服务器

执行以下命令来启动本地开发服务器，默认将在 `http://localhost:3000` 运行项目:

```bash
npm run dev
# 或者 yarn dev / pnpm dev
```
打开你的浏览器访问 [http://localhost:3000](http://localhost:3000) 即可开始调试。页面具有热更新功能（Hot-reload），您修改 `src/app/page.tsx` 可以立刻看到效果。

### 其他可用脚本

在开发或部署时，还可以使用以下脚本指令：

- `npm run build`: 构建用于生产环境的项目包。
- `npm run start`: 启动经过生产构建后的项目。
- `npm run lint`: 执行代码检查并提供修正提示。

---
📝 *本文档根据项目的初始化结构、现有依赖和代码自动梳理生成，将随着业务需求和主要页面组件模块的增加而持续更新完善。*
