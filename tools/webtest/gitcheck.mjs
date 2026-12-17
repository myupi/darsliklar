// Проверка и подготовка тестов курса «Git и GitHub» (13.12.2026): node tools/webtest/gitcheck.mjs [NN|all] [--txt файл]
// Вопросы темы — tools/webtest/git/tNN.jsx (NN — сквозной номер темы 1…14; без JSX: const SLUG, const QS = [5]).
// 1) Форма: id, target, ptype 'Git', 4 разных варианта на трёх языках, буквы верных не чаще двух раз из пяти,
//    ok не начинается словами плашки, апостроф узбекского — ASCII, нет «xato» в похвале.
// 2) Картинка: команды вопроса выполняет учебный Git курса (tools/gitkit/gk-engine.jsx) — в терминале настоящие ответы.
//    Поля вопроса: w — мир ('home' | 'site' | 'repo' | ['menu', 'colour', …] — сайт с историей), pre — тихие шаги до картинки,
//    run — команды на картинке (строка; '# текст' — серая строка; '#…' с правкой — см. ACT), hide — закрыть вывод последней
//    команды «?» (после верного ответа он откроется), hidePrompt — после команд пустое приглашение с «?» на месте пути,
//    blank — последняя команда на картинке «git ___» (вариант вставляется вместо ___), graph — граф после команд,
//    sides — «Kompyuter / GitHub», fileOut — файл после команд в редакторе (конфликт).
// 3) Ответ: chk.mode 'out' — верный вариант есть в закрытом выводе, другие нет; 'prompt' — верный вариант — путь в приглашении;
//    'cmd' — каждый вариант вставляется вместо ___ и выполняется, нужный результат (chk.want) даёт только верный.
// Пишет tools/webtest/git/real.json — его подставляет сборка (node tools/webtest/build.mjs git).
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { courseTopics } from './js-topics.mjs';
const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '../..');
const eng = readFileSync(join(root, 'tools/gitkit/gk-engine.jsx'), 'utf8');
const G = new Function(eng + '\nreturn { gkRun, gkWorld, gkPrompt, gkCopy, gkNode, gkPut, gkFile, gkRepoOf, gkPP, gkAnc, gkHubNew, gkStatus, GK_SITE, GK_PP };')();

// ── правки сайта (как GK_ED в tools/gitkit/gk-ui.jsx) ──
const gkSet = (S, file, fn, at) => { const x = G.gkCopy(S); const p = (at || G.gkPP(S)).concat(file.split('/')); const n = G.gkNode(x.fs, p); G.gkPut(x.fs, p, G.gkFile(fn(n && n.c ? n.c.slice() : []))); return x; };
const gkBody = (line, at) => (S) => gkSet(S, 'index.html', (L) => { const i = L.findIndex((t) => /<\/body>/.test(t)); L.splice(i < 0 ? L.length : i, 0, '  ' + line); return L; }, at);
const gkSub = (file, from, to, at) => (S) => gkSet(S, file, (L) => L.map((t) => t.split(from).join(to)), at);
const ED = {
  menu: gkBody('<nav>Bosh sahifa | Robotlar | Aloqa</nav>'),
  colour: gkSub('style.css', '#FA4F28', '#2563EB'),
  green: gkSub('style.css', '#FA4F28', 'green'),
  aloqa: gkBody('<p>Aloqa: kodi@example.com</p>'),
  rasm: gkBody('<img src="rasmlar/fon.jpg" alt="Fon">'),
  hello: gkSub('index.html', '<h1>Salom!</h1>', '<h1>Assalomu alaykum!</h1>'),
  hi: gkSub('index.html', '<h1>Salom!</h1>', '<h1>Xush kelibsiz!</h1>'),
  broke: (S) => gkSet(S, 'index.html', (L) => L.filter((t) => !/<h1>/.test(t))),
  footer: gkBody('<footer>2026</footer>'),
  title: gkSub('index.html', '<title>Kodi</title>', '<title>Kodi sayti</title>')
};
// Действия '#…': '#ed:menu' — правка сайта; '#ed:menu@Documents/sayt' — правка копии в другой папке;
// '#mkdir:Desktop/eski' — папка; '#hub:sayt' — пустой репозиторий на GitHub; '#cfg:name=' — сменить config.
function act(S, a) {
  let m;
  if ((m = a.match(/^#ed:(\w+)(?:@(.+))?$/))) {
    if (!m[2]) return ED[m[1]](S);
    const at = m[2].split('/');
    const f = { menu: gkBody('<nav>Bosh sahifa | Robotlar | Aloqa</nav>', at), aloqa: gkBody('<p>Aloqa: kodi@example.com</p>', at), footer: gkBody('<footer>2026</footer>', at), hello: gkSub('index.html', '<h1>Salom!</h1>', '<h1>Assalomu alaykum!</h1>', at) }[m[1]];
    return f(S);
  }
  if ((m = a.match(/^#mkdir:(.+)$/))) { const x = G.gkCopy(S); G.gkPut(x.fs, m[1].split('/'), { t: 'd', ch: {} }); return x; }
  if ((m = a.match(/^#hub:(.+)$/))) return G.gkHubNew(S, m[1]);
  if ((m = a.match(/^#cfg:(\w+)=(.*)$/))) { const x = G.gkCopy(S); x.cfg[m[1]] = m[2]; return x; }
  // '#hubmerge:aloqa' — на GitHub нажали Merge: main догоняет ветку (как Pull Request без конфликта)
  if ((m = a.match(/^#hubmerge:(.+)$/))) { const x = G.gkCopy(S); const h = x.hub.repos.sayt; h.br.main = h.br[m[1]]; return x; }
  if ((m = a.match(/^#cwd:(.*)$/))) { const x = G.gkCopy(S); x.cwd = m[1] ? m[1].split('/') : []; return x; }
  throw new Error('нет действия ' + a);
}
const isAct = (a) => typeof a === 'string' && /^#(ed|mkdir|hub|hubmerge|cfg|cwd):/.test(a);
function world(w) {
  if (w === 'home') return G.gkWorld({ cwd: [] });
  if (w === 'desk') return G.gkWorld({ cwd: ['Desktop'] });
  if (w === 'site') return G.gkWorld({ cwd: G.GK_PP });
  let S = G.gkWorld({ cwd: G.GK_PP });
  if (w === 'bare') return S;
  for (const l of ['git init', 'git add .', 'git commit -m "Add first version"']) S = G.gkRun(S, l).S;
  const hist = Array.isArray(w) ? w : [];
  const MSG = { menu: 'Add menu', colour: 'Change colour', green: 'Change colour', aloqa: 'Add contacts', rasm: 'Add picture', hello: 'Change title', hi: 'Change title', footer: 'Add footer', title: 'Change page name' };
  for (const e of hist) { S = ED[e](S); for (const l of ['git add .', 'git commit -m "' + MSG[e] + '"']) S = G.gkRun(S, l).S; }
  return S;
}
// Прогон: тихие шаги (pre) и шаги картинки (run). Возвращает { S, lines, outs: [вывод каждой команды] }.
function play(q) {
  let S = world(q.w || 'repo');
  for (const a of q.pre || []) S = isAct(a) ? act(S, a) : G.gkRun(S, a).S;
  const lines = []; const outs = []; let before = S;
  for (const a of q.run || []) {
    if (a && typeof a === 'object') { if (a.act) S = act(S, a.act); lines.push({ k: 'out', t: a.note, c: 'd' }); continue; }
    if (isAct(a)) { S = act(S, a); continue; }
    if (/^# /.test(a)) { lines.push({ k: 'out', t: a.slice(2), c: 'd' }); continue; }
    before = S;
    const r = G.gkRun(S, a);
    lines.push({ k: 'cmd', p: G.gkPrompt(S), t: a });
    const o = r.out.map((x) => Object.assign({ k: 'out' }, x));
    lines.push(...o); outs.push({ at: lines.length - o.length, n: o.length, out: o });
    S = r.S;
  }
  return { S, lines, outs, before };
}
const textOf = (o) => o.map((x) => (x.hash ? x.hash + (x.lab || '') + ' ' + x.msg : x.items ? x.items.join('  ') : x.t || '')).join('\n');
const norm = (s) => String(s).replace(/\s+/g, ' ').trim();
// Граф репозитория в папке сайта: commit по порядку, полоса 0 — первая линия main.
function graphOf(S) {
  const rp = G.gkRepoOf(S, G.gkPP(S)); if (!rp) return null;
  const R = rp.R; const ids = Object.keys(R.commits).sort((a, b) => R.commits[a].n - R.commits[b].n);
  const lane = {};
  const walk = (tip, l) => { let id = tip; while (id && lane[id] === undefined) { lane[id] = l; id = R.commits[id].par[0]; } };
  if (R.br.main) walk(R.br.main, 0);
  let n = 1; Object.keys(R.br).filter((b) => b !== 'main' && R.br[b]).forEach((b) => { const before = Object.keys(lane).length; walk(R.br[b], n); if (Object.keys(lane).length > before) n += 1; });
  ids.forEach((id) => { if (lane[id] === undefined) lane[id] = 0; });
  const c = ids.map((id) => ({ m: R.commits[id].msg, lane: lane[id], par: R.commits[id].par.map((p) => ids.indexOf(p)).filter((x) => x >= 0) }));
  const br = Object.keys(R.br).filter((b) => R.br[b]).map((b) => ({ n: b, at: ids.indexOf(R.br[b]), lane: lane[R.br[b]] }));
  return { c, br, head: R.head };
}
function sidesOf(S, name) {
  const rp = G.gkRepoOf(S, G.gkPP(S));
  const chain = (commits, tip) => { const out = []; let id = tip; while (id) { out.unshift(commits[id].msg); id = commits[id].par[0]; } return out; };
  const pc = rp && rp.R.br.main ? chain(rp.R.commits, rp.R.br.main) : rp ? [] : null;
  const h = S.hub && S.hub.repos[name || 'sayt'];
  const hub = h ? (h.br.main ? chain(h.commits, h.br.main) : []) : null;
  return { pc, hub };
}
// Нужный результат команды-варианта
function want(w, r, S, S0) {
  const rp = G.gkRepoOf(S, G.gkPP(S));
  if (w.cwd !== undefined) return S.cwd.join('/') === w.cwd;
  if (w.branch) return !!rp && rp.R.head === w.branch && r.code === 0;
  if (w.staged) { if (!rp) return false; const st = G.gkStatus(S, rp); return norm(st.staged.map((x) => x.p || x).sort().join(' ')) === norm(w.staged.slice().sort().join(' ')) && st.unstaged.length === 0; }
  if (w.clean) { if (!rp || r.code !== 0) return false; const st = G.gkStatus(S, rp); return !st.staged.length && !st.unstaged.length && !(st.untracked || []).length; }
  if (w.log) { if (!rp) return false; const R = rp.R; let id = R.br[w.on || R.head]; while (id) { if (R.commits[id].msg === w.log) return r.code === 0; id = R.commits[id].par[0]; } return false; }
  if (w.hub) { const h = S.hub && S.hub.repos[w.hub]; return !!(h && h.br[w.br || 'main']); }
  if (w.dir) { const n = G.gkNode(S.fs, S.cwd.concat(w.dir.split('/'))); return !!(n && n.t === 'd') && !G.gkNode(S0.fs, S0.cwd.concat(w.dir.split('/'))); }
  if (w.then) { let s = S; let rr = r; for (const l of w.then) { rr = G.gkRun(s, l); s = rr.S; } return want(w.then2, rr, s, S0); }
  if (w.code !== undefined) return r.code === w.code;
  throw new Error('нет условия ' + JSON.stringify(w));
}
// ── форма вопроса ──
const LANGS = ['uz', 'ru', 'en'];
const PRAISE = { uz: /^Barakalla/i, ru: /^Молодец/i, en: /^Well done/i };
function form(q, i, all, errs) {
  const e = (m) => errs.push(q.id + ': ' + m);
  if (q.ptype !== 'Git') e('ptype');
  if (!(q.correct >= 0 && q.correct <= 3)) e('correct');
  for (const L of LANGS) {
    const T = q[L]; if (!T) { e('нет ' + L); continue; }
    for (const k of ['ctx', 'q', 'ok', 'hint', 'alt']) if (!T[k]) e(L + '.' + k);
    const o = T.opts || q.opts; if (!o || o.length !== 4 || new Set(o).size !== 4) e(L + ': 4 разных варианта');
    if (T.ok && PRAISE[L].test(T.ok)) e(L + '.ok начинается словом плашки');
    if (L === 'uz') { const s = JSON.stringify(T); if (/[‘’ʻʼ`]/.test(s)) e('uz: апостроф не ASCII'); if (/xato/i.test(T.ok || '')) e('uz.ok: «xato»'); }
  }
}
// ── прогон ──
const arg = process.argv[2] || 'all';
const txtAt = process.argv.indexOf('--txt'); const txt = txtAt > 0 ? process.argv[txtAt + 1] : null;
const topics = await courseTopics('git');
const realPath = join(here, 'git/real.json');
const real = existsSync(realPath) ? JSON.parse(readFileSync(realPath, 'utf8')) : {};
const errs = []; const dump = [];
let nq = 0;
for (const t of topics) {
  const f = join(here, 'git', 't' + String(t.seq).padStart(2, '0') + '.jsx');
  if (!existsSync(f) || !(arg === 'all' || +arg === t.seq)) continue;
  const src = readFileSync(f, 'utf8');
  const { QS } = new Function(src + '\nreturn { SLUG, QS };')();
  if (QS.length !== 5) errs.push(t.base + ': вопросов не 5');
  const letters = {}; QS.forEach((q) => { letters[q.correct] = (letters[q.correct] || 0) + 1; });
  if (Object.values(letters).some((n) => n > 2)) errs.push(t.base + ': одна буква верного чаще двух раз');
  QS.forEach((q, i) => {
    nq += 1;
    const id = 'git-' + t.base + 't' + (i + 1);
    if (q.id !== id) errs.push(q.id + ': id должен быть ' + id);
    if (q.target !== 'git-' + t.base) errs.push(q.id + ': target');
    form(q, i, QS, errs);
    const out = {};
    if (q.run || q.graph || q.sides || q.fileOut) {
      const p = play(q);
      let lines = p.lines.slice();
      if (q.blank) { const last = lines.map((x) => x.k).lastIndexOf('cmd'); lines = lines.slice(0, last + 1); lines[last] = Object.assign({}, lines[last], { t: q.blank }); }
      if (q.run && q.run.length) {
        out.term = lines;
        // 16.12.2026 (отчёт проверки, п. 25): после верного ответа «?» в команде заменяется верным вариантом и виден ответ Git.
        if (q.blank && !q.hide && !q.hidePrompt) {
          const fill = q.blank.replace('___', (q.opts || q.uz.opts)[q.correct]);
          const r = G.gkRun(p.before, fill); const last = lines.length - 1;
          out.reveal = lines.slice(0, last).concat([Object.assign({}, lines[last], { t: fill })]).concat(r.out.map((x) => Object.assign({ k: 'out' }, x)));
        }
        if (q.hide) {
          const o = p.outs[p.outs.length - 1];
          out.term = lines.slice(0, o.at).concat([{ k: 'out', t: '___' }]).concat(lines.slice(o.at + o.n));
          out.reveal = lines;
          const hidden = textOf(o.out);
          if (q.chk && q.chk.mode === 'out') {
            const opts = q.opts || q.uz.opts;
            const has = opts.map((x) => norm(hidden).indexOf(norm(x)) >= 0);
            if (!has[q.correct]) errs.push(q.id + ': верного варианта нет в выводе: ' + JSON.stringify(hidden));
            has.forEach((h, j) => { if (h && j !== q.correct) errs.push(q.id + ': вариант ' + 'ABCD'[j] + ' тоже есть в выводе'); });
          }
        }
        if (q.hidePrompt) {
          const pr = G.gkPrompt(p.S);
          out.term = lines.concat([{ k: 'cmd', p: '___', t: '' }]);
          out.reveal = lines.concat([{ k: 'cmd', p: pr, t: '' }]);
          const opts = q.opts || q.uz.opts;
          if (norm(opts[q.correct]) !== norm(pr)) errs.push(q.id + ': приглашение «' + pr + '», верный вариант «' + opts[q.correct] + '»');
          opts.forEach((x, j) => { if (j !== q.correct && norm(x) === norm(pr)) errs.push(q.id + ': вариант ' + 'ABCD'[j] + ' тоже верен'); });
        }
      }
      if (q.graph) out.graph = graphOf(p.S);
      if (q.sides) out.sides = sidesOf(p.S, q.sides === true ? 'sayt' : q.sides);
      if (q.fileOut) { const n = G.gkNode(p.S.fs, G.gkPP(p.S).concat(q.fileOut.split('/'))); const all = n ? n.c : []; const a = q.fileLines ? q.fileLines[0] : 1; const b = q.fileLines ? q.fileLines[1] : all.length; out.file = { name: q.fileOut, lines: all.slice(a - 1, b), from: a, mark: q.fileMark || [] }; }
      if (q.chk && q.chk.mode === 'cmd') {
        const opts = q.opts || q.uz.opts;
        const ok = opts.map((o) => { const line = q.blank.replace('___', o); const r = G.gkRun(p.before, line); return want(q.chk.want, r, r.S, p.before); });
        if (!ok[q.correct]) errs.push(q.id + ': верный вариант не даёт нужного');
        ok.forEach((v, j) => { if (v && j !== q.correct) errs.push(q.id + ': вариант ' + 'ABCD'[j] + ' тоже даёт нужное'); });
      }
      if (q.chk && q.chk.mode === 'prompt' && !q.hidePrompt) errs.push(q.id + ': prompt без hidePrompt');
    }
    real[q.id] = out;
    if (txt) {
      const o = q.uz.opts || q.opts;
      dump.push(`${q.id}  [верный ${'ABCD'[q.correct]}]\n  ${q.uz.ctx}\n  ${q.uz.q}\n` + o.map((x, j) => `   ${'ABCD'[j]}) ${x}`).join('\n') + `\n  ok: ${q.uz.ok}\n  hint: ${q.uz.hint}` + (out.term ? '\n  терминал:\n' + out.term.map((l) => '    ' + (l.k === 'cmd' ? l.p + ' ' + l.t : typeof l.t === 'object' ? l.t.uz : l.hash ? l.hash + ' ' + l.msg : l.items ? l.items.join('  ') : l.t)).join('\n') : '') + '\n');
    }
  });
}
writeFileSync(realPath, JSON.stringify(real, null, 0).replace(/\},"git-/g, '},\n"git-') + '\n');
if (txt) writeFileSync(txt, dump.join('\n'));
console.log(errs.length ? errs.join('\n') : 'ok');
console.log('вопросов: ' + nq + ', ошибок: ' + errs.length);
process.exit(errs.length ? 1 : 0);
