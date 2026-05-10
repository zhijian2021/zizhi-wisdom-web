'use client';

import { WisdomPoint } from '@/types';
import { getCategoryName } from '@/lib/wisdom';
import Link from 'next/link';
import { TrendingUp, Users, BookOpen, Lightbulb } from 'lucide-react';

interface StatsOverviewProps {
  wisdoms: WisdomPoint[];
}

export default function StatsOverview({ wisdoms }: StatsOverviewProps) {
  const stats = [
    {
      icon: BookOpen,
      label: '智慧要点',
      value: wisdoms.length,
      color: 'text-blue-600 bg-blue-100 dark:bg-blue-900/20',
    },
    {
      icon: Users,
      label: '朝代',
      value: new Set(wisdoms.map(w => w.dynasty)).size,
      color: 'text-green-600 bg-green-100 dark:bg-green-900/20',
    },
    {
      icon: TrendingUp,
      label: '类别',
      value: new Set(wisdoms.map(w => w.category)).size,
      color: 'text-purple-600 bg-purple-100 dark:bg-purple-900/20',
    },
    {
      icon: Lightbulb,
      label: '历史跨度',
      value: '1362年',
      color: 'text-orange-600 bg-orange-100 dark:bg-orange-900/20',
    },
  ];

  const categories = ['A', 'B', 'C', 'D', 'E', 'F'].map(code => ({
    code,
    name: getCategoryName(code),
    count: wisdoms.filter(w => w.category === code).length,
  }));

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="card text-center">
            <div className={`inline-flex p-3 rounded-lg ${stat.color} mb-3`}>
              <stat.icon className="h-6 w-6" />
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
              {stat.value}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          智慧分类
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {categories.map((cat) => (
            <Link
              key={cat.code}
              href={`/wisdom?category=${cat.code}`}
              className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
            >
              <span className="text-gray-700 dark:text-gray-300">{cat.name}</span>
              <span className="text-sm text-gray-500 dark:text-gray-400">{cat.count}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
