import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Link } from 'next/link';

const RegisterPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900">
      <div className="w-full max-w-md p-8 bg-white dark:bg-gray-800 rounded-lg shadow-md">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold">AI实体门店短视频平台</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-2">创建新账户</p>
        </div>

        <form className="space-y-6">
          <div>
            <Label htmlFor="name">用户名</Label>
            <Input id="name" type="text" placeholder="请输入用户名" className="mt-1" />
          </div>

          <div>
            <Label htmlFor="email">邮箱</Label>
            <Input id="email" type="email" placeholder="请输入邮箱" className="mt-1" />
          </div>

          <div>
            <Label htmlFor="password">密码</Label>
            <Input id="password" type="password" placeholder="请输入密码" className="mt-1" />
          </div>

          <div>
            <Label htmlFor="confirmPassword">确认密码</Label>
            <Input id="confirmPassword" type="password" placeholder="请确认密码" className="mt-1" />
          </div>

          <Button type="submit" className="w-full btn-primary">
            注册
          </Button>

          <div className="text-center mt-4">
            <p className="text-gray-500 dark:text-gray-400">
              已有账户？
              <Link href="/login" className="text-primary hover:underline ml-1">
                立即登录
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;