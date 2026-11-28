# -*- coding: utf-8 -*-
"""
从 OCR 结果提取张宇系列每讲/专题的题型骨架
输出：tools/zy_struct.json
  { lectureId: { book, page, goals:[{name, subs:[{name, page, examples:[...]}]}] } }

识别规则（容错 OCR 噪声）：
  目标级   一、xxx（O1（盯住目标1））
  方法级   1.xxx（D1（常规操作）+D23（化归经典形式））
  例题     例1.1 / Q例1.6
"""
import os
import re
import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, 'ocr_out')
ROOT = os.path.dirname(HERE)

# 书 -> (正文起始 PDF 页, 讲页表从 zy-meta.js 手工同步)
# 用 meta 里的 page（书内页）与 pdf 页的偏移：pdfp = page + off
import importlib.util


def load_meta():
    p = os.path.join(ROOT, 'data', 'zy-meta.js')
    s = open(p, encoding='utf-8').read()
    s = s[s.index('{'):s.rindex('}') + 1]
    return json.loads(s)


META = load_meta()

RE_GOAL = re.compile(r'^([一二三四五六七八九十]+)\s*[、.．]\s*(.{2,40})$')
RE_SUB = re.compile(r'^(\d{1,2})\s*[.．]\s*(.{2,40})$')
RE_EX = re.compile(r'例\s*(\d{1,2})\s*[.．]\s*(\d{1,2})')
RE_LEC = re.compile(r'第\s*(\d{1,2})\s*讲')

# 括号注释（O1（盯住目标1））（D1（常规操作）+D23（化归经典形式））
RE_ANNO = re.compile(r'[（(]\s*[ODP]\w*[^）)]*[）)]|[（(]\s*化归经典形式\s*[）)]|[（(]\s*转换等价表述\s*[）)]|[（(]\s*常规操作\s*[）)]|[（(]\s*常规思路\s*[）)]')


def clean(s):
    s = RE_ANNO.sub('', s)
    s = re.sub(r'[（(]\s*[）)]', '', s)
    s = s.replace('町住', '盯住').strip(' ,，、;；:：')
    return s.strip()


def has_cn(s):
    return bool(re.search(r'[\u4e00-\u9fa5]', s))


def load_book(key):
    p = os.path.join(OUT, key + '.jsonl')
    if not os.path.exists(p):
        return None
    recs = {}
    for line in open(p, encoding='utf-8'):
        line = line.strip()
        if not line:
            continue
        try:
            r = json.loads(line)
        except Exception:
            continue
        recs[r['p']] = r
    return recs


def extract(key, book_meta, lectures):
    recs = load_book(key)
    if not recs:
        print('[skip] no ocr for', key)
        return {}
    off = book_meta.get('off', 0)
    res = {}
    for i, lec in enumerate(lectures):
        start = lec['page'] + off
        nxt = lectures[i + 1]['page'] + off if i + 1 < len(lectures) else max(recs) + 1
        goals = []
        cur_goal = None
        cur_sub = None
        for p in range(start, min(nxt, max(recs) + 2)):
            r = recs.get(p)
            if not r:
                continue
            for raw in r['t'].split('\n'):
                line = raw.strip()
                if not line or len(line) > 60:
                    # 例题可能夹在长行里，单独扫
                    for m in RE_EX.finditer(line):
                        if cur_sub is not None:
                            tag = '例%s.%s' % (m.group(1), m.group(2))
                            if tag not in cur_sub['examples']:
                                cur_sub['examples'].append(tag)
                    continue
                for m in RE_EX.finditer(line):
                    if cur_sub is not None:
                        tag = '例%s.%s' % (m.group(1), m.group(2))
                        if tag not in cur_sub['examples']:
                            cur_sub['examples'].append(tag)
                body = line
                mg = RE_GOAL.match(body)
                if mg and has_cn(mg.group(2)) and '例' not in mg.group(2):
                    name = clean(mg.group(2))
                    if 2 <= len(name) <= 40:
                        cur_goal = {'no': mg.group(1), 'name': name, 'page': p, 'subs': []}
                        goals.append(cur_goal)
                        cur_sub = None
                        continue
                ms = RE_SUB.match(body)
                if ms and has_cn(ms.group(2)) and '例' not in ms.group(2)[:2]:
                    name = clean(ms.group(2))
                    # 排除 "0.0" "25.ln2" 这类误识别
                    if 2 <= len(name) <= 40 and re.search(r'[\u4e00-\u9fa5]', name):
                        if cur_goal is None:
                            cur_goal = {'no': '', 'name': '（未归属目标）', 'page': p, 'subs': []}
                            goals.append(cur_goal)
                        cur_sub = {'no': ms.group(1), 'name': name, 'page': p, 'examples': []}
                        cur_goal['subs'].append(cur_sub)
        # 去重：同名小节保留第一个
        seen = set()
        for g in goals:
            subs = []
            for s in g['subs']:
                k = s['name']
                if k in seen:
                    continue
                seen.add(k)
                subs.append(s)
            g['subs'] = subs
        goals = [g for g in goals if g['subs']]
        nsub = sum(len(g['subs']) for g in goals)
        nex = sum(len(s['examples']) for g in goals for s in g['subs'])
        res[lec['id']] = {'book': key, 'page': lec['page'], 'title': lec['name'],
                          'goals': goals, 'nsub': nsub, 'nex': nex}
        print('%-12s %-24s goals=%d subs=%-3d ex=%-3d' % (lec['id'], lec['name'][:22], len(goals), nsub, nex))
    return res


def main():
    only = sys.argv[1] if len(sys.argv) > 1 else None
    books = {b['id']: b for b in META['books']}
    all_res = {}
    dst = os.path.join(HERE, 'zy_struct.json')
    if os.path.exists(dst):
        all_res = json.load(open(dst, encoding='utf-8'))

    for bk in META['books']:
        key = bk['id']
        if only and only != key:
            continue
        lecs = [l for l in META['lectures'] if l['book'] == key]
        if not lecs:
            continue
        r = extract(key, books[key], lecs)
        all_res.update(r)

    json.dump(all_res, open(dst, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    tot_sub = sum(v['nsub'] for v in all_res.values())
    tot_ex = sum(v['nex'] for v in all_res.values())
    print('\n== %d 讲 / %d 题型 / %d 例题 ==' % (len(all_res), tot_sub, tot_ex))
    print('->', dst)


if __name__ == '__main__':
    main()
