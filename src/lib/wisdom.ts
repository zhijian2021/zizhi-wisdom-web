import { WisdomPoint } from '@/types';

const CATEGORIES = {
  'A': '政治智慧',
  'B': '军事策略',
  'C': '用人之道',
  'D': '道德修养',
  'E': '决策智慧',
  'F': '危机管理'
};

const DYNASTIES = {
  '周纪': '周',
  '秦纪': '秦',
  '汉纪': '汉',
  '魏纪': '魏',
  '晋纪': '晋',
  '宋纪': '宋',
  '齐纪': '齐',
  '梁纪': '梁',
  '陈纪': '陈',
  '隋纪': '隋',
  '唐纪': '唐',
  '后梁纪': '后梁',
  '后唐纪': '后唐',
  '后晋纪': '后晋',
  '后汉纪': '后汉',
  '后周纪': '后周'
};

export function parseVolumeFromId(id: string): string {
  const match = id.match(/^(\d+)/);
  return match ? match[1].padStart(3, '0') : '000';
}

export function getCategoryName(code: string): string {
  return CATEGORIES[code as keyof typeof CATEGORIES] || code;
}

export function getDynastyName(text: string): string {
  for (const [key, value] of Object.entries(DYNASTIES)) {
    if (text.includes(key)) {
      return value;
    }
  }
  return '未知';
}

export function getDailyWisdom(wisdoms: WisdomPoint[]): WisdomPoint {
  const today = new Date();
  const dateString = `${today.getFullYear()}-${today.getMonth() + 1}-${today.getDate()}`;
  
  let hash = 0;
  for (let i = 0; i < dateString.length; i++) {
    const char = dateString.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  
  const index = Math.abs(hash) % wisdoms.length;
  return wisdoms[index];
}

export function searchWisdoms(
  wisdoms: WisdomPoint[],
  query: string,
  filters?: {
    dynasty?: string;
    category?: string;
    volume?: string;
  }
): WisdomPoint[] {
  let results = wisdoms;
  
  if (filters?.dynasty) {
    results = results.filter(w => w.dynasty === filters.dynasty);
  }
  
  if (filters?.category) {
    results = results.filter(w => w.category === filters.category);
  }
  
  if (filters?.volume) {
    results = results.filter(w => w.volume === filters.volume);
  }
  
  if (query) {
    const lowerQuery = query.toLowerCase();
    results = results.filter(w =>
      w.title.toLowerCase().includes(lowerQuery) ||
      w.originalText.toLowerCase().includes(lowerQuery) ||
      w.modernInterpretation.toLowerCase().includes(lowerQuery) ||
      w.person?.toLowerCase().includes(lowerQuery)
    );
  }
  
  return results;
}

export function getWisdomsByDynasty(wisdoms: WisdomPoint[]): Record<string, WisdomPoint[]> {
  const grouped: Record<string, WisdomPoint[]> = {};
  
  for (const wisdom of wisdoms) {
    if (!grouped[wisdom.dynasty]) {
      grouped[wisdom.dynasty] = [];
    }
    grouped[wisdom.dynasty].push(wisdom);
  }
  
  return grouped;
}

export function getWisdomsByCategory(wisdoms: WisdomPoint[]): Record<string, WisdomPoint[]> {
  const grouped: Record<string, WisdomPoint[]> = {};
  
  for (const wisdom of wisdoms) {
    if (!grouped[wisdom.category]) {
      grouped[wisdom.category] = [];
    }
    grouped[wisdom.category].push(wisdom);
  }
  
  return grouped;
}
