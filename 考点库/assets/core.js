/* ============================================================
   core.js — 数据注册 / 检索索引 / 工具
   ============================================================ */
(function () {
  'use strict';

  var KB = window.KB = window.KB || {};

  KB.meta = null;
  KB.content = {};     /* id -> 内容对象 */
  KB.flat = [];        /* 扁平条目 */
  KB.byId = {};
  KB.entries = [];     /* 检索用 */

  /* ---------- 注册内容 ---------- */
  KB.register = function (list) {
    (list || []).forEach(function (o) {
      if (!o || !o.id) return;
      KB.content[o.id] = Object.assign(KB.content[o.id] || {}, o);
    });
  };

  /* ---------- 构索引 ---------- */
  KB.buildIndex = function () {
    var m = KB.meta;
    if (!m) return;
    KB.flat = [];
    KB.byId = {};

    m.subjects.forEach(function (su) {
      su.chapters.forEach(function (ch) {
        (ch.points || []).forEach(function (p) { push(p, 'point', su, ch); });
        (ch.patterns || []).forEach(function (p) { push(p, 'pattern', su, ch); });
      });
    });

    function push(it, kind, su, ch) {
      var rec = {
        id: it.id, kind: kind, name: it.name, page: it.page,
        subject: su.id, subjectName: su.name,
        chapter: ch.id, chapterName: ch.name
      };
      KB.flat.push(rec);
      KB.byId[it.id] = rec;
    }

    KB.entries = KB.flat.map(function (r) {
      var c = KB.content[r.id] || {};
      var parts = [r.name, r.chapterName, r.subjectName, c.def || '', c.signal || ''];
      (c.theorems || []).forEach(function (t) {
        parts.push(t.name || '', t.tex || '', t.cond || '', t.why || '');
      });
      (c.steps || []).forEach(function (s) {
        if (typeof s === 'string') parts.push(s);
        else parts.push(s.t || '', s.d || '');
      });
      (c.traps || []).forEach(function (t) { parts.push(t); });
      if (c.example) parts.push(c.example.q || '', c.example.sol || '');
      return { r: r, c: c, title: String(r.name).toLowerCase(), text: parts.join(' ').toLowerCase() };
    });
  };

  /* ---------- 检索 ---------- */
  KB.search = function (q, limit) {
    limit = limit || 40;
    q = String(q || '').trim().toLowerCase();
    if (!q) return [];
    var terms = q.split(/\s+/).filter(Boolean);

    var out = [];
    for (var i = 0; i < KB.entries.length; i++) {
      var e = KB.entries[i], score = 0, ok = true;
      for (var j = 0; j < terms.length; j++) {
        var t = terms[j];
        var inTitle = e.title.indexOf(t) !== -1;
        var inText = e.text.indexOf(t) !== -1;
        if (!inTitle && !inText) { ok = false; break; }
        if (inTitle) score += 14;
        if (inText) score += 1;
        if (e.title.indexOf(t) === 0) score += 12;
      }
      if (!ok) continue;
      if (e.c.def || e.c.steps) score += 6;   /* 已填充的优先 */
      out.push({ s: score, e: e });
    }
    out.sort(function (a, b) { return b.s - a.s; });
    return out.slice(0, limit).map(function (x) { return x.e; });
  };

  /* ---------- 统计 ---------- */
  KB.stats = function () {
    var filled = 0, total = KB.flat.length;
    KB.flat.forEach(function (r) {
      var c = KB.content[r.id];
      if (!c) return;
      if (r.kind === 'point' ? !!c.def : !!(c.steps && c.steps.length)) filled++;
    });
    var bySubject = {};
    KB.meta.subjects.forEach(function (su) {
      var t = 0, f = 0;
      su.chapters.forEach(function (ch) {
        (ch.points || []).concat(ch.patterns || []).forEach(function (it) {
          t++;
          var c = KB.content[it.id];
          if (!c) return;
          if (c.def || (c.steps && c.steps.length)) f++;
        });
      });
      bySubject[su.id] = { total: t, filled: f };
    });
    var wb = (KB.wrongbook || []).length;
    var mastered = (KB.wrongbook || []).filter(function (w) { return w.status === 2; }).length;
    return { total: total, filled: filled, bySubject: bySubject, wrong: wb, mastered: mastered };
  };

  /* ---------- 工具 ---------- */
  KB.esc = function (s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  };

  /* 数学块内的 < > & 自动转义：写内容时可直接写 a<b，不必手打 &lt; */
  KB.tex = function (s) {
    var out = String(s == null ? '' : s).replace(/\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g, function (m, a, b) {
      var body = a !== undefined ? a : b;
      var fixed = body
        .replace(/&(?![a-zA-Z]+;|#\d+;)/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
      return a !== undefined ? '$$' + fixed + '$$' : '$' + fixed + '$';
    });
    /* 轻量粗体：**文字** → <b>文字</b> */
    return out.replace(/\*\*([^*\n]+)\*\*/g, '<b>$1</b>');
  };

  /* MathJax 排队渲染：等 startup.promise 就绪，避免首屏漏排版 */
  KB._queue = Promise.resolve();
  KB.typeset = function (el) {
    var MJ = window.MathJax;
    if (!MJ) return Promise.resolve();
    var ready = (MJ.startup && MJ.startup.promise) ? MJ.startup.promise : Promise.resolve();
    KB._queue = KB._queue
      .then(function () { return ready; })
      .then(function () {
        if (!MJ.typesetPromise) return;
        return MJ.typesetPromise(el ? [el] : undefined);
      })
      .catch(function (e) { console.warn('[MathJax]', e && e.message); });
    return KB._queue;
  };

  KB.debounce = function (fn, ms) {
    var t;
    return function () {
      var a = arguments, self = this;
      clearTimeout(t);
      t = setTimeout(function () { fn.apply(self, a); }, ms || 200);
    };
  };

  KB.freqStars = function (n) {
    n = Math.max(0, Math.min(5, n || 0));
    var s = '';
    for (var i = 0; i < 5; i++) s += i < n ? '★' : '☆';
    return s;
  };

  KB.toast = function (msg) {
    var el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('on');
    clearTimeout(el._t);
    el._t = setTimeout(function () { el.classList.remove('on'); }, 2000);
  };

  KB.hasContent = function (id) {
    var c = KB.content[id];
    if (!c) return false;
    return !!(c.def || (c.steps && c.steps.length));
  };
})();
