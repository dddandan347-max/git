/* tools/checkzy.js —— 题型库数据完整性校验
   用法：node tools/checkzy.js
*/
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
const dataDir = path.join(root, 'data');

const sandbox = { window: {} };
sandbox.window.KB_ZY_CH = {};
sandbox.console = console;
vm.createContext(sandbox);

const files = fs.readdirSync(dataDir).filter(f => f.endsWith('.js'));
for (const f of files) {
  const code = fs.readFileSync(path.join(dataDir, f), 'utf-8');
  try {
    vm.runInContext(code, sandbox, { filename: f });
  } catch (e) {
    console.log('LOAD FAIL', f, e.message);
    process.exitCode = 1;
  }
}

const ZY = sandbox.window.KB_ZY_CH;
const ZM = sandbox.window.KB_ZY_META;
const META = sandbox.window.KB_META;

if (!ZM) { console.log('KB_ZY_META missing'); process.exit(1); }

/* 有效 pointIds */
const validPoints = new Set();
if (META) {
  for (const sub of META.subjects) {
    for (const ch of sub.chapters) {
      for (const p of (ch.points || [])) validPoints.add(p.id);
    }
  }
}

/* 每本书的专题区间 */
const books = {};
for (const b of ZM.books) books[b.id] = b;
const lecByBook = {};
for (const l of ZM.lectures) {
  (lecByBook[l.book] = lecByBook[l.book] || []).push(l);
}
for (const k in lecByBook) lecByBook[k].sort((a, b) => a.page - b.page);

let err = 0, warn = 0;
const errs = [], warns = [];
const ids = new Set();
let topicTotal = 0;

for (const lid in ZY) {
  const L = ZY[lid];
  const bk = books[L.book];
  if (!bk) { errs.push(`[${lid}] 未知 book=${L.book}`); continue; }
  const bookEnd = bk.pages - (bk.off || 0) + 1;

  const arr = lecByBook[L.book] || [];
  const idx = arr.findIndex(x => x.id === lid);
  const lo = L.page;
  const hi = (idx >= 0 && arr[idx + 1]) ? arr[idx + 1].page : bookEnd;

  if (L.page < 1 || L.page > bookEnd) errs.push(`[${lid}] 讲起始页 ${L.page} 越界(1..${bookEnd})`);
  if (!L.intro || L.intro.length < 30) errs.push(`[${lid}] intro 缺失`);
  if (!L.goals || !L.goals.length) errs.push(`[${lid}] goals 缺失`);
  if (!L.topics || !L.topics.length) errs.push(`[${lid}] topics 缺失`);

  for (const t of (L.topics || [])) {
    topicTotal++;
    if (ids.has(t.id)) errs.push(`重复 id: ${t.id}`);
    ids.add(t.id);
    if (t.id.indexOf(lid) !== 0) errs.push(`[${t.id}] id 前缀与讲 ${lid} 不符`);
    if (!t.name) errs.push(`[${t.id}] name 缺失`);
    if (typeof t.goal !== 'number' || !L.goals[t.goal]) errs.push(`[${t.id}] goal=${t.goal} 无效`);
    if (typeof t.page !== 'number' || t.page < lo || t.page > hi) {
      errs.push(`[${t.id}] page=${t.page} 不在本讲区间 [${lo},${hi}]`);
    }
    if (!t.signal || t.signal.length < 10) errs.push(`[${t.id}] signal 缺失`);
    if (!Array.isArray(t.steps) || t.steps.length < 3) errs.push(`[${t.id}] steps<3`);
    if (!Array.isArray(t.keys) || t.keys.length < 3) errs.push(`[${t.id}] keys<3`);
    if (!Array.isArray(t.traps) || t.traps.length < 1) errs.push(`[${t.id}] traps 空`);
    if (!Array.isArray(t.eg)) errs.push(`[${t.id}] eg 非数组`);
    else if (!t.eg.length) warns.push(`[${t.id}] eg 为空（无示例题）`);
    for (const e of (t.eg || [])) {
      if (!e.q || !e.a) errs.push(`[${t.id}] eg 缺 q 或 a`);
      if (!e.tag) errs.push(`[${t.id}] eg 缺 tag`);
    }
    if (!Array.isArray(t.pointIds) || !t.pointIds.length) {
      errs.push(`[${t.id}] pointIds 空`);
    } else if (validPoints.size) {
      for (const p of t.pointIds) {
        if (!validPoints.has(p)) errs.push(`[${t.id}] pointIds 无效: ${p}`);
      }
    }
    if (t.ex && t.ex.length) {
      if (!Array.isArray(t.ex)) errs.push(`[${t.id}] ex 不是数组`);
      for (const x of t.ex) {
        if (/[\n\r]/.test(String(x))) errs.push(`[${t.id}] ex 含换行`);
      }
    }
    /* 成品字符串里不该出现连续两个反斜杠：说明原文写了 '\\x' 而模板又被二次转义 */
    const blob = [t.signal, (t.steps || []).join('|'), (t.keys || []).join('|'),
                  (t.traps || []).join('|'), (t.eg || []).map(e => e.q + e.a).join('|')].join('|');
    if (/\\\\/.test(blob) && !/\\begin\{/.test(blob)) {
      errs.push(`[${t.id}] 成品含双反斜杠，LaTeX 会被判错`);
    }
    if (/\\[nt](?![A-Za-z])/.test(blob)) {
      errs.push(`[${t.id}] 成品含字面量反斜杠 n/t（转义残留）`);
    }
  }
}

/* 统计 */
const byBook = {};
for (const lid in ZY) {
  const b = ZY[lid].book;
  byBook[b] = (byBook[b] || 0) + (ZY[lid].topics || []).length;
}

console.log('=== 题型库校验 ===');
console.log('讲数:', Object.keys(ZY).length, ' 题型数:', topicTotal);
console.log('按书:', JSON.stringify(byBook));
if (errs.length) {
  console.log('\n--- 错误', errs.length, '---');
  errs.slice(0, 60).forEach(e => console.log(' ✗', e));
  process.exitCode = 1;
} else {
  console.log('\n结构检查：全部通过 ✓');
}
if (warns.length) {
  console.log('\n--- 提示', warns.length, '---');
  warns.slice(0, 20).forEach(w => console.log(' !', w));
}
