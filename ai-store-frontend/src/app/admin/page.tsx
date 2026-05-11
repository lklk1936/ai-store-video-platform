import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';

const AdminPage = () => {
  const [activeTab, setActiveTab] = useState('scenes');

  const mockScenes = [
    { id: 1, name: '餐饮', description: '适合餐厅、咖啡厅等餐饮场所' },
    { id: 2, name: '体育', description: '适合健身房、篮球馆等体育场所' },
    { id: 3, name: '美容', description: '适合理发店、美容院等场所' },
    { id: 4, name: '零售', description: '适合服装店、便利店等零售场所' },
  ];

  const mockStyles = [
    { id: 1, name: '时尚潮流', description: '现代、时尚的视频风格' },
    { id: 2, name: '温馨治愈', description: '温暖、舒适的视频风格' },
    { id: 3, name: '动感活力', description: '充满活力、动感的视频风格' },
    { id: 4, name: '高端大气', description: '高端、大气的视频风格' },
  ];

  const mockPrompts = [
    { id: 1, type: 'director_prompt', content: 'You are a professional video director...', isActive: true },
    { id: 2, type: 'screenwriter_prompt', content: 'You are a professional screenwriter...', isActive: true },
    { id: 3, type: 'cinematography_prompt', content: 'You are a professional cinematographer...', isActive: true },
    { id: 4, type: 'editor_prompt', content: 'You are a professional video editor...', isActive: true },
  ];

  const mockApis = [
    { id: 1, name: 'OpenAI API', endpoint: 'https://api.openai.com/v1/chat/completions', isActive: true },
    { id: 2, name: 'Google Cloud API', endpoint: 'https://api.google.com/ai', isActive: false },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'scenes':
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold">场景管理</h2>
              <Button className="btn-primary">添加场景</Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mockScenes.map((scene) => (
                <Card key={scene.id} className="p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-medium">{scene.name}</h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{scene.description}</p>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" className="btn-outline">编辑</Button>
                      <Button size="sm" className="btn-outline">删除</Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        );
      case 'styles':
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold">风格管理</h2>
              <Button className="btn-primary">添加风格</Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mockStyles.map((style) => (
                <Card key={style.id} className="p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-medium">{style.name}</h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{style.description}</p>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" className="btn-outline">编辑</Button>
                      <Button size="sm" className="btn-outline">删除</Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        );
      case 'prompts':
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold">Prompt 配置</h2>
              <Button className="btn-primary">添加 Prompt</Button>
            </div>
            <div className="space-y-4">
              {mockPrompts.map((prompt) => (
                <Card key={prompt.id} className="p-4">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center mb-2">
                        <h3 className="font-medium">{prompt.type}</h3>
                        <span className={`ml-2 px-2 py-0.5 rounded-full text-xs font-medium ${
                          prompt.isActive ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                          'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
                        }`}>
                          {prompt.isActive ? '启用' : '禁用'}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{prompt.content}</p>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" className="btn-outline">编辑</Button>
                      <Button size="sm" className="btn-outline">
                        {prompt.isActive ? '禁用' : '启用'}
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        );
      case 'apis':
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold">API 配置</h2>
              <Button className="btn-primary">添加 API</Button>
            </div>
            <div className="space-y-4">
              {mockApis.map((api) => (
                <Card key={api.id} className="p-4">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center mb-2">
                        <h3 className="font-medium">{api.name}</h3>
                        <span className={`ml-2 px-2 py-0.5 rounded-full text-xs font-medium ${
                          api.isActive ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                          'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
                        }`}>
                          {api.isActive ? '启用' : '禁用'}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{api.endpoint}</p>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" className="btn-outline">编辑</Button>
                      <Button size="sm" className="btn-outline">
                        {api.isActive ? '禁用' : '启用'}
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-8">管理后台</h1>

      <div className="mb-6 border-b border-gray-200 dark:border-gray-700">
        <nav className="flex space-x-8">
          <button
            onClick={() => setActiveTab('scenes')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'scenes' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'}`}
          >
            场景管理
          </button>
          <button
            onClick={() => setActiveTab('styles')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'styles' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'}`}
          >
            风格管理
          </button>
          <button
            onClick={() => setActiveTab('prompts')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'prompts' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'}`}
          >
            Prompt 配置
          </button>
          <button
            onClick={() => setActiveTab('apis')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'apis' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'}`}
          >
            API 配置
          </button>
        </nav>
      </div>

      {renderContent()}
    </div>
  );
};

export default AdminPage;