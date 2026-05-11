import { Module } from '@nestjs/common';
import { AuthModule } from './app/auth/auth.module';
import { VideoTasksModule } from './app/video-tasks/video-tasks.module';
import { UploadModule } from './app/upload/upload.module';
import { TemplatesModule } from './app/templates/templates.module';
import { AdminModule } from './app/admin/admin.module';
import { PrismaModule } from './app/utils/prisma.module';

@Module({
  imports: [
    AuthModule,
    VideoTasksModule,
    UploadModule,
    TemplatesModule,
    AdminModule,
    PrismaModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}