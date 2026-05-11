# AI实体门店短视频自动生成平台 - 前端

## 项目简介

这是一个面向实体门店商家的短视频自动生成平台，用户可以通过上传门店照片/视频素材、选择视频风格、输入参考视频链接，让系统自动生成适合抖音/本地生活平台的短视频方案。

## 技术栈

- Next.js 14+
- TypeScript
- TailwindCSS
- Shadcn/ui
- Zustand
- React Hook Form
- Axios

## 目录结构

```
ai-store-frontend/
├── public/            # 静态资源
├── src/               # 源代码
│   ├── app/           # Next.js 应用路由
│   │   ├── login/     # 登录页
│   │   ├── register/  # 注册页
│   │   ├── create-task/ # 创建视频任务页
│   │   ├── result/    # AI结果页
│   │   ├── tasks/     # 历史任务列表页
│   │   ├── profile/   # 个人中心页
│   │   └── admin/     # 管理后台页
│   ├── components/    # 组件
│   │   └── ui/        # UI组件
│   ├── lib/           # 工具库
│   ├── store/         # 状态管理
│   └── types/         # TypeScript类型定义
├── .eslintrc.json     # ESLint配置
├── next.config.js     # Next.js配置
├── package.json       # 项目依赖
├── postcss.config.js  # PostCSS配置
├── tailwind.config.js # TailwindCSS配置
└── tsconfig.json      # TypeScript配置
```

## 安装步骤

1. 克隆项目

```bash
git clone <repository-url>
cd ai-store-frontend
```

2. 安装依赖

```bash
npm install
```

## 启动步骤

1. 开发环境

```bash
npm run dev
```

2. 生产环境

```bash
npm run build
npm start
```

## 页面说明

- **登录页**：用户登录入口
- **注册页**：新用户注册
- **首页工作台**：查看任务统计和最近任务
- **创建视频任务页**：5步向导式流程，包括门店基础信息、视频风格、参考视频、素材上传和确认生成
- **AI结果页**：展示AI生成的视频方案，包括导演、编剧、摄影和后期结果
- **历史任务列表页**：查看所有历史任务
- **任务详情页**：查看单个任务的详细信息
- **个人中心页**：管理个人信息和账户安全
- **管理后台**：管理场景、风格、Prompt和API配置

## 注意事项

- 前端默认运行在 `http://localhost:3000`
- 后端API默认地址为 `http://localhost:3001`
- 如需修改API地址，请修改 `src/lib/api.ts` 文件
