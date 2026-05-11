import React from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Link } from 'next/link';

const mockTasks = [
  {
    id: 1,
    name: '咖啡店宣传视频',
    storeName: '星巴克咖啡',
    storeType: '咖啡店',
    status: '完成',
    createdAt: '2026-03-24',
    completedAt: '2026-03-24',
  },
  {
    id: 2,
    name: '餐厅菜品展示',
    storeName: '海底捞火锅',
    storeType: '餐饮',
    status: '处理中',
    createdAt: '2026-03-25',
  },
  {
    id: 3,
    name: '篮球馆活动宣传',
    storeName: 'NBA篮球馆',
    storeType: '体育场馆',
    status: '待处理',
    createdAt: '2026-03-25',
  },
  {
    id: 4,
    name: '理发店造型展示',
    storeName: 'Tony老师理发店',
    storeType: '理发店',
    status: '完成',
    createdAt: '2026-03-23',
    completedAt: '2026-03-23',
  },
  {
    id: 5,
    name: '健身房会员招募',
    storeName: '力美健健身房',
    storeType: '健身房',
    status: '完成',
    createdAt: '2026-03-22',
    completedAt: '2026-03-22',
  },
];

const TasksPage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">历史任务</h1>
        <Button className="btn-primary">
          <Link href="/create-task">创建新任务</Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {mockTasks.map((task) => (
          <Card key={task.id} className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-lg font-semibold">{task.name}</h2>
                <p className="text-gray-500 dark:text-gray-400 mt-1">
                  {task.storeName} | {task.storeType}
                </p>
                <div className="flex items-center mt-2 text-sm text-gray-500 dark:text-gray-400">
                  <span>创建时间：{task.createdAt}</span>
                  {task.completedAt && (
                    <span className="ml-4">完成时间：{task.completedAt}</span>
                  )}
                </div>
              </div>
              <div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  task.status === '完成' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                  task.status === '处理中' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
                  'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
                }`}>
                  {task.status}
                </span>
                <div className="mt-4 flex space-x-2">
                  <Button size="sm" className="btn-primary">
                    <Link href={`/tasks/${task.id}`}>查看详情</Link>
                  </Button>
                  {task.status === '完成' && (
                    <Button size="sm" className="btn-outline">
                      <Link href={`/result`}>查看结果</Link>
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default TasksPage;