import { Injectable } from '@nestjs/common';
import { PrismaService } from '../utils/prisma.service';
import { UpdatePromptDto } from './dto/update-prompt.dto';
import { UpdateApiDto } from './dto/update-api.dto';

@Injectable()
export class AdminService {
  constructor(private prisma: PrismaService) {}

  async getPrompts() {
    return this.prisma.promptConfig.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async updatePrompt(id: number, updatePromptDto: UpdatePromptDto) {
    return this.prisma.promptConfig.update({
      where: { id },
      data: updatePromptDto,
    });
  }

  async getApis() {
    return this.prisma.apiConfig.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async updateApi(id: number, updateApiDto: UpdateApiDto) {
    return this.prisma.apiConfig.update({
      where: { id },
      data: updateApiDto,
    });
  }
}