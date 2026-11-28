# -*- coding: utf-8 -*-
"""输出每讲的结构报表（供人工整理题型用），比 extract.py 更宽松、清理更彻底"""
import os
import re
import json
import sys

sys.stdout.reconfigure(encoding='utf-8')
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, 'ocr_out')
ROOT = os.path.dirname(HERE)


def load_meta():
    s = open(os.path.join(ROOT, 'data', 'zy-meta.js'), encoding='utf-8').read()
    return json.loads(s[s.index('{'):s.rindex('}') + 1])


META = load_meta()
BOOKS = {b['id']: b for b in META['books']}

RE_GOAL = re.compile(r'^([一二三四五六七八九十]{1,3})\s*[、.．]\s*(.+)$')
RE_SUB = re.compile(r'^(\d{1,2})\s*[.．]\s*(.+)$')
RE_EX = re.compile(r'例\s*(\d{1,2})\s*[.．]\s*(\d{1,2})')
# 所有括号片段（含未闭合残留）
RE_PAREN = re.compile(r'[（(][^（）()]{0,60}?[）)]?')
RE_TAIL = re.compile(r'[+\s]*D\w*[）)]*$')


def clean(s):
    s = s.replace('町住', '盯住')
    s = re.sub(r'[（(][^（）()]{0,80}$', '', s)          # 末尾未闭合括号
    s = re.sub(r'[（(][DOP][^）)]{0,60}[）)]', '', s)     # (D1(...))
    s = re.sub(r'[（(]\s*(常规操作|化归经典形式|转换等价表述|常规思路|盯住目标\d?)\s*[）)]', '', s)
    s = re.sub(r'[）)]+$', '', s)
    s = re.sub(r'\+D\w*\s*$', '', s)
    s = s.strip(' ,，、;；:：.-')
    return s.strip()


def main():
    only = sys.argv[1] if len(sys.argv) > 1 else None
    for bk in META['books']:
        key = bk['id']
        if only and only != key:
            continue
        p = os.path.join(OUT, key + '.jsonl')
        if not os.path.exists(p):
            continue
        recs = {}
        for line in open(p, encoding='utf-8'):
            line = line.strip()
            if line:
                try:
                    r = json.loads(line)
                    recs[r['p']] = r
                except Exception:
                    pass
        if not recs:
            continue
        lecs = [l for l in META['lectures'] if l['book'] == key]
        off = bk.get('off', 0)
        print('\n' + '#' * 70)
        print('## %s  (%d 页, 已识别 %d)' % (bk['name'], bk['pages'], len(recs)))
        for i, lec in enumerate(lecs):
            start = lec['page'] + off
            nxt = lecs[i + 1]['page'] + off if i + 1 < len(lecs) else max(recs) + 2
            print('\n--- %s %s  p%d ---' % (lec['no'], lec['name'], lec['page']))
            if not any(start <= x < nxt for x in recs):
                print('    (未识别)')
                continue
            cur = None
            for pg in range(start, min(nxt, max(recs) + 2)):
                r = recs.get(pg)
                if not r:
                    continue
                for raw in r['t'].split('\n'):
                    line = raw.strip()
                    if not line:
                        continue
                    exs = ['例%s.%s' % (m.group(1), m.group(2)) for m in RE_EX.finditer(line)]
                    if exs and cur:
                        for e in exs:
                            if e not in cur['e']:
                                cur['e'].append(e)
                    if len(line) > 70:
                        continue
                    body = clean(line)
                    if not body or len(body) > 38:
                        continue
                    if not re.search(r'[\u4e00-\u9fa5]', body):
                        continue
                    mg = RE_GOAL.match(body)
                    if mg and '例' not in body and not re.search(r'\d', body[:3]):
                        print('  [%s] %s' % (mg.group(1), mg.group(2)))
                        cur = {'g': mg.group(1), 's': '', 'e': []}
                        continue
                    ms = RE_SUB.match(body)
                    if ms and '例' not in body and len(ms.group(2)) >= 2:
                        name = ms.group(2)
                        # 排除 0.0 / 25.ln2 类
                        if re.match(r'^[\d\s.,]+$', name):
                            continue
                        cur = {'g': '', 's': ms.group(1) + '. ' + name, 'e': []}
                        print('    %s. %s' % (ms.group(1), name))
                        continue


if __name__ == '__main__':
    main()
