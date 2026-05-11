import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // 创建场景模板
  await prisma.sceneTemplate.createMany({
    data: [
      { name: '餐饮', description: '适合餐厅、咖啡厅等餐饮场所' },
      { name: '体育', description: '适合健身房、篮球馆等体育场所' },
      { name: '美容', description: '适合理发店、美容院等场所' },
      { name: '零售', description: '适合服装店、便利店等零售场所' },
      { name: '教育', description: '适合培训机构、学校等教育场所' },
      { name: '医疗', description: '适合医院、诊所等医疗场所' },
    ],
    skipDuplicates: true,
  });

  // 创建风格模板
  await prisma.styleTemplate.createMany({
    data: [
      { name: '时尚潮流', description: '现代、时尚的视频风格' },
      { name: '温馨治愈', description: '温暖、舒适的视频风格' },
      { name: '动感活力', description: '充满活力、动感的视频风格' },
      { name: '高端大气', description: '高端、大气的视频风格' },
      { name: '简约清新', description: '简约、清新的视频风格' },
      { name: '复古怀旧', description: '复古、怀旧的视频风格' },
      { name: '创意搞怪', description: '创意、搞怪的视频风格' },
      { name: '专业商务', description: '专业、商务的视频风格' },
    ],
    skipDuplicates: true,
  });

  // 创建Prompt配置
  await prisma.promptConfig.createMany({
    data: [
      {
        type: 'director_prompt',
        content: 'You are a professional video director specializing in short videos for local businesses. Based on the following information, create a comprehensive video direction plan.\n\nStore Name: {storeName}\nStore Type: {storeType}\nMarketing Goal: {marketingGoal}\nVideo Style: {videoStyle}\n\nPlease provide:\n1. Video positioning\n2. Target audience\n3. Recommended duration\n4. Recommended structure\n5. Creation strategy\n6. Photography strategy',
        isActive: true,
      },
      {
        type: 'screenwriter_prompt',
        content: 'You are a professional screenwriter specializing in short videos for local businesses. Based on the following information, create a compelling script.\n\nStore Name: {storeName}\nStore Type: {storeType}\nMarketing Goal: {marketingGoal}\nVideo Style: {videoStyle}\nDirector Plan: {directorPlan}\n\nPlease provide:\n1. Title suggestions\n2. Hook\n3. Full script\n4. CTA\n5. Subtitle draft',
        isActive: true,
      },
      {
        type: 'cinematography_prompt',
        content: 'You are a professional cinematographer specializing in short videos for local businesses. Based on the following information, create a detailed shot plan.\n\nStore Name: {storeName}\nStore Type: {storeType}\nVideo Style: {videoStyle}\nDirector Plan: {directorPlan}\nScript: {script}\n\nPlease provide for each shot:\n1. Shot number\n2. Shot content\n3. Scene\n4. Camera movement\n5. Duration\n6. Suggestion',
        isActive: true,
      },
      {
        type: 'editor_prompt',
        content: 'You are a professional video editor specializing in short videos for local businesses. Based on the following information, create a comprehensive editing plan.\n\nStore Name: {storeName}\nStore Type: {storeType}\nVideo Style: {videoStyle}\nDirector Plan: {directorPlan}\nScript: {script}\nShot Plan: {shotPlan}\n\nPlease provide:\n1. Editing rhythm\n2. Subtitle style\n3. BGM suggestion\n4. Transition suggestion\n5. Cover copy suggestion',
        isActive: true,
      },
      {
        type: 'reference_video_analysis_prompt',
        content: 'You are a professional video analyst. Please analyze the following reference video and extract key elements that can be applied to our video.\n\nReference Video URL: {referenceVideo}\n\nPlease provide:\n1. Video style\n2. Editing techniques\n3. Key elements\n4. Suggestions for our video',
        isActive: true,
      },
    ],
    skipDuplicates: true,
  });

  // 创建API配置
  await prisma.apiConfig.createMany({
    data: [
      {
        name: 'OpenAI API',
        endpoint: 'https://api.openai.com/v1/chat/completions',
        apiKey: 'sk-********************',
        isActive: true,
      },
      {
        name: 'Google Cloud API',
        endpoint: 'https://api.google.com/ai',
        apiKey: '********************',
        isActive: false,
      },
    ],
    skipDuplicates: true,
  });

  console.log('Seed data created successfully!');
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });