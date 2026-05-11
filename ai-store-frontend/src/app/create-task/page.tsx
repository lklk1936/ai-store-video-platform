import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';

const CreateTaskPage = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    storeName: '',
    storeType: '',
    marketingGoal: '',
    videoStyle: '',
    referenceVideo: '',
    materials: [] as File[],
  });

  const handleNext = () => {
    if (step < 5) {
      setStep(step + 1);
    }
  };

  const handlePrevious = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // 提交任务
    console.log('Form submitted:', formData);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFormData(prev => ({
        ...prev,
        materials: [...prev.materials, ...Array.from(e.target.files)],
      }));
    }
  };

  const removeFile = (index: number) => {
    setFormData(prev => ({
      ...prev,
      materials: prev.materials.filter((_, i) => i !== index),
    }));
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold mb-4">Step 1: 门店基础信息</h2>
            <div>
              <Label htmlFor="storeName">门店名称</Label>
              <Input
                id="storeName"
                type="text"
                placeholder="请输入门店名称"
                value={formData.storeName}
                onChange={(e) => setFormData({ ...formData, storeName: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="storeType">门店类型</Label>
              <Input
                id="storeType"
                type="text"
                placeholder="如：餐饮、咖啡店、篮球馆、理发店等"
                value={formData.storeType}
                onChange={(e) => setFormData({ ...formData, storeType: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="marketingGoal">营销目标</Label>
              <Input
                id="marketingGoal"
                type="text"
                placeholder="如：增加客流量、提高知名度、促销活动等"
                value={formData.marketingGoal}
                onChange={(e) => setFormData({ ...formData, marketingGoal: e.target.value })}
              />
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold mb-4">Step 2: 视频风格</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {['时尚潮流', '温馨治愈', '动感活力', '高端大气', '简约清新', '复古怀旧', '创意搞怪', '专业商务'].map((style) => (
                <Card
                  key={style}
                  className={`cursor-pointer transition-all duration-300 ${formData.videoStyle === style ? 'border-primary bg-primary/10' : 'hover:border-primary'}`}
                  onClick={() => setFormData({ ...formData, videoStyle: style })}
                >
                  <div className="text-center py-4">
                    <p className="font-medium">{style}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold mb-4">Step 3: 参考视频</h2>
            <div>
              <Label htmlFor="referenceVideo">参考视频链接（抖音链接）</Label>
              <Input
                id="referenceVideo"
                type="text"
                placeholder="请输入参考视频链接"
                value={formData.referenceVideo}
                onChange={(e) => setFormData({ ...formData, referenceVideo: e.target.value })}
              />
            </div>
          </div>
        );
      case 4:
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold mb-4">Step 4: 素材上传</h2>
            <div className="upload-area">
              <input
                type="file"
                multiple
                accept="image/*,video/*"
                onChange={handleFileChange}
                className="hidden"
                id="file-upload"
              />
              <label htmlFor="file-upload" className="cursor-pointer">
                <div className="flex flex-col items-center justify-center">
                  <svg className="w-12 h-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                  <p className="text-lg font-medium">点击或拖拽文件到此处上传</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">支持图片和视频文件</p>
                </div>
              </label>
            </div>
            <div className="space-y-2">
              {formData.materials.map((file, index) => (
                <div key={index} className="uploaded-file">
                  <div className="file-preview bg-gray-200 dark:bg-gray-600 flex items-center justify-center">
                    {file.type.startsWith('image/') ? (
                      <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    ) : (
                      <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    )}
                  </div>
                  <div className="file-info">
                    <p className="file-name truncate">{file.name}</p>
                    <p className="file-size">{Math.round(file.size / 1024)} KB</p>
                  </div>
                  <div className="file-actions">
                    <button
                      type="button"
                      className="text-danger hover:text-danger/80"
                      onClick={() => removeFile(index)}
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 5:
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold mb-4">Step 5: 确认生成</h2>
            <Card className="mb-6">
              <h3 className="text-lg font-medium mb-4">任务摘要</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-500 dark:text-gray-400">门店名称：</span>
                  <span>{formData.storeName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500 dark:text-gray-400">门店类型：</span>
                  <span>{formData.storeType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500 dark:text-gray-400">营销目标：</span>
                  <span>{formData.marketingGoal}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500 dark:text-gray-400">视频风格：</span>
                  <span>{formData.videoStyle}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500 dark:text-gray-400">参考视频：</span>
                  <span className="truncate max-w-xs">{formData.referenceVideo}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500 dark:text-gray-400">上传素材：</span>
                  <span>{formData.materials.length} 个文件</span>
                </div>
              </div>
            </Card>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              点击「生成视频方案」后，系统将通过AI智能体协作生成完整的视频方案，包括策划、脚本、分镜头等。
            </p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-8">创建视频任务</h1>

      <div className="step-indicator">
        {[1, 2, 3, 4, 5].map((stepNum) => (
          <React.Fragment key={stepNum}>
            <div className="step">
              <div className={`step-number ${
                stepNum === step ? 'active' : stepNum < step ? 'completed' : 'pending'
              }`}>
                {stepNum < step ? (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  stepNum
                )}
              </div>
              <span className="text-xs">
                {stepNum === 1 ? '基础信息' :
                 stepNum === 2 ? '视频风格' :
                 stepNum === 3 ? '参考视频' :
                 stepNum === 4 ? '素材上传' :
                 '确认生成'}
              </span>
            </div>
            {stepNum < 5 && (
              <div className={`step-line ${
                stepNum < step ? 'completed' : stepNum === step ? 'active' : 'pending'
              }`} />
            )}
          </React.Fragment>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="max-w-2xl">
        {renderStep()}

        <div className="flex justify-between mt-8">
          {step > 1 && (
            <Button
              type="button"
              className="btn-outline"
              onClick={handlePrevious}
            >
              上一步
            </Button>
          )}
          {step < 5 ? (
            <Button
              type="button"
              className="btn-primary"
              onClick={handleNext}
            >
              下一步
            </Button>
          ) : (
            <Button
              type="submit"
              className="btn-primary"
            >
              生成视频方案
            </Button>
          )}
        </div>
      </form>
    </div>
  );
};

export default CreateTaskPage;