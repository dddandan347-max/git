# -*- coding: utf-8 -*-
"""校验并清理 zy 题库里的例题号
规则：
  1) ex 里的例题号必须能在「该题型页码 ±1 页」的 OCR 文本中找到，否则删除；
  2) eg 里的 tag 若不在保留集合内，改为「示范题」，避免标错书内位置。
"""
import json, re, sys, os

sys.stdout.reconfigure(encoding='utf-8')

BOOK = {'gs18': ('gs18', 13), 'xd9': ('xd9', 11), 'gl9': ('gl9', 11)}

pages = {}
for key, (f, off) in BOOK.items():
    d = {}
    p = 'tools/ocr_out/%s.jsonl' % f
    if os.path.exists(p):
        for line in open(p, encoding='utf-8'):
            r = json.loads(line)
            d[r['p']] = r['t']
    pages[key] = d

FILES = ['zy-gs18', 'zy-gs18b', 'zy-gs18c', 'zy-gs18d', 'zy-gs18e', 'zy-gs18f', 'zy-gs18g',
         'zy-xd9a', 'zy-xd9b', 'zy-xd9c',
         'zy-gl9a', 'zy-gl9b', 'zy-gl9c']

head_re = re.compile(r"id:\s*'(gs18|xd9|gl9)-\d+-\d+'")
tag_re = re.compile(r"^(\s*tag:\s*)'([^']*)'(,?)\s*$")


def num_pat(s):
    m = re.match(r'例\s*(\d+)\s*[.．]\s*(\d+)$', s.strip())
    if not m:
        return None
    return re.compile(r'例\s*' + m.group(1) + r'\s*[.．]\s*' + m.group(2) + r'(?!\d)')


def verify(book, page, tag):
    """返回 True=保留，False=判定标错应删
    规则：该书里根本找不到这个例号 -> 保留（OCR 漏识）；
          找到了且离本题型页码不超过 3 页 -> 保留；
          找到了但相距超过 3 页 -> 判定标错，删除。
    """
    pat = num_pat(tag)
    if pat is None:
        return True
    d = pages.get(book, {})
    off = BOOK[book][1]
    hits = [pp - off for pp in d if pat.search(d[pp])]
    if not hits:
        return True          # 全书未识别到，视为 OCR 漏识
    return any(abs(h - page) <= 3 for h in hits)


stat = {'ex_drop': 0, 'ex_line': 0, 'tag_ren': 0}
dropped = []

for f in FILES:
    path = 'data/%s.js' % f
    lines = open(path, encoding='utf-8').read().split('\n')
    out = []
    cur_book = None
    cur_page = None
    kept = set()
    for line in lines:
        m = head_re.search(line)
        if m:
            cur_book = m.group(1)
            pm = re.search(r'page:\s*(\d+)', line)
            cur_page = int(pm.group(1)) if pm else None
            em = re.search(r"ex:\s*\[([^\]]*)\]", line)
            keep = []
            if em and cur_page is not None:
                for t in re.findall(r"'([^']*)'", em.group(1)):
                    if verify(cur_book, cur_page, t):
                        keep.append(t)
                    elif num_pat(t) is None:
                        keep.append(t)
                    else:
                        dropped.append((cur_book, cur_page, t))
                        stat['ex_drop'] += 1
                new_ex = ', '.join("'%s'" % t for t in keep)
                newline = line[:em.start(1)] + new_ex + line[em.end(1):]
                if newline != line:
                    stat['ex_line'] += 1
                line = newline
            kept = set(keep)
            out.append(line)
            continue

        tm = tag_re.match(line)
        if tm and cur_book and cur_page is not None:
            tag = tm.group(2)
            if num_pat(tag) is not None and tag not in kept:
                line = "%s'示范题'%s" % (tm.group(1), tm.group(3))
                stat['tag_ren'] += 1
        out.append(line)

    open(path, 'w', encoding='utf-8').write('\n'.join(out))

print(stat)
print('删除示例（前12）:')
for d in dropped[:12]:
    print('  ', d)
