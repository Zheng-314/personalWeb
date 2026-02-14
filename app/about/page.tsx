import Link from 'next/link';

export default function About() {
  return (
    <div>
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-4 py-16 md:py-24">
        <h1 className="text-4xl md:text-5xl font-bold text-black mb-6">关于我</h1>
        <p className="text-xl text-gray-600 max-w-2xl">
          嗨，我是郑源轩，一名 AI 产品经理和创业者。我热衷于探索 AI 技术如何改变产品体验，同时致力于设计用户为中心的产品。
        </p>
      </section>

      {/* Introduction */}
      <section className="bg-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-black mb-6">我是谁</h2>
          <div className="space-y-4 text-gray-700 leading-relaxed">
            <p>
              我叫郑源轩，目前就读于深圳大学软件工程专业。我是一名 AI 产品经理和创业者，专注于：
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>设计以用户为中心的产品</li>
              <li>用心拆解每一个产品案例</li>
              <li>将想法快速原型化为可工作的产品</li>
              <li>思考产品和技术的结合点</li>
            </ul>
            <p>
              我相信最好的产品来自于深入理解用户需求，同时拥有足够的技术能力去实现创意。
            </p>
          </div>
        </div>
      </section>

      {/* Current Focus */}
      <section className="max-w-4xl mx-auto px-4 py-12 md:py-16">
        <h2 className="text-2xl font-bold text-black mb-6">当前方向</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border-l-4 border-black pl-4">
            <h3 className="font-bold text-black mb-2">AI 产品设计</h3>
            <p className="text-gray-600 text-sm">
              探索 LLM、多模态等新技术在产品中的应用，思考人机交互的新范式。
            </p>
          </div>
          <div className="border-l-4 border-gray-300 pl-4">
            <h3 className="font-bold text-black mb-2">技术深度</h3>
            <p className="text-gray-600 text-sm">
              巩固 Web 开发基础，学习系统设计、架构设计等更深层的技术思路。
            </p>
          </div>
          <div className="border-l-4 border-gray-300 pl-4">
            <h3 className="font-bold text-black mb-2">内容输出</h3>
            <p className="text-gray-600 text-sm">
              总结方法论，写文章，探索知识变现的可能性。
            </p>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="bg-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-black mb-8">我的能力</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Product Skills */}
            <div>
              <h3 className="font-bold text-black mb-4">产品</h3>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li>✓ 产品策略与规划</li>
                <li>✓ 用户研究与需求分析</li>
                <li>✓ PRD 撰写与需求评审</li>
                <li>✓ 数据分析与增长</li>
                <li>✓ AI 产品思维</li>
              </ul>
            </div>

            {/* Tech Skills */}
            <div>
              <h3 className="font-bold text-black mb-4">技术</h3>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li>✓ 用AI快速搭建web</li>
                <li>✓ RAG搭建</li>
                <li>✓ agent基本流程</li>
                <li>✓ 产品分析</li>
                <li>✓ 用户深度访谈</li>
              </ul>
            </div>

            {/* Mindset */}
            <div>
              <h3 className="font-bold text-black mb-4">思维方式</h3>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li>✓ 系统化思维</li>
                <li>✓ 用户价值与商业价值的权衡</li>
                <li>✓ 快速原型迭代</li>
                <li>✓ 用户中心思维</li>
                <li>✓ 长期主义</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="bg-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-black mb-6">联系我</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            对我的项目或想法感兴趣？欢迎通过以下方式联系我。
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <a
              href="mailto:3351957860@qq.com"
              className="px-6 py-2 bg-black text-white rounded hover:bg-gray-800 transition-colors"
            >
              发送邮件
            </a>
            <a
              href="https://github.com/Zheng-314"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2 border border-gray-300 text-black rounded hover:border-black transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2 border border-gray-300 text-black rounded hover:border-black transition-colors"
            >
              Twitter
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}