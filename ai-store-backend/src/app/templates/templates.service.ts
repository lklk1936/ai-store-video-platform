import { Injectable } from '@nestjs/common';
import { PrismaService } from '../utils/prisma.service';

@Injectable()
export class TemplatesService {
  constructor(private prisma: PrismaService) {}

  async getScenes() {
    return this.prisma.sceneTemplate.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async getStyles() {
    return this.prisma.styleTemplate.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
  }
}