'use client';

import { useState } from 'react';
import { allWisdoms } from '@/data/wisdom-data';
import { getCategoryName } from '@/lib/wisdom';
import { WisdomPoint } from '@/types';
import { BookOpen, Star, Download, Copy, Check } from 'lucide-react';

export default function CardPage() {
  const [selectedWisdom, setSelectedWisdom] = useState<WisdomPoint | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!selectedWisdom) return;
    
    const text = `【${selectedWisdom.title}】\n\n"${selectedWisdom.originalText}"\n\n—— ${selectedWisdom.person || '佚名'}\n\n【现代解读】\n${selectedWisdom.modernInterpretation}\n\n【应用场景】\n${selectedWisdom.applicationScenario}`;
    
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            智慧卡片生成器
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            选择一条智慧，生成精美卡片
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              选择智慧
            </h2>
            <div className="space-y-3 max-h-[600px] overflow-y-auto">
              {allWisdoms.map((wisdom) => (
                <button
                  key={wisdom.id}
                  onClick={() => setSelectedWisdom(wisdom)}
                  className={`w-full text-left p-4 rounded-lg border transition-colors ${
                    selectedWisdom?.id === wisdom.id
                      ? 'bg-primary-50 border-primary-300 dark:bg-primary-900/20 dark:border-primary-600'
                      : 'bg-white border-gray-200 dark:bg-gray-800 dark:border-gray-700 hover:border-primary-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      {wisdom.dynasty}纪 · 卷{wisdom.volume}
                    </span>
                    <span className="text-xs px-2 py-1 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
                      {getCategoryName(wisdom.category)}
                    </span>
                  </div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    {wisdom.title}
                  </h3>
                </button>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              卡片预览
            </h2>
            {selectedWisdom ? (
              <div>
                <div className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-2xl p-8 text-white shadow-xl mb-4">
                  <div className="text-center mb-6">
                    <div className="text-sm opacity-75 mb-2">资治通鉴·智慧卡片</div>
                    <div className="w-16 h-0.5 bg-white/30 mx-auto"></div>
                  </div>
                  
                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold font-serif mb-4">
                      "{selectedWisdom.title}"
                    </h3>
                    <p className="text-sm opacity-90 leading-relaxed max-w-md mx-auto">
                      {selectedWisdom.originalText}
                    </p>
                    {selectedWisdom.person && (
                      <p className="text-sm opacity-75 mt-4">
                        —— {selectedWisdom.person}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-center space-x-4 text-sm opacity-75">
                    <span>{selectedWisdom.dynasty}纪</span>
                    <span>·</span>
                    <span>卷{selectedWisdom.volume}</span>
                    <span>·</span>
                    <span>{getCategoryName(selectedWisdom.category)}</span>
                  </div>
                </div>

                <div className="flex space-x-3">
                  <button
                    onClick={handleCopy}
                    className="flex-1 flex items-center justify-center space-x-2 px-4 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="h-5 w-5 text-green-600" />
                        <span>已复制</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-5 w-5" />
                        <span>复制文字</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-12 text-center border-2 border-dashed border-gray-300 dark:border-gray-600">
                <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 dark:text-gray-400">
                  请从左侧选择一条智慧
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
