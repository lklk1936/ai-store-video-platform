# AI实体门店短视频自动生成平台

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-14+-black?style=flat-square&logo=next.js" alt="Next.js">
  <img src="https://img.shields.io/badge/NestJS-10-E0234E?style=flat-square&logo=nestjs" alt="NestJS">
  <img src="https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript" alt="TypeScript">
  <img src="https://img.shields.io/badge/Prisma-5.0-2D3748?style=flat-square&logo=prisma" alt="Prisma">
  <img src="https://img.shields.io/badge/MySQL-8.0-4479A1?style=flat-square&logo=mysql" alt="MySQL">
</p>

<p align="center">
  <b>面向实体门店商家的AI短视频自动生成SaaS平台</b>
</p>

## 项目简介

AI实体门店短视频自动生成平台是一个专为餐饮、咖啡店、篮球馆、理发店等实体门店商家设计的短视频内容创作工具。商家只需上传门店照片/视频素材、选择视频风格、输入参考视频链接，系统即可通过多智能体AI协作，自动生成适合抖音/本地生活平台的完整短视频方案。

### 核心功能

- **5步向导式任务流程**：降低使用门槛，引导商家快速创建视频任务
- **多智能体AI工作流**：导演→编剧→摄影→后期，全流程自动化
- **完整的视频方案输出**：策划方案、文案脚本、分镜头脚本、运镜建议、剪辑建议、字幕建议、封面文案
- **SaaS产品形态**：支持多租户、任务管理、历史记录、个人中心

## 技术架构

### 前端技术栈

| 技术 | 版本 | 用途 |
|------|------|------|
| Next.js | 14+ | React框架，支持SSR/SSG |
| TypeScript | 5.2+ | 类型安全 |
| TailwindCSS | 3.3+ | 原子化CSS框架 |
| Shadcn/ui | - | UI组件库 |
| Zustand | 4.4+ | 状态管理 |
| React Hook Form | 7.47+ | 表单处理 |
| Axios | 1.6+ | HTTP客户端 |

### 后端技术栈

| 技术 | 版本 | 用途 |
|------|------|------|
| NestJS | 10+ | Node.js框架 |
| TypeScript | 5.1+ | 类型安全 |
| Prisma ORM | 5.0+ | 数据库ORM |
| MySQL | 8.0+ | 关系型数据库 |
| JWT | - | 身份认证 |
| Multer | - | 文件上传 |

## 功能模块

### 前端页面

| 页面 | 功能描述 |
|------|----------|
| 登录/注册 | 用户认证，JWT Token管理 |
| 首页工作台 | 任务统计、最近任务、数据可视化 |
| 创建任务 | 5步向导：基础信息→视频风格→参考视频→素材上传→确认生成 |
| AI结果页 | 分岗位展示导演、编剧、摄影、后期结果，支持复制/编辑/重新生成 |
| 历史任务 | 任务列表、状态管理、分页展示 |
| 任务详情 | 任务信息、素材管理、AI结果概览 |
| 个人中心 | 个人信息、账户安全、API密钥管理 |
| 管理后台 | 场景管理、风格管理、Prompt配置、API配置 |

### 后端API

| 模块 | API | 功能 |
|------|-----|------|
| Auth | POST /api/auth/register | 用户注册 |
| Auth | POST /api/auth/login | 用户登录 |
| Video Tasks | POST /api/video-tasks | 创建视频任务 |
| Video Tasks | GET /api/video-tasks | 获取任务列表 |
| Video Tasks | GET /api/video-tasks/:id | 获取任务详情 |
| Video Tasks | POST /api/video-tasks/:id/regenerate | 重新生成方案 |
| Video Tasks | DELETE /api/video-tasks/:id | 删除任务 |
| Upload | POST /api/upload | 文件上传 |
| Templates | GET /api/scenes | 获取场景模板 |
| Templates | GET /api/styles | 获取风格模板 |
| Admin | GET /api/prompts | 获取Prompt配置 |
| Admin | PUT /api/prompts/:id | 更新Prompt配置 |
| Admin | GET /api/apis | 获取API配置 |
| Admin | PUT /api/apis/:id | 更新API配置 |

## AI工作流设计

### 多智能体协作架构

```
InputNormalizer → DirectorAgent → ScreenwriterAgent → CinematographyAgent → EditorAgent → Save Result
```

### Agent职责

| Agent | 职责 | 输出内容 |
|-------|------|----------|
| **DirectorAgent** | 导演 | 视频定位、目标受众、推荐时长、推荐结构、创作策略、摄影策略 |
| **ScreenwriterAgent** | 编剧 | 标题建议、钩子、完整脚本、CTA、字幕稿 |
| **CinematographyAgent** | 摄影 | 镜头编号、镜头内容、景别、运镜、时长、建议 |
| **EditorAgent** | 后期 | 剪辑节奏、字幕风格、BGM建议、转场建议、封面文案建议 |

### Provider抽象层

预留三个Provider接口，便于后续接入真实AI服务：

- **AIModelProvider**：generateDirectorPlan、generateScript、generateShotPlan、generateEditPlan
- **VideoGenerationProvider**：parseReferenceVideo、generateVoice、cloneVoice、autoSubtitle、autoEdit、generateAvatar、generateFinalVideo
- **StorageProvider**：uploadFile、deleteFile、getFileUrl

## 数据库设计

### 核心表结构

| 表名 | 说明 |
|------|------|
| users | 用户表 |
| video_tasks | 视频任务表，AI结果使用JSON字段存储 |
| materials | 素材表 |
| scene_templates | 场景模板表 |
| style_templates | 风格模板表 |
| prompt_configs | Prompt配置表 |
| api_configs | API配置表 |

## 快速开始

### 环境要求

- Node.js 18+
- MySQL 8.0+
- npm 9+

### 安装步骤

1. **克隆项目**

```bash
git clone https://github.com/lklk1936/ai-store-video-platform.git
cd ai-store-video-platform
```

2. **安装前端依赖**

```bash
cd ai-store-frontend
npm install
```

3. **安装后端依赖**

```bash
cd ../ai-store-backend
npm install
```

4. **配置数据库**

在 `ai-store-backend` 目录下创建 `.env` 文件：

```env
DATABASE_URL="mysql://username:password@localhost:3306/ai_store"
```

5. **初始化数据库**

```bash
npm run db:generate
npm run db:push
npm run db:seed
```

### 启动项目

1. **启动后端服务**

```bash
cd ai-store-backend
npm run start:dev
```

后端服务运行在 http://localhost:3001

2. **启动前端服务**

```bash
cd ai-store-frontend
npm run dev
```

前端服务运行在 http://localhost:3000

## 项目亮点

### 1. 完整的SaaS产品形态
- 用户认证与权限管理
- 多租户任务隔离
- 管理后台配置能力

### 2. 可扩展的AI工作流
- 多智能体协作架构
- Provider抽象层设计
- 支持Mock/真实AI服务切换

### 3. 工程化实践
- TypeScript全栈类型安全
- Prisma ORM类型生成
- 模块化代码组织
- RESTful API设计

### 4. 用户体验优化
- 5步向导式流程
- 响应式UI设计
- 深色/浅色模式
- 加载状态管理

## 后续规划

- [ ] 自动剪辑功能
- [ ] 自动字幕烧录
- [ ] AI配音与声音克隆
- [ ] 数字人出镜
- [ ] 一键生成成片
- [ ] 小程序版本
- [ ] 商用版付费功能

## 贡献指南

欢迎提交Issue和Pull Request！

## 许可证

MIT License

## 联系方式

- GitHub: [@lklk1936](https://github.com/lklk1936)
- Email: your-email@example.com

---

<p align="center">
  如果这个项目对您有帮助，请给个 ⭐ Star 支持一下！
</p>
