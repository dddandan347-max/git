import os, re, json

LOG = r'G:/学习资源/考研数学/考点库/tools'
for fn in ['ocr_b30xd.log', 'ocr_daxue.log']:
    p = os.path.join(LOG, fn)
    if not os.path.exists(p):
        print(fn, '不存在')
        continue
    lines = open(p, encoding='utf-8', errors='ignore').read().splitlines()
    print('===', fn, '行数', len(lines))
    for l in lines[:3]:
        print('  头:', l[:110])
    for l in lines[-4:]:
        print('  尾:', l[:110])

# 用 jsonl 的实际产出估算：页数 / 文件修改跨度
import time
for k in ['daxue', 'gs18', 'xd9', 'gl9', 'b30xd']:
    p = os.path.join(LOG, 'ocr_out', k + '.jsonl')
    if not os.path.exists(p):
        continue
    st = os.stat(p)
    n = sum(1 for _ in open(p, encoding='utf-8'))
    print('%-7s %4d 页  大小 %6.1f KB  最后写入 %s' % (
        k, n, st.st_size / 1024, time.strftime('%H:%M:%S', time.localtime(st.st_mtime))))

try:
    import rapidocr_onnxruntime as R
    print('\nRapidOCR 可用:', R.__file__[:70])
except Exception as e:
    print('\nRapidOCR 不可用:', e)
