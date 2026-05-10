import { BookOpen, Heart, Github } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <BookOpen className="h-6 w-6 text-primary-400" />
              <span className="text-lg font-bold font-serif">资治通鉴智慧学堂</span>
            </div>
            <p className="text-gray-400 text-sm">
              基于《资治通鉴》294卷智慧提炼的学习平台，涵盖1362年历史，提炼约1200条智慧要点。
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">快速链接</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="/wisdom" className="hover:text-white transition-colors">智慧库</a></li>
              <li><a href="/notes" className="hover:text-white transition-colors">我的笔记</a></li>
              <li><a href="/card" className="hover:text-white transition-colors">智慧卡片</a></li>
              <li><a href="/about" className="hover:text-white transition-colors">关于项目</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">智慧分类</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="/wisdom?category=A" className="hover:text-white transition-colors">政治智慧</a></li>
              <li><a href="/wisdom?category=B" className="hover:text-white transition-colors">军事策略</a></li>
              <li><a href="/wisdom?category=C" className="hover:text-white transition-colors">用人之道</a></li>
              <li><a href="/wisdom?category=D" className="hover:text-white transition-colors">道德修养</a></li>
              <li><a href="/wisdom?category=E" className="hover:text-white transition-colors">决策智慧</a></li>
              <li><a href="/wisdom?category=F" className="hover:text-white transition-colors">危机管理</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p className="flex items-center justify-center space-x-1">
            <span>Made with</span>
            <Heart className="h-4 w-4 text-red-500" />
            <span>for learning Chinese wisdom</span>
          </p>
          <p className="mt-2">
            © 2024 资治通鉴智慧学堂. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
