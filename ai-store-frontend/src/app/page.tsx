import React from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const mockData = [
  { name: '周一', tasks: 12 },
  { name: '周二', tasks: 19 },
  { name: '周三', tasks: 15 },
  { name: '周四', tasks: 25 },
  { name: '周五', tasks: 22 },
  { name: '周六', tasks: 8 },
  { name: '周日', tasks: 5 },
];

const recentTasks = [
  {
    id: 1,
    name: '咖啡店宣传视频',
    status: '完成',
    createdAt: '2026-03-24',
  },
  {
    id: 2,
    name: '餐厅菜品展示',
    status: '处理中',
    createdAt: '2026-03-25',
  },
  {
    id: 3,
    name: '篮球馆活动宣传',
    status: '待处理',
    createdAt: '2026-03-25',
  },
];

const HomePage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">AI实体门店短视频工作台</h1>
        <Button className="btn-primary">创建新任务</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-2">总任务数</h2>
          <p className="text-3xl font-bold">42</p>
          <p className="text-sm text-green-500 mt-2">+12% 较上周</p>
        </Card>
        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-2">已完成任务</h2>
          <p className="text-3xl font-bold">35</p>
          <p className="text-sm text-green-500 mt-2">+8% 较上周</p>
        </Card>
        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-2">处理中任务</h2>
          <p className="text-3xl font-bold">7</p>
          <p className="text-sm text-yellow-500 mt-2">+2 较昨日</p>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 p-6">
          <h2 className="text-lg font-semibold mb-4">任务趋势</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="tasks" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-4">最近任务</h2>
          <div className="space-y-4">
            {recentTasks.map((task) => (
              <div key={task.id} className="flex justify-between items-center p-3 bg-gray-100 dark:bg-gray-700 rounded-md">
                <div>
                  <p className="font-medium">{task.name}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{task.createdAt}</p>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  task.status === '完成' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                  task.status === '处理中' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
                  'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
                }`}>
                  {task.status}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default HomePage;