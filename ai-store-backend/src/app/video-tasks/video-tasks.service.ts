import { Injectable } from '@nestjs/common';
import { PrismaService } from '../utils/prisma.service';
import { CreateVideoTaskDto } from './dto/create-video-task.dto';
import { AiWorkflowService } from '../ai/ai-workflow.service';

@Injectable()
export class VideoTasksService {
  constructor(
    private prisma: PrismaService,
    private aiWorkflowService: AiWorkflowService,
  ) {}

  async create(createVideoTaskDto: CreateVideoTaskDto) {
    const { storeName, storeType, marketingGoal, videoStyle, referenceVideo, materials, userId } = createVideoTaskDto;

    // 创建视频任务
    const videoTask = await this.prisma.videoTask.create({
      data: {
        name: `${storeName}视频方案`,
        storeName,
        storeType,
        marketingGoal,
        videoStyle,
        referenceVideo,
        status: 'pending',
        userId,
        materials: {
          create: materials.map(material => ({
            name: material.name,
            type: material.type,
            size: material.size,
            path: material.path,
          })),
        },
      },
      include: {
        materials: true,
      },
    });

    // 异步执行AI工作流
    this.aiWorkflowService.executeWorkflow(videoTask.id);

    return videoTask;
  }

  async findAll() {
    return this.prisma.videoTask.findMany({
      include: {
        materials: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(id: number) {
    return this.prisma.videoTask.findUnique({
      where: { id },
      include: {
        materials: true,
      },
    });
  }

  async regenerate(id: number) {
    // 更新任务状态为处理中
    await this.prisma.videoTask.update({
      where: { id },
      data: {
        status: 'processing',
      },
    });

    // 重新执行AI工作流
    await this.aiWorkflowService.executeWorkflow(id);

    return this.prisma.videoTask.findUnique({
      where: { id },
      include: {
        materials: true,
      },
    });
  }

  async remove(id: number) {
    return this.prisma.videoTask.delete({
      where: { id },
    });
  }
}