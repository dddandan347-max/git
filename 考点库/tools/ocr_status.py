# -*- coding: utf-8 -*-
import json, os, glob
import pymupdf

root = r'G:/学习资源/考研数学'
ocr = r'G:/学习资源/考研数学/考点库/tools/ocr_out'

MAP = {
    'daxue':  '27大雪深埋强化讲义书.pdf',
    'gs18':   '27张宇《高数18讲》强化.pdf',
    'xd9':    '27张宇《线代9讲》强化.pdf',
    'gl9':    '27张宇《概率9讲》强化.pdf',
    'b30xd':  '27张宇基础30讲线代.pdf',
    'b30gs':  '27张宇基础30讲高数.pdf',
    'b30gl':  '27张宇基础30讲概率.pdf',
}

rows = []
for key, fn in MAP.items():
    path = os.path.join(root, fn)
    total = pymupdf.open(path).page_count if os.path.exists(path) else 0
    jf = os.path.join(ocr, key + '.jsonl')
    if not os.path.exists(jf):
        rows.append((key, fn, total, None, None))
        continue
    pages = set()
    for line in open(jf, encoding='utf-8'):
        try:
            d = json.loads(line)
        except Exception:
            continue
        pages.add(d.get('p'))
    rows.append((key, fn, total, len(pages), pages))

print('%-8s %-28s %5s %5s %5s  %s' % ('代号', '文件', '总页', 'OCR', '覆盖', '缺失页段'))
print('-' * 90)
for key, fn, total, n, pages in rows:
    if n is None:
        print('%-8s %-28s %5d %5s %5s  %s' % (key, fn[:26], total, '-', '0%', '未开始'))
        continue
    miss = sorted(set(range(1, total + 1)) - pages)
    # 压缩成区间
    segs = []
    for p in miss:
        if segs and p == segs[-1][1] + 1:
            segs[-1][1] = p
        else:
            segs.append([p, p])
    txt = ', '.join('p%d-%d' % (a, b) if b > a else 'p%d' % a for a, b in segs[:8])
    if len(segs) > 8:
        txt += ' …共%d段' % len(segs)
    print('%-8s %-28s %5d %5d %4.0f%%  %s' % (
        key, fn[:26], total, n, 100.0 * n / total, txt or '无（完整）'))
