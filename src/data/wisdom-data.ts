import { WisdomPoint } from '@/types';

const wisdomData: WisdomPoint[] = require('./wisdoms.json');

export const allWisdoms: WisdomPoint[] = wisdomData;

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
