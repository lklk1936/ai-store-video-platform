import { Injectable } from '@nestjs/common';

@Injectable()
export class MockVideoGenerationProvider {
  async parseReferenceVideo(videoUrl: string) {
    // Mock解析参考视频
    return {
      duration: 15,
      resolution: '1080p',
      format: 'mp4',
      tags: ['探店', '美食', '打卡'],
    };
  }

  async generateVoice(text: string) {
    // Mock生成语音
    return {
      url: '/audio/voice.mp3',
      duration: 10,
      format: 'mp3',
    };
  }

  async cloneVoice(audioUrl: string, text: string) {
    // Mock克隆语音
    return {
      url: '/audio/cloned-voice.mp3',
      duration: 10,
      format: 'mp3',
    };
  }

  async autoSubtitle(videoUrl: string) {
    // Mock自动字幕
    return {
      subtitles: [
        { startTime: 0, endTime: 3, text: '欢迎来到我们的咖啡店' },
        { startTime: 3, endTime: 6, text: '每一杯咖啡都是匠心制作' },
        { startTime: 6, endTime: 9, text: '舒适的环境，贴心的服务' },
        { startTime: 9, endTime: 12, text: '快来打卡吧！' },
      ],
      format: 'srt',
    };
  }

  async autoEdit(footage: string[], script: string) {
    // Mock自动剪辑
    return {
      url: '/videos/edited-video.mp4',
      duration: 15,
      resolution: '1080p',
      format: 'mp4',
    };
  }

  async generateAvatar(prompt: string) {
    // Mock生成数字人
    return {
      url: '/avatars/avatar.png',
      format: 'png',
      resolution: '1024x1024',
    };
  }

  async generateFinalVideo(components: {
    footage: string[];
    script: string;
    voice: string;
    subtitles: string;
    bgm: string;
  }) {
    // Mock生成最终视频
    return {
      url: '/videos/final-video.mp4',
      duration: 30,
      resolution: '1080p',
      format: 'mp4',
    };
  }
}