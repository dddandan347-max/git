/* ============================================================
   wrongbook.js — 错题本：CRUD + 双模式存储（服务端落盘 / localStorage）
   ============================================================ */
(function () {
  'use strict';
  var KB = window.KB;
  var LS_KEY = 'kymath.wrongbook.v1';
  var API = '/api/wrongbook';

  var WB = KB.wb = {};
  WB.items = [];
  WB.mode = location.protocol === 'http:' || location.protocol === 'https:' ? 'server' : 'local';

  /* ---------- 读写 ---------- */
  WB.load = function () {
    if (WB.mode === 'server') {
      return fetch(API, { cache: 'no-store' })
        .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
        .then(function (d) {
          WB.items = Array.isArray(d) ? d : (d.items || []);
          return WB.items;
        })
        .catch(function (e) {
          console.warn('[wb] 服务端不可用，退回本地存储', e.message);
          WB.mode = 'local';
          return WB._loadLocal();
        });
    }
    return Promise.resolve(WB._loadLocal());
  };

  WB._loadLocal = function () {
    try {
      WB.items = JSON.parse(localStorage.getItem(LS_KEY) || '[]');
    } catch (e) { WB.items = []; }
    return WB.items;
  };

  WB.save = function () {
    if (WB.mode === 'server') {
      return fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: WB.items })
      }).then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return true;
      }).catch(function (e) {
        console.warn('[wb] 落盘失败，转本地', e.message);
        WB.mode = 'local';
        WB._saveLocal();
        return false;
      });
    }
    WB._saveLocal();
    return Promise.resolve(true);
  };

  WB._saveLocal = function () {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(WB.items));
    } catch (e) {
      KB.toast('本地存储已满，请导出备份');
    }
  };

  /* ---------- CRUD ---------- */
  WB.add = function (o) {
    var it = {
      id: 'w' + Date.now() + Math.floor(Math.random() * 900 + 100),
      pointId: o.pointId || '',
      patternId: o.patternId || '',
      date: o.date || new Date().toISOString().slice(0, 10),
      source: o.source || '',
      stem: o.stem || '',
      myWork: o.myWork || '',
      correct: o.correct || '',
      reason: o.reason || '思路',
      status: 0,
      reviews: []
    };
    WB.items.unshift(it);
    return WB.save().then(function () { return it; });
  };

  WB.update = function (id, patch) {
    var it = WB.items.find(function (x) { return x.id === id; });
    if (!it) return Promise.resolve(null);
    Object.assign(it, patch);
    return WB.save().then(function () { return it; });
  };

  WB.remove = function (id) {
    WB.items = WB.items.filter(function (x) { return x.id !== id; });
    return WB.save();
  };

  WB.review = function (id, ok) {
    var it = WB.items.find(function (x) { return x.id === id; });
    if (!it) return Promise.resolve(null);
    it.reviews = it.reviews || [];
    it.reviews.push({ date: new Date().toISOString().slice(0, 10), ok: !!ok });
    var streak = 0;
    for (var i = it.reviews.length - 1; i >= 0; i--) {
      if (it.reviews[i].ok) streak++; else break;
    }
    it.status = streak >= 2 ? 2 : 1;
    return WB.save().then(function () { return it; });
  };

  /* ---------- 查询 ---------- */
  WB.ofPoint = function (pid) {
    return WB.items.filter(function (x) { return x.pointId === pid; });
  };
  WB.ofPattern = function (qid) {
    return WB.items.filter(function (x) { return x.patternId === qid; });
  };
  /* 挂在某条目下的错题 */
  WB.ofEntry = function (id, kind) {
    if (kind === 'point') {
      return WB.items.filter(function (x) { return x.pointId === id; });
    }
    return WB.items.filter(function (x) { return x.patternId === id || x.pointId === id; });
  };

  WB.pending = function () {
    return WB.items.filter(function (x) { return x.status !== 2; })
      .sort(function (a, b) {
        var la = (a.reviews && a.reviews.length) ? a.reviews[a.reviews.length - 1].date : a.date;
        var lb = (b.reviews && b.reviews.length) ? b.reviews[b.reviews.length - 1].date : b.date;
        return la < lb ? -1 : la > lb ? 1 : 0;
      });
  };

  /* ---------- 导入导出 ---------- */
  WB.exportJSON = function () {
    var data = JSON.stringify({ version: 1, exportedAt: new Date().toISOString(), items: WB.items }, null, 1);
    var blob = new Blob([data], { type: 'application/json' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'wrongbook-' + new Date().toISOString().slice(0, 10) + '.json';
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 3000);
  };

  WB.importJSON = function (file) {
    return new Promise(function (res, rej) {
      var fr = new FileReader();
      fr.onload = function () {
        try {
          var d = JSON.parse(fr.result);
          var arr = Array.isArray(d) ? d : (d.items || []);
          var ids = {};
          WB.items.forEach(function (x) { ids[x.id] = 1; });
          var n = 0;
          arr.forEach(function (x) { if (x && x.id && !ids[x.id]) { WB.items.push(x); n++; } });
          WB.save();
          res(n);
        } catch (e) { rej(e); }
      };
      fr.onerror = rej;
      fr.readAsText(file);
    });
  };

  WB.reasonColor = function (r) {
    return { '概念': 'var(--blue)', '计算': 'var(--warn)', '思路': 'var(--danger)', '审题': 'var(--purple)', '超时': 'var(--fg3)' }[r] || 'var(--fg3)';
  };
})();
