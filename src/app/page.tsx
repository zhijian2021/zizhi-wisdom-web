'use client';

import { useState, useEffect } from 'react';
import DailyWisdom from '@/components/daily/DailyWisdom';
import StatsOverview from '@/components/stats/StatsOverview';
import { allWisdoms } from '@/data/wisdom-data';
import { getDailyWisdom } from '@/lib/wisdom';
import { WisdomPoint } from '@/types';
import { ArrowRight, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const [dailyWisdom, setDailyWisdom] = useState<WisdomPoint | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setDailyWisdom(getDailyWisdom(allWisdoms));
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <div className="min-h-screen">
      <section className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white py-20">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Sparkles className="h-8 w-8 text-yellow-300" />
            <span className="text-yellow-300 font-medium">传承千年智慧</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold font-serif mb-6">
            资治通鉴智慧学堂
          </h1>
          <p className="text-xl md:text-2xl text-primary-100 mb-8 max-w-3xl mx-auto">
            基于《资治通鉴》294卷，提炼1362年历史智慧
            <br />
            涵盖政治、军事、用人、道德、决策、危机六大类别
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link
              href="/wisdom"
              className="flex items-center space-x-2 px-8 py-3 bg-white text-primary-700 rounded-lg font-medium hover:bg-gray-100 transition-colors"
            >
              <span>探索智慧库</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/card"
              className="flex items-center space-x-2 px-8 py-3 bg-primary-500 text-white rounded-lg font-medium hover:bg-primary-400 transition-colors"
            >
              <span>生成智慧卡片</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              今日智慧
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              每天精选一条智慧，助您成长
            </p>
          </div>
          {dailyWisdom && <DailyWisdom wisdom={dailyWisdom} />}
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              智慧统计
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              全面了解智慧库内容
            </p>
          </div>
          <StatsOverview wisdoms={allWisdoms} />
        </div>
      </section>

      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              核心功能
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card text-center">
              <div className="text-4xl mb-4">📚</div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                智慧浏览
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                按朝代、类别、关键词搜索智慧要点
              </p>
            </div>
            <div className="card text-center">
              <div className="text-4xl mb-4">📝</div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                学习笔记
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                记录学习心得，构建个人知识体系
              </p>
            </div>
            <div className="card text-center">
              <div className="text-4xl mb-4">🎴</div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                智慧卡片
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                生成精美卡片，分享智慧
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
