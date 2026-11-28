# -*- coding: utf-8 -*-
"""
考点库本地服务
- 静态文件服务（index.html / data / assets）
- /api/wrongbook  GET 读取、POST 保存错题到 data/wrongbook.json
启动后自动打开浏览器。
"""
import json
import os
import socket
import sys
import threading
import time
import webbrowser
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

ROOT = os.path.dirname(os.path.abspath(__file__))
WB = os.path.join(ROOT, 'data', 'wrongbook.json')
BASE_PORT = 8777


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def log_message(self, fmt, *args):
        pass

    # ---------- 工具 ----------
    def _json(self, obj, code=200):
        data = json.dumps(obj, ensure_ascii=False).encode('utf-8')
        self.send_response(code)
        self.send_header('Content-Type', 'application/json; charset=utf-8')
        self.send_header('Content-Length', str(len(data)))
        self.send_header('Cache-Control', 'no-store')
        self.end_headers()
        self.wfile.write(data)

    # ---------- GET ----------
    def do_GET(self):
        path = self.path.split('?')[0]
        if path == '/api/wrongbook':
            items = []
            if os.path.exists(WB):
                try:
                    with open(WB, encoding='utf-8') as f:
                        d = json.load(f)
                    items = d.get('items', []) if isinstance(d, dict) else d
                except Exception as e:
                    print('  [warn] 读取 wrongbook.json 失败:', e)
                    items = []
            return self._json({'items': items, 'mode': 'server'})

        if path == '/':
            self.path = '/index.html'
        return super().do_GET()

    # ---------- POST ----------
    def do_POST(self):
        path = self.path.split('?')[0]
        if path != '/api/wrongbook':
            return self._json({'ok': False, 'err': 'not found'}, 404)

        try:
            n = int(self.headers.get('Content-Length', 0))
            body = json.loads(self.rfile.read(n).decode('utf-8'))
            items = body.get('items', [])
            if not isinstance(items, list):
                raise ValueError('items 必须是数组')
        except Exception as e:
            return self._json({'ok': False, 'err': str(e)}, 400)

        os.makedirs(os.path.dirname(WB), exist_ok=True)
        tmp = WB + '.tmp'
        try:
            with open(tmp, 'w', encoding='utf-8') as f:
                json.dump({'version': 1,
                           'updatedAt': time.strftime('%Y-%m-%d %H:%M:%S'),
                           'items': items}, f, ensure_ascii=False, indent=1)
            os.replace(tmp, WB)
        except Exception as e:
            return self._json({'ok': False, 'err': str(e)}, 500)

        print('  保存错题 %d 条 → data/wrongbook.json' % len(items))
        return self._json({'ok': True, 'count': len(items)})


def pick_port(start):
    for p in range(start, start + 30):
        with socket.socket() as s:
            try:
                s.bind(('127.0.0.1', p))
                return p
            except OSError:
                continue
    raise RuntimeError('找不到可用端口')


def main():
    port = pick_port(BASE_PORT)
    url = 'http://127.0.0.1:%d/index.html' % port
    srv = ThreadingHTTPServer(('127.0.0.1', port), Handler)

    print('=' * 52)
    print('  考研数学考点库')
    print('  地址：%s' % url)
    print('  错题写入：data/wrongbook.json')
    print('  关闭方式：关掉这个窗口，或按 Ctrl+C')
    print('=' * 52)

    if '--no-open' not in sys.argv:
        threading.Timer(0.8, lambda: webbrowser.open(url)).start()
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        print('\n已停止。')
    finally:
        srv.server_close()


if __name__ == '__main__':
    main()
