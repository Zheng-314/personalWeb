'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Home() {
  const [isNavOpen, setIsNavOpen] = useState(false);

  const navItems = [
    { id: 'doing', label: '我在做什么' },
    { id: 'direction', label: '当前方向' },
    { id: 'projects', label: '精选作品' },
  ];
  return (
    <div className="flex">
      {/* Left Sidebar Navigation */}
      <nav
        className={`fixed left-0 top-0 h-screen bg-white border-r border-gray-100 pt-32 transition-all duration-300 z-40 overflow-hidden ${
          isNavOpen ? 'w-64 border-r border-gray-100' : 'w-0 border-r-0'
        }`}
      >
        <div className="px-6 py-8">
          <div className="space-y-2">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setIsNavOpen(false)}
                className="block px-4 py-3 text-gray-600 hover:text-black hover:bg-gray-50 rounded-lg transition-all duration-200 text-sm font-medium"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Overlay when nav is open */}
      {isNavOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={() => setIsNavOpen(false)}
        />
      )}

      <div className={`flex-1 transition-all duration-300 ${
        isNavOpen ? 'ml-64' : 'ml-0'
      }`}>


        {/* Hero Section */}
        <section className="max-w-4xl mx-auto px-4 py-20 md:py-32 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-black mb-4 leading-tight">
          AI 产品经理 & 创业者
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          记录在 AI 产品、用户体验设计、项目实践方向的成长轨迹，分享方法论与思考。
        </p>
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <Link
            href="/projects"
            className="px-8 py-3 bg-black text-white rounded hover:bg-gray-800 transition-colors"
          >
            查看作品
          </Link>
          <a
            href="https://github.com/Zheng-314"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 border border-gray-300 text-black rounded hover:border-black transition-colors"
          >
            GitHub
          </a>
        </div>
      </section>

        {/* What I Do Section */}
        <section id="doing" className="bg-white py-16 md:py-24 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-black mb-12 text-center">我在做什么</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="border border-gray-200 rounded-lg p-6 hover:border-black transition-colors">
              <h3 className="text-lg font-bold text-black mb-3">AI 产品思考</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                思考 AI 产品的设计理念、人机交互，以及 AI 时代产品经理的核心能力。
              </p>
            </div>

            {/* Card 2 */}
            <div className="border border-gray-200 rounded-lg p-6 hover:border-black transition-colors">
              <h3 className="text-lg font-bold text-black mb-3">项目与原型</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                将想法转化为可工作的原型和项目，在实践中磨炼产品和技术能力。
              </p>
            </div>

            {/* Card 3 */}
            <div className="border border-gray-200 rounded-lg p-6 hover:border-black transition-colors">
              <h3 className="text-lg font-bold text-black mb-3">学习与复盘</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                记录学习过程，总结经验教训，沉淀方法论，形成可复用的知识体系。
              </p>
            </div>
          </div>
        </div>
      </section>

        {/* Featured Projects Section */}
        <section id="projects" className="max-w-4xl mx-auto px-4 py-16 md:py-24 scroll-mt-20">
        <h2 className="text-3xl font-bold text-black mb-12 text-center">精选作品</h2>
        <div className="space-y-6">
          {/* Project 1 - 心灵笔记 */}
          <div className="border border-gray-200 rounded-lg p-6 hover:border-black transition-colors">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="text-xl font-bold text-black">心灵笔记</h3>
                <p className="text-gray-600 text-sm mt-1">心情记录 + 心情统计 + 精美词句积累的日记类 APP</p>
              </div>
              <div className="flex gap-2">
                <span className="text-xs text-gray-600">产品</span>
                <span className="text-xs text-gray-600">Web</span>
              </div>
            </div>
            <p className="text-gray-600 text-sm mb-4">为学生和职场人打造的情感表达和管理工具，通过日记记录、情绪追踪、数据统计和词句收藏，帮助用户更好地理解和管理自己的情绪。</p>
            <div className="flex gap-4 text-sm">
              <a href="http://43.139.184.29" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800">体验产品 →</a>
            </div>
          </div>

          {/* Project 2 - 数鉴古钱 */}
          <div className="border border-gray-200 rounded-lg p-6 hover:border-black transition-colors">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="text-xl font-bold text-black">数鉴古钱</h3>
                <p className="text-gray-600 text-sm mt-1">基于深度学习的古钱币AI鉴定系统</p>
              </div>
              <div className="flex gap-2">
                <span className="text-xs text-gray-600">AI</span>
              </div>
            </div>
            <p className="text-gray-600 text-sm mb-4">通过深度学习算法和计算机视觉技术，实现古钱币的智能鉴定。用户拍摄钱币正反面照片，系统自动分析钱币的材质、文字图案、锈色包浆等特征，输出真伪判断及版式分类。</p>
            <div className="flex gap-4 text-sm">
              <span className="text-gray-400">开发中...</span>
            </div>
          </div>

          {/* Project 3 - 剑雨 */}
          <div className="border border-gray-200 rounded-lg p-6 hover:border-black transition-colors">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="text-xl font-bold text-black">剑雨 - Sword Rain</h3>
                <p className="text-gray-600 text-sm mt-1">使用MediaPipe和PyGame实现的炫酷手势控制剑雨效果程序</p>
              </div>
              <div className="flex gap-2">
                <span className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded">AI</span>
              </div>
            </div>
            <p className="text-gray-600 text-sm mb-4">通过摄像头实时手部追踪和手势识别，实现交互式剑阵效果。握拳使剑阵收缩，张手使剑阵扩散，300把动态剑形成粒子系统，带来沉浸式的手势控制体验。</p>
            <div className="flex gap-4 text-sm">
              <a href="https://github.com/Zheng-314/sword-rain" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800">查看代码 →</a>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link href="/projects" className="text-black hover:text-gray-600 font-semibold">
            查看全部作品 →
          </Link>
        </div>
      </section>
      </div>
    </div>
  );
}