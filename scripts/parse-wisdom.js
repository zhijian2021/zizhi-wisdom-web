const fs = require('fs');
const path = require('path');

const REPORTS_DIR = 'F:\\资治通鉴\\智慧提炼';
const OUTPUT_FILE = path.join(__dirname, '..', 'src', 'data', 'wisdoms.json');

const CATEGORIES = {
  'A': '政治智慧', 'B': '军事策略', 'C': '用人之道',
  'D': '道德修养', 'E': '决策智慧', 'F': '危机管理'
};

const DYNASTY_MAP = {
  '周纪': '周', '秦纪': '秦', '汉纪': '汉', '漢紀': '汉',
  '魏纪': '魏', '晋纪': '晋', '晉紀': '晋',
  '宋纪': '宋', '齐纪': '齐', '齊紀': '齐',
  '梁纪': '梁', '陈纪': '陈', '陳紀': '陈',
  '隋纪': '隋', '唐纪': '唐',
  '后梁纪': '后梁', '後梁紀': '后梁',
  '后唐纪': '后唐', '後唐紀': '后唐',
  '后晋纪': '后晋', '後晉紀': '后晋',
  '后汉纪': '后汉', '後漢紀': '后汉',
  '后周纪': '后周', '後周紀': '后周'
};

const REPORT_FILES = [
  '卷001_分析报告.md', '卷002_分析报告.md', '卷003-005_分析报告.md',
  '卷006_分析报告.md', '卷007_分析报告.md', '卷008_分析报告.md',
  '卷009_分析报告.md', '卷010_分析报告.md', '卷011-013_分析报告.md',
  '卷014-016_分析报告.md', '卷017-020_分析报告.md', '卷021-023_分析报告.md',
  '卷024-026_分析报告.md', '卷027-030_分析报告.md', '卷031-033_分析报告.md',
  '卷034-036_分析报告.md', '卷037-040_分析报告.md', '卷041-049_分析报告.md',
  '卷050-051_分析报告.md', '卷050-068_分析报告.md', '卷069-070_分析报告.md',
  '卷071-078_分析报告.md', '卷079-080_分析报告.md',
  '卷081-090_分析报告.md', '卷091-100_分析报告.md',
  '卷101-110_分析报告.md', '卷111-118_分析报告.md',
  '卷119-134_分析报告.md', '卷135-144_分析报告.md',
  '卷145-156_分析报告.md', '卷157-166_分析报告.md',
  '卷167-176_分析报告.md', '卷177-184_分析报告.md',
  '卷185-186_分析报告.md', '卷187-200_分析报告.md',
  '卷201-219_分析报告.md', '卷220-221_分析报告.md',
  '卷222-240_分析报告.md', '卷241-265_分析报告.md',
  '卷266-280_分析报告.md', '卷281-294_分析报告.md'
];

function getDynasty(text) {
  for (const [key, value] of Object.entries(DYNASTY_MAP)) {
    if (text.includes(key)) return value;
  }
  return '未知';
}

function resolveCategory(raw) {
  if (!raw) return '';
  raw = raw.trim();
  if (/^[A-F]$/.test(raw)) return raw;
  const firstChar = raw.charAt(0);
  if (/^[A-F]$/.test(firstChar)) return firstChar;
  if (raw.includes('政治')) return 'A';
  if (raw.includes('军事') || raw.includes('戰略')) return 'B';
  if (raw.includes('用人') || raw.includes('人事')) return 'C';
  if (raw.includes('道德') || raw.includes('修养')) return 'D';
  if (raw.includes('决策') || raw.includes('決策')) return 'E';
  if (raw.includes('危机') || raw.includes('危機')) return 'F';
  return '';
}

function parseReport(filepath, filename) {
  const content = fs.readFileSync(filepath, 'utf-8');
  const wisdoms = [];
  const dynasty = getDynasty(content.substring(0, 2000));
  
  const volRangeMatch = filename.match(/(\d+)[-_](\d+)/);
  const volSingleMatch = filename.match(/卷(\d+)/);
  const startVol = volRangeMatch ? volRangeMatch[1] : (volSingleMatch ? volSingleMatch[1] : '000');

  const blocks = content.split(/\n###\s*/);
  
  for (const block of blocks) {
    if (!block.trim()) continue;
    
    const wisdom = {};
    
    const idMatch = block.match(/智慧编号[：:]\s*(.+)/);
    if (idMatch) wisdom.id = idMatch[1].trim();
    
    const catMatch = block.match(/智慧类别[：:]\s*(.+)/);
    if (catMatch) wisdom.category = resolveCategory(catMatch[1]);
    
    const titleMatch = block.match(/核心观点[：:]\s*(.+)/);
    if (titleMatch) {
      wisdom.title = titleMatch[1].trim();
    } else {
      const headerLine = block.split('\n')[0];
      const headerTitleMatch = headerLine.match(/(?:智慧要点|【智慧)\s*\d*[：:】]?\s*(.+)/);
      if (headerTitleMatch) {
        wisdom.title = headerTitleMatch[1].replace(/^[——\-\s]+/, '').trim();
      }
    }
    
    const sourceMatch = block.match(/原文出处[：:]\s*(.+)/);
    if (sourceMatch) wisdom.source = sourceMatch[1].trim();
    
    const origMatch = block.match(/原文引用[：:]\s*([\s\S]+?)(?=\n[-*]|\n###|$)/);
    if (origMatch) {
      wisdom.originalText = origMatch[1].trim().replace(/^["「]/, '').replace(/["」]$/, '');
    }
    
    const modernMatch = block.match(/现代解读[：:]\s*([\s\S]+?)(?=\n[-*]\s*\*\*应用|\n[-*]\s*\*\*應用|\n###|\n---|$)/);
    if (modernMatch) wisdom.modernInterpretation = modernMatch[1].trim();
    
    const appMatch = block.match(/应用场景[：:]\s*([\s\S]+?)(?=\n###|\n---|\n##|$)/);
    if (appMatch) {
      wisdom.applicationScenario = appMatch[1]
        .replace(/\n\s*[-*]\s*/g, '、')
        .replace(/\n/g, ' ')
        .trim();
    }
    
    const personMatch = block.match(/[——]\s*([^\s,，。.（）\(\)]{2,8})/);
    if (personMatch) wisdom.person = personMatch[1].trim();
    
    if (wisdom.title && wisdom.category) {
      if (!wisdom.id) {
        wisdom.id = `${startVol}-${String(wisdoms.length + 1).padStart(2, '0')}`;
      }
      wisdom.dynasty = dynasty;
      wisdom.volume = startVol;
      wisdom.person = wisdom.person || '';
      wisdom.originalText = wisdom.originalText || '';
      wisdom.modernInterpretation = wisdom.modernInterpretation || '';
      wisdom.applicationScenario = wisdom.applicationScenario || '';
      wisdom.source = wisdom.source || '';
      wisdoms.push(wisdom);
    }
  }

  return wisdoms;
}

function main() {
  console.log(`Processing ${REPORT_FILES.length} report files...`);
  
  let allWisdoms = [];
  
  for (const file of REPORT_FILES) {
    const filepath = path.join(REPORTS_DIR, file);
    if (!fs.existsSync(filepath)) {
      console.log(`  SKIP (not found): ${file}`);
      continue;
    }
    try {
      const wisdoms = parseReport(filepath, file);
      console.log(`  ${wisdoms.length} points from ${file}`);
      allWisdoms = allWisdoms.concat(wisdoms);
    } catch (err) {
      console.error(`  Error ${file}: ${err.message}`);
    }
  }
  
  const uniqueIds = new Set();
  allWisdoms = allWisdoms.filter(w => {
    if (uniqueIds.has(w.id)) return false;
    uniqueIds.add(w.id);
    return true;
  });
  
  console.log(`\nTotal unique wisdom points: ${allWisdoms.length}`);
  
  const categoryCount = {};
  const dynastyCount = {};
  for (const w of allWisdoms) {
    const catName = CATEGORIES[w.category] || w.category;
    categoryCount[catName] = (categoryCount[catName] || 0) + 1;
    dynastyCount[w.dynasty] = (dynastyCount[w.dynasty] || 0) + 1;
  }
  
  console.log('\nBy category:');
  for (const [cat, count] of Object.entries(categoryCount)) {
    console.log(`  ${cat}: ${count}`);
  }
  
  console.log('\nBy dynasty:');
  for (const [dynasty, count] of Object.entries(dynastyCount)) {
    console.log(`  ${dynasty}: ${count}`);
  }
  
  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(allWisdoms, null, 2), 'utf-8');
  console.log(`\nSaved to: ${OUTPUT_FILE}`);
}

main();
