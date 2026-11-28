# -*- coding: utf-8 -*-
"""从李范全书书签生成考点库骨架 data/meta.js"""
import json, os, re

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HERE = os.path.dirname(os.path.abspath(__file__))
os.makedirs(os.path.join(BASE, 'data'), exist_ok=True)
os.makedirs(os.path.join(BASE, 'assets'), exist_ok=True)

raw = json.load(open(os.path.join(HERE, 'tocskeleton.json'), encoding='utf-8'))
PREFIX = {'第一篇 高等数学': 'gs', '第二篇 线性代数': 'xd', '第三篇 概率论与数理统计': 'gl'}

def clean(s):
    s = s.replace('infty', '∞').replace('0乘∞', '0·∞').replace('∞减∞', '∞−∞')
    s = re.sub(r'\s+', ' ', s).strip()
    return s

subjects = []
for part in raw['parts']:
    pid = PREFIX[part['name']]
    name = part['name'].split(' ', 1)[1]
    chs = []
    for ci, ch in enumerate(part['chapters'], 1):
        cid = '%s-%d' % (pid, ci)
        pts = [{'id': '%s-k%d' % (cid, ki), 'name': clean(s['name']), 'page': s['page']}
               for ki, s in enumerate(ch['sections'], 1)]
        pats = [{'id': '%s-p%d' % (cid, pi), 'name': clean(s['name']), 'page': s['page']}
                for pi, s in enumerate(ch['patterns'], 1)]
        chs.append({'id': cid, 'name': clean(ch['name']), 'page': ch['page'],
                    'points': pts, 'patterns': pats})
    subjects.append({'id': pid, 'name': name, 'chapters': chs})

meta = {
    'version': '2026-10-27',
    'source': '2027李范考研数学复习全书',
    'subjects': subjects,
}
js = ('/* 自动生成：请勿手改，改 data/*.js 内容文件即可 */\n'
      'window.KB_META = ' + json.dumps(meta, ensure_ascii=False, indent=1) + ';\n')
open(os.path.join(BASE, 'data', 'meta.js'), 'w', encoding='utf-8').write(js)

np_ = sum(len(c['points']) for s in subjects for c in s['chapters'])
nq = sum(len(c['patterns']) for s in subjects for c in s['chapters'])
print('chapters=%d points=%d patterns=%d total=%d' % (
    sum(len(s['chapters']) for s in subjects), np_, nq, np_ + nq))
print('size=%.1fKB' % (os.path.getsize(os.path.join(BASE, 'data', 'meta.js')) / 1024))
for c in subjects[0]['chapters'][0]['patterns']:
    print('  ', c['name'])
