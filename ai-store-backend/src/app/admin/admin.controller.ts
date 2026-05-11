import { Controller, Get, Put, Body, Param } from '@nestjs/common';
import { AdminService } from './admin.service';
import { UpdatePromptDto } from './dto/update-prompt.dto';
import { UpdateApiDto } from './dto/update-api.dto';

@Controller('api')
export class AdminController {
  constructor(private adminService: AdminService) {}

  @Get('prompts')
  async getPrompts() {
    return this.adminService.getPrompts();
  }

  @Put('prompts/:id')
  async updatePrompt(@Param('id') id: string, @Body() updatePromptDto: UpdatePromptDto) {
    return this.adminService.updatePrompt(Number(id), updatePromptDto);
  }

  @Get('apis')
  async getApis() {
    return this.adminService.getApis();
  }

  @Put('apis/:id')
  async updateApi(@Param('id') id: string, @Body() updateApiDto: UpdateApiDto) {
    return this.adminService.updateApi(Number(id), updateApiDto);
  }
}