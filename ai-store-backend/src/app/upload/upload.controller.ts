import { Controller, Post, UseInterceptors, UploadedFiles, HttpStatus } from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import { UploadService } from './upload.service';

@Controller('api/upload')
export class UploadController {
  constructor(private uploadService: UploadService) {}

  @Post()
  @UseInterceptors(FilesInterceptor('files'))
  async uploadFiles(@UploadedFiles() files: Express.Multer.File[]) {
    const uploadedFiles = await this.uploadService.uploadFiles(files);
    return {
      status: HttpStatus.OK,
      message: '文件上传成功',
      data: uploadedFiles,
    };
  }
}