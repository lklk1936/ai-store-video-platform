import { Controller, Post, Get, Body, Param, Delete } from '@nestjs/common';
import { VideoTasksService } from './video-tasks.service';
import { CreateVideoTaskDto } from './dto/create-video-task.dto';

@Controller('api/video-tasks')
export class VideoTasksController {
  constructor(private videoTasksService: VideoTasksService) {}

  @Post()
  async create(@Body() createVideoTaskDto: CreateVideoTaskDto) {
    return this.videoTasksService.create(createVideoTaskDto);
  }

  @Get()
  async findAll() {
    return this.videoTasksService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.videoTasksService.findOne(Number(id));
  }

  @Post(':id/regenerate')
  async regenerate(@Param('id') id: string) {
    return this.videoTasksService.regenerate(Number(id));
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.videoTasksService.remove(Number(id));
  }
}