/* ============================================================
   ui.js — 渲染与交互
   ============================================================ */
(function () {
  'use strict';
  var KB = window.KB, WB = KB.wb;

  var S = { view: 'kb', kind: null, id: null, filter: 'all', cmdIdx: 0, cmdList: [], openSet: {} };

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function mainEl() { return $('#main'); }

  /* 段落化：空行分段，数学块自动转义 */
  function paras(s) {
    return KB.tex(s).split(/\n{2,}/).map(function (p) {
      p = p.trim();
      if (!p) return '';
      if (/^<(p|div|ul|ol|table|blockquote|h[1-6])/i.test(p)) return p;
      return '<p>' + p.replace(/\n/g, '<br>') + '</p>';
    }).join('');
  }

  /* ================= 侧边栏 ================= */
  function countFilled(ch) {
    var n = 0;
    (ch.points || []).concat(ch.patterns || []).forEach(function (it) {
      if (KB.hasContent(it.id)) n++;
    });
    return n;
  }

  function wrongMap() {
    var m = {};
    WB.items.forEach(function (x) {
      if (x.pointId) m[x.pointId] = (m[x.pointId] || 0) + 1;
      if (x.patternId) m[x.patternId] = (m[x.patternId] || 0) + 1;
    });
    return m;
  }

  function buildTree() {
    var box = $('#tree');
    if (!box) return;
    var wm = wrongMap();
    var html = '';

    KB.meta.subjects.forEach(function (su) {
      html += `<div class="tree-subject" data-s="${su.id}"><span class="bar"></span>${KB.esc(su.name)}</div>`;
      su.chapters.forEach(function (ch) {
        var cnt = (ch.points || []).length + (ch.patterns || []).length;
        var op = S.openSet[ch.id];
        html += `<div class="tree-chapter${op ? ' open' : ''}" data-ch="${ch.id}" title="${KB.esc(ch.name)}">
          <span class="caret">▶</span>
          <span class="cname">${KB.esc(ch.name)}</span>
          <span class="cprog">${countFilled(ch)}/${cnt}</span>
        </div>`;
        if (!op) return;
        html += `<div class="tree-group">
          <div class="tree-item" data-goto="c/${ch.id}">
            <span class="dot has"></span><span class="tname" style="color:var(--fg3)">章概览</span>
          </div>`;
        if ((ch.points || []).length) {
          html += '<div class="tree-group-label">知识点</div>';
          ch.points.forEach(function (p) {
            var has = KB.hasContent(p.id), w = wm[p.id] || 0;
            html += `<div class="tree-item${S.id === p.id ? ' on' : ''}" title="${KB.esc(p.name)}" data-goto="p/${p.id}">
              <span class="dot${w ? ' wrong' : has ? ' has' : ''}"></span>
              <span class="tname">${KB.esc(p.name)}</span>
              ${w ? `<span class="badge">${w}</span>` : ''}
            </div>`;
          });
        }
        if ((ch.patterns || []).length) {
          html += '<div class="tree-group-label">常考题型</div>';
          ch.patterns.forEach(function (p) {
            var has = KB.hasContent(p.id), w = wm[p.id] || 0;
            html += `<div class="tree-item${S.id === p.id ? ' on' : ''}" title="${KB.esc(p.name)}" data-goto="q/${p.id}">
              <span class="dot${w ? ' wrong' : has ? ' has' : ''}"></span>
              <span class="tname">${KB.esc(p.name)}</span>
              ${w ? `<span class="badge">${w}</span>` : ''}
            </div>`;
          });
        }
        html += '</div>';
      });
    });

    /* ---------- 张宇题库（第二数据源） ---------- */
    var ZY = KB.zy;
    if (ZY && ZY.topics.length) {
      var zst = ZY.stats();
      html += `<div class="tree-subject zy"><span class="bar"></span>张宇题库<span class="zcnt">${zst.total} 题型</span></div>`;
      ZY.meta.books.forEach(function (bk) {
        var bid = 'zyb-' + bk.id;
        var bop = S.openSet[bid];
        var st = zst.byBook[bk.id] || { lec: 0, lecFilled: 0, topic: 0 };
        html += `<div class="tree-chapter${bop ? ' open' : ''}" data-ch="${bid}" title="${KB.esc(bk.name + '（' + bk.stage + '）')}">
          <span class="caret">▶</span>
          <span class="cname">${KB.esc(bk.name)}</span>
          <span class="cprog${st.topic ? ' has' : ''}">${st.topic || '待补'}</span>
        </div>`;
        if (!bop) return;
        ZY.lecturesOf(bk.id).forEach(function (l) {
          var lid = 'zyl-' + l.id;
          var lop = S.openSet[lid];
          var nt = l.topics.length;
          html += `<div class="tree-chapter lv2${lop ? ' open' : ''}" data-ch="${lid}" title="${KB.esc(l.no + ' ' + l.name)}">
            <span class="caret">▶</span>
            <span class="cname">${KB.esc(l.no)} ${KB.esc(l.name)}</span>
            <span class="cprog${nt ? ' has' : ''}">${nt || '待补'}</span>
          </div>`;
          if (!lop) return;
          html += `<div class="tree-group"><div class="tree-item" data-goto="zl/${l.id}">
            <span class="dot has"></span><span class="tname" style="color:var(--fg3)">本讲概览</span>
          </div>`;
          if (nt) html += '<div class="tree-group-label">题型（按解题目标分组）</div>';
          l.topics.forEach(function (t) {
            html += `<div class="tree-item${S.id === t.id ? ' on' : ''}" title="${KB.esc(t.name)}" data-goto="z/${t.id}">
              <span class="dot${t.filled ? ' has' : ''}"></span>
              <span class="tname">${KB.esc(t.no)} ${KB.esc(t.name)}</span>
            </div>`;
          });
          html += '</div>';
        });
      });
    }

    box.innerHTML = html;

    $$('.tree-chapter', box).forEach(function (d) {
      d.onclick = function () {
        var id = d.dataset.ch;
        S.openSet[id] = !S.openSet[id];
        buildTree();
      };
    });
    $$('[data-goto]', box).forEach(function (d) {
      d.onclick = function (e) { e.stopPropagation(); go(d.dataset.goto); };
    });
  }

  /* ================= 路由 ================= */
  function go(path) {
    location.hash = '#/' + path;
    if (S.view !== 'kb') { S.view = 'kb'; syncTabs(); }
    route();
  }

  function route() {
    var h = location.hash.replace(/^#\/?/, '');
    if (h === 'wb') { S.view = 'wb'; syncTabs(); renderWrongbook(); return; }
    if (h === 'rv') { S.view = 'rv'; syncTabs(); renderReview(); return; }
    S.view = 'kb'; syncTabs();

    /* 张宇题库：z/<题型id> 或 zl/<讲id> */
    var mz = h.match(/^(z|zl)\/(.+)$/);
    if (mz) {
      S.kind = mz[1] === 'z' ? 'ztopic' : 'zlecture';
      S.id = mz[2];
      if (S.kind === 'ztopic') {
        var tp = KB.zy.byId[S.id];
        if (tp) { S.openSet['zyb-' + tp.book] = true; S.openSet['zyl-' + tp.lecture] = true; }
      } else {
        var lc = KB.zy.lecById[S.id];
        if (lc) { S.openSet['zyb-' + lc.book] = true; S.openSet['zyl-' + lc.id] = true; }
      }
      buildTree();
      renderZY();
      return;
    }

    var m = h.match(/^(p|q|c)\/(.+)$/);
    if (!m) {
      var first = KB.meta.subjects[0].chapters[0];
      S.openSet[first.id] = true;
      renderHome();
      buildTree();
      return;
    }
    var kindMap = { p: 'point', q: 'pattern', c: 'chapter' };
    S.kind = kindMap[m[1]];
    S.id = m[2];
    /* 自动展开当前条目所属章节，让左侧树始终能定位到自己 */
    if (S.kind === 'chapter') {
      var ch = findChapter(S.id);
      if (ch) S.openSet[ch.id] = true;
    } else {
      var rec = KB.byId[S.id];
      if (rec) S.openSet[rec.chapter] = true;
    }
    buildTree();
    renderEntry();
  }

  function syncTabs() {
    $$('.viewtabs button').forEach(function (b) {
      b.classList.toggle('on', b.dataset.view === S.view);
    });
  }

  function findChapter(id) {
    var found = null;
    KB.meta.subjects.forEach(function (su) {
      su.chapters.forEach(function (ch) { if (ch.id === id) found = { su: su, ch: ch }; });
    });
    return found && found.ch;
  }
  function findSubjectOfChapter(cid) {
    var r = null;
    KB.meta.subjects.forEach(function (su) {
      su.chapters.forEach(function (ch) { if (ch.id === cid) r = su; });
    });
    return r;
  }

  /* ================= 首页 ================= */
  function renderHome() {
    var st = KB.stats();
    var pct = st.total ? Math.round(st.filled / st.total * 100) : 0;
    var h = `
      <div class="crumb">考点库 <span class="sep">/</span> <span class="cur">总览</span></div>
      <h1 class="doc-title">考研数学（一）考点库</h1>
      <div class="doc-sub">
        <span>骨架来源：${KB.esc(KB.meta.source)}</span>
        <span class="pg">${KB.meta.subjects.reduce(function (a, s) { return a + s.chapters.length; }, 0)} 章</span>
        <span class="pg">${st.total} 个考点与题型</span>
      </div>

      <div class="stat-grid" style="margin-top:20px">
        <div class="stat"><div class="n">${st.total}</div><div class="l">考点 / 题型总数</div></div>
        <div class="stat ok"><div class="n">${st.filled}</div><div class="l">已填充内容</div></div>
        <div class="stat acc"><div class="n">${st.wrong}</div><div class="l">收录错题</div></div>
        <div class="stat"><div class="n">${st.mastered}</div><div class="l">已攻克错题</div></div>
      </div>

      <div class="card">
        <div class="card-hd"><i class="ico">进</i>内容填充进度<span class="hint">${pct}%</span></div>
        <div class="progress"><i style="width:${pct}%"></i></div>
        ${KB.meta.subjects.map(function (su) {
          var s = st.bySubject[su.id] || { filled: 0, total: 0 };
          var p = s.total ? Math.round(s.filled / s.total * 100) : 0;
          return `<div style="margin-top:14px">
            <div class="mp-row"><span class="k">${KB.esc(su.name)}</span><span class="v">${s.filled} / ${s.total}</span></div>
            <div class="progress"><i style="width:${p}%"></i></div>
          </div>`;
        }).join('')}
      </div>

      ${(function () {
        var ZY = KB.zy;
        if (!ZY || !ZY.topics.length) return '';
        var zs = ZY.stats();
        var zpct = zs.total ? Math.round(zs.filled / zs.total * 100) : 0;
        var rows = ZY.meta.books.map(function (b) {
          var s = zs.byBook[b.id] || { lec: 0, lecFilled: 0, topic: 0, topicFilled: 0 };
          var p = s.topic ? Math.round(s.topicFilled / s.topic * 100) : 0;
          return `<div style="margin-top:12px">
            <div class="mp-row"><span class="k">${KB.esc(b.name)}<span style="color:var(--fg3);font-size:11px;margin-left:6px">${KB.esc(b.stage)}</span></span><span class="v">${s.topicFilled} / ${s.topic} 题型</span></div>
            <div class="progress"><i style="width:${p}%"></i></div>
          </div>`;
        }).join('');
        return `<div class="card">
          <div class="card-hd"><i class="ico">张</i>张宇题库（7 本书）<span class="hint">${zs.total} 个题型 · ${zpct}%</span></div>
          ${rows}
        </div>`;
      })()}

      <div class="card">
        <div class="card-hd"><i class="ico">用</i>怎么用</div>
        <ul style="margin:0;padding-left:20px;color:var(--fg);font-size:13.5px;line-height:1.95">
          <li>左侧点章 → 先看<strong>章概览</strong>，掌握这一章的考点清单与题型分布。</li>
          <li>每个<strong>知识点</strong>给：定义与基本结论 → 二级结论（带适用条件）→ 常见陷阱。</li>
          <li>每个<strong>题型</strong>给：识别信号 → 解题步骤 → 例题 → 陷阱。<strong>识别信号</strong>决定你第一步该干嘛，比步骤更重要。</li>
          <li>做题做错了，在对应条目页点「记录错题」，绑到<strong>题型</strong>上——错因会归到具体哪一步。</li>
          <li>按 <kbd style="font-family:var(--mono);background:var(--bg4);padding:1px 5px;border-radius:3px">Ctrl K</kbd> 全局搜索，可直接搜公式符号如 "洛必达"、"变限积分"、"1-cos"。</li>
        </ul>
      </div>`;
    mainEl().innerHTML = '<div class="wrap">' + h + '</div>';
    KB.typeset(mainEl());
  }

  /* ================= 条目渲染 ================= */
  function crumb(parts, tail) {
    var arr = parts.map(function (p, i) {
      return (i === parts.length - 1 && tail) ? KB.esc(p) : KB.esc(p);
    });
    return '<div class="crumb">' + arr.join(' <span class="sep">/</span> ') +
      (tail ? ' <span class="sep">/</span> <span class="cur">' + KB.esc(tail) + '</span>' : '') + '</div>';
  }

  function renderEntry() {
    if (S.kind === 'chapter') return renderChapter();
    var r = KB.byId[S.id];
    if (!r) { renderHome(); return; }
    var c = KB.content[r.id] || {};
    var wbs = WB.ofEntry(r.id, S.kind);
    var out = [];

    out.push(crumb([r.subjectName, r.chapterName], r.name));
    out.push('<h1 class="doc-title">' + KB.esc(r.name) + '</h1>');

    var sub = ['<span class="pg">书 p' + r.page + '</span>'];
    if (c.level) sub.push('<span>大纲要求：' + KB.esc(c.level) + '</span>');
    if (c.freq) sub.push('<span>命题频率：<span style="color:var(--warn)">' + KB.freqStars(c.freq) + '</span></span>');
    out.push('<div class="doc-sub">' + sub.join('') + '</div>');

    var tags = [];
    if (c.level) tags.push('<span class="tag lv">' + KB.esc(c.level) + '</span>');
    if (c.freq) tags.push('<span class="tag fr">频率 ' + c.freq + '/5</span>');
    if (c.est) tags.push('<span class="tag">⏱ ' + KB.esc(c.est) + '</span>');
    if (wbs.length) tags.push('<span class="tag dg">错题 ' + wbs.length + '</span>');
    if (tags.length) out.push('<div class="tags">' + tags.join('') + '</div>');

    if (S.kind === 'point') {
      if (c.def) {
        out.push(`<div class="card def"><div class="card-hd"><i class="ico">义</i>定义与基本结论</div>${paras(c.def)}</div>`);
      } else {
        out.push(pendingBox('本考点的定义与结论尚未填充'));
      }
      if (c.theorems && c.theorems.length) out.push(thmCard(c.theorems));
      if (c.traps && c.traps.length) out.push(trapCard(c.traps));
      var pats = chapterPatterns(r.chapter);
      if (pats.length) out.push(relCard('本章常考题型', pats, 'pattern'));
      out.push(zyTopicCard(zyTopicsOfPoint(r.id)));
      out.push(probCard('张宇原书真题 · 本考点', KB.prob.ofPoint(r.id)));
    } else {
      if (c.signal) {
        out.push(`<div class="card def"><div class="card-hd"><i class="ico">辨</i>识别信号<span class="hint">看到这些就该想到这个题型</span></div>${paras(c.signal)}</div>`);
      }
      if (c.steps && c.steps.length) out.push(stepsCard(c.steps));
      else out.push(pendingBox('本题型的解题步骤尚未填充'));
      if (c.example) out.push(exCard(c.example));
      if (c.traps && c.traps.length) out.push(trapCard(c.traps));
      if (c.note) out.push(`<div class="card"><div class="card-hd"><i class="ico">注</i>补充说明</div>${paras(c.note)}</div>`);

      var pt = r.chapter && chapterPoints(r.chapter);
      if (pt) out.push(relCard('相关知识点', pt.filter(function (p) { return p.id !== r.id; }), 'point'));
      out.push(probCard('张宇原书真题 · 本题型', KB.prob.ofPattern(r.id)));
    }

    out.push(wbSection(r, wbs));

    mainEl().innerHTML = '<div class="wrap">' + out.join('') + '</div>';
    KB.typeset(mainEl());
  }

  /* ================= 张宇题库视图 ================= */
  function renderZY() {
    var ZY = KB.zy;
    if (S.kind === 'ztopic') return renderZTopic(ZY.byId[S.id]);
    if (S.kind === 'zlecture') return renderZLecture(ZY.lecById[S.id]);
  }

  function keysCard(list) {
    var items = list.map(function (s) {
      return '<li>' + KB.tex(s) + '</li>';
    }).join('');
    return `<div class="card thm"><div class="card-hd"><i class="ico">论</i>关键结论与二级结论<span class="hint">${list.length} 条 · 可直接调用</span></div>
      <ul class="zkeys">${items}</ul></div>`;
  }

  function zyExCard(e) {
    var t = function (s) { return KB.tex(s || '').replace(/\n{2,}/g, '<br><br>').replace(/\n/g, '<br>'); };
    var hint = /示范|自拟/.test(e.tag || '') ? '自拟示范' : '原书例题';
    return `<div class="card"><div class="card-hd"><i class="ico">例</i>${KB.esc(e.tag || '例题')}<span class="hint">${hint}</span></div>
      <div class="ex"><div class="ex-q"><b>题</b>${t(e.q)}</div><div class="ex-a"><b>解</b>${t(e.a)}</div></div></div>`;
  }

  function relCardMixed(title, list) {
    var items = list.map(function (p) {
      return `<span class="rel-item" data-goto="${p.kind === 'pattern' ? 'q' : 'p'}/${p.id}"><span class="k">p${p.page}</span>${KB.esc(p.name)}</span>`;
    }).join('');
    setTimeout(function () {
      $$('.rel-item[data-goto]', mainEl()).forEach(function (d) {
        d.onclick = function () { go(d.dataset.goto); };
      });
    }, 0);
    return `<div class="card"><div class="card-hd"><i class="ico">联</i>${KB.esc(title)}<span class="hint">${list.length} 项</span></div><div class="related">${items}</div></div>`;
  }

  /* ---------- 张宇原书真题（挂在考点 / 题型上） ---------- */
  function exText(s) {
    return KB.tex(s || '').replace(/\n{2,}/g, '<br><br>').replace(/\n/g, '<br>');
  }

  function probRow(p) {
    return `<details class="prob">
      <summary>
        <span class="pno">${KB.esc(p.no)}</span>
        <span class="pbook">${KB.esc(p.bookName || '')}</span>
        <span class="ptag">${KB.esc(p.tag || '')}</span>
        <span class="ppg">p${p.page}</span>
        <span class="pcaret">展开</span>
      </summary>
      <div class="ex">
        <div class="ex-q"><b>题</b>${exText(p.q)}</div>
        <div class="ex-a"><b>解</b>${exText(p.a)}</div>
        ${p.note ? `<div class="ex-n"><b>注</b>${exText(p.note)}</div>` : ''}
      </div>
    </details>`;
  }

  function probCard(title, list, hint) {
    if (!list || !list.length) return '';
    return `<div class="card probcard"><div class="card-hd"><i class="ico">真</i>${KB.esc(title)}<span class="hint">${hint || (list.length + ' 道 · 原书原题')}</span></div>
      <div class="problist">${list.map(probRow).join('')}</div></div>`;
  }

  /* 张宇题库里绑定了本考点的题型 */
  function zyTopicsOfPoint(pid) {
    return (KB.zy && KB.zy.topics ? KB.zy.topics : []).filter(function (t) {
      return (t.pointIds || []).indexOf(pid) !== -1;
    });
  }

  function zyTopicCard(list) {
    if (!list.length) return '';
    var items = list.map(function (t) {
      return `<span class="rel-item" data-goto="z/${t.id}">
        <span class="k">${KB.esc(t.lectureNo)}</span>${KB.esc(t.name)}<span class="src">${KB.esc(t.bookName)}</span></span>`;
    }).join('');
    setTimeout(function () {
      $$('.rel-item[data-goto]', mainEl()).forEach(function (d) {
        if (!d._bound) { d._bound = 1; d.onclick = function () { go(d.dataset.goto); }; }
      });
    }, 0);
    return `<div class="card"><div class="card-hd"><i class="ico">型</i>张宇题库对应题型<span class="hint">${list.length} 个 · 点击进题型卡</span></div><div class="related">${items}</div></div>`;
  }

  function renderZTopic(t) {
    if (!t) { mainEl().innerHTML = '<div class="wrap">' + pendingBox('未找到该题型') + '</div>'; return; }
    var out = [];
    out.push(`<div class="crumb">张宇题库 <span class="sep">/</span> ${KB.esc(t.bookName)} <span class="sep">/</span> ${KB.esc(t.lectureNo + ' ' + t.lectureName)} <span class="sep">/</span> <span class="cur">${KB.esc(t.name)}</span></div>`);
    out.push(`<h1 class="doc-title">${KB.esc(t.no)} ${KB.esc(t.name)}</h1>`);

    var sub = [`<span class="pg">${KB.esc(t.bookName)} p${t.page}</span>`];
    if (t.goalTag) sub.push(`<span>${KB.esc(t.goalTag)} · ${KB.esc(t.goalName)}</span>`);
    if (t.ex && t.ex.length) sub.push(`<span>书内例题 ${t.ex.join('、')}</span>`);
    out.push('<div class="doc-sub">' + sub.join('') + '</div>');

    if (t.signal) {
      out.push(`<div class="card def"><div class="card-hd"><i class="ico">辨</i>识别信号<span class="hint">看到这些就该走这条路</span></div>${paras(t.signal)}</div>`);
    }
    if (t.steps && t.steps.length) out.push(stepsCard(t.steps));
    else out.push(pendingBox('本题型的步骤尚未填充'));
    if (t.keys && t.keys.length) out.push(keysCard(t.keys));
    if (t.traps && t.traps.length) out.push(trapCard(t.traps));
    (t.eg || []).forEach(function (e) { out.push(zyExCard(e)); });

    var rel = (t.pointIds || []).map(function (id) {
      var r = KB.byId[id];
      return r ? { id: id, name: r.name, page: r.page, kind: r.kind } : null;
    }).filter(Boolean);
    if (rel.length) out.push(relCardMixed('对应李范全书考点', rel));

    /* 本题型的错题 */
    out.push(wbSection(t, WB.ofEntry(t.id, 'pattern')));

    /* 同一讲的其它题型 */
    var sib = KB.zy.ofLecture(t.lecture).filter(function (x) { return x.id !== t.id; });
    if (sib.length) {
      out.push(`<div class="card"><div class="card-hd"><i class="ico">邻</i>本讲其它题型<span class="hint">${sib.length} 项</span></div>
        <div class="related">${sib.map(function (x) {
          return `<span class="rel-item" data-goto="z/${x.id}"><span class="k">${KB.esc(x.no)}</span>${KB.esc(x.name)}</span>`;
        }).join('')}</div></div>`);
      setTimeout(function () {
        $$('.related .rel-item[data-goto]', mainEl()).forEach(function (d) {
          if (!d._bound) { d._bound = 1; d.onclick = function () { go(d.dataset.goto); }; }
        });
      }, 0);
    }

    mainEl().innerHTML = '<div class="wrap">' + out.join('') + '</div>';
    KB.typeset(mainEl());
  }

  function renderZLecture(l) {
    if (!l) { mainEl().innerHTML = '<div class="wrap">' + pendingBox('未找到该讲') + '</div>'; return; }
    var out = [];
    out.push(`<div class="crumb">张宇题库 <span class="sep">/</span> ${KB.esc(l.bookName)} <span class="sep">/</span> <span class="cur">${KB.esc(l.no + ' ' + l.name)}</span></div>`);
    out.push(`<h1 class="doc-title">${KB.esc(l.no)} ${KB.esc(l.name)}</h1>`);

    var sub = [`<span class="pg">${KB.esc(l.bookName)} p${l.page}</span>`];
    sub.push(`<span>${l.topics.length} 个题型</span>`);
    if (l.ch && KB.byId[l.ch] === undefined) {
      var chObj = findChapter(l.ch);
      if (chObj) sub.push(`<span>对应 ${KB.esc(chObj.name)}</span>`);
    }
    out.push('<div class="doc-sub">' + sub.join('') + '</div>');

    if (l.content && l.content.intro) {
      out.push(`<div class="card def"><div class="card-hd"><i class="ico">纲</i>本讲的组织方式</div>${paras(l.content.intro)}</div>`);
    }

    if (!l.topics.length) {
      out.push(pendingBox('本讲的题型结构待填充（已 OCR，正在整理）'));
    } else {
      /* 按解题目标分组 */
      var goals = (l.content && l.content.goals) ? l.content.goals : [];
      var groups = {};
      l.topics.forEach(function (t) {
        (groups[t.goalIdx] = groups[t.goalIdx] || []).push(t);
      });
      Object.keys(groups).sort(function (a, b) { return a - b; }).forEach(function (gi) {
        var g = goals[gi];
        var list = groups[gi];
        var items = list.map(function (t) {
          return `<div class="zrow" data-goto="z/${t.id}">
            <span class="zno">${KB.esc(t.no)}</span>
            <span class="zname">${KB.esc(t.name)}</span>
            <span class="zex">${(t.ex || []).join(' ') || '—'}</span>
            <span class="zpg">p${t.page}</span>
            <span class="dot${t.filled ? ' has' : ''}"></span>
          </div>`;
        }).join('');
        out.push(`<div class="card">
          <div class="card-hd"><i class="ico">${KB.esc(g ? g.tag : '题')}</i>${KB.esc(g ? g.name : '解题题型')}<span class="hint">${list.length} 个</span></div>
          ${g && g.note ? `<div class="zgoal-note">${KB.tex(g.note)}</div>` : ''}
          <div class="zlist">${items}</div>
        </div>`);
      });
      setTimeout(function () {
        $$('.zrow[data-goto]', mainEl()).forEach(function (d) {
          d.onclick = function () { go(d.dataset.goto); };
        });
      }, 0);
    }

    mainEl().innerHTML = '<div class="wrap">' + out.join('') + '</div>';
    KB.typeset(mainEl());
  }

  function chapterPoints(cid) {
    var ch = findChapter(cid);
    return ch ? ch.points : [];
  }
  function chapterPatterns(cid) {
    var ch = findChapter(cid);
    return ch ? ch.patterns : [];
  }

  function pendingBox(msg) {
    return `<div class="pending">${KB.esc(msg)}<br><span class="tag" style="margin-top:10px">待填充 · 骨架已就位</span></div>`;
  }

  function thmCard(list) {
    var items = list.map(function (t) {
      return `<div class="thm-item">
        <div class="thm-name">${KB.tex(t.name || '')}</div>
        ${t.tex ? '<div class="thm-body">' + KB.tex(t.tex) + '</div>' : ''}
        ${t.cond ? '<div class="thm-cond"><b>条件</b> ' + KB.tex(t.cond) + '</div>' : ''}
        ${t.why ? '<div class="thm-why">' + KB.tex(t.why) + '</div>' : ''}
      </div>`;
    }).join('');
    return `<div class="card thm"><div class="card-hd"><i class="ico">论</i>二级结论<span class="hint">${list.length} 条 · 可直接调用</span></div>${items}</div>`;
  }

  function trapCard(list) {
    return `<div class="card trap"><div class="card-hd"><i class="ico">坑</i>常见陷阱<span class="hint">${list.length} 条</span></div>
      <ul class="traps" style="list-style:none">${list.map(function (t) { return '<li>' + KB.tex(t) + '</li>'; }).join('')}</ul></div>`;
  }

  function stepsCard(steps) {
    var items = steps.map(function (s) {
      if (typeof s === 'string') return '<li><div class="st-t">' + KB.tex(s) + '</div></li>';
      return `<li><div class="st-t">${KB.tex(s.t || '')}</div>${s.d ? '<div class="st-d">' + KB.tex(s.d) + '</div>' : ''}</li>`;
    }).join('');
    return `<div class="card"><div class="card-hd"><i class="ico">步</i>解题步骤<span class="hint">${steps.length} 步</span></div>
      <ol class="steps">${items}</ol></div>`;
  }

  function exCard(ex) {
    var inlineText = function (s) {
      return KB.tex(s || '').replace(/\n{2,}/g, '<br><br>').replace(/\n/g, '<br>');
    };
    return `<div class="card"><div class="card-hd"><i class="ico">例</i>例题</div>
      <div class="ex">
        <div class="ex-q"><b>题</b>${inlineText(ex.q)}</div>
        <div class="ex-a"><b>解</b>${inlineText(ex.sol)}</div>
      </div></div>`;
  }

  function relCard(title, list, kind) {
    var items = list.map(function (p) {
      return `<span class="rel-item" data-goto="${kind === 'pattern' ? 'q' : 'p'}/${p.id}">
        <span class="k">p${p.page}</span>${KB.esc(p.name)}</span>`;
    }).join('');
    var box = `<div class="card"><div class="card-hd"><i class="ico">联</i>${KB.esc(title)}<span class="hint">${list.length} 项</span></div>
      <div class="related">${items}</div></div>`;
    setTimeout(function () {
      $$('.rel-item[data-goto]', mainEl()).forEach(function (d) {
        d.onclick = function () { go(d.dataset.goto); };
      });
    }, 0);
    return box;
  }

  /* ================= 错题区 ================= */
  var STATUS = ['未复习', '复习中', '已攻克'];
  var REASONS = ['概念', '计算', '思路', '审题', '超时'];

  function wbCard(w, showLink) {
    var link = '';
    if (showLink) {
      var target = w.patternId || w.pointId;
      var isZ = !!(target && KB.zy && KB.zy.byId[target]);
      var r = target ? (KB.byId[target] || (isZ ? KB.zy.byId[target] : null)) : null;
      if (r) {
        var pref = isZ ? 'z' : (w.patternId ? 'q' : 'p');
        link = `<span class="rel-item" data-goto="${pref}/${target}" style="padding:2px 8px">
          <span class="k">p${r.page}</span>${KB.esc(r.name)}</span>`;
      }
    }
    return `<div class="wb-card" data-wb="${w.id}">
      <div class="wb-hd">
        <span class="date">${KB.esc(w.date)}</span>
        <span class="tag" style="border-color:${WB.reasonColor(w.reason)};color:${WB.reasonColor(w.reason)}">${KB.esc(w.reason)}</span>
        <span class="tag ${w.status === 2 ? 'ac' : ''}">${STATUS[w.status] || '未复习'}</span>
        ${w.source ? '<span class="tag">' + KB.esc(w.source) + '</span>' : ''}
        ${link}
      </div>
      <div class="wb-stem">${KB.tex(w.stem || '')}</div>
      ${w.myWork ? `<details class="wb-sect"><summary style="cursor:pointer;color:var(--fg3);font-size:12px">我的解法（错在哪）</summary><div style="margin-top:6px">${KB.tex(w.myWork)}</div></details>` : ''}
      ${w.correct ? `<details class="wb-sect"><summary style="cursor:pointer;color:var(--fg3);font-size:12px">正解</summary><div style="margin-top:6px">${KB.tex(w.correct)}</div></details>` : ''}
      <div class="wb-actions">
        <button class="btn sm" data-act="rv-ok">✓ 做对了</button>
        <button class="btn sm" data-act="rv-no">✗ 还是错</button>
        <button class="btn sm" data-act="edit">编辑</button>
        <button class="btn sm danger" data-act="del">删除</button>
      </div>
    </div>`;
  }

  function wbSection(r, wbs) {
    var body = wbs.length
      ? wbs.map(function (w) { return wbCard(w, false); }).join('')
      : '<div class="empty" style="padding:26px 0"><div class="big">◎</div>还没有记录错题</div>';
    var box = `<div class="card wb"><div class="card-hd"><i class="ico">错</i>错题记录
      <span class="hint">${wbs.length} 题</span>
      <button class="btn sm primary" data-act="add-wb" style="margin-left:12px">+ 记录错题</button></div>
      ${body}</div>`;
    setTimeout(function () {
      var root = mainEl();
      var add = $('[data-act="add-wb"]', root);
      if (add) add.onclick = function () { openWbForm(r, S.kind); };
      bindWbActions(root);
    }, 0);
    return box;
  }

  function bindWbActions(root) {
    $$('.wb-card', root).forEach(function (card) {
      var id = card.dataset.wb;
      $$('[data-act]', card).forEach(function (b) {
        b.onclick = function () {
          var act = b.dataset.act;
          if (act === 'del') {
            if (confirm('删除这条错题？')) WB.remove(id).then(refresh);
          } else if (act === 'rv-ok') {
            WB.review(id, true).then(function () { KB.toast('已记录：做对了'); refresh(); });
          } else if (act === 'rv-no') {
            WB.review(id, false).then(function () { KB.toast('已记录：还需再看'); refresh(); });
          } else if (act === 'edit') {
            var w = WB.items.find(function (x) { return x.id === id; });
            if (w) openWbForm(w, null, w);
          }
        };
      });
    });
    $$('.wb-card [data-goto]', root).forEach(function (d) {
      d.onclick = function () { go(d.dataset.goto); };
    });
  }

  /* ================= 错题表单 ================= */
  function openWbForm(target, kind, editItem) {
    var isEdit = !!editItem;
    var w = editItem || {};
    var pid = '', qid = '';
    if (isEdit) { pid = w.pointId || ''; qid = w.patternId || ''; }
    else if (kind === 'point') { pid = target.id; }
    else { qid = target.id; }

    var targetName = target && target.name ? target.name : (isEdit ? '错题' : '');

    var html = `
      <h3>${isEdit ? '编辑错题' : '记录错题'}</h3>
      <div class="sub">${KB.esc(targetName)}</div>
      <div class="form-grid">
        <div class="form-row"><label>日期</label><input class="input" id="f-date" type="date" value="${KB.esc(w.date || new Date().toISOString().slice(0, 10))}"></div>
        <div class="form-row"><label>来源</label><input class="input" id="f-src" placeholder="如 1000题 3.12 / 880 P42" value="${KB.esc(w.source || '')}"></div>
      </div>
      <div class="form-row"><label>题目 <span class="req">*</span></label>
        <textarea class="input" id="f-stem" placeholder="题干，可直接写 $\\lim_{x\\to 0}...$">${KB.esc(w.stem || '')}</textarea></div>
      <div class="form-row"><label>我的解法 / 错在哪</label>
        <textarea class="input" id="f-mine" placeholder="写你自己的思路，方便以后看当时是怎么掉坑的">${KB.esc(w.myWork || '')}</textarea></div>
      <div class="form-row"><label>正确解法</label>
        <textarea class="input" id="f-ok" placeholder="标准解法 / 关键一步">${KB.esc(w.correct || '')}</textarea></div>
      <div class="form-row"><label>错误归因</label>
        <div class="chips" id="f-reason">
          ${REASONS.map(function (x) { return `<span class="chip${(w.reason || '思路') === x ? ' on' : ''}" data-r="${x}">${x}</span>`; }).join('')}
        </div></div>
      <div class="form-actions">
        <button class="btn" data-x="cancel">取消</button>
        <button class="btn primary" data-x="ok">${isEdit ? '保存' : '加入错题本'}</button>
      </div>`;

    var mask = document.getElementById('modal');
    mask.innerHTML = '<div class="modal">' + html + '</div>';
    mask.classList.add('on');

    var reason = w.reason || '思路';
    $$('#f-reason .chip', mask).forEach(function (c) {
      c.onclick = function () {
        reason = c.dataset.r;
        $$('#f-reason .chip', mask).forEach(function (x) { x.classList.toggle('on', x === c); });
      };
    });
    $('[data-x="cancel"]', mask).onclick = function () { mask.classList.remove('on'); };
    $('[data-x="ok"]', mask).onclick = function () {
      var stem = $('#f-stem', mask).value.trim();
      if (!stem) { KB.toast('题干不能为空'); return; }
      var payload = {
        pointId: pid, patternId: qid,
        date: $('#f-date', mask).value,
        source: $('#f-src', mask).value.trim(),
        stem: stem,
        myWork: $('#f-mine', mask).value.trim(),
        correct: $('#f-ok', mask).value.trim(),
        reason: reason
      };
      var p = isEdit ? WB.update(w.id, payload) : WB.add(payload);
      p.then(function () {
        mask.classList.remove('on');
        KB.toast(isEdit ? '已保存' : '已加入错题本');
        refresh();
      });
    };
    setTimeout(function () { var s = $('#f-stem', mask); if (s) s.focus(); }, 60);
  }

  /* ================= 章概览 ================= */
  function renderChapter() {
    var ch = findChapter(S.id);
    if (!ch) { renderHome(); return; }
    var su = findSubjectOfChapter(ch.id);
    var total = (ch.points || []).length + (ch.patterns || []).length;
    var filled = countFilled(ch);
    var out = [];
    out.push(crumb([su ? su.name : '', ch.name]));
    out.push('<h1 class="doc-title">' + KB.esc(ch.name) + '</h1>');
    out.push(`<div class="doc-sub"><span class="pg">书 p${ch.page}</span>
      <span>知识点 ${(ch.points || []).length}</span><span>题型 ${(ch.patterns || []).length}</span>
      <span>已填充 ${filled}/${total}</span></div>`);

    if ((ch.points || []).length) {
      out.push(`<div class="card"><div class="card-hd"><i class="ico">点</i>知识点<span class="hint">按讲解顺序</span></div>
        <div class="related">${ch.points.map(function (p) {
          var has = KB.hasContent(p.id);
          var np = KB.prob.countOfPoint(p.id);
          return `<span class="rel-item" data-goto="p/${p.id}" style="${has ? '' : 'opacity:.55'}">
            <span class="dot${has ? ' has' : ''}"></span>${KB.esc(p.name)}${np ? `<span class="pcount">${np}</span>` : ''}</span>`;
        }).join('')}</div></div>`);
    }
    if ((ch.patterns || []).length) {
      out.push(`<div class="card"><div class="card-hd"><i class="ico">题</i>常考题型<span class="hint">按书中顺序</span></div>
        <div class="related">${ch.patterns.map(function (p) {
          var has = KB.hasContent(p.id);
          return `<span class="rel-item" data-goto="q/${p.id}" style="${has ? '' : 'opacity:.55'}">
            <span class="dot${has ? ' has' : ''}"></span>${KB.esc(p.name)}</span>`;
        }).join('')}</div></div>`);
    }
    var pg = KB.prob.groupByPoint(ch.id, (ch.points || []).map(function (p) { return p.id; }));
    if (pg.length) {
      var rows = pg.map(function (g) {
        var nm = (KB.byId[g.pid] && KB.byId[g.pid].name) || '未挂考点';
        return `<div class="pgroup"><div class="pgroup-hd">${KB.esc(nm)}<span class="hint">${g.list.length} 道</span></div>
          <div class="problist">${g.list.map(probRow).join('')}</div></div>`;
      }).join('');
      out.push(`<div class="card probcard"><div class="card-hd"><i class="ico">真</i>张宇原书真题<span class="hint">${KB.prob.ofChapter(ch.id).length} 道 · 按考点分组</span></div>${rows}</div>`);
    }
    mainEl().innerHTML = '<div class="wrap">' + out.join('') + '</div>';
    setTimeout(function () {
      $$('.rel-item[data-goto]', mainEl()).forEach(function (d) {
        d.onclick = function () { go(d.dataset.goto); };
      });
    }, 0);
    KB.typeset(mainEl());
    mainEl().scrollTop = 0;
  }

  /* ================= 错题本视图 ================= */
  function renderWrongbook() {
    var items = WB.items.slice();
    var un = items.filter(function (x) { return x.status !== 2; }).length;
    var ok = items.filter(function (x) { return x.status === 2; }).length;

    var byReason = {};
    items.forEach(function (x) { byReason[x.reason] = (byReason[x.reason] || 0) + 1; });
    var reasonHtml = REASONS.map(function (r) {
      var n = byReason[r] || 0;
      var p = items.length ? Math.round(n / items.length * 100) : 0;
      return `<div style="margin-top:10px"><div class="mp-row"><span class="k">${r}</span><span class="v">${n} 题 · ${p}%</span></div>
        <div class="progress"><i style="width:${p}%"></i></div></div>`;
    }).join('');

    var list = S.filter === 'all' ? items
      : S.filter === 'un' ? items.filter(function (x) { return x.status !== 2; })
      : items.filter(function (x) { return x.status === 2; });

    var h = `<div class="crumb">错题本 <span class="sep">/</span> <span class="cur">全部</span></div>
      <h1 class="doc-title">错题本</h1>
      <div class="doc-sub"><span>共 ${items.length} 题</span>
        <span>存储：${WB.mode === 'server' ? '本地文件（安全）' : '浏览器缓存（请及时导出备份）'}</span></div>

      <div class="stat-grid" style="margin-top:18px">
        <div class="stat"><div class="n">${items.length}</div><div class="l">错题总数</div></div>
        <div class="stat acc"><div class="n">${un}</div><div class="l">待攻克</div></div>
        <div class="stat ok"><div class="n">${ok}</div><div class="l">已攻克</div></div>
      </div>

      <div class="card">
        <div class="card-hd"><i class="ico">因</i>错误归因分布<span class="hint">占比最高的一项才是你真正的问题</span></div>
        ${items.length ? reasonHtml : '<p style="color:var(--fg3)">还没有数据</p>'}
      </div>

      <div class="card">
        <div class="card-hd"><i class="ico">备</i>数据管理
          <span class="hint">${WB.mode === 'server' ? '写入 data/wrongbook.json' : '仅存于本浏览器'}</span></div>
        <div style="display:flex;gap:10px;flex-wrap:wrap">
          <button class="btn" data-act="export">导出 JSON 备份</button>
          <label class="btn" style="cursor:pointer">导入合并<input type="file" id="wb-file" accept=".json" hidden></label>
        </div>
      </div>

      <div class="card">
        <div class="card-hd"><i class="ico">列</i>错题清单
          <span class="hint">${list.length} 题</span>
          <span style="margin-left:auto;display:flex;gap:6px">
            ${[['all', '全部'], ['un', '待攻克'], ['ok', '已攻克']].map(function (f) {
              return `<button class="btn sm${S.filter === f[0] ? ' primary' : ''}" data-f="${f[0]}">${f[1]}</button>`;
            }).join('')}
          </span>
        </div>
        ${list.length ? list.map(function (w) { return wbCard(w, true); }).join('')
          : '<div class="empty"><div class="big">◎</div>这里还是空的</div>'}
      </div>`;

    mainEl().innerHTML = '<div class="wrap">' + h + '</div>';
    bindWbActions(mainEl());
    $$('[data-f]', mainEl()).forEach(function (b) {
      b.onclick = function () { S.filter = b.dataset.f; renderWrongbook(); };
    });
    var exp = $('[data-act="export"]', mainEl());
    if (exp) exp.onclick = function () { WB.exportJSON(); };
    var fi = $('#wb-file');
    if (fi) fi.onchange = function () {
      if (!fi.files[0]) return;
      WB.importJSON(fi.files[0]).then(function (n) {
        KB.toast('已合并 ' + n + ' 条');
        renderWrongbook(); buildTree();
      }).catch(function () { KB.toast('文件格式不对'); });
    };
    KB.typeset(mainEl());
  }

  /* ================= 复习视图 ================= */
  function renderReview() {
    var q = WB.pending();
    var h = `<div class="crumb">复习 <span class="sep">/</span> <span class="cur">待攻克队列</span></div>
      <h1 class="doc-title">复习队列</h1>
      <div class="doc-sub"><span>${q.length} 题待过关</span><span>连续两次做对自动归入「已攻克」</span></div>`;

    if (!q.length) {
      h += `<div class="empty"><div class="big">✓</div>队列是空的。<br>要么还没记录错题，要么都已经攻克了。</div>`;
    } else {
      q.forEach(function (w, i) {
        var target = w.patternId || w.pointId;
        var isZ = !!(target && KB.zy && KB.zy.byId[target]);
        var r = target ? (KB.byId[target] || (isZ ? KB.zy.byId[target] : null)) : null;
        h += `<div class="wb-card" data-wb="${w.id}" style="margin-top:16px">
          <div class="wb-hd">
            <span class="date">#${i + 1}</span>
            <span class="date">${KB.esc(w.date)}</span>
            <span class="tag" style="border-color:${WB.reasonColor(w.reason)};color:${WB.reasonColor(w.reason)}">${KB.esc(w.reason)}</span>
            <span class="tag ${w.status === 2 ? 'ac' : ''}">${STATUS[w.status] || '未复习'}</span>
            ${r ? `<span class="rel-item" data-goto="${isZ ? 'z' : (w.patternId ? 'q' : 'p')}/${target}" style="padding:2px 8px"><span class="k">p${r.page}</span>${KB.esc(r.name)}</span>` : ''}
          </div>
          <div class="wb-stem">${KB.tex(w.stem || '')}</div>
          <details class="wb-sect"><summary style="cursor:pointer;color:var(--accent);font-size:12.5px">先自己重做一遍，再展开答案</summary>
            ${w.correct ? '<div style="margin-top:8px" class="ex-a"><b>正解</b>' + KB.tex(w.correct) + '</div>' : ''}
            ${w.myWork ? '<div style="margin-top:8px" class="ex-q"><b>当时错在</b>' + KB.tex(w.myWork) + '</div>' : ''}
          </details>
          <div class="wb-actions">
            <button class="btn sm primary" data-act="rv-ok">✓ 这次做对了</button>
            <button class="btn sm" data-act="rv-no">✗ 还是卡住</button>
          </div>
        </div>`;
      });
    }
    mainEl().innerHTML = '<div class="wrap">' + h + '</div>';
    bindWbActions(mainEl());
    $$('.wb-card [data-goto]', mainEl()).forEach(function (d) {
      d.onclick = function () { go(d.dataset.goto); };
    });
    KB.typeset(mainEl());
  }

  /* ================= 命令面板 ================= */
  function openCmd() {
    var mask = $('#cmdk');
    mask.classList.add('on');
    var inp = $('#cmdk-input');
    inp.value = '';
    inp.focus();
    S.cmdIdx = 0;
    runCmd('');
  }
  function closeCmd() { $('#cmdk').classList.remove('on'); }

  function runCmd(q) {
    var res = KB.search(q, 30);
    S.cmdList = res;
    if (S.cmdIdx >= res.length) S.cmdIdx = 0;
    var box = $('#cmdk-res');
    if (!res.length) {
      box.innerHTML = '<div style="padding:24px;text-align:center;color:var(--fg3);font-size:13px">没有匹配的考点</div>';
      return;
    }
    var terms = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    box.innerHTML = res.map(function (e, i) {
      var name = KB.esc(e.r.name);
      terms.forEach(function (t) {
        name = name.replace(new RegExp('(' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'), '<em>$1</em>');
      });
      return `<div class="cmdk-item${i === S.cmdIdx ? ' on' : ''}" data-i="${i}">
        <span class="ty">${e.r.kind === 'point' ? '考点' : '题型'}</span>
        <span class="t">${name}</span>
        <span class="p">${KB.esc(e.r.chapterName)} · p${e.r.page}</span>
      </div>`;
    }).join('');
    $$('.cmdk-item', box).forEach(function (d) {
      d.onclick = function () { pickCmd(+d.dataset.i); };
    });
  }
  function pickCmd(i) {
    var e = S.cmdList[i];
    if (!e) return;
    closeCmd();
    go((e.r.kind === 'point' ? 'p/' : 'q/') + e.r.id);
  }

  /* ================= 刷新 ================= */
  function refresh() {
    buildTree();
    if (S.view === 'wb') renderWrongbook();
    else if (S.view === 'rv') renderReview();
    else if (S.kind) renderEntry();
    else renderHome();
  }

  /* ================= 初始化 ================= */
  function bindGlobal() {
    $$('.viewtabs button').forEach(function (b) {
      b.onclick = function () {
        if (b.dataset.view === 'kb') {
          if (S.kind) go((S.kind === 'point' ? 'p/' : S.kind === 'pattern' ? 'q/' : 'c/') + S.id);
          else { location.hash = ''; route(); }
        } else {
          location.hash = '#/' + b.dataset.view;
          route();
        }
      };
    });

    var st = $('#search-trigger');
    if (st) st.onclick = openCmd;

    var inp = $('#cmdk-input');
    inp.oninput = function () { S.cmdIdx = 0; runCmd(inp.value); };
    inp.onkeydown = function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); S.cmdIdx = Math.min(S.cmdIdx + 1, S.cmdList.length - 1); runCmd(inp.value); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); S.cmdIdx = Math.max(S.cmdIdx - 1, 0); runCmd(inp.value); }
      else if (e.key === 'Enter') { e.preventDefault(); pickCmd(S.cmdIdx); }
      else if (e.key === 'Escape') closeCmd();
    };
    $('#cmdk').onclick = function (e) { if (e.target.id === 'cmdk') closeCmd(); };
    $('#modal').onclick = function (e) { if (e.target.id === 'modal') e.target.classList.remove('on'); };

    document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openCmd(); }
      if (e.key === 'Escape') { closeCmd(); $('#modal').classList.remove('on'); }
    });

    var tb = $('#btn-theme');
    tb.onclick = function () {
      var cur = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      var nx = cur === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', nx);
      localStorage.setItem('kymath.theme', nx);
      tb.textContent = nx === 'light' ? '☾' : '☀';
    };

    var mb = $('#btn-menu');
    if (mb) mb.onclick = function () { $('#sidebar').classList.toggle('on'); };
  }

  function init() {
    KB.meta = window.KB_META;
    if (!KB.meta) { document.body.innerHTML = '<div class="empty"><div class="big">!</div>数据加载失败：meta.js 未找到</div>'; return; }
    KB.buildIndex();

    var savedTheme = localStorage.getItem('kymath.theme');
    if (savedTheme) {
      document.documentElement.setAttribute('data-theme', savedTheme);
      $('#btn-theme').textContent = savedTheme === 'light' ? '☾' : '☀';
    }

    WB.load().then(function () {
      $$('.tree-chapter');
      buildTree();
      route();
      bindGlobal();
      window.addEventListener('hashchange', route);
    });
  }

  window.KB_UI = { init: init, refresh: refresh, go: go };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
