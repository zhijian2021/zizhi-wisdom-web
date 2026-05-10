'use client';

import { WisdomPoint } from '@/types';
import { getCategoryName } from '@/lib/wisdom';
import { Star, BookOpen, User, Calendar } from 'lucide-react';
import { useState, useEffect } from 'react';
import { isFavorite, toggleFavorite } from '@/lib/storage';

interface DailyWisdomProps {
  wisdom: WisdomPoint;
}

export default function DailyWisdom({ wisdom }: DailyWisdomProps) {
  const [favorite, setFavorite] = useState(false);
  const today = new Date();
  const dateString = `${today.getFullYear()}年${today.getMonth() + 1}月${today.getDate()}日`;

  useEffect(() => {
    setFavorite(isFavorite(wisdom.id));
  }, [wisdom.id]);

  const handleFavorite = () => {
    const newState = toggleFavorite(wisdom.id);
    setFavorite(newState);
  };

  const categoryColors: Record<string, string> = {
    'A': 'bg-blue-500',
    'B': 'bg-red-500',
    'C': 'bg-green-500',
    'D': 'bg-purple-500',
    'E': 'bg-yellow-500',
    'F': 'bg-orange-500',
  };

  return (
    <div className="bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl shadow-xl p-8 md:p-12">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center space-x-2 mb-4">
          <Calendar className="h-6 w-6 text-primary-600" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">每日一智</h2>
        </div>
        <p className="text-gray-600 dark:text-gray-400">{dateString}</p>
      </div>

      <div className="max-w-3xl mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <span className={`${categoryColors[wisdom.category]} text-white px-4 py-1 rounded-full text-sm font-medium`}>
                {getCategoryName(wisdom.category)}
              </span>
              <span className="text-gray-500 dark:text-gray-400">
                {wisdom.dynasty}纪 · 卷{wisdom.volume}
              </span>
            </div>
          </div>

          <div className="text-center mb-8">
            <h3 className="text-3xl md:text-4xl font-bold font-serif text-gray-900 dark:text-white mb-6">
              "{wisdom.title}"
            </h3>

            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6 mb-6">
              <p className="text-lg font-serif text-gray-700 dark:text-gray-300 leading-relaxed">
                {wisdom.originalText}
              </p>
              {wisdom.person && (
                <p className="text-gray-500 dark:text-gray-400 mt-4 flex items-center justify-center">
                  <User className="h-4 w-4 mr-2" />
                  —— {wisdom.person}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-4 mb-8">
            <div>
              <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 flex items-center">
                <BookOpen className="h-4 w-4 mr-2" />
                现代解读
              </h4>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                {wisdom.modernInterpretation}
              </p>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                应用场景
              </h4>
              <p className="text-gray-600 dark:text-gray-400">
                {wisdom.applicationScenario}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center space-x-4 pt-6 border-t dark:border-gray-700">
            <button
              onClick={handleFavorite}
              className={`flex items-center space-x-2 px-6 py-2 rounded-lg transition-all ${
                favorite
                  ? 'text-yellow-600 bg-yellow-50 dark:bg-yellow-900/20'
                  : 'text-gray-600 hover:text-yellow-600 hover:bg-yellow-50 dark:text-gray-400 dark:hover:bg-yellow-900/20'
              }`}
            >
              <Star className={`h-5 w-5 ${favorite ? 'fill-current' : ''}`} />
              <span>{favorite ? '已收藏' : '收藏'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
