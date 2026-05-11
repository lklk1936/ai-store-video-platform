import React from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

const mockDirectorResult = {
  videoPosition: '本地生活服务推广',
  targetAudience: '18-35岁年轻群体，注重生活品质，喜欢尝试新事物',
  recommendedDuration: '15-30秒',
  recommendedStructure: '开场吸引注意力 → 产品/服务展示 → 优势突出 → 行动号召',
  creationStrategy: '以情感共鸣为主，结合门店特色，突出独特卖点',
  photographyStrategy: '运用明亮的光线，多角度展示，突出细节和质感',
};

const mockScreenwriterResult = {
  titleSuggestions: ['【探店】这家咖啡店也太适合打卡了吧！', '隐藏在巷子里的宝藏咖啡店', '咖啡爱好者必去的打卡圣地'],
  hook: '你见过会发光的咖啡吗？',
  scriptBody: '镜头1：推开店门，铃铛响起，温暖的灯光洒在木质桌椅上。\n镜头2：咖啡师熟练地制作咖啡，蒸汽缓缓上升。\n镜头3：顾客品尝咖啡，露出满意的笑容。\n镜头4：店内环境展示，绿植、书籍、温馨的装饰。',
  cta: '点击定位，来体验不一样的咖啡时光！',
  subtitleDraft: '0:00 欢迎来到我们的咖啡店\n0:05 每一杯咖啡都是匠心制作\n0:10 舒适的环境，贴心的服务\n0:15 快来打卡吧！',
};

const mockCinematographyResult = [
  { shotNumber: 1, shotContent: '店门口全景，推开门的动作', scene: '全景', cameraMovement: '推镜头', duration: '3秒', suggestion: '使用稳定器，保持画面流畅' },
  { shotNumber: 2, shotContent: '咖啡师制作咖啡的特写', scene: '特写', cameraMovement: '固定镜头', duration: '5秒', suggestion: '聚焦手部动作，突出专业感' },
  { shotNumber: 3, shotContent: '咖啡倒入杯中的慢动作', scene: '特写', cameraMovement: '固定镜头', duration: '4秒', suggestion: '使用高速摄影，捕捉细节' },
  { shotNumber: 4, shotContent: '店内环境全景', scene: '全景', cameraMovement: '摇镜头', duration: '6秒', suggestion: '缓慢摇动，展示整体环境' },
  { shotNumber: 5, shotContent: '顾客品尝咖啡的表情', scene: '中景', cameraMovement: '固定镜头', duration: '3秒', suggestion: '捕捉真实自然的表情' },
];

const mockEditorResult = {
  editingRhythm: '轻快节奏，每个镜头2-3秒，保持视觉冲击力',
  subtitleStyle: '简约白色字体，黑色描边，位置在画面下方',
  bgmSuggestion: '轻松愉快的爵士音乐，音量适中，衬托氛围',
  transitionSuggestion: '淡入淡出，轻微的缩放过渡，保持流畅感',
  coverCopySuggestion: '【打卡推荐】隐藏在城市中的咖啡天堂',
};

const ResultPage = () => {
  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('已复制到剪贴板');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">AI视频方案结果</h1>
        <Button className="btn-primary">保存方案</Button>
      </div>

      {/* 导演结果 */}
      <Card className="result-card">
        <div className="result-card-header">
          <h2 className="text-lg font-semibold">1）导演结果</h2>
          <div className="action-buttons">
            <Button size="sm" className="btn-outline">编辑</Button>
            <Button size="sm" className="btn-outline">重新生成</Button>
          </div>
        </div>
        <div className="result-card-content">
          <div className="result-item">
            <span className="result-item-label">视频定位</span>
            <div className="flex items-center">
              <span className="result-item-value flex-1">{mockDirectorResult.videoPosition}</span>
              <button
                onClick={() => handleCopy(mockDirectorResult.videoPosition)}
                className="text-gray-500 hover:text-primary"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </button>
            </div>
          </div>
          <div className="result-item">
            <span className="result-item-label">目标受众</span>
            <div className="flex items-center">
              <span className="result-item-value flex-1">{mockDirectorResult.targetAudience}</span>
              <button
                onClick={() => handleCopy(mockDirectorResult.targetAudience)}
                className="text-gray-500 hover:text-primary"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </button>
            </div>
          </div>
          <div className="result-item">
            <span className="result-item-label">推荐时长</span>
            <div className="flex items-center">
              <span className="result-item-value flex-1">{mockDirectorResult.recommendedDuration}</span>
              <button
                onClick={() => handleCopy(mockDirectorResult.recommendedDuration)}
                className="text-gray-500 hover:text-primary"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </button>
            </div>
          </div>
          <div className="result-item">
            <span className="result-item-label">推荐结构</span>
            <div className="flex items-center">
              <span className="result-item-value flex-1">{mockDirectorResult.recommendedStructure}</span>
              <button
                onClick={() => handleCopy(mockDirectorResult.recommendedStructure)}
                className="text-gray-500 hover:text-primary"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </button>
            </div>
          </div>
          <div className="result-item">
            <span className="result-item-label">创作策略</span>
            <div className="flex items-center">
              <span className="result-item-value flex-1">{mockDirectorResult.creationStrategy}</span>
              <button
                onClick={() => handleCopy(mockDirectorResult.creationStrategy)}
                className="text-gray-500 hover:text-primary"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </Card>

      {/* 编剧结果 */}
      <Card className="result-card">
        <div className="result-card-header">
          <h2 className="text-lg font-semibold">2）编剧结果</h2>
          <div className="action-buttons">
            <Button size="sm" className="btn-outline">编辑</Button>
            <Button size="sm" className="btn-outline">重新生成</Button>
          </div>
        </div>
        <div className="result-card-content">
          <div className="result-item">
            <span className="result-item-label">标题建议</span>
            <div className="flex items-start">
              <ul className="result-item-value flex-1 list-disc list-inside space-y-1">
                {mockScreenwriterResult.titleSuggestions.map((title, index) => (
                  <li key={index}>{title}</li>
                ))}
              </ul>
              <button
                onClick={() => handleCopy(mockScreenwriterResult.titleSuggestions.join('\n'))}
                className="text-gray-500 hover:text-primary mt-1"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </button>
            </div>
          </div>
          <div className="result-item">
            <span className="result-item-label">钩子</span>
            <div className="flex items-center">
              <span className="result-item-value flex-1">{mockScreenwriterResult.hook}</span>
              <button
                onClick={() => handleCopy(mockScreenwriterResult.hook)}
                className="text-gray-500 hover:text-primary"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </button>
            </div>
          </div>
          <div className="result-item">
            <span className="result-item-label">完整脚本</span>
            <div className="flex items-start">
              <pre className="result-item-value flex-1 whitespace-pre-wrap">{mockScreenwriterResult.scriptBody}</pre>
              <button
                onClick={() => handleCopy(mockScreenwriterResult.scriptBody)}
                className="text-gray-500 hover:text-primary mt-1"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </button>
            </div>
          </div>
          <div className="result-item">
            <span className="result-item-label">CTA</span>
            <div className="flex items-center">
              <span className="result-item-value flex-1">{mockScreenwriterResult.cta}</span>
              <button
                onClick={() => handleCopy(mockScreenwriterResult.cta)}
                className="text-gray-500 hover:text-primary"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </button>
            </div>
          </div>
          <div className="result-item">
            <span className="result-item-label">字幕稿</span>
            <div className="flex items-start">
              <pre className="result-item-value flex-1 whitespace-pre-wrap">{mockScreenwriterResult.subtitleDraft}</pre>
              <button
                onClick={() => handleCopy(mockScreenwriterResult.subtitleDraft)}
                className="text-gray-500 hover:text-primary mt-1"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </Card>

      {/* 摄影结果 */}
      <Card className="result-card">
        <div className="result-card-header">
          <h2 className="text-lg font-semibold">3）摄影结果</h2>
          <div className="action-buttons">
            <Button size="sm" className="btn-outline">编辑</Button>
            <Button size="sm" className="btn-outline">重新生成</Button>
          </div>
        </div>
        <div className="result-card-content">
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="px-4 py-2 text-left">镜头编号</th>
                  <th className="px-4 py-2 text-left">镜头内容</th>
                  <th className="px-4 py-2 text-left">景别</th>
                  <th className="px-4 py-2 text-left">运镜</th>
                  <th className="px-4 py-2 text-left">时长</th>
                  <th className="px-4 py-2 text-left">建议</th>
                </tr>
              </thead>
              <tbody>
                {mockCinematographyResult.map((shot) => (
                  <tr key={shot.shotNumber} className="border-b border-gray-200 dark:border-gray-700">
                    <td className="px-4 py-3">{shot.shotNumber}</td>
                    <td className="px-4 py-3">{shot.shotContent}</td>
                    <td className="px-4 py-3">{shot.scene}</td>
                    <td className="px-4 py-3">{shot.cameraMovement}</td>
                    <td className="px-4 py-3">{shot.duration}</td>
                    <td className="px-4 py-3">{shot.suggestion}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 flex justify-end">
            <button
              onClick={() => handleCopy(mockCinematographyResult.map(shot => Object.values(shot).join('\t')).join('\n'))}
              className="text-primary hover:underline text-sm"
            >
              复制表格内容
            </button>
          </div>
        </div>
      </Card>

      {/* 后期结果 */}
      <Card className="result-card">
        <div className="result-card-header">
          <h2 className="text-lg font-semibold">4）后期结果</h2>
          <div className="action-buttons">
            <Button size="sm" className="btn-outline">编辑</Button>
            <Button size="sm" className="btn-outline">重新生成</Button>
          </div>
        </div>
        <div className="result-card-content">
          <div className="result-item">
            <span className="result-item-label">剪辑节奏</span>
            <div className="flex items-center">
              <span className="result-item-value flex-1">{mockEditorResult.editingRhythm}</span>
              <button
                onClick={() => handleCopy(mockEditorResult.editingRhythm)}
                className="text-gray-500 hover:text-primary"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </button>
            </div>
          </div>
          <div className="result-item">
            <span className="result-item-label">字幕风格</span>
            <div className="flex items-center">
              <span className="result-item-value flex-1">{mockEditorResult.subtitleStyle}</span>
              <button
                onClick={() => handleCopy(mockEditorResult.subtitleStyle)}
                className="text-gray-500 hover:text-primary"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </button>
            </div>
          </div>
          <div className="result-item">
            <span className="result-item-label">BGM</span>
            <div className="flex items-center">
              <span className="result-item-value flex-1">{mockEditorResult.bgmSuggestion}</span>
              <button
                onClick={() => handleCopy(mockEditorResult.bgmSuggestion)}
                className="text-gray-500 hover:text-primary"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </button>
            </div>
          </div>
          <div className="result-item">
            <span className="result-item-label">转场</span>
            <div className="flex items-center">
              <span className="result-item-value flex-1">{mockEditorResult.transitionSuggestion}</span>
              <button
                onClick={() => handleCopy(mockEditorResult.transitionSuggestion)}
                className="text-gray-500 hover:text-primary"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </button>
            </div>
          </div>
          <div className="result-item">
            <span className="result-item-label">封面文案</span>
            <div className="flex items-center">
              <span className="result-item-value flex-1">{mockEditorResult.coverCopySuggestion}</span>
              <button
                onClick={() => handleCopy(mockEditorResult.coverCopySuggestion)}
                className="text-gray-500 hover:text-primary"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ResultPage;