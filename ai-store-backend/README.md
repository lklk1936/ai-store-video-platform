# AI实体门店短视频自动生成平台 - 后端

## 项目简介

这是一个面向实体门店商家的短视频自动生成平台的后端服务，提供用户认证、视频任务管理、文件上传、模板管理和AI工作流等功能。

## 技术栈

- NestJS
- TypeScript
- Prisma ORM
- MySQL
- Redis（预留）
- JWT 鉴权
- Multer 文件上传

## 目录结构

```
ai-store-backend/
├── prisma/           # Prisma配置和种子数据
│   ├── schema.prisma  # 数据库模型定义
│   └── seed.ts        # 种子数据
├── src/               # 源代码
│   ├── app/           # 应用模块
│   │   ├── auth/      # 认证模块
│   │   ├── video-tasks/ # 视频任务模块
│   │   ├── upload/    # 文件上传模块
│   │   ├── templates/ # 模板模块
│   │   ├── admin/     # 管理后台模块
│   │   ├── ai/        # AI工作流模块
│   │   ├── providers/ # 服务提供者抽象层
│   │   ├── services/  # 业务服务
│   │   └── utils/     # 工具类
│   ├── app.module.ts  # 应用模块
│   └── main.ts        # 主入口
├── .eslintrc.js       # ESLint配置
├── nest-cli.json      # NestJS配置
├── package.json       # 项目依赖
└── tsconfig.json      # TypeScript配置
```

## 安装步骤

1. 克隆项目

```bash
git clone <repository-url>
cd ai-store-backend
```

2. 安装依赖

```bash
npm install
```

3. 配置数据库

创建 `.env` 文件，添加数据库连接信息：

```env
DATABASE_URL="mysql://username:password@localhost:3306/ai_store"
```

4. 生成Prisma客户端

```bash
npm run db:generate
```

5. 推送数据库模型

```bash
npm run db:push
```

6. 初始化种子数据

```bash
npm run db:seed
```

## 启动步骤

1. 开发环境

```bash
npm run start:dev
```

2. 生产环境

```bash
npm run build
npm run start:prod
```

## API说明

### 认证API

- `POST /api/auth/register` - 用户注册
- `POST /api/auth/login` - 用户登录

### 视频任务API

- `POST /api/video-tasks` - 创建视频任务
- `GET /api/video-tasks` - 获取视频任务列表
- `GET /api/video-tasks/:id` - 获取视频任务详情
- `POST /api/video-tasks/:id/regenerate` - 重新生成视频方案
- `DELETE /api/video-tasks/:id` - 删除视频任务

### 文件上传API

- `POST /api/upload` - 上传文件

### 模板API

- `GET /api/scenes` - 获取场景模板
- `GET /api/styles` - 获取风格模板

### 管理后台API

- `GET /api/prompts` - 获取Prompt配置
- `PUT /api/prompts/:id` - 更新Prompt配置
- `GET /api/apis` - 获取API配置
- `PUT /api/apis/:id` - 更新API配置

## AI工作流

后端实现了一个可扩展的AI多智能体工作流服务：

1. **DirectorAgent**（导演）：负责视频定位、目标受众、推荐时长、推荐结构、创作策略和摄影策略
2. **ScreenwriterAgent**（编剧）：负责标题建议、钩子、脚本正文、CTA和字幕稿
3. **CinematographyAgent**（摄影）：负责镜头编号、镜头内容、景别、运镜、时长和建议
4. **EditorAgent**（后期）：负责剪辑节奏、字幕风格、BGM建议、转场建议和封面文案建议

工作流执行顺序：
InputNormalizer → DirectorAgent → ScreenwriterAgent → CinematographyAgent → EditorAgent → Save Result

## Provider抽象层

后端实现了三个Provider抽象层，用于未来扩展：

1. **AIModelProvider**：AI模型服务
2. **VideoGenerationProvider**：视频生成服务
3. **StorageProvider**：存储服务

目前使用的是Mock实现，后续可以替换为真实的API服务。

## 注意事项

- 后端默认运行在 `http://localhost:3001`
- 数据库默认使用MySQL，端口为3306
- 如需修改配置，请修改 `.env` 文件
