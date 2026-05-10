'use client';

import { WisdomPoint } from '@/types';
import { getCategoryName } from '@/lib/wisdom';
import { Star, BookOpen, User } from 'lucide-react';
import { useState, useEffect } from 'react';
import { isFavorite, toggleFavorite } from '@/lib/storage';

interface WisdomCardProps {
  wisdom: WisdomPoint;
  showActions?: boolean;
  onNoteClick?: () => void;
}

export default function WisdomCard({ wisdom, showActions = true, onNoteClick }: WisdomCardProps) {
  const [favorite, setFavorite] = useState(false);

  useEffect(() => {
    setFavorite(isFavorite(wisdom.id));
  }, [wisdom.id]);

  const handleFavorite = () => {
    const newState = toggleFavorite(wisdom.id);
    setFavorite(newState);
  };

  const categoryColors: Record<string, string> = {
    'A': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
    'B': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
    'C': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    'D': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
    'E': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    'F': 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
  };

  return (
    <div className="card hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-2">
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${categoryColors[wisdom.category]}`}>
            {getCategoryName(wisdom.category)}
          </span>
          <span className="text-sm text-gray-500 dark:text-gray-400">
            {wisdom.dynasty}纪
          </span>
        </div>
        <span className="text-sm text-gray-400">卷{wisdom.volume}</span>
      </div>

      <h3 className="text-xl font-bold font-serif text-gray-900 dark:text-white mb-3">
        {wisdom.title}
      </h3>

      <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 mb-4">
        <p className="text-sm font-serif text-gray-700 dark:text-gray-300 leading-relaxed">
          "{wisdom.originalText}"
        </p>
        {wisdom.person && (
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 flex items-center">
            <User className="h-4 w-4 mr-1" />
            —— {wisdom.person}
          </p>
        )}
      </div>

      <div className="mb-4">
        <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
          现代解读
        </h4>
        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
          {wisdom.modernInterpretation}
        </p>
      </div>

      <div className="mb-4">
        <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
          应用场景
        </h4>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          {wisdom.applicationScenario}
        </p>
      </div>

      {showActions && (
        <div className="flex items-center space-x-4 pt-4 border-t dark:border-gray-700">
          <button
            onClick={handleFavorite}
            className={`flex items-center space-x-1 px-3 py-1 rounded-md transition-colors ${
              favorite
                ? 'text-yellow-600 bg-yellow-50 dark:bg-yellow-900/20'
                : 'text-gray-600 hover:text-yellow-600 dark:text-gray-400'
            }`}
          >
            <Star className={`h-4 w-4 ${favorite ? 'fill-current' : ''}`} />
            <span className="text-sm">{favorite ? '已收藏' : '收藏'}</span>
          </button>

          {onNoteClick && (
            <button
              onClick={onNoteClick}
              className="flex items-center space-x-1 px-3 py-1 rounded-md text-gray-600 hover:text-primary-600 dark:text-gray-400 transition-colors"
            >
              <BookOpen className="h-4 w-4" />
              <span className="text-sm">写笔记</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
