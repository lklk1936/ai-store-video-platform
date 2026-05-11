import { Module } from '@nestjs/common';
import { VideoTasksController } from './video-tasks.controller';
import { VideoTasksService } from './video-tasks.service';
import { AiWorkflowService } from '../ai/ai-workflow.service';

@Module({
  controllers: [VideoTasksController],
  providers: [VideoTasksService, AiWorkflowService],
  exports: [VideoTasksService],
})
export class VideoTasksModule {}