import { Injectable } from '@nestjs/common';

@Injectable()
export class MockStorageProvider {
  async uploadFile(file: any, path: string) {
    // Mock上传文件
    return {
      url: `/uploads${path}`,
      path: path,
      size: file.size,
      type: file.type,
    };
  }

  async deleteFile(path: string) {
    // Mock删除文件
    return {
      success: true,
      message: '文件删除成功',
    };
  }

  async getFileUrl(path: string) {
    // Mock获取文件URL
    return {
      url: `/uploads${path}`,
      expiresAt: new Date(Date.now() + 3600000), // 1小时后过期
    };
  }
}