import json, re, sys, io

sys.stdout.reconfigure(encoding='utf-8')
OFF = 13
LEC = [('gs18-01',1),('gs18-02',14),('gs18-03',23),('gs18-04',34),('gs18-05',41),
       ('gs18-06',48),('gs18-07',72),('gs18-08',78),('gs18-09',90),('gs18-10',105),
       ('gs18-11',120),('gs18-12',138),('gs18-13',145),('gs18-14',175),('gs18-15',184),
       ('gs18-16',203),('gs18-17',237),('gs18-18',244)]
end = {}
for i,(k,p) in enumerate(LEC):
    end[k] = LEC[i+1][1] if i+1 < len(LEC) else 10**9
start = dict(LEC)

pages = {}
for line in open('tools/ocr_out/gs18.jsonl', encoding='utf-8'):
    r = json.loads(line)
    pages[r['p']] = r['t']

FILES = ['zy-gs18','zy-gs18b','zy-gs18c','zy-gs18d','zy-gs18e','zy-gs18f','zy-gs18g']

topic_re = re.compile(r"id:\s*'(gs18-\d+-\d+)'.*?page:\s*(\d+)")
ex_re = re.compile(r"ex:\s*\[([^\]]*)\]")

# 1) 收集每个题型的例题号
info = {}
for f in FILES:
    for line in open('data/%s.js' % f, encoding='utf-8'):
        m = topic_re.search(line)
        if not m:
            continue
        tid, pg = m.group(1), int(m.group(2))
        em = ex_re.search(line)
        exs = re.findall(r"'([^']+)'", em.group(1)) if em else []
        info[tid] = {'page': pg, 'ex': exs, 'file': f}

def find_page(num):
    a, b = num.split('.')
    pat = re.compile(r'例\s*' + str(int(a)) + r'\s*[.．]\s*' + str(int(b)) + r'(?!\d)')
    return [p for p in sorted(pages) if pat.search(pages[p])]

lec_of = lambda tid: tid.rsplit('-', 1)[0]

newpg = {}
detail = []
for tid, d in info.items():
    L = lec_of(tid)
    lo, hi = start[L], end[L]
    cands = []
    for e in d['ex']:
        mm = re.match(r'例\s*(\d+)\s*[.．]\s*(\d+)$', e.strip())
        if not mm:
            continue
        for p in find_page('%s.%s' % (mm.group(1), mm.group(2))):
            sp = p - OFF
            if lo <= sp < hi:
                cands.append(sp)
    newpg[tid] = min(cands) if cands else None
    detail.append((tid, d['page'], newpg[tid]))

# 2) 讲内单调化 + 无例题的题型按前一题型插值
for L, p0 in LEC:
    tids = sorted([t for t in newpg if lec_of(t) == L])
    last = p0
    for t in tids:
        v = newpg[t]
        if v is None:
            v = last
        if v < last:
            v = last
        newpg[t] = v
        last = v

# 3) 回写
changed = 0
for f in FILES:
    path = 'data/%s.js' % f
    lines = open(path, encoding='utf-8').read().split('\n')
    out = []
    for line in lines:
        m = topic_re.search(line)
        if m:
            tid = m.group(1)
            old = int(m.group(2))
            new = newpg.get(tid, old)
            if new != old:
                line = line[:m.start(2)] + str(new) + line[m.end(2):]
                changed += 1
        out.append(line)
    open(path, 'w', encoding='utf-8').write('\n'.join(out))

print('题型数', len(info), '改动的页码数', changed)
unk = [t for t in newpg if newpg[t] is None]
print('仍无法定位', len(unk))
big = [(t, o, n) for t, o, n in detail if n is not None and abs(n - o) >= 8]
print('偏差>=8 的条目数', len(big))
for t, o, n in sorted(big, key=lambda x: -abs(x[2]-x[1]))[:8]:
    print('  ', t, '旧', o, '新', n)
