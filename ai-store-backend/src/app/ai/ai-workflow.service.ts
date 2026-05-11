import { Injectable } from '@nestjs/common';
import { PrismaService } from '../utils/prisma.service';
import { MockAIModelProvider } from '../providers/mock-ai-model.provider';
import { MockVideoGenerationProvider } from '../providers/mock-video-generation.provider';
import { MockStorageProvider } from '../providers/mock-storage.provider';

@Injectable()
export class AiWorkflowService {
  constructor(
    private prisma: PrismaService,
    private aiModelProvider: MockAIModelProvider,
    private videoGenerationProvider: MockVideoGenerationProvider,
    private storageProvider: MockStorageProvider,
  ) {}

  async executeWorkflow(videoTaskId: number) {
    // 更新任务状态为处理中
    await this.prisma.videoTask.update({
      where: { id: videoTaskId },
      data: { status: 'processing' },
    });

    try {
      // 获取任务信息
      const videoTask = await this.prisma.videoTask.findUnique({
        where: { id: videoTaskId },
        include: { materials: true },
      });

      if (!videoTask) {
        throw new Error('任务不存在');
      }

      // 1. 输入标准化
      const inputData = {
        storeName: videoTask.storeName,
        storeType: videoTask.storeType,
        marketingGoal: videoTask.marketingGoal,
        videoStyle: videoTask.videoStyle,
        referenceVideo: videoTask.referenceVideo,
        materials: videoTask.materials,
      };

      // 2. 执行导演Agent
      const directorResult = await this.aiModelProvider.generateDirectorPlan(inputData);

      // 3. 执行编剧Agent
      const screenwriterResult = await this.aiModelProvider.generateScript({
        ...inputData,
        directorPlan: directorResult,
      });

      // 4. 执行摄影Agent
      const cinematographyResult = await this.aiModelProvider.generateShotPlan({
        ...inputData,
        directorPlan: directorResult,
        script: screenwriterResult,
      });

      // 5. 执行后期Agent
      const editorResult = await this.aiModelProvider.generateEditPlan({
        ...inputData,
        directorPlan: directorResult,
        script: screenwriterResult,
        shotPlan: cinematographyResult,
      });

      // 6. 保存结果
      const aiResult = {
        director: directorResult,
        screenwriter: screenwriterResult,
        cinematography: cinematographyResult,
        editor: editorResult,
      };

      await this.prisma.videoTask.update({
        where: { id: videoTaskId },
        data: {
          status: 'completed',
          aiResult,
          completedAt: new Date(),
        },
      });

      return aiResult;
    } catch (error) {
      // 更新任务状态为失败
      await this.prisma.videoTask.update({
        where: { id: videoTaskId },
        data: { status: 'failed' },
      });

      throw error;
    }
  }
}