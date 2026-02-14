'use client';

import { useState } from 'react';
import Link from 'next/link';

const projects = [
  {
    id: 1,
    title: '心灵笔记',
    description: '心情记录 + 心情统计 + 精美词句积累的日记类 APP',
    tags: ['产品', 'Web'],
    content: '为学生和职场人打造的情感表达和管理工具，通过日记记录、情绪追踪、数据统计和词句收藏，帮助用户更好地理解和管理自己的情绪。',
    technology: 'SpringBoot + Vue',
    demo: 'http://43.139.184.29',
    github: '#',
  },
  {
    id: 2,
    title: '数鉴古钱',
    description: '基于深度学习的古钱币AI鉴定系统',
    tags: ['AI'],
    content: '通过深度学习算法和计算机视觉技术，实现古钱币的智能鉴定。用户拍摄钱币正反面照片，系统自动分析钱币的材质、文字图案、锈色包浆等特征，输出真伪判断及版式分类，并附带历史背景信息。',
    technology: 'Python + Flask + PyTorch',
    demo: '#',
    github: '#',
  },
  {
    id: 3,
    title: '剑雨 - Sword Rain',
    description: '使用MediaPipe和PyGame实现的炫酷手势控制剑雨效果程序',
    tags: ['AI'],
    content: '通过摄像头实时手部追踪和手势识别，实现交互式剑阵效果。握拳使剑阵收缩，张手使剑阵扩散，300把动态剑形成粒子系统，配合3D透视视觉效果，带来沉浸式的手势控制体验。',
    technology: 'Python + MediaPipe + PyGame',
    demo: '#',
    github: 'https://github.com/Zheng-314/sword-rain',
  },
  {
    id: 4,
    title: 'MindForge - AI笔记学习平台',
    description: '为产品经理打造的系统化AI学习平台',
    tags: ['AI', 'Web', '产品'],
    content: '一个给想入门产品经理的人的系统化学习平台，提供读书笔记、知识笔记、AI笔记分析、技能树等功能。通过Deep​Seek API驱动的AI分析功能，帮助用户高效整理知识、构建专业技能体系。',
    technology: 'Spring Boot 3 + Vue 3 + MySQL + DeepSeek API',
    demo: '#',
    github: 'https://github.com/Zheng-314/aipm-mindforge',
  },
];

export default function Projects() {
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const allTags = Array.from(new Set(projects.flatMap(p => p.tags)));

  const filteredProjects = selectedTag
    ? projects.filter(p => p.tags.includes(selectedTag))
    : projects;

  return (
    <div>
      {/* Header */}
      <section className="max-w-4xl mx-auto px-4 py-16 md:py-24">
        <h1 className="text-4xl md:text-5xl font-bold text-black mb-6">作品与项目</h1>
        <p className="text-xl text-gray-600 max-w-2xl">
          在这里展示我在 AI 产品、Web 开发和项目实践中的成果。每个项目都是一次学习和成长的机会。
        </p>
      </section>

      {/* Filter Tags */}
      <section className="bg-white py-8 md:py-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedTag(null)}
              className={`px-4 py-2 rounded transition-colors text-sm ${
                selectedTag === null
                  ? 'bg-black text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              All
            </button>
            {allTags.map(tag => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-4 py-2 rounded transition-colors text-sm ${
                  selectedTag === tag
                    ? 'bg-black text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects List */}
      <section className="max-w-4xl mx-auto px-4 py-12 md:py-16">
        <div className="space-y-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="border border-gray-200 rounded-lg p-6 md:p-8 hover:border-black transition-colors"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex-grow">
                  <h2 className="text-2xl font-bold text-black mb-2">{project.title}</h2>
                  <p className="text-gray-600">{project.description}</p>
                </div>
                <div className="flex gap-2 ml-4">
                  {project.tags.map(tag => (
                    <span
                      key={tag}
                      className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded whitespace-nowrap"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-6 py-6 border-y border-gray-200">
                <h3 className="font-bold text-black mb-2">项目概述</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{project.content}</p>
              </div>

              <div className="mb-6 text-sm">
                <h4 className="font-bold text-black mb-2">技术栈</h4>
                <p className="text-gray-600">{project.technology}</p>
              </div>

              <div className="flex gap-4">
                {project.demo && project.demo !== '#' ? (
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 font-semibold text-sm">
                    体验产品 →
                  </a>
                ) : null}
                {project.github && project.github !== '#' ? (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 font-semibold text-sm">
                    查看代码 →
                  </a>
                ) : null}
                {(!project.demo || project.demo === '#') && (!project.github || project.github === '#') ? (
                  <span className="text-gray-400 font-semibold text-sm">开发中...</span>
                ) : null}
              </div>
            </div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600">暂无该分类的项目</p>
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="bg-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-black mb-4">感兴趣？</h2>
          <p className="text-gray-600 mb-6">
            我正在继续开发更多项目。如果你对我的工作或想法感兴趣，欢迎联系我。
          </p>
          <a
            href="mailto:3351957860@qq.com"
            className="px-6 py-2 bg-black text-white rounded hover:bg-gray-800 transition-colors inline-block"
          >
            联系我
          </a>
        </div>
      </section>
    </div>
  );
}
