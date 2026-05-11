import React from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Link } from 'next/link';
import { useRouter } from 'next/router';

const mockTaskDetail = {
  id: 1,
  name: '咖啡店宣传视频',
  storeName: '星巴克咖啡',
  storeType: '咖啡店',
  marketingGoal: '增加客流量，提高品牌知名度',
  videoStyle: '温馨治愈',
  referenceVideo: 'https://www.douyin.com/video/1234567890',
  materials: [
    { id: 1, name: 'coffee1.jpg', type: 'image', size: '1.2 MB' },
    { id: 2, name: 'coffee2.mp4', type: 'video', size: '15.6 MB' },
    { id: 3, name: 'coffee3.jpg', type: 'image', size: '850 KB' },
  ],
  status: '完成',
  createdAt: '2026-03-24 10:30:00',
  completedAt: '2026-03-24 11:15:00',
  aiResult: {
    director: {
      videoPosition: '本地生活服务推广',
      targetAudience: '18-35岁年轻群体，注重生活品质，喜欢尝试新事物',
    },
    screenwriter: {
      titleSuggestions: ['【探店】这家咖啡店也太适合打卡了吧！', '隐藏在巷子里的宝藏咖啡店'],
    },
  },
};

const TaskDetailPage = () => {
  const router = useRouter();
  const { id } = router.query;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">任务详情</h1>
        <Button className="btn-outline">
          <Link href="/tasks">返回列表</Link>
        </Button>
      </div>

      <Card className="mb-6">
        <h2 className="text-lg font-semibold mb-4">任务基本信息</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-gray-500 dark:text-gray-400">任务名称</p>
            <p className="font-medium">{mockTaskDetail.name}</p>
          </div>
          <div>
            <p className="text-gray-500 dark:text-gray-400">门店名称</p>
            <p className="font-medium">{mockTaskDetail.storeName}</p>
          </div>
          <div>
            <p className="text-gray-500 dark:text-gray-400">门店类型</p>
            <p className="font-medium">{mockTaskDetail.storeType}</p>
          </div>
          <div>
            <p className="text-gray-500 dark:text-gray-400">营销目标</p>
            <p className="font-medium">{mockTaskDetail.marketingGoal}</p>
          </div>
          <div>
            <p className="text-gray-500 dark:text-gray-400">视频风格</p>
            <p className="font-medium">{mockTaskDetail.videoStyle}</p>
          </div>
          <div>
            <p className="text-gray-500 dark:text-gray-400">参考视频</p>
            <a href={mockTaskDetail.referenceVideo} target="_blank" rel="noopener noreferrer" className="font-medium text-primary hover:underline">
              {mockTaskDetail.referenceVideo}
            </a>
          </div>
          <div>
            <p className="text-gray-500 dark:text-gray-400">状态</p>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
              mockTaskDetail.status === '完成' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
              mockTaskDetail.status === '处理中' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
              'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
            }`}>
              {mockTaskDetail.status}
            </span>
          </div>
          <div>
            <p className="text-gray-500 dark:text-gray-400">创建时间</p>
            <p className="font-medium">{mockTaskDetail.createdAt}</p>
          </div>
          {mockTaskDetail.completedAt && (
            <div>
              <p className="text-gray-500 dark:text-gray-400">完成时间</p>
              <p className="font-medium">{mockTaskDetail.completedAt}</p>
            </div>
          )}
        </div>
      </Card>

      <Card className="mb-6">
        <h2 className="text-lg font-semibold mb-4">上传素材</h2>
        <div className="space-y-3">
          {mockTaskDetail.materials.map((material) => (
            <div key={material.id} className="flex items-center justify-between p-3 bg-gray-100 dark:bg-gray-700 rounded-md">
              <div className="flex items-center">
                <div className="file-preview bg-gray-200 dark:bg-gray-600 w-10 h-10 flex items-center justify-center mr-3">
                  {material.type === 'image' ? (
                    <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  )}
                </div>
                <div>
                  <p className="font-medium">{material.name}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{material.size}</p>
                </div>
              </div>
              <Button size="sm" className="btn-outline">
                下载
              </Button>
            </div>
          ))}
        </div>
      </Card>

      <Card className="mb-6">
        <h2 className="text-lg font-semibold mb-4">AI 结果概览</h2>
        <div className="space-y-4">
          <div>
            <p className="text-gray-500 dark:text-gray-400">视频定位</p>
            <p className="font-medium">{mockTaskDetail.aiResult.director.videoPosition}</p>
          </div>
          <div>
            <p className="text-gray-500 dark:text-gray-400">目标受众</p>
            <p className="font-medium">{mockTaskDetail.aiResult.director.targetAudience}</p>
          </div>
          <div>
            <p className="text-gray-500 dark:text-gray-400">标题建议</p>
            <ul className="list-disc list-inside space-y-1">
              {mockTaskDetail.aiResult.screenwriter.titleSuggestions.map((title, index) => (
                <li key={index} className="font-medium">{title}</li>
              ))}
            </ul>
          </div>
        </div>
      </Card>

      <div className="flex justify-end space-x-4">
        <Button className="btn-outline">
          <Link href="/tasks">返回列表</Link>
        </Button>
        {mockTaskDetail.status === '完成' && (
          <Button className="btn-primary">
            <Link href="/result">查看完整结果</Link>
          </Button>
        )}
      </div>
    </div>
  );
};

export default TaskDetailPage;