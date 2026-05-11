import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';

const ProfilePage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-8">个人中心</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-2">
          <h2 className="text-lg font-semibold mb-6">个人信息</h2>
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">用户名</Label>
                <Input id="name" type="text" value="张三" className="mt-1" />
              </div>
              <div>
                <Label htmlFor="email">邮箱</Label>
                <Input id="email" type="email" value="zhangsan@example.com" className="mt-1" />
              </div>
            </div>
            <div>
              <Label htmlFor="phone">手机号</Label>
              <Input id="phone" type="tel" value="138****8888" className="mt-1" />
            </div>
            <div>
              <Label htmlFor="company">公司名称</Label>
              <Input id="company" type="text" value="某某公司" className="mt-1" />
            </div>
            <div className="flex justify-end">
              <Button className="btn-primary">保存修改</Button>
            </div>
          </form>
        </Card>

        <Card>
          <h2 className="text-lg font-semibold mb-6">账户安全</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 bg-gray-100 dark:bg-gray-700 rounded-md">
              <span>修改密码</span>
              <Button size="sm" className="btn-outline">操作</Button>
            </div>
            <div className="flex justify-between items-center p-3 bg-gray-100 dark:bg-gray-700 rounded-md">
              <span>绑定手机号</span>
              <Button size="sm" className="btn-outline">操作</Button>
            </div>
            <div className="flex justify-between items-center p-3 bg-gray-100 dark:bg-gray-700 rounded-md">
              <span>绑定邮箱</span>
              <Button size="sm" className="btn-outline">操作</Button>
            </div>
          </div>
        </Card>

        <Card className="md:col-span-3">
          <h2 className="text-lg font-semibold mb-6">API 密钥</h2>
          <div className="space-y-4">
            <div>
              <Label htmlFor="apiKey">API Key</Label>
              <div className="flex items-center mt-1">
                <Input id="apiKey" type="text" value="sk-********************" readOnly className="flex-1" />
                <Button className="ml-2 btn-outline">复制</Button>
                <Button className="ml-2 btn-outline">重置</Button>
              </div>
            </div>
            <div>
              <Label htmlFor="apiSecret">API Secret</Label>
              <div className="flex items-center mt-1">
                <Input id="apiSecret" type="text" value="secret_********************" readOnly className="flex-1" />
                <Button className="ml-2 btn-outline">复制</Button>
                <Button className="ml-2 btn-outline">重置</Button>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default ProfilePage;