'use client';

import { useState } from 'react';
import Link from 'next/link';

const articles = [
  {
    id: 1,
    title: '深度解析BOSS直聘：效率与体验的平衡艺术',
    category: 'AI 产品理解',
    description: '本文深度分析了BOSS直聘APP，从战略层到表现层全面拆解其产品设计。BOSS直聘以"直聊模式"和"智能匹配算法"为核心，致力于提升招聘效率。分析指出平台在商业成功与学生体验间存在取舍，优先保障B端体验而牺牲了C端深度服务。作者提出优化建议，包括增加学生破冰助手、暖色调设计缓解焦虑，以及推出学生身份认证与护航模式。',
    date: '2025-02-14',
    readTime: '15 分钟阅读',
    slug: 'https://www.notion.so/1-BOSS-App-2c7e91ed39ee802b9d75d3af9a2795f3?source=copy_link',
    additionalLink: {
      title: '深度产品分析报告1——《BOSS直聘App深度体验分析报告》',
      url: 'https://zhuanlan.zhihu.com/p/1983492066098041109'
    }
  },
  {
    id: 2,
    title: '微信视频号成功之道：社交生态下的短视频突围',
    category: 'AI 产品理解',
    description: '本文从三个角度分析微信视频号功能：推出原因、成功因素和改进点。微信团队抓住短视频风口，依托微信生态的"抱大腿"策略和极致方便的体验推出视频号。其成功源于用户群体的高消费潜力和微信社交圈的便利性。与抖音相比，视频号的"方便"更偏向"顺手、自然、低门槛"，而抖音则偏向"精准、吸引、上瘾"。未来可通过引入优质创作者、优化内容生态提升竞争力。',
    date: '2025-02-14',
    readTime: '12 分钟阅读',
    slug: 'https://www.notion.so/2a3e91ed39ee80198e2ed2bdcd6d7977?source=copy_link',
    additionalLink: {
      title: '微信视频号为什么能成功？与抖音相比它的"方便"到底赢在哪？',
      url: 'https://zhuanlan.zhihu.com/p/1959988214925362725'
    }
  },
  {
    id: 3,
    title: '《思考，快与慢》读书笔记：理解人类决策的两个系统',
    category: '读书笔记',
    description: '本文是丹尼尔·卡尼曼《思考，快与慢》的读书笔记，探讨了人类决策中的两个系统：系统1（直觉思考）和系统2（深度思考）。笔记涵盖了两个系统的特点、注意力与努力的关系、自我控制的重要性、认知轻松与压力的影响，以及常见的认知偏差如光环效应和启发式思维。作者强调系统1的直觉判断虽然快速但容易产生偏差，需要系统2的理性思考来纠正。',
    date: '2025-02-14',
    readTime: '10 分钟阅读',
    slug: 'https://www.notion.so/2a9e91ed39ee80ccb4a1c4736f97e01a?source=copy_link',
  },
  {
    id: 4,
    title: 'B站的数字城邦：仪式感与归属感的文化护城河',
    category: 'AI 产品理解',
    description: '本文分析了B站如何通过产品设计构建"数字城邦"文化。B站通过入站答题仪式、弹幕文化和"一键三连"社会货币，创造了强烈的用户归属感和身份认同。这种文化构建了B站的护城河，但随着用户规模扩张和商业化进程，B站面临文化稀释的挑战。作者建议通过传统文化活动、入站文化博物馆等方式，在商业发展与文化坚守间找到平衡，维护B站的核心竞争力。',
    date: '2025-02-14',
    readTime: '12 分钟阅读',
    slug: 'https://www.notion.so/B-2a3e91ed39ee8012aeb9df900c484694?source=copy_link',
    additionalLink: {
      title: '"仪式感"与"归属感"：解码B站年轻人的数字部落',
      url: 'https://zhuanlan.zhihu.com/p/1969903327211947107'
    }
  },
  {
    id: 5,
    title: '敏捷开发核心手册：AI产品经理的实用指南',
    category: 'Web / 技术理解',
    description: '本文是敏捷开发核心手册，阐述了"小步快跑、持续交付、拥抱变化"的核心理念。详细介绍了Scrum框架中的四个关键会议：规划会、每日站会、评审会和复盘会。明确了产品经理的核心职责，包括需求拆解、优先级排序、验收标准定义和持续验证。特别强调了AI产品敏捷开发的要点，包括技术快速迭代、数据驱动决策和拥抱变化。',
    date: '2025-02-14',
    readTime: '8 分钟阅读',
    slug: 'https://www.notion.so/2e8e91ed39ee809398c2de43e256aedb?source=copy_link',
  },
];

const categories = ['全部', 'AI 产品理解', 'Web / 技术理解', '读书笔记', '复盘与反思'];

export default function Notes() {
  const [selectedCategory, setSelectedCategory] = useState('全部');

  const filteredArticles =
    selectedCategory === '全部'
      ? articles
      : articles.filter(a => a.category === selectedCategory);

  return (
    <div>
      {/* Header */}
      <section className="max-w-4xl mx-auto px-4 py-16 md:py-24">
        <h1 className="text-4xl md:text-5xl font-bold text-black mb-6">学习与思考</h1>
        <p className="text-xl text-gray-600 max-w-2xl">
          阅读我关于 AI 产品、Web 开发、思维方式的文章。这里是我学习和思考的沉淀。
        </p>
      </section>

      {/* Category Filter */}
      <section className="bg-white py-8 md:py-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded transition-colors text-sm ${
                  selectedCategory === cat
                    ? 'bg-black text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="max-w-4xl mx-auto px-4 py-12 md:py-16">
        <div className="space-y-6">
          {filteredArticles.map((article) => (
            <div
              key={article.id}
              className="border-b border-gray-200 pb-6 hover:pb-8 transition-all"
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  {article.slug.startsWith('http') ? (
                    <a
                      href={article.slug}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-2xl font-bold text-black hover:text-gray-600 transition-colors block mb-2"
                    >
                      {article.title}
                    </a>
                  ) : (
                    <Link
                      href={article.slug}
                      className="text-2xl font-bold text-black hover:text-gray-600 transition-colors block mb-2"
                    >
                      {article.title}
                    </Link>
                  )}
                  <p className="text-gray-600">{article.description}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-4">
                <span>{article.date}</span>
                <span>•</span>
                <span>{article.readTime}</span>
                <span>•</span>
                <span className="text-gray-600">{article.category}</span>
              </div>

              {article.slug.startsWith('http') ? (
                <a
                  href={article.slug}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 font-semibold text-sm"
                >
                  阅读文章 →
                </a>
              ) : (
                <Link
                  href={article.slug}
                  className="text-blue-600 hover:text-blue-800 font-semibold text-sm"
                >
                  阅读文章 →
                </Link>
              )}
              
              {article.additionalLink && (
                <a
                  href={article.additionalLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 font-semibold text-sm ml-4"
                >
                  知乎版本 →
                </a>
              )}
            </div>
          ))}
        </div>

        {filteredArticles.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600">暂无该分类的文章</p>
          </div>
        )}
      </section>

      {/* Newsletter */}
      <section className="bg-white py-12 md:py-16 border-t border-gray-200">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-black mb-4">订阅更新</h2>
          <p className="text-gray-600 mb-6">
            订阅我的电子邮件，获取最新的文章和思考。（功能开发中）
          </p>
          <div className="flex flex-col md:flex-row gap-2">
            <input
              type="email"
              placeholder="your@email.com"
              disabled
              className="flex-grow px-4 py-2 border border-gray-300 rounded text-sm bg-gray-50"
            />
            <button
              disabled
              className="px-6 py-2 bg-gray-300 text-gray-600 rounded text-sm cursor-not-allowed"
            >
              订阅
            </button>
          </div>
          <p className="text-gray-500 text-xs mt-3">暂未开放订阅功能，敬请期待</p>
        </div>
      </section>

      {/* Writing Guidelines */}
      <section className="max-w-4xl mx-auto px-4 py-12 md:py-16">
        <h2 className="text-2xl font-bold text-black mb-8">我的写作原则</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="font-bold text-black mb-2">背景问题</h3>
            <p className="text-gray-600 text-sm">
              每篇文章都从一个真实的问题或思考出发，而不是为了写而写。
            </p>
          </div>
          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="font-bold text-black mb-2">我的理解</h3>
            <p className="text-gray-600 text-sm">
              分享我自己的观点和理解，而不是搬运或总结他人的内容。
            </p>
          </div>
          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="font-bold text-black mb-2">关键认知</h3>
            <p className="text-gray-600 text-sm">
              提炼出核心的、可复用的方法论或认知，而不是流于表面。
            </p>
          </div>
          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="font-bold text-black mb-2">可复用结论</h3>
            <p className="text-gray-600 text-sm">
              每篇文章都应该对读者有实际的帮助，而不仅仅是分享故事。
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
