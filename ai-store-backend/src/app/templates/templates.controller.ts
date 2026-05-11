import { Controller, Get } from '@nestjs/common';
import { TemplatesService } from './templates.service';

@Controller('api')
export class TemplatesController {
  constructor(private templatesService: TemplatesService) {}

  @Get('scenes')
  async getScenes() {
    return this.templatesService.getScenes();
  }

  @Get('styles')
  async getStyles() {
    return this.templatesService.getStyles();
  }
}