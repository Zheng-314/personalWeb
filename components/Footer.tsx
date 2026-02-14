import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-gray-200 mt-20">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* 关于 */}
          <div>
            <h3 className="font-bold mb-4 text-black">About</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              个人成长型网站，记录在 AI 产品、Web、项目实践方向的成长轨迹。
            </p>
          </div>

          {/* 快速链接 */}
          <div>
            <h3 className="font-bold mb-4 text-black">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="text-gray-600 hover:text-black">About Me</Link></li>
              <li><Link href="/projects" className="text-gray-600 hover:text-black">Projects</Link></li>
              <li><Link href="/notes" className="text-gray-600 hover:text-black">Notes</Link></li>
            </ul>
          </div>

          {/* 社交媒体 */}
          <div>
            <h3 className="font-bold mb-4 text-black">Connect</h3>
            <div className="space-y-2 text-sm">
              <p><a href="mailto:3351957860@qq.com" className="text-gray-600 hover:text-black">Email</a></p>
              <p><a href="https://github.com/Zheng-314" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-black">GitHub</a></p>
              <p><a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-black">Twitter</a></p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; {currentYear} Personal. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
