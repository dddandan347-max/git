/* ============================================================
   prob.js — 张宇系列「原书真题」索引层
   ------------------------------------------------------------
   设计意图：题不是按「书」组织给人看的，而是按「考点 / 题型」挂回去。
   每道题记录三个挂载维度：
     ch   主章节（题所属的李范章节，用于本章聚合）
     pts  考点 ID 数组（一道题可同时打在多个考点上）
     pat  题型 ID（可选，题在解题手法上归属的李范常考题型）
   数据来源：data/prob-*.js → window.KB_PROB
   ============================================================ */
(function () {
  'use strict';

  var KB = window.KB = window.KB || {};
  var P = KB.prob = {};

  P.all = [];
  P.byId = {};
  P.byPoint = {};
  P.byPattern = {};
  P.byChapter = {};
  P.byBook = {};

  P.sync = function () { P.all = window.KB_PROB || []; };

  P.build = function () {
    P.sync();
    P.byId = {}; P.byPoint = {}; P.byPattern = {}; P.byChapter = {}; P.byBook = {};

    P.all.forEach(function (p) {
      if (!p || !p.id) return;
      P.byId[p.id] = p;

      (p.pts || []).forEach(function (k) {
        (P.byPoint[k] = P.byPoint[k] || []).push(p);
      });
      if (p.pat) (P.byPattern[p.pat] = P.byPattern[p.pat] || []).push(p);
      if (p.ch) (P.byChapter[p.ch] = P.byChapter[p.ch] || []).push(p);
      if (p.book) (P.byBook[p.book] = P.byBook[p.book] || []).push(p);
    });
  };

  P.ofPoint = function (id) { return P.byPoint[id] || []; };
  P.ofPattern = function (id) { return P.byPattern[id] || []; };
  P.ofChapter = function (id) { return P.byChapter[id] || []; };
  P.ofBook = function (id) { return P.byBook[id] || []; };

  /* 某章节内，按「主考点」分组的真题（跨章考点不计入本章）
     每道题只出现一次，归到它的第一个属于本章的考点下 */
  P.groupByPoint = function (chId, validPids) {
    var valid = null;
    if (validPids) {
      valid = {};
      validPids.forEach(function (k) { valid[k] = 1; });
    }
    var order = [], g = {};
    P.ofChapter(chId).forEach(function (p) {
      var own = (p.pts || []).filter(function (k) { return !valid || valid[k]; });
      var key = own.length ? own[0] : '_';
      if (!g[key]) { g[key] = []; order.push(key); }
      g[key].push(p);
    });
    return order.map(function (k) { return { pid: k, list: g[k] }; });
  };

  P.countOfPoint = function (id) { return P.ofPoint(id).length; };

  P.stats = function () {
    var byBook = {};
    P.all.forEach(function (p) {
      var b = p.book || '?';
      if (!byBook[b]) byBook[b] = { n: 0, pts: {} };
      byBook[b].n++;
      (p.pts || []).forEach(function (k) { byBook[b].pts[k] = 1; });
    });
    Object.keys(byBook).forEach(function (b) {
      byBook[b].k = Object.keys(byBook[b].pts).length;
      delete byBook[b].pts;
    });
    return { total: P.all.length, byBook: byBook, points: Object.keys(P.byPoint).length };
  };

  /* 并入主库检索 */
  P.entries = function () {
    return P.all.map(function (p) {
      return {
        title: (p.no + ' ' + (p.tag || '')).toLowerCase(),
        text: [p.q || '', p.a || '', p.note || '', p.bookName || '', p.tag || ''].join(' ').toLowerCase(),
        p: p
      };
    });
  };

  P.build();
})();
