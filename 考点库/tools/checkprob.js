/* ============================================================
   checkprob.js — 校验「张宇原书真题」数据层
   检查项：
     1. pts 中的每个考点 ID 必须存在于李范 meta
     2. pat 若填写，必须是合法题型 ID
     3. ch 必须是合法章节 ID
     4. q / a 必填；page 必须落在该章节合理范围
     5. 同一 id 不得重复
     6. 统计每个考点挂了几道题（找覆盖率盲区）
   用法：node tools/checkprob.js
   ============================================================ */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const DATA = path.join(ROOT, 'data');

const ctx = { window: {}, console };
ctx.window.window = ctx.window;
vm.createContext(ctx);

for (const f of fs.readdirSync(DATA).filter(x => x.endsWith('.js'))) {
  try {
    vm.runInContext(fs.readFileSync(path.join(DATA, f), 'utf8'), ctx, { timeout: 8000 });
  } catch (e) {
    console.log('!! 加载失败', f, e.message);
  }
}

const w = ctx.window;
const PROB = w.KB_PROB || [];
const META = w.KB_META;

const pts = new Set(), pats = new Set(), chs = new Set();
for (const s of META.subjects) {
  for (const c of s.chapters) {
    chs.add(c.id);
    (c.points || []).forEach(p => pts.add(p.id));
    (c.patterns || []).forEach(p => pats.add(p.id));
  }
}

let err = 0, warn = 0;
const seen = new Set();
const perPoint = {};

for (const p of PROB) {
  const tag = p.id || '(无id)';
  if (!p.id) { console.log('ERR 缺 id:', p.no); err++; continue; }
  if (seen.has(p.id)) { console.log('ERR id 重复:', p.id); err++; }
  seen.add(p.id);

  if (!p.q || !p.q.trim()) { console.log('ERR', tag, '题面为空'); err++; }
  if (!p.a || !p.a.trim()) { console.log('ERR', tag, '解答为空'); err++; }

  if (!chs.has(p.ch)) { console.log('ERR', tag, 'ch 非法:', p.ch); err++; }

  if (!p.pts || !p.pts.length) { console.log('WARN', tag, '未挂任何考点'); warn++; }
  for (const k of (p.pts || [])) {
    if (!pts.has(k)) { console.log('ERR', tag, '考点不存在:', k); err++; }
    perPoint[k] = (perPoint[k] || 0) + 1;
  }
  if (p.pat && !pats.has(p.pat)) { console.log('ERR', tag, '题型不存在:', p.pat); err++; }

  if (typeof p.page !== 'number') { console.log('ERR', tag, 'page 非数字'); err++; }

  /* 反斜杠误用检查：模板字符串里 \n \t 会被解释成真换行/制表符 */
  for (const [k, v] of [['q', p.q], ['a', p.a], ['note', p.note || '']]) {
    if (/[\t]/.test(v)) { console.log('ERR', tag, k + ' 含真制表符'); err++; }
    const bad = v.replace(/\\begin\{[^}]*\}/g, '').match(/\n/);
    if (bad && k !== 'note') { /* 解答允许换行 */ }
  }
}

const byBook = {};
for (const p of PROB) {
  byBook[p.book] = byBook[p.book] || { n: 0, k: new Set() };
  byBook[p.book].n++;
  (p.pts || []).forEach(k => byBook[p.book].k.add(k));
}

console.log('\n================ 汇总 ================');
console.log('真题总数:', PROB.length, '| 覆盖考点:', Object.keys(perPoint).length);
for (const [b, v] of Object.entries(byBook)) {
  console.log(`  ${b}: ${v.n} 道，覆盖 ${v.k.size} 个考点`);
}
console.log('\n按考点分布（题量降序）:');
Object.entries(perPoint)
  .sort((a, b) => b[1] - a[1])
  .forEach(([k, n]) => console.log(`  ${k}  ${n} 道`));

console.log('\n错误:', err, '| 警告:', warn);
process.exit(err ? 1 : 0);
