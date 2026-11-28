import pymupdf, os
root = r'G:/学习资源/考研数学'
for fn in ['27大雪深埋强化讲义书.pdf', '27张宇《高数18讲》强化.pdf',
           '27张宇基础30讲高数.pdf', '2027李范考研数学复习全书.pdf']:
    p = os.path.join(root, fn)
    d = pymupdf.open(p)
    tot = 0
    nonzero = 0
    sample = ''
    for i in range(min(d.page_count, 40)):
        t = d[i].get_text().strip()
        tot += 1
        if len(t) > 40:
            nonzero += 1
        if not sample and len(t) > 40:
            sample = t[:200].replace('\n', ' | ')
    print('==', fn[:30], '| 抽查', tot, '页, 有文字层', nonzero)
    print('   样例:', sample[:170] if sample else '(空)')
