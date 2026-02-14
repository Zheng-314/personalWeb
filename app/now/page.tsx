import Link from 'next/link';

export default function Now() {
  const lastUpdated = new Date().toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div>
      {/* Header */}
      <section className="max-w-4xl mx-auto px-4 py-16 md:py-24">
        <h1 className="text-4xl md:text-5xl font-bold text-black mb-6">now</h1>
        <p className="text-xl text-gray-600 max-w-2xl">
          记录我当前在做的事情。这个页面会定期更新，反映我的最新状态和方向。
        </p>
        <p className="text-gray-500 text-sm mt-6">
          最后更新：{lastUpdated}
        </p>
      </section>

      {/* Current Direction */}
      <section className="bg-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-black mb-6">当前方向</h2>
          <div className="space-y-8">
            {/* AI Product Design */}
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="font-bold text-black mb-4 text-lg">AI 产品设计</h3>
              <div className="space-y-3 text-gray-600 text-sm">
                <div>
                  <p className="font-semibold text-black mb-1">🎯 AI Native 产品设计</p>
                  <p>不是&quot;给产品加 AI&quot;，而是&quot;为 AI 设计产品&quot;，充分利用 AI 的能力</p>
                </div>
                <div>
                  <p className="font-semibold text-black mb-1">💬 Prompt 即为 Interface</p>
                  <p>探索文本界面作为新范式的可能性，让用户通过自然语言与 AI 交互</p>
                </div>
                <div>
                  <p className="font-semibold text-black mb-1">🔄 RAG / Agent 应用设计</p>
                  <p>深入探索检索增强生成和智能 Agent 在真实场景中的应用设计</p>
                </div>
              </div>
            </div>

            {/* Technical Depth */}
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="font-bold text-black mb-4 text-lg">技术深度</h3>
              <div className="space-y-3 text-gray-600 text-sm">
                <div>
                  <p className="font-semibold text-black mb-1">🚀 巩固 Web 开发基础</p>
                  <p>持续深化全栈开发能力，掌握系统设计和架构设计的核心思路</p>
                </div>
                <div>
                  <p className="font-semibold text-black mb-1">🔬 探索前沿 AI 技术</p>
                  <p>跟踪最新的 AI 科技进展，不断拓宽对 AI 技术边界的理解</p>
                </div>
                <div>
                  <p className="font-semibold text-black mb-1">🤖 搭建个人 Agent</p>
                  <p>实践构建自己的 AI Agent，将所学技术落地为实际的工具和应用</p>
                </div>
              </div>
            </div>

            {/* Content Output */}
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="font-bold text-black mb-4 text-lg">内容输出</h3>
              <div className="space-y-3 text-gray-600 text-sm">
                <div>
                  <p className="font-semibold text-black mb-1">📊 AI 产品拆解分析</p>
                  <p>深度拆解市场上的优秀 AI 产品，剖析其产品设计思路和技术方案</p>
                </div>
                <div>
                  <p className="font-semibold text-black mb-1">📚 技术概念通俗解释</p>
                  <p>用简洁易懂的方式解释复杂的技术概念，降低知识的学习门槛</p>
                </div>
                <div>
                  <p className="font-semibold text-black mb-1">🔮 AI 应用趋势观察</p>
                  <p>敏锐观察 AI 应用的发展趋势，输出独特的洞察和见解</p>
                </div>
              </div>
            </div>

            {/* Long-term Exploration */}
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="font-bold text-black mb-4 text-lg">💡 长期探索</h3>
              <div className="space-y-3 text-gray-600 text-sm">
                <div>
                  <p className="font-semibold text-black mb-1">🧠 构建个人知识体系</p>
                  <p>整合技术、产品、思维等多维度的知识，形成独特的知识体系</p>
                </div>
                <div>
                  <p className="font-semibold text-black mb-1">✍️ 持续写作与公开表达</p>
                  <p>通过文章、分享等形式输出思想，建立个人品牌和影响力</p>
                </div>
                <div>
                  <p className="font-semibold text-black mb-1">🚀 探索知识变现</p>
                  <p>探索课程、咨询等多种变现方式，建立长期的个人影响力</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects in Progress */}
      <section className="bg-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-black mb-6">进行中的项目</h2>
          <div className="space-y-4">
            <div className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-bold text-black">古钱币鉴定</h3>
                <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">进行中</span>
              </div>
              <p className="text-gray-600 text-sm">基于深度学习的古钱币AI鉴定系统，通过计算机视觉技术实现古钱币的智能鉴定。用户拍摄钱币正反面照片，系统自动分析钱币的材质、文字图案、锈色包浆等特征，输出真伪判断及版式分类。</p>
            </div>
            <div className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-bold text-black">自动收集最新资讯Agent</h3>
                <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">计划中</span>
              </div>
              <p className="text-gray-600 text-sm">自动收集AI行业最新资讯的智能助手，定期从各大AI公司官网、技术博客和社区论坛获取最新信息，自动整理分类并生成摘要，帮助快速了解行业动态。</p>
            </div>
          </div>
        </div>
      </section>

      

      {/* Long-term Vision */}
      <section className="bg-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-black mb-6">长期愿景</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            把好的产品带给用户，把幸福播洒人间
          </p>
        </div>
      </section>

      {/* How to Reach Me */}
      <section className="max-w-4xl mx-auto px-4 py-12 md:py-16">
        <h2 className="text-2xl font-bold text-black mb-6">联系我</h2>
        <p className="text-gray-600 mb-6">
          如果你想讨论相关话题或有合作机会，欢迎通过以下方式联系我。
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <a
            href="mailto:3351957860@qq.com"
            className="p-4 border border-gray-200 rounded hover:border-black transition-colors"
          >
            <h3 className="font-bold text-black mb-1">QQ 邮箱</h3>
            <p className="text-gray-600 text-sm break-all">3351957860@qq.com</p>
          </a>
          <a
            href="mailto:zhengyuanxuan314@gmail.com"
            className="p-4 border border-gray-200 rounded hover:border-black transition-colors"
          >
            <h3 className="font-bold text-black mb-1">Gmail</h3>
            <p className="text-gray-600 text-sm break-all">zhengyuanxuan314@gmail.com</p>
          </a>
          <a
            href="https://github.com/Zheng-314"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 border border-gray-200 rounded hover:border-black transition-colors"
          >
            <h3 className="font-bold text-black mb-1">GitHub</h3>
            <p className="text-gray-600 text-sm">@Zheng-314</p>
          </a>
        </div>
      </section>

    </div>
  );
}
