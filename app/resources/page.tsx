'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Resources() {
  const [isNavOpen, setIsNavOpen] = useState(true);

  const navItems = [
    { id: 'books', label: '推荐书单' },
    { id: 'tools', label: '工具推荐' },
    { id: 'learning', label: '学习路径' },
    { id: 'info', label: '咨询获取' },
  ];

  return (
    <div className="flex">
      {/* Left Sidebar Navigation */}
      <nav
        className={`fixed left-0 top-0 h-screen bg-white border-r border-gray-100 pt-32 transition-all duration-300 z-40 overflow-hidden ${
          isNavOpen ? 'w-48 border-r border-gray-100' : 'w-0 border-r-0'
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
          className="fixed inset-0 bg-black bg-opacity-50 lg:hidden z-30"
          onClick={() => setIsNavOpen(false)}
        />
      )}

      <div className={`flex-1 transition-all duration-300 ${
        isNavOpen ? 'ml-48' : 'ml-0'
      }`}>
        {/* Toggle Button */}
        <button
          onClick={() => setIsNavOpen(!isNavOpen)}
          className="fixed left-4 top-32 z-50 p-2 rounded-lg hover:bg-gray-100 transition-colors"
          aria-label="Toggle navigation"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isNavOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            )}
          </svg>
        </button>

        {/* Header */}
        <section className="max-w-4xl mx-auto px-4 py-16 md:py-24">
          <h1 className="text-4xl md:text-5xl font-bold text-black mb-6">资源推荐</h1>
          <p className="text-xl text-gray-600 max-w-2xl">
            分享我在 AI 产品、Web 开发过程中发现的优质书籍、工具和代码资源。
          </p>
        </section>

        {/* Books Section */}
        <section id="books" className="bg-white py-12 md:py-16 scroll-mt-20">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-black mb-10">推荐书单</h2>

          {/* AI Product Books */}
          <div className="mb-12">
            <h3 className="text-xl font-bold text-black mb-6 pb-3 border-b border-gray-200">
              AI 产品书单
            </h3>
            <div className="space-y-4">
              <div className="p-4 border border-gray-200 rounded hover:border-black transition-colors">
                <h4 className="font-bold text-black mb-1">《产品方法论》</h4>
                <p className="text-gray-600 text-sm mb-2">作者：俞军</p>
                <p className="text-gray-600 text-sm">系统阐述了产品设计的核心方法论，深入探讨用户体验与商业价值的关系，提供了实用的用户模型和交易模型框架，是产品经理必读的系统性著作。</p>
              </div>
              <div className="p-4 border border-gray-200 rounded hover:border-black transition-colors">
                <h4 className="font-bold text-black mb-1">《AI产品经理方法论》</h4>
                <p className="text-gray-600 text-sm mb-2">作者：李北北、白杰</p>
                <p className="text-gray-600 text-sm">专为AI时代设计的实用指南，系统梳理了AI产品的核心概念、设计原则和实践方法，帮助新手产品经理快速上手。</p>
              </div>
              <div className="p-4 border border-gray-200 rounded hover:border-black transition-colors">
                <h4 className="font-bold text-black mb-1">《启示录》</h4>
                <p className="text-gray-600 text-sm mb-2">作者：Marty Cagan</p>
                <p className="text-gray-600 text-sm">产品经理的经典启蒙著作，通过大量案例和实践经验阐述了如何打造成功的产品，是入门产品管理的必读秘籍。</p>
              </div>
            </div>
          </div>

          {/* Web Learning Books */}
          <div className="mb-12">
            <h3 className="text-xl font-bold text-black mb-6 pb-3 border-b border-gray-200">
              Web 学习书单
            </h3>
            <div className="space-y-4">
              <div className="p-4 border border-gray-200 rounded hover:border-black transition-colors">
                <h4 className="font-bold text-black mb-1">《用户体验要素》</h4>
                <p className="text-gray-600 text-sm mb-2">作者：Jesse James Garrett</p>
                <p className="text-gray-600 text-sm">系统阐述了Web设计过程中的用户体验要素，从战略层到表现层的完整框架，帮助设计师和产品经理理解用户体验的多个维度和层级关系。</p>
              </div>
              <div className="p-4 border border-gray-200 rounded hover:border-black transition-colors">
                <h4 className="font-bold text-black mb-1">《Don&apos;t Make Me Think》</h4>
                <p className="text-gray-600 text-sm mb-2">作者：Steve Krug</p>
                <p className="text-gray-600 text-sm">Web可用性设计的经典著作，强调用户导向的设计原则，认为好的设计首先应该让用户轻松理解和使用，简洁和易用永远大于装饰。</p>
              </div>
            </div>
          </div>

          {/* Mindset Books */}
          <div className="mb-12">
            <h3 className="text-xl font-bold text-black mb-6 pb-3 border-b border-gray-200">
              思维方式书单
            </h3>
            <div className="space-y-4">
              <div className="p-4 border border-gray-200 rounded hover:border-black transition-colors">
                <h4 className="font-bold text-black mb-1">《增长黑客》</h4>
                <p className="text-gray-600 text-sm mb-2">作者：Sean Ellis & Morgan Brown</p>
                <p className="text-gray-600 text-sm">揭示了互联网时代的增长逻辑，从理论方法到实战案例，展示如何通过创意运营和数据驱动实现低成本的爆发式增长。</p>
              </div>
              <div className="p-4 border border-gray-200 rounded hover:border-black transition-colors">
                <h4 className="font-bold text-black mb-1">《思考快与慢》</h4>
                <p className="text-gray-600 text-sm mb-2">作者：丹尼尔·卡尼曼</p>
                <p className="text-gray-600 text-sm">诺贝尔奖得主的经典之作，揭示了人类决策的两个思考系统（快速直觉与缓慢思考），帮助产品经理深刻理解用户行为背后的心理学原理。</p>
              </div>
              <div className="p-4 border border-gray-200 rounded hover:border-black transition-colors">
                <h4 className="font-bold text-black mb-1">《微观经济学原理》</h4>
                <p className="text-gray-600 text-sm mb-2">作者：N. Gregory Mankiw</p>
                <p className="text-gray-600 text-sm">系统讲解了经济学的基本原理和模型，帮助产品经理从经济学视角理解市场现象、用户决策和商业运作的内在逻辑。</p>
              </div>
              <div className="p-4 border border-gray-200 rounded hover:border-black transition-colors">
                <h4 className="font-bold text-black mb-1">《纳瓦尔宝典》</h4>
                <p className="text-gray-600 text-sm mb-2">作者：纳瓦尔·拉维坎特</p>
                <p className="text-gray-600 text-sm">阐述了财富创造的本质、多维度的杠杆概念（人力杠杆、资本杠杆、产品杠杆）和复利的力量，是理解长期价值创造的必读之作。</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tools Section */}
      <section id="tools" className="bg-white py-12 md:py-16 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-black mb-10">工具推荐</h2>

          <div className="mb-12">
            <h3 className="text-xl font-bold text-black mb-6 pb-3 border-b border-gray-200">
              AI 工具
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <a
                href="#"
                className="p-4 border border-gray-200 rounded hover:border-black transition-colors group"
              >
                <h4 className="font-bold text-black mb-1 group-hover:text-blue-600">Claude Code</h4>
                <p className="text-gray-600 text-sm">最好的生成代码的 AI 工具，支持多种编程语言和框架，代码质量高效率低。</p>
              </a>
              <a
                href="#"
                className="p-4 border border-gray-200 rounded hover:border-black transition-colors group"
              >
                <h4 className="font-bold text-black mb-1 group-hover:text-blue-600">ChatGPT</h4>
                <p className="text-gray-600 text-sm">通用型 AI 助手，支持文本生成、问题解答、头脑风暴等多种用途。</p>
              </a>
              <a
                href="#"
                className="p-4 border border-gray-200 rounded hover:border-black transition-colors group"
              >
                <h4 className="font-bold text-black mb-1 group-hover:text-blue-600">DeepSeek</h4>
                <p className="text-gray-600 text-sm">高效能 AI 模型，特别擅长逻辑推理和代码分析，响应速度快。</p>
              </a>
              <a
                href="#"
                className="p-4 border border-gray-200 rounded hover:border-black transition-colors group"
              >
                <h4 className="font-bold text-black mb-1 group-hover:text-blue-600">Midjourney</h4>
                <p className="text-gray-600 text-sm">AI 图像生成工具，能根据文字描述生成高质量的插画和设计素材。</p>
              </a>
            </div>
          </div>

          <div className="mb-12">
            <h3 className="text-xl font-bold text-black mb-6 pb-3 border-b border-gray-200">
              原型工具
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <a
                href="#"
                className="p-4 border border-gray-200 rounded hover:border-black transition-colors group"
              >
                <h4 className="font-bold text-black mb-1 group-hover:text-blue-600">Figma AI</h4>
                <p className="text-gray-600 text-sm">专业设计工具的 AI 助手，支持自动排版、智能填充和设计建议。</p>
              </a>
              <a
                href="#"
                className="p-4 border border-gray-200 rounded hover:border-black transition-colors group"
              >
                <h4 className="font-bold text-black mb-1 group-hover:text-blue-600">Framer</h4>
                <p className="text-gray-600 text-sm">Web 交互原型设计工具，代码和设计完美融合，快速迭代原型。</p>
              </a>
              <a
                href="#"
                className="p-4 border border-gray-200 rounded hover:border-black transition-colors group"
              >
                <h4 className="font-bold text-black mb-1 group-hover:text-blue-600">Penpot</h4>
                <p className="text-gray-600 text-sm">开源设计工具，功能完整且免费，适合团队协作设计。</p>
              </a>
              <a
                href="#"
                className="p-4 border border-gray-200 rounded hover:border-black transition-colors group"
              >
                <h4 className="font-bold text-black mb-1 group-hover:text-blue-600">Protopie</h4>
                <p className="text-gray-600 text-sm">交互原型工具，支持复杂的交互设计和真实感预览。</p>
              </a>
            </div>
          </div>

          <div className="mb-12">
            <h3 className="text-xl font-bold text-black mb-6 pb-3 border-b border-gray-200">
              Web 开发工具
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <a
                href="#"
                className="p-4 border border-gray-200 rounded hover:border-black transition-colors group"
              >
                <h4 className="font-bold text-black mb-1 group-hover:text-blue-600">Next.js</h4>
                <p className="text-gray-600 text-sm">React 框架，提供服务端渲染和静态生成，开发体验顶级。</p>
              </a>
              <a
                href="#"
                className="p-4 border border-gray-200 rounded hover:border-black transition-colors group"
              >
                <h4 className="font-bold text-black mb-1 group-hover:text-blue-600">TypeScript</h4>
                <p className="text-gray-600 text-sm">JavaScript 超集，提供类型检查，大幅降低开发错误率。</p>
              </a>
              <a
                href="#"
                className="p-4 border border-gray-200 rounded hover:border-black transition-colors group"
              >
                <h4 className="font-bold text-black mb-1 group-hover:text-blue-600">Tailwind CSS</h4>
                <p className="text-gray-600 text-sm">工具优先的 CSS 框架，快速构建现代化设计，代码更简洁。</p>
              </a>
              <a
                href="#"
                className="p-4 border border-gray-200 rounded hover:border-black transition-colors group"
              >
                <h4 className="font-bold text-black mb-1 group-hover:text-blue-600">VS Code</h4>
                <p className="text-gray-600 text-sm">轻量级代码编辑器，扩展丰富，是前端开发的必备工具。</p>
              </a>
            </div>
          </div>

          <div className="mb-12">
            <h3 className="text-xl font-bold text-black mb-6 pb-3 border-b border-gray-200">
              生产力工具
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <a
                href="#"
                className="p-4 border border-gray-200 rounded hover:border-black transition-colors group"
              >
                <h4 className="font-bold text-black mb-1 group-hover:text-blue-600">Notion</h4>
                <p className="text-gray-600 text-sm">全能信息管理工具，集笔记、数据库、待办清单于一身。</p>
              </a>
              <a
                href="#"
                className="p-4 border border-gray-200 rounded hover:border-black transition-colors group"
              >
                <h4 className="font-bold text-black mb-1 group-hover:text-blue-600">Obsidian</h4>
                <p className="text-gray-600 text-sm">本地知识库工具，支持双链笔记，打造个人知识体系。</p>
              </a>
              <a
                href="#"
                className="p-4 border border-gray-200 rounded hover:border-black transition-colors group"
              >
                <h4 className="font-bold text-black mb-1 group-hover:text-blue-600">Linear</h4>
                <p className="text-gray-600 text-sm">项目管理工具，速度快界面简洁，适合敏捷开发团队。</p>
              </a>
              <a
                href="#"
                className="p-4 border border-gray-200 rounded hover:border-black transition-colors group"
              >
                <h4 className="font-bold text-black mb-1 group-hover:text-blue-600">Slack</h4>
                <p className="text-gray-600 text-sm">工作通讯平台，支持团队协作和文件共享，实时沟通高效。</p>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Paths */}
      <section id="learning" className="bg-white py-12 md:py-16 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-black mb-10">学习路径</h2>
          <div className="space-y-8">
            {/* Technology Path */}
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="font-bold text-black mb-4 text-lg">技术部分</h3>
              <div className="space-y-4 text-gray-600 text-sm">
                <div>
                  <p className="font-semibold text-black mb-2">① 编程基础</p>
                  <p className="ml-4">学习 Python 和 C++，掌握基本语法和常见函数，不需要复杂算法，重点是理解编程思想。</p>
                </div>
                <div>
                  <p className="font-semibold text-black mb-2">② 数据库基础</p>
                  <p className="ml-4">深入学习 SQL，掌握数据查询、操作和优化，这是后续 AI 应用的数据基础。</p>
                </div>
                <div>
                  <p className="font-semibold text-black mb-2">③ 计算机基础</p>
                  <p className="ml-4">学习计算机科学基础课程（网络、操作系统、数据结构等），建立完整的技术认知体系。</p>
                </div>
                <div>
                  <p className="font-semibold text-black mb-2">④ 数学基础</p>
                  <p className="ml-4">深入学习高等数学、线性代数和概率论，这是理解 AI 算法的基石。</p>
                </div>
                <div>
                  <p className="font-semibold text-black mb-2">⑤ AI 核心知识</p>
                  <p className="ml-4">循序渐进学习机器学习、深度学习、神经网络和大模型基础知识，了解各种 AI 概念和名词术语。</p>
                </div>
                <div>
                  <p className="font-semibold text-black mb-2">⑥ 体系化思考</p>
                  <p className="ml-4">在学习过程中不断总结反思，逐渐形成自己的 AI 知识体系和理解框架。</p>
                </div>
              </div>
            </div>

            {/* Mindset Path */}
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="font-bold text-black mb-4 text-lg">思维部分</h3>
              <div className="space-y-4 text-gray-600 text-sm">
                <div>
                  <p className="font-semibold text-black mb-2">① 用户接触</p>
                  <p className="ml-4">经常与真实用户交流和接触，深入理解他们的需求、痛点和期望。</p>
                </div>
                <div>
                  <p className="font-semibold text-black mb-2">② 持续提问</p>
                  <p className="ml-4">养成好奇心和提问习惯，通过问题驱动深度思考和洞察。</p>
                </div>
                <div>
                  <p className="font-semibold text-black mb-2">③ 行为观察</p>
                  <p className="ml-4">仔细观察用户行为，分析行为背后的真实意图和隐藏需求。</p>
                </div>
                <div>
                  <p className="font-semibold text-black mb-2">④ 产品思维</p>
                  <p className="ml-4">逐渐培养产品思维，学会从商业价值、用户价值和技术可行性综合考虑问题。</p>
                </div>
              </div>
            </div>

            {/* Project Path */}
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="font-bold text-black mb-4 text-lg">项目部分</h3>
              <div className="space-y-4 text-gray-600 text-sm">
                <div>
                  <p className="font-semibold text-black mb-2">① 输入输出平衡</p>
                  <p className="ml-4">有输入就要有输出，养成写读书笔记的习惯，记录理解和感受，而不是被动接收。</p>
                </div>
                <div>
                  <p className="font-semibold text-black mb-2">② 深度分析</p>
                  <p className="ml-4">写深度的产品分析文章，总结方法论的理解，分享自己的见解和洞察。</p>
                </div>
                <div>
                  <p className="font-semibold text-black mb-2">③ 观点输出</p>
                  <p className="ml-4">输入前沿的 AI 迭代信息时，及时输出自己的观点和文章，建立个人影响力。</p>
                </div>
                <div>
                  <p className="font-semibold text-black mb-2">④ 完整项目</p>
                  <p className="ml-4">尝试独立完成一个完整项目，从头到尾全流程体验：需求分析 → 产品设计 → 开发实现 → 测试部署 → 数据分析 → 迭代优化。</p>
                </div>
                <div>
                  <p className="font-semibold text-black mb-2">⑤ 闭环思维</p>
                  <p className="ml-4">形成从用户反馈到数据分析再到迭代的闭环，让项目持续成长。</p>
                </div>
                <div>
                  <p className="font-semibold text-black mb-2">⑥ 价值思考</p>
                  <p className="ml-4">始终思考商业价值和用户价值的关系，找到平衡点，打造真正有价值的产品。</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Information Sources Section */}
      <section id="info" className="bg-white py-12 md:py-16 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-black mb-10">咨询获取</h2>
          <p className="text-gray-600 mb-8 max-w-3xl">
            以下是我在AI行业关注的信息输入体系，包括官方资源、技术博客、社区讨论和行业报告，帮助保持对AI领域的最新洞察。
          </p>

          {/* Official Sources */}
          <div className="mb-12">
            <h3 className="text-xl font-bold text-black mb-6 pb-3 border-b border-gray-200">
              官方
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <a
                href="https://openai.com/blog"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 border border-gray-200 rounded hover:border-black transition-colors"
              >
                <h4 className="font-bold text-black mb-1">OpenAI Blog / Release Notes</h4>
                <p className="text-gray-600 text-sm">模型能力、价格、API 变化</p>
              </a>
              <a
                href="https://blogs.nvidia.com/ai/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 border border-gray-200 rounded hover:border-black transition-colors"
              >
                <h4 className="font-bold text-black mb-1">NVIDIA AI Blog</h4>
                <p className="text-gray-600 text-sm">成本、算力趋势</p>
              </a>
              <a
                href="https://www.anthropic.com/news"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 border border-gray-200 rounded hover:border-black transition-colors"
              >
                <h4 className="font-bold text-black mb-1">Anthropic Blog</h4>
                <p className="text-gray-600 text-sm">Claude模型更新与安全研究</p>
              </a>
              <a
                href="https://ai.meta.com/blog"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 border border-gray-200 rounded hover:border-black transition-colors"
              >
                <h4 className="font-bold text-black mb-1">Meta AI Blog</h4>
                <p className="text-gray-600 text-sm">开源模型与AI研究</p>
              </a>
              <a
                href="https://deepmind.google/blog"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 border border-gray-200 rounded hover:border-black transition-colors"
              >
                <h4 className="font-bold text-black mb-1">Google DeepMind Blog</h4>
                <p className="text-gray-600 text-sm">前沿AI研究与应用</p>
              </a>
              <a
                href="https://ai.googleblog.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 border border-gray-200 rounded hover:border-black transition-colors"
              >
                <h4 className="font-bold text-black mb-1">Google AI Blog</h4>
                <p className="text-gray-600 text-sm">Google AI产品与研究</p>
              </a>
            </div>
          </div>

          {/* Tech Blogs */}
          <div className="mb-12">
            <h3 className="text-xl font-bold text-black mb-6 pb-3 border-b border-gray-200">
              技术博客
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <a
                href="https://deepmind.google/blog"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 border border-gray-200 rounded hover:border-black transition-colors"
              >
                <h4 className="font-bold text-black mb-1">DeepMind Blog</h4>
                <p className="text-gray-600 text-sm">深度学习前沿研究</p>
              </a>
              <a
                href="https://ai.googleblog.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 border border-gray-200 rounded hover:border-black transition-colors"
              >
                <h4 className="font-bold text-black mb-1">Google AI Blog</h4>
                <p className="text-gray-600 text-sm">Google AI技术与应用</p>
              </a>
              <a
                href="https://ai.baidu.com/blog"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 border border-gray-200 rounded hover:border-black transition-colors"
              >
                <h4 className="font-bold text-black mb-1">百度 AI Blog / 机器之心</h4>
                <p className="text-gray-600 text-sm">中文AI技术与应用</p>
              </a>
              <a
                href="https://openai.com/blog"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 border border-gray-200 rounded hover:border-black transition-colors"
              >
                <h4 className="font-bold text-black mb-1">OpenAI 博客</h4>
                <p className="text-gray-600 text-sm">GPT模型与API更新</p>
              </a>
            </div>
          </div>

          {/* Overseas Communities */}
          <div className="mb-12">
            <h3 className="text-xl font-bold text-black mb-6 pb-3 border-b border-gray-200">
              海外社区
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <a
                href="https://news.ycombinator.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 border border-gray-200 rounded hover:border-black transition-colors"
              >
                <h4 className="font-bold text-black mb-1">Hacker News</h4>
                <p className="text-gray-600 text-sm">AI / Show HN讨论</p>
              </a>
              <a
                href="https://www.producthunt.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 border border-gray-200 rounded hover:border-black transition-colors"
              >
                <h4 className="font-bold text-black mb-1">Product Hunt</h4>
                <p className="text-gray-600 text-sm">AI 分类新产品发现</p>
              </a>
              <a
                href="https://www.reddit.com/r/MachineLearning"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 border border-gray-200 rounded hover:border-black transition-colors"
              >
                <h4 className="font-bold text-black mb-1">Reddit</h4>
                <p className="text-gray-600 text-sm">r/MachineLearning / r/AI</p>
              </a>
            </div>
          </div>

          {/* Newsletters */}
          <div className="mb-12">
            <h3 className="text-xl font-bold text-black mb-6 pb-3 border-b border-gray-200">
              Newsletter
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <a
                href="https://www.deeplearning.ai/the-batch/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 border border-gray-200 rounded hover:border-black transition-colors"
              >
                <h4 className="font-bold text-black mb-1">The Batch</h4>
                <p className="text-gray-600 text-sm">Andrew Ng的AI周报</p>
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 border border-gray-200 rounded hover:border-black transition-colors"
              >
                <h4 className="font-bold text-black mb-1">Ben&apos;s Bites</h4>
                <p className="text-gray-600 text-sm">AI产品与商业洞察</p>
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 border border-gray-200 rounded hover:border-black transition-colors"
              >
                <h4 className="font-bold text-black mb-1">Import AI</h4>
                <p className="text-gray-600 text-sm">AI工具与行业动态</p>
              </a>
            </div>
          </div>

          {/* Industry Reports */}
          <div className="mb-12">
            <h3 className="text-xl font-bold text-black mb-6 pb-3 border-b border-gray-200">
              行业报告
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <a
                href="https://a16z.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 border border-gray-200 rounded hover:border-black transition-colors"
              >
                <h4 className="font-bold text-black mb-1">a16z AI 报告</h4>
                <p className="text-gray-600 text-sm">顶级VC的AI投资视角</p>
              </a>
              <a
                href="https://www.mckinsey.com/capabilities/mckinsey-digital/our-insights/artificial-intelligence"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 border border-gray-200 rounded hover:border-black transition-colors"
              >
                <h4 className="font-bold text-black mb-1">McKinsey / BCG AI 白皮书</h4>
                <p className="text-gray-600 text-sm">咨询公司的AI应用研究</p>
              </a>
            </div>
          </div>

          {/* Startup & Investment */}
          <div className="mb-12">
            <h3 className="text-xl font-bold text-black mb-6 pb-3 border-b border-gray-200">
              创业 & 投资视角
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <a
                href="https://www.ycombinator.com/demoday"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 border border-gray-200 rounded hover:border-black transition-colors"
              >
                <h4 className="font-bold text-black mb-1">YC Demo Day</h4>
                <p className="text-gray-600 text-sm">AI 项目展示</p>
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 border border-gray-200 rounded hover:border-black transition-colors"
              >
                <h4 className="font-bold text-black mb-1">AI 创业访谈</h4>
                <p className="text-gray-600 text-sm">创业者经验分享</p>
              </a>
            </div>
          </div>
        </div>
      </section>
      </div>
    </div>
  );
}
