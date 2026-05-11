import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Link } from 'next/link';

const LoginPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900">
      <div className="w-full max-w-md p-8 bg-white dark:bg-gray-800 rounded-lg shadow-md">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold">AI实体门店短视频平台</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-2">登录您的账户</p>
        </div>

        <form className="space-y-6">
          <div>
            <Label htmlFor="email">邮箱</Label>
            <Input id="email" type="email" placeholder="请输入邮箱" className="mt-1" />
          </div>

          <div>
            <Label htmlFor="password">密码</Label>
            <Input id="password" type="password" placeholder="请输入密码" className="mt-1" />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input
                id="remember"
                type="checkbox"
                className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
              />
              <Label htmlFor="remember" className="ml-2">
                记住我
              </Label>
            </div>

            <Link href="#" className="text-sm text-primary hover:underline">
              忘记密码？
            </Link>
          </div>

          <Button type="submit" className="w-full btn-primary">
            登录
          </Button>

          <div className="text-center mt-4">
            <p className="text-gray-500 dark:text-gray-400">
              还没有账户？
              <Link href="/register" className="text-primary hover:underline ml-1">
                立即注册
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;