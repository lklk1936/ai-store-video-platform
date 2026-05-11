import { Injectable } from '@nestjs/common';

interface InputData {
  storeName: string;
  storeType: string;
  marketingGoal: string;
  videoStyle: string;
  referenceVideo?: string;
  materials: any[];
  directorPlan?: any;
  script?: any;
  shotPlan?: any;
}

@Injectable()
export class MockAIModelProvider {
  async generateDirectorPlan(input: InputData) {
    // Mock导演结果
    return {
      videoPosition: '本地生活服务推广',
      targetAudience: '18-35岁年轻群体，注重生活品质，喜欢尝试新事物',
      recommendedDuration: '15-30秒',
      recommendedStructure: '开场吸引注意力 → 产品/服务展示 → 优势突出 → 行动号召',
      creationStrategy: '以情感共鸣为主，结合门店特色，突出独特卖点',
      photographyStrategy: '运用明亮的光线，多角度展示，突出细节和质感',
    };
  }

  async generateScript(input: InputData) {
    // Mock编剧结果
    return {
      titleSuggestions: [
        `【探店】${input.storeName}也太适合打卡了吧！`,
        `隐藏在巷子里的宝藏${input.storeType}`,
        `${input.storeType}爱好者必去的打卡圣地`,
      ],
      hook: '你见过会发光的咖啡吗？',
      scriptBody: `镜头1：推开店门，铃铛响起，温暖的灯光洒在木质桌椅上。\n镜头2：${input.storeType}师熟练地制作${input.storeType}，蒸汽缓缓上升。\n镜头3：顾客品尝${input.storeType}，露出满意的笑容。\n镜头4：店内环境展示，绿植、书籍、温馨的装饰。`,
      cta: `点击定位，来体验不一样的${input.storeType}时光！`,
      subtitleDraft: `0:00 欢迎来到我们的${input.storeName}\n0:05 每一杯${input.storeType}都是匠心制作\n0:10 舒适的环境，贴心的服务\n0:15 快来打卡吧！`,
    };
  }

  async generateShotPlan(input: InputData) {
    // Mock摄影结果
    return [
      { shotNumber: 1, shotContent: '店门口全景，推开门的动作', scene: '全景', cameraMovement: '推镜头', duration: '3秒', suggestion: '使用稳定器，保持画面流畅' },
      { shotNumber: 2, shotContent: `${input.storeType}师制作${input.storeType}的特写`, scene: '特写', cameraMovement: '固定镜头', duration: '5秒', suggestion: '聚焦手部动作，突出专业感' },
      { shotNumber: 3, shotContent: `${input.storeType}成品的特写`, scene: '特写', cameraMovement: '固定镜头', duration: '4秒', suggestion: '使用高速摄影，捕捉细节' },
      { shotNumber: 4, shotContent: '店内环境全景', scene: '全景', cameraMovement: '摇镜头', duration: '6秒', suggestion: '缓慢摇动，展示整体环境' },
      { shotNumber: 5, shotContent: '顾客品尝${input.storeType}的表情', scene: '中景', cameraMovement: '固定镜头', duration: '3秒', suggestion: '捕捉真实自然的表情' },
    ];
  }

  async generateEditPlan(input: InputData) {
    // Mock后期结果
    return {
      editingRhythm: '轻快节奏，每个镜头2-3秒，保持视觉冲击力',
      subtitleStyle: '简约白色字体，黑色描边，位置在画面下方',
      bgmSuggestion: '轻松愉快的爵士音乐，音量适中，衬托氛围',
      transitionSuggestion: '淡入淡出，轻微的缩放过渡，保持流畅感',
      coverCopySuggestion: `【打卡推荐】隐藏在城市中的${input.storeType}天堂`,
    };
  }
}