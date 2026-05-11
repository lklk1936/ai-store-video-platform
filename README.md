# AI实体门店短视频自动生成平台

## 项目简介

这是一个面向实体门店商家（如餐饮、咖啡店、篮球馆、理发店等）的短视频自动生成平台，用户可以通过上传门店照片/视频素材、选择视频风格、输入参考视频链接，让系统自动生成适合抖音/本地生活平台的短视频方案。

系统通过多个AI智能体协作，自动输出：
- 视频策划方案
- 文案脚本
- 分镜头脚本
- 运镜拍摄建议
- 剪辑建议
- 字幕建议
- 封面文案建议

后续还会扩展：
- 自动剪辑
- 自动字幕烧录
- AI配音
- 声音克隆
- 数字人出镜
- 一键生成成片
- 小程序商用版

## 技术栈

### 前端
- Next.js 14+
- TypeScript
- TailwindCSS
- Shadcn/ui
- Zustand
- React Hook Form
- Axios

### 后端
- NestJS
- TypeScript
- Prisma ORM
- MySQL
- Redis（预留）
- JWT 鉴权
- Multer 文件上传

## 项目结构

```
ai_store/
├── ai-store-frontend/ # 前端项目
├── ai-store-backend/  # 后端项目
└── README.md          # 项目说明
```

## 安装步骤

### 1. 前端安装

```bash
cd ai-store-frontend
npm install
```

### 2. 后端安装

```bash
cd ai-store-backend
npm install
```

### 3. 数据库配置

在 `ai-store-backend` 目录下创建 `.env` 文件：

```env
DATABASE_URL="mysql://username:password@localhost:3306/ai_store"
```

### 4. 数据库初始化

```bash
cd ai-store-backend
npm run db:generate
npm run db:push
npm run db:seed
```

## 启动步骤

### 1. 启动后端服务

```bash
cd ai-store-backend
npm run start:dev
```

后端默认运行在 `http://localhost:3001`

### 2. 启动前端服务

```bash
cd ai-store-frontend
npm run dev
```

前端默认运行在 `http://localhost:3000`

## 功能说明

### 前端功能
- **登录/注册**：用户认证
- **工作台**：查看任务统计和最近任务
- **创建任务**：5步向导式流程，包括门店基础信息、视频风格、参考视频、素材上传和确认生成
- **AI结果**：展示AI生成的视频方案，包括导演、编剧、摄影和后期结果
- **历史任务**：查看所有历史任务
- **任务详情**：查看单个任务的详细信息
- **个人中心**：管理个人信息和账户安全
- **管理后台**：管理场景、风格、Prompt和API配置

### 后端功能
- **用户认证**：注册、登录
- **视频任务管理**：创建、查询、更新、删除任务
- **文件上传**：支持图片和视频上传
- **模板管理**：场景和风格模板
- **管理后台**：Prompt和API配置
- **AI工作流**：多智能体协作生成视频方案

## AI工作流

后端实现了一个可扩展的AI多智能体工作流服务：

1. **DirectorAgent**（导演）：负责视频定位、目标受众、推荐时长、推荐结构、创作策略和摄影策略
2. **ScreenwriterAgent**（编剧）：负责标题建议、钩子、脚本正文、CTA和字幕稿
3. **CinematographyAgent**（摄影）：负责镜头编号、镜头内容、景别、运镜、时长和建议
4. **EditorAgent**（后期）：负责剪辑节奏、字幕风格、BGM建议、转场建议和封面文案建议

工作流执行顺序：
InputNormalizer → DirectorAgent → ScreenwriterAgent → CinematographyAgent → EditorAgent → Save Result

## 注意事项

- 前端默认运行在 `http://localhost:3000`
- 后端默认运行在 `http://localhost:3001`
- 数据库默认使用MySQL，端口为3306
- 目前使用的是Mock AI实现，后续可以替换为真实的API服务
- 如需修改配置，请修改相应的配置文件
