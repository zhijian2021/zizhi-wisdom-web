export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 shadow-sm">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            关于项目
          </h1>

          <div className="prose dark:prose-invert max-w-none">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">
              项目简介
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              《资治通鉴智慧学堂》是一个基于《资治通鉴》294卷智慧提炼的学习平台。我们系统地阅读了全部294卷内容，提炼出约1200条智慧要点，涵盖政治、军事、用人、道德、决策、危机六大类别。
            </p>

            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">
              数据来源
            </h2>
            <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-2 mb-4">
              <li>总卷数：294卷</li>
              <li>时间跨度：周威烈王二十三年（前403年）至后周显德六年（959年），共1362年</li>
              <li>智慧要点：约1200条</li>
              <li>朝代覆盖：周、秦、汉、魏、晋、宋、齐、梁、陈、隋、唐、五代</li>
            </ul>

            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">
              六大智慧类别
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <h3 className="font-semibold text-blue-900 dark:text-blue-300 mb-2">
                  A. 政治智慧
                </h3>
                <p className="text-sm text-blue-700 dark:text-blue-400">
                  君主之道、治国理政、权力制衡
                </p>
              </div>
              <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                <h3 className="font-semibold text-red-900 dark:text-red-300 mb-2">
                  B. 军事策略
                </h3>
                <p className="text-sm text-red-700 dark:text-red-400">
                  战略规划、战术运用
                </p>
              </div>
              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <h3 className="font-semibold text-green-900 dark:text-green-300 mb-2">
                  C. 用人之道
                </h3>
                <p className="text-sm text-green-700 dark:text-green-400">
                  识人之术、用人之法
                </p>
              </div>
              <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                <h3 className="font-semibold text-purple-900 dark:text-purple-300 mb-2">
                  D. 道德修养
                </h3>
                <p className="text-sm text-purple-700 dark:text-purple-400">
                  个人品德、处世哲学
                </p>
              </div>
              <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                <h3 className="font-semibold text-yellow-900 dark:text-yellow-300 mb-2">
                  E. 决策智慧
                </h3>
                <p className="text-sm text-yellow-700 dark:text-yellow-400">
                  信息判断、决策制定
                </p>
              </div>
              <div className="p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                <h3 className="font-semibold text-orange-900 dark:text-orange-300 mb-2">
                  F. 危机管理
                </h3>
                <p className="text-sm text-orange-700 dark:text-orange-400">
                  危机预防、危机应对
                </p>
              </div>
            </div>

            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">
              技术栈
            </h2>
            <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-2 mb-4">
              <li>前端框架：Next.js 14 (React)</li>
              <li>UI组件：Tailwind CSS</li>
              <li>数据存储：LocalStorage</li>
              <li>状态管理：React Hooks</li>
            </ul>

            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">
              致谢
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              感谢司马光先生及其团队编撰的《资治通鉴》，这部伟大的历史著作不仅记录了1362年的历史，更蕴含着丰富的治国理政智慧，是中华文明的宝贵遗产。
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
