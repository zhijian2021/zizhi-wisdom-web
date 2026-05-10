'use client';

import { useState, useMemo, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { allWisdoms } from '@/data/wisdom-data';
import { searchWisdoms, getCategoryName } from '@/lib/wisdom';
import { WisdomPoint } from '@/types';
import WisdomCard from '@/components/wisdom/WisdomCard';
import { Search, Filter } from 'lucide-react';

function WisdomContent() {
  const searchParams = useSearchParams();
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedDynasty, setSelectedDynasty] = useState<string>('');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const cat = searchParams.get('category');
    const dyn = searchParams.get('dynasty');
    if (cat) setSelectedCategory(cat);
    if (dyn) setSelectedDynasty(dyn);
    if (cat || dyn) setShowFilters(true);
  }, [searchParams]);

  const categories = ['A', 'B', 'C', 'D', 'E', 'F'];
  const dynasties = Array.from(new Set(allWisdoms.map(w => w.dynasty)));

  const filteredWisdoms = useMemo(() => {
    return searchWisdoms(allWisdoms, query, {
      category: selectedCategory || undefined,
      dynasty: selectedDynasty || undefined,
    });
  }, [query, selectedCategory, selectedDynasty]);

  const clearFilters = () => {
    setQuery('');
    setSelectedCategory('');
    setSelectedDynasty('');
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            智慧库
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            浏览全部 {allWisdoms.length} 条智慧要点
          </p>
        </div>

        <div className="mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-grow relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="搜索智慧..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center space-x-2 px-4 py-3 rounded-lg border ${
                showFilters
                  ? 'bg-primary-50 border-primary-300 text-primary-700 dark:bg-primary-900/20 dark:border-primary-600 dark:text-primary-300'
                  : 'bg-white border-gray-300 text-gray-700 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-300'
              }`}
            >
              <Filter className="h-5 w-5" />
              <span>筛选</span>
            </button>
          </div>

          {showFilters && (
            <div className="mt-4 p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900 dark:text-white">筛选条件</h3>
                <button
                  onClick={clearFilters}
                  className="text-sm text-primary-600 hover:text-primary-700 dark:text-primary-400"
                >
                  清除全部
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    按类别
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(selectedCategory === cat ? '' : cat)}
                        className={`px-3 py-1 rounded-full text-sm ${
                          selectedCategory === cat
                            ? 'bg-primary-600 text-white'
                            : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                        }`}
                      >
                        {getCategoryName(cat)}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    按朝代
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {dynasties.map((dynasty) => (
                      <button
                        key={dynasty}
                        onClick={() => setSelectedDynasty(selectedDynasty === dynasty ? '' : dynasty)}
                        className={`px-3 py-1 rounded-full text-sm ${
                          selectedDynasty === dynasty
                            ? 'bg-primary-600 text-white'
                            : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                        }`}
                      >
                        {dynasty}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="mb-4 text-sm text-gray-600 dark:text-gray-400">
          找到 {filteredWisdoms.length} 条智慧
          {selectedCategory && <span className="ml-2">· 类别：{getCategoryName(selectedCategory)}</span>}
          {selectedDynasty && <span className="ml-2">· 朝代：{selectedDynasty}</span>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredWisdoms.map((wisdom) => (
            <WisdomCard key={wisdom.id} wisdom={wisdom} />
          ))}
        </div>

        {filteredWisdoms.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400">
              没有找到匹配的智慧，请尝试其他搜索条件
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function WisdomPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 flex items-center justify-center"><p className="text-gray-500">加载中...</p></div>}>
      <WisdomContent />
    </Suspense>
  );
}
