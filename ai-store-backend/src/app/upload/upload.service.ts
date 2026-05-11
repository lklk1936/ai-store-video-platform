import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class UploadService {
  private uploadDir = path.join(__dirname, '..', '..', '..', 'uploads');

  constructor() {
    // 确保上传目录存在
    if (!fs.existsSync(this.uploadDir)) {
      fs.mkdirSync(this.uploadDir, { recursive: true });
    }
  }

  async uploadFiles(files: Express.Multer.File[]) {
    const uploadedFiles = [];

    for (const file of files) {
      const fileName = `${Date.now()}-${file.originalname}`;
      const filePath = path.join(this.uploadDir, fileName);

      // 保存文件
      fs.writeFileSync(filePath, file.buffer);

      uploadedFiles.push({
        name: file.originalname,
        type: file.mimetype,
        size: `${Math.round(file.size / 1024)} KB`,
        path: `/uploads/${fileName}`,
      });
    }

    return uploadedFiles;
  }

  async deleteFile(filePath: string) {
    const fullPath = path.join(this.uploadDir, path.basename(filePath));
    if (fs.existsSync(fullPath)) {
      fs.unlinkSync(fullPath);
    }
  }
}