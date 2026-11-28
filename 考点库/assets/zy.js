/* ============================================================
   zy.js — 张宇系列题型库（7 本书）注册与索引
   依赖：data/zy-meta.js（书 + 讲骨架）、data/zy-gs18.js（题型内容）
   ============================================================ */
(function () {
  'use strict';

  var KB = window.KB = window.KB || {};
  var ZY = KB.zy = {};

  ZY.meta = window.KB_ZY_META || { books: [], lectures: [] };
  ZY.ch = window.KB_ZY_CH || {};

  ZY.books = {};
  ZY.lectures = [];      /* 扁平：带 book 对象 */
  ZY.lecById = {};
  ZY.topics = [];        /* 扁平题型 */
  ZY.byId = {};

  ZY.build = function () {
    ZY.meta.books.forEach(function (b) { ZY.books[b.id] = b; });
    ZY.lectures = [];
    ZY.lecById = {};
    ZY.topics = [];
    ZY.byId = {};

    ZY.meta.lectures.forEach(function (l) {
      var bk = ZY.books[l.book] || { id: l.book, name: l.book };
      var rec = {
        id: l.id, book: l.book, bookName: bk.name, stage: bk.stage, page: l.page,
        no: l.no, name: l.name, ch: l.ch,
        content: ZY.ch[l.id] || null,
        topics: []
      };
      ZY.lectures.push(rec);
      ZY.lecById[l.id] = rec;

      var c = rec.content;
      if (!c || !c.topics) return;
      c.topics.forEach(function (t, i) {
        var tp = {
          id: t.id, name: t.name, no: t.no, page: t.page,
          lecture: l.id, lectureNo: l.no, lectureName: l.name,
          book: l.book, bookName: bk.name,
          goalIdx: (t.goal == null ? 0 : t.goal),
          goalName: (c.goals && c.goals[t.goal]) ? c.goals[t.goal].name : '',
          goalTag: (c.goals && c.goals[t.goal]) ? c.goals[t.goal].tag : '',
          ch: l.ch, ex: t.ex || [], pointIds: t.pointIds || [],
          signal: t.signal || '', steps: t.steps || [], keys: t.keys || [],
          traps: t.traps || [], eg: t.eg || [],
          filled: !!(t.signal && t.steps && t.steps.length)
        };
        rec.topics.push(tp);
        ZY.topics.push(tp);
        ZY.byId[tp.id] = tp;
      });
    });
  };

  /* 某本 / 某讲 的题型 */
  ZY.ofLecture = function (lid) {
    var l = ZY.lecById[lid];
    return l ? l.topics : [];
  };

  /* 某本 / 某学科下的所有讲 */
  ZY.lecturesOf = function (bookId) {
    return ZY.lectures.filter(function (l) { return l.book === bookId; });
  };

  /* 关联到某个李范章节的全部张宇题型 */
  ZY.ofChapter = function (cid) {
    return ZY.topics.filter(function (t) { return t.ch === cid; });
  };

  /* 统计 */
  ZY.stats = function () {
    var byBook = {};
    ZY.meta.books.forEach(function (b) {
      byBook[b.id] = { name: b.name, stage: b.stage, lec: 0, lecFilled: 0, topic: 0, topicFilled: 0 };
    });
    ZY.lectures.forEach(function (l) {
      var s = byBook[l.book];
      if (!s) return;
      s.lec++;
      if (l.content && l.content.topics && l.content.topics.length) s.lecFilled++;
      s.topic += l.topics.length;
      l.topics.forEach(function (t) { if (t.filled) s.topicFilled++; });
    });
    var total = ZY.topics.length;
    var filled = ZY.topics.filter(function (t) { return t.filled; }).length;
    return { total: total, filled: filled, lec: ZY.lectures.length, byBook: byBook };
  };

  /* 检索：并入主库搜索 */
  ZY.entries = function () {
    return ZY.topics.map(function (t) {
      var parts = [t.name, t.lectureName, t.bookName, t.goalName, t.signal];
      (t.steps || []).forEach(function (s) { parts.push(typeof s === 'string' ? s : (s.t || '')); });
      (t.keys || []).forEach(function (s) { parts.push(s); });
      (t.traps || []).forEach(function (s) { parts.push(s); });
      (t.eg || []).forEach(function (e) { parts.push(e.q || '', e.a || ''); });
      return {
        title: String(t.name).toLowerCase(),
        text: parts.join(' ').toLowerCase(),
        t: t
      };
    });
  };

  ZY.search = function (q, limit) {
    limit = limit || 20;
    q = String(q || '').trim().toLowerCase();
    if (!q) return [];
    var terms = q.split(/\s+/).filter(Boolean);
    var all = ZY._idx || (ZY._idx = ZY.entries());
    var out = [];
    for (var i = 0; i < all.length; i++) {
      var e = all[i], score = 0, ok = true;
      for (var j = 0; j < terms.length; j++) {
        var t = terms[j];
        var inT = e.title.indexOf(t) !== -1;
        var inX = e.text.indexOf(t) !== -1;
        if (!inT && !inX) { ok = false; break; }
        if (inT) score += 12;
        if (inX) score += 1;
      }
      if (!ok) continue;
      out.push({ s: score, e: e.t });
    }
    out.sort(function (a, b) { return b.s - a.s; });
    return out.slice(0, limit).map(function (x) { return x.e; });
  };

  ZY.build();
})();
