# -*- coding: utf-8 -*-
"""
张宇系列扫描书批量 OCR -> jsonl
每页一行：{"p": PDF页码(1起), "t": 全文, "b": 块数}

用法：
  python ocr.py <书key> [--dpi 130] [--procs 3]
  python ocr.py all
支持断点续跑：已存在的 jsonl 会从最后一页之后继续。
"""
import os
import sys
import json
import time
import argparse
import multiprocessing as mp

BOOKS = {
    'gs18':  r'27张宇《高数18讲》强化.pdf',
    'xd9':   r'27张宇《线代9讲》强化.pdf',
    'gl9':   r'27张宇《概率9讲》强化.pdf',
    'daxue': r'27大雪深埋强化讲义书.pdf',
    'b30gs': r'27张宇基础30讲高数.pdf',
    'b30xd': r'27张宇基础30讲线代.pdf',
    'b30gl': r'27张宇基础30讲概率.pdf',
}

ROOT = r'G:\学习资源\考研数学'
OUT = os.path.join(ROOT, '考点库', 'tools', 'ocr_out')

_engine = None


def _get_engine():
    """每个进程一份引擎，避免重复加载模型"""
    global _engine
    if _engine is None:
        from rapidocr_onnxruntime import RapidOCR
        _engine = RapidOCR()
    return _engine


def ocr_range(args):
    pdf, dpi, pages = args
    import pymupdf
    import numpy as np
    eng = _get_engine()
    doc = pymupdf.open(pdf)
    out = []
    for pno in pages:
        try:
            pix = doc[pno].get_pixmap(dpi=dpi)
            img = np.frombuffer(pix.samples, dtype=np.uint8).reshape(pix.height, pix.width, pix.n)
            if pix.n == 4:
                img = img[:, :, :3]
            res, _ = eng(img)
            txt = '\n'.join(r[1] for r in res) if res else ''
            out.append({'p': pno + 1, 't': txt, 'b': len(res) if res else 0})
        except Exception as e:
            out.append({'p': pno + 1, 't': '', 'b': 0, 'err': str(e)[:120]})
    doc.close()
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('key')
    ap.add_argument('--dpi', type=int, default=130)
    ap.add_argument('--procs', type=int, default=3)
    a = ap.parse_args()

    os.makedirs(OUT, exist_ok=True)
    keys = list(BOOKS) if a.key == 'all' else [a.key]

    for key in keys:
        pdf = os.path.join(ROOT, BOOKS[key])
        dst = os.path.join(OUT, key + '.jsonl')
        if not os.path.exists(pdf):
            print('[skip] missing', pdf)
            continue

        import pymupdf
        doc = pymupdf.open(pdf)
        total = doc.page_count
        doc.close()

        done = set()
        if os.path.exists(dst):
            with open(dst, encoding='utf-8') as f:
                for line in f:
                    line = line.strip()
                    if not line:
                        continue
                    try:
                        done.add(json.loads(line)['p'] - 1)
                    except Exception:
                        pass

        todo = [p for p in range(total) if p not in done]
        print('[%s] %d pages, done=%d, todo=%d' % (key, total, len(done), len(todo)), flush=True)
        if not todo:
            continue

        chunk = max(1, len(todo) // (a.procs * 4))
        batches = [(pdf, a.dpi, todo[i:i + chunk]) for i in range(0, len(todo), chunk)]
        t0 = time.time()
        n = 0
        with open(dst, 'a', encoding='utf-8') as fout:
            with mp.Pool(a.procs) as pool:
                for part in pool.imap_unordered(ocr_range, batches):
                    for rec in part:
                        fout.write(json.dumps(rec, ensure_ascii=False) + '\n')
                        n += 1
                    fout.flush()
                    print('  %d/%d  %.1fs' % (n, len(todo), time.time() - t0), flush=True)
        print('[%s] done %d pages in %.1fs' % (key, n, time.time() - t0), flush=True)


if __name__ == '__main__':
    main()
