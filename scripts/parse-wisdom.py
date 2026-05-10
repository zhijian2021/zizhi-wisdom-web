import os
import re
import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

REPORTS_DIR = r'F:\资治通鉴\智慧提炼'
OUTPUT_FILE = os.path.join(os.path.dirname(__file__), '..', 'src', 'data', 'wisdoms.json')

CATEGORIES = {'A': '政治智慧', 'B': '军事策略', 'C': '用人之道', 'D': '道德修养', 'E': '决策智慧', 'F': '危机管理'}

DYNASTY_MAP = {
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
}

def get_dynasty(text):
    for key, value in DYNASTY_MAP.items():
        if key in text:
            return value
    return '未知'

def resolve_category(raw):
    if not raw:
        return ''
    raw = raw.strip()
    if re.match(r'^[A-F]$', raw):
        return raw
    first = raw[0]
    if re.match(r'^[A-F]$', first):
        return first
    if '政治' in raw: return 'A'
    if '军事' in raw or '軍事' in raw or '戰略' in raw: return 'B'
    if '用人' in raw or '人事' in raw: return 'C'
    if '道德' in raw or '修养' in raw or '修養' in raw: return 'D'
    if '决策' in raw or '決策' in raw: return 'E'
    if '危机' in raw or '危機' in raw: return 'F'
    return ''

def extract_category_from_header(header_line):
    m = re.search(r'([A-F])[-—\s]*(?:政治|軍事|用人|道德|決策|危機|军事|决策|危机)', header_line)
    if m:
        return m.group(1)
    m = re.search(r'类别[：:]\s*([A-F])', header_line)
    if m:
        return m.group(1)
    return ''

def parse_report(filepath, filename):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    wisdoms = []
    dynasty = get_dynasty(content[:2000])
    
    vol_range = re.search(r'(\d+)[-_](\d+)', filename)
    vol_single = re.search(r'卷(\d+)', filename)
    start_vol = vol_range.group(1) if vol_range else (vol_single.group(1) if vol_single else '000')
    
    blocks = re.split(r'\n#{2,4}\s*', content)
    
    for block in blocks:
        if not block.strip():
            continue
        
        has_wisdom = any(kw in block for kw in [
            '核心观点', '核心觀點', '智慧类别', '智慧類別',
            '智慧編號', '智慧编号', '类别'
        ])
        if not has_wisdom:
            continue
        
        wisdom = {}
        
        header_line = block.split('\n')[0]
        
        id_m = re.search(r'(?:智慧编号|智慧編號)\*{0,2}[：:]\s*(.+)', block)
        if id_m: wisdom['id'] = id_m.group(1).strip()
        
        cat_m = re.search(r'(?:智慧类别|智慧類別)\*{0,2}[：:]\s*(.+)', block)
        if cat_m:
            wisdom['category'] = resolve_category(cat_m.group(1))
        
        if not wisdom.get('category'):
            wisdom['category'] = extract_category_from_header(header_line)
        
        title_m = re.search(r'(?:核心观点|核心觀點)\*{0,2}[：:]\s*(.+)', block)
        if title_m:
            wisdom['title'] = title_m.group(1).strip()
        else:
            header_m = re.search(r'【智慧\d+】(.+)', header_line)
            if header_m:
                full_title = header_m.group(1).strip()
                clean_m = re.search(r'(?:[A-F][-—\s]*(?:政治|軍事|用人|道德|決策|危機|军事|决策|危机)[^\s]*\s*[—\-]\s*)?(.+)', full_title)
                if clean_m:
                    wisdom['title'] = clean_m.group(1).strip()
                else:
                    wisdom['title'] = full_title
        
        source_m = re.search(r'(?:原文出处|原文出處)\*{0,2}[：:]\s*(.+)', block)
        if source_m: wisdom['source'] = source_m.group(1).strip()
        
        orig_m = re.search(r'(?:原文引用|原文徵引)\*{0,2}[：:]\s*([\s\S]+?)(?=\n[-*]|\n#{1,4}|\n---|$)', block)
        if orig_m:
            text = orig_m.group(1).strip()
            text = re.sub(r'^["「]', '', text)
            text = re.sub(r'["」]$', '', text)
            wisdom['originalText'] = text
        
        modern_m = re.search(r'(?:现代解读|現代解讀)\*{0,2}[：:]\s*([\s\S]+?)(?=\n[-*]\s*\*\*(?:应用|應用)|\n#{1,4}|\n---|$)', block)
        if modern_m: wisdom['modernInterpretation'] = modern_m.group(1).strip()
        
        app_m = re.search(r'(?:应用场景|應用場景)\*{0,2}[：:]\s*([\s\S]+?)(?=\n#{1,4}|\n---|\n##|$)', block)
        if app_m:
            scenario = app_m.group(1)
            scenario = re.sub(r'\n\s*[-*]\s*', '、', scenario)
            scenario = re.sub(r'\n', ' ', scenario).strip()
            wisdom['applicationScenario'] = scenario
        
        person_m = re.search(r'[——]\s*([^\s,，。.（）\(\)]{2,8})', block)
        if person_m: wisdom['person'] = person_m.group(1).strip()
        
        if wisdom.get('title') and wisdom.get('category'):
            if not wisdom.get('id'):
                wisdom['id'] = f"{start_vol}-{len(wisdoms)+1:02d}"
            wisdom['dynasty'] = dynasty
            wisdom['volume'] = start_vol
            wisdom.setdefault('person', '')
            wisdom.setdefault('originalText', '')
            wisdom.setdefault('modernInterpretation', '')
            wisdom.setdefault('applicationScenario', '')
            wisdom.setdefault('source', '')
            wisdoms.append(wisdom)
    
    return wisdoms

def main():
    files = [f for f in os.listdir(REPORTS_DIR) if f.endswith('.md') and '分析' in f]
    print(f"Found {len(files)} report files")
    
    all_wisdoms = []
    
    for filename in sorted(files):
        filepath = os.path.join(REPORTS_DIR, filename)
        try:
            wisdoms = parse_report(filepath, filename)
            print(f"  {len(wisdoms)} points from {filename}")
            all_wisdoms.extend(wisdoms)
        except Exception as e:
            print(f"  Error {filename}: {e}")
    
    seen = set()
    unique = []
    for w in all_wisdoms:
        if w['id'] not in seen:
            seen.add(w['id'])
            unique.append(w)
    
    print(f"\nTotal unique wisdom points: {len(unique)}")
    
    cat_count = {}
    dyn_count = {}
    for w in unique:
        cn = CATEGORIES.get(w['category'], w['category'])
        cat_count[cn] = cat_count.get(cn, 0) + 1
        dyn_count[w['dynasty']] = dyn_count.get(w['dynasty'], 0) + 1
    
    print("\nBy category:")
    for cat, count in sorted(cat_count.items()):
        print(f"  {cat}: {count}")
    
    print("\nBy dynasty:")
    for dynasty, count in sorted(dyn_count.items()):
        print(f"  {dynasty}: {count}")
    
    with open(OUTPUT_FILE, 'w', encoding='utf-8') as f:
        json.dump(unique, f, ensure_ascii=False, indent=2)
    
    print(f"\nSaved to: {OUTPUT_FILE}")

if __name__ == '__main__':
    main()
