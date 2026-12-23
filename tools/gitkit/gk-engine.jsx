// =============================================================================
// УЧЕБНЫЙ GIT КУРСА «GIT И GITHUB» (12.12.2026) — честная модель терминала Git Bash в VS Code, папок, Git и GitHub.
// Чистые функции без React: gkRun(S, строка) → { S, out, code, cmd }. S не меняется — возвращается новое состояние.
// Ответы — как у настоящего Git Bash и Git (сокращены только длинные подсказки).
//
// S = { fs, cwd, cfg, repos, hub, pc, home }
//   fs   — папка «~»: { t:'d', ch:{ имя: узел } }; файл — { t:'f', c:[строки] }; папка .git — { t:'d', ch:{}, git:true }
//   cwd  — путь от «~» массивом имён; cfg — { name, email, def } (git config --global)
//   repos — { 'путь/от/~': R }; R = { commits:{ id:C }, order:[id], br:{ имя:id|null }, head:'main', idx:{ путь:[строки] },
//           remote:{ origin:url }, up:{ ветка:true }, merging:null|{ other:id, files:[пути] } }
//   C = { id, msg, par:[id], snap:{ путь:[строки] }, n }
//   hub — GitHub: { user, repos:{ имя:{ commits, br, pages, prs } } }; общий для двух компьютеров (урок 12 переносит его сам)
// =============================================================================
const GK_USER = 'kodi';
const gkCopy = (x) => JSON.parse(JSON.stringify(x));
const gkSame = (a, b) => JSON.stringify(a || null) === JSON.stringify(b || null);
const gkHash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i += 1) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return ('0000000' + (h >>> 0).toString(16)).slice(-7); };
const gkUrl = (name, user) => 'https://github.com/' + (user || GK_USER) + '/' + name + '.git';
const gkDir = (ch) => ({ t: 'd', ch: ch || {} });
const gkFile = (c) => ({ t: 'f', c: Array.isArray(c) ? c.slice() : String(c).split('\n') });

// ── Папки ────────────────────────────────────────────────────────────────────
function gkNode(fs, path) {
  let n = fs;
  for (const k of path) { if (!n || n.t !== 'd' || !n.ch[k]) return null; n = n.ch[k]; }
  return n;
}
// Путь из строки cd/ls относительно cwd: «..», «.», «~», «a/b/», «./a».
function gkResolve(cwd, arg) {
  if (arg === undefined || arg === '' || arg === '~') return [];
  let p = arg.indexOf('~/') === 0 ? [] : cwd.slice();
  const parts = (arg.indexOf('~/') === 0 ? arg.slice(2) : arg).split('/');
  for (const k of parts) {
    if (k === '' || k === '.') continue;
    if (k === '..') { if (p.length) p.pop(); continue; }
    p.push(k);
  }
  return p;
}
// Узел по пути без учёта регистра (Windows и Mac: «cd Sayt» работает) — возвращает настоящие имена.
function gkFind(fs, path) {
  let n = fs; const real = [];
  for (const k of path) {
    if (!n || n.t !== 'd') return null;
    const name = n.ch[k] ? k : Object.keys(n.ch).find((x) => x.toLowerCase() === k.toLowerCase());
    if (!name) return null;
    real.push(name); n = n.ch[name];
  }
  return { node: n, path: real };
}
function gkPut(fs, path, node) {
  let n = fs;
  for (let i = 0; i < path.length - 1; i += 1) { if (!n.ch[path[i]]) n.ch[path[i]] = gkDir(); n = n.ch[path[i]]; }
  n.ch[path[path.length - 1]] = node;
}
function gkDel(fs, path) {
  const par = gkNode(fs, path.slice(0, -1));
  if (par && par.ch) delete par.ch[path[path.length - 1]];
}
// Все файлы папки (без .git): { 'a/b.txt': [строки] }
function gkFiles(node, pre) {
  const out = {};
  if (!node || node.t !== 'd') return out;
  for (const k of Object.keys(node.ch)) {
    const c = node.ch[k];
    if (c.git) continue;
    if (c.t === 'f') out[(pre || '') + k] = c.c;
    else Object.assign(out, gkFiles(c, (pre || '') + k + '/'));
  }
  return out;
}
const gkPrompt = (S) => {
  const where = S.cwd.length ? '~/' + S.cwd.join('/') : '~';
  const r = gkRepoOf(S);
  return where + (r ? ' (' + (r.R.merging ? r.R.head + '|MERGING' : r.R.head) + ')' : '') + ' $';
};

// ── Репозиторий ──────────────────────────────────────────────────────────────
function gkRepoOf(S, cwd) {
  const c = cwd || S.cwd;
  for (let i = c.length; i >= 0; i -= 1) {
    const key = c.slice(0, i).join('/');
    if (S.repos[key]) return { key: key, R: S.repos[key], root: c.slice(0, i), rel: c.slice(i) };
  }
  return null;
}
const gkHeadId = (R) => R.br[R.head] || null;
const gkHeadSnap = (R) => { const id = gkHeadId(R); return id ? R.commits[id].snap : {}; };
function gkWork(S, rp) { return gkFiles(gkNode(S.fs, rp.root)); }
function gkSetWork(S, rp, snap) {
  const node = gkNode(S.fs, rp.root);
  const cur = gkFiles(node);
  Object.keys(cur).forEach((p) => { if (!(p in snap)) gkDel(S.fs, rp.root.concat(p.split('/'))); });
  Object.keys(snap).forEach((p) => gkPut(S.fs, rp.root.concat(p.split('/')), gkFile(snap[p])));
  // пустые папки, оставшиеся без файлов, — прочь (Git папок не хранит)
  const prune = (n) => { Object.keys(n.ch).forEach((k) => { const c = n.ch[k]; if (c.t === 'd' && !c.git) { prune(c); if (!Object.keys(c.ch).length) delete n.ch[k]; } }); };
  prune(node);
}
// Состояние файлов: staged (new/modified/deleted), unstaged (modified/deleted), untracked, conflicted.
function gkStatus(S, rp) {
  const R = rp.R; const head = gkHeadSnap(R); const idx = R.idx; const work = gkWork(S, rp);
  const st = { staged: [], unstaged: [], untracked: [], conflict: [] };
  const conf = (R.merging && R.merging.files) || [];
  const all = Object.keys(Object.assign({}, head, idx, work)).sort();
  all.forEach((p) => {
    if (conf.indexOf(p) >= 0 && !R.merging.done[p]) { st.conflict.push(p); return; }
    if (p in idx || p in head) {
      if (!(p in idx) && p in head) st.staged.push({ p, k: 'deleted' });
      else if (!(p in head) && p in idx) st.staged.push({ p, k: 'new file' });
      else if (!gkSame(idx[p], head[p])) st.staged.push({ p, k: 'modified' });
      if (p in idx) {
        if (!(p in work)) st.unstaged.push({ p, k: 'deleted' });
        else if (!gkSame(work[p], idx[p])) st.unstaged.push({ p, k: 'modified' });
      }
    } else if (p in work) st.untracked.push(p);
  });
  return st;
}
// Цвет файла в дереве: 'u' — новый (красный), 'm' — изменён, не в подготовке (красный), 's' — в подготовке (зелёный), 'c' — конфликт.
function gkMarks(S) {
  const rp = gkRepoOf(S, S.cwd) || null;
  const out = {};
  Object.keys(S.repos).forEach((key) => {
    const root = key ? key.split('/') : [];
    const r = { key, R: S.repos[key], root, rel: [] };
    const st = gkStatus(S, r);
    const pre = key ? key + '/' : '';
    st.untracked.forEach((p) => { out[pre + p] = 'u'; });
    st.staged.forEach((x) => { out[pre + x.p] = 's'; });
    st.unstaged.forEach((x) => { out[pre + x.p] = 'm'; });
    st.conflict.forEach((p) => { out[pre + p] = 'c'; });
  });
  void rp;
  return out;
}
function gkNewId(S, R, msg) { const n = Object.keys(R.commits).length + (S.seq || 0); return gkHash(msg + '|' + n + '|' + R.head + '|' + JSON.stringify(R.idx).length); }
function gkCommitObj(S, R, msg, par) {
  const id = gkNewId(S, R, msg);
  return { id, msg, par, snap: gkCopy(R.idx), n: Object.keys(R.commits).length + 1 };
}
// Предки коммита (включая его самого).
function gkAnc(commits, id) {
  const seen = {}; const st = [id];
  while (st.length) { const x = st.pop(); if (!x || seen[x] || !commits[x]) continue; seen[x] = 1; commits[x].par.forEach((y) => st.push(y)); }
  return seen;
}
function gkBase(commits, a, b) {
  const A = gkAnc(commits, a); const st = [b]; const seen = {};
  // ближайший общий предок — обход b в ширину
  while (st.length) { const x = st.shift(); if (!x || seen[x]) continue; seen[x] = 1; if (A[x]) return x; (commits[x] ? commits[x].par : []).forEach((y) => st.push(y)); }
  return null;
}
// Слияние одного файла по трём версиям. Возвращает { c:[строки], conflict }.
function gkMerge3(base, ours, theirs, otherName) {
  base = base || []; ours = ours || []; theirs = theirs || [];
  if (gkSame(ours, theirs)) return { c: ours };
  if (gkSame(base, ours)) return { c: theirs };
  if (gkSame(base, theirs)) return { c: ours };
  const mark = (o, t) => ['<<<<<<< HEAD'].concat(o, ['======='], t, ['>>>>>>> ' + otherName]);
  // diff3: строки base, найденные (LCS) и в ours, и в theirs, — устойчивые; между ними участки решаются по отдельности
  const lcs = (a, b) => {
    const n = a.length; const m = b.length; const L = [];
    for (let x = 0; x <= n; x += 1) L.push(new Array(m + 1).fill(0));
    for (let x = n - 1; x >= 0; x -= 1) for (let y = m - 1; y >= 0; y -= 1) L[x][y] = a[x] === b[y] ? L[x + 1][y + 1] + 1 : Math.max(L[x + 1][y], L[x][y + 1]);
    const mp = new Array(n).fill(-1); let x = 0; let y = 0;
    while (x < n && y < m) { if (a[x] === b[y]) { mp[x] = y; x += 1; y += 1; } else if (L[x + 1][y] >= L[x][y + 1]) x += 1; else y += 1; }
    return mp;
  };
  const mo = lcs(base, ours); const mt = lcs(base, theirs);
  const out = []; let conflict = false; let i = 0; let o = 0; let t = 0;
  for (;;) {
    let k = i; while (k < base.length && (mo[k] < 0 || mt[k] < 0)) k += 1;
    const ok = k < base.length ? mo[k] : ours.length; const tk = k < base.length ? mt[k] : theirs.length;
    const B = base.slice(i, k); const O = ours.slice(o, ok); const T = theirs.slice(t, tk);
    if (gkSame(O, T)) out.push.apply(out, O);
    else if (gkSame(B, O)) out.push.apply(out, T);
    else if (gkSame(B, T)) out.push.apply(out, O);
    else { out.push.apply(out, mark(O, T)); conflict = true; }
    if (k >= base.length) break;
    out.push(base[k]); i = k + 1; o = ok + 1; t = tk + 1;
  }
  return conflict ? { c: out, conflict: true } : { c: out };
}
// Разница двух версий файла строками: [{ k:' '|'-'|'+', t }] (простое LCS — файлы короткие).
function gkDiffLines(a, b) {
  a = a || []; b = b || [];
  const n = a.length; const m = b.length;
  const L = []; for (let i = 0; i <= n; i += 1) { L.push(new Array(m + 1).fill(0)); }
  for (let i = n - 1; i >= 0; i -= 1) for (let j = m - 1; j >= 0; j -= 1) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const out = []; let i = 0; let j = 0;
  while (i < n && j < m) {
    if (a[i] === b[j]) { out.push({ k: ' ', t: a[i] }); i += 1; j += 1; } else if (L[i + 1][j] >= L[i][j + 1]) { out.push({ k: '-', t: a[i] }); i += 1; } else { out.push({ k: '+', t: b[j] }); j += 1; }
  }
  while (i < n) { out.push({ k: '-', t: a[i] }); i += 1; }
  while (j < m) { out.push({ k: '+', t: b[j] }); j += 1; }
  return out;
}
// Сводка изменений как у настоящего Git (16.12.2026, отчёт проверки, п. 64): « 1 file changed, 2 insertions(+), 1 deletion(-)».
function gkStat(before, after) {
  before = before || {}; after = after || {};
  const ps = Object.keys(Object.assign({}, before, after)).filter((p) => !gkSame(before[p], after[p])).sort();
  let ins = 0; let del = 0; const per = [];
  ps.forEach((p) => {
    const A = Array.isArray(before[p]) ? before[p] : []; const B = Array.isArray(after[p]) ? after[p] : [];
    const d = gkDiffLines(A, B); const pl = d.filter((x) => x.k === '+').length; const mi = d.filter((x) => x.k === '-').length;
    ins += pl; del += mi; per.push({ p, pl, mi, add: !(p in before), rm: !(p in after) });
  });
  const parts = [' ' + ps.length + ' file' + (ps.length === 1 ? '' : 's') + ' changed'];
  if (ins) parts.push(ins + ' insertion' + (ins === 1 ? '' : 's') + '(+)');
  if (del) parts.push(del + ' deletion' + (del === 1 ? '' : 's') + '(-)');
  return { n: ps.length, ins, del, per, line: parts.join(', ') };
}
// Вывод git diff для набора путей: строки терминала.
function gkDiffOut(paths, from, to) {
  const out = [];
  paths.forEach((p) => {
    const d = gkDiffLines(from[p], to[p]);
    if (!d.some((x) => x.k !== ' ')) return;
    out.push({ t: 'diff --git a/' + p + ' b/' + p, c: 'b' });
    out.push({ t: '--- ' + (p in from ? 'a/' + p : '/dev/null'), c: 'b' });
    out.push({ t: '+++ ' + (p in to ? 'b/' + p : '/dev/null'), c: 'b' });
    // показываем изменения и по строке вокруг
    const keep = d.map((x, k) => x.k !== ' ' || (d[k - 1] && d[k - 1].k !== ' ') || (d[k + 1] && d[k + 1].k !== ' '));
    let gap = false;
    d.forEach((x, k) => {
      if (!keep[k]) { if (!gap && out.length) { out.push({ t: '@@ … @@', c: 'cy' }); gap = true; } return; }
      gap = false;
      out.push({ t: x.k + x.t, c: x.k === '-' ? 'r' : x.k === '+' ? 'g' : '' });
    });
  });
  return out;
}

// ── Разбор строки команды ────────────────────────────────────────────────────
function gkArgs(line) {
  const s = String(line || '').replace(/[“”«»„]/g, '"').replace(/[‘’]/g, "'");
  const out = []; let cur = ''; let q = null; let has = false;
  for (let i = 0; i < s.length; i += 1) {
    const ch = s[i];
    if (q) { if (ch === q) { q = null; } else cur += ch; continue; }
    if (ch === '"' || ch === "'") { q = ch; has = true; continue; }
    if (/\s/.test(ch)) { if (cur || has) { out.push(cur); cur = ''; has = false; } continue; }
    cur += ch;
  }
  if (cur || has) out.push(cur);
  return { argv: out, open: !!q };
}
const GK_GIT_CMDS = ['init', 'status', 'add', 'commit', 'log', 'diff', 'restore', 'reset', 'switch', 'checkout', 'branch', 'merge', 'remote', 'push', 'pull', 'clone', 'config', 'help'];
function gkNear(w, list) {
  let best = null; let bd = 3;
  list.forEach((x) => {
    const a = w.toLowerCase(); const b = x; const d = [];
    for (let i = 0; i <= a.length; i += 1) { d.push([i]); }
    for (let j = 1; j <= b.length; j += 1) d[0][j] = j;
    for (let i = 1; i <= a.length; i += 1) for (let j = 1; j <= b.length; j += 1) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    if (d[a.length][b.length] < bd) { bd = d[a.length][b.length]; best = x; }
  });
  return best;
}
const gkO = (t, c) => ({ t, c: c || '' });
const GK_NOREPO = 'fatal: not a git repository (or any of the parent directories): .git';
const gkWin = (S, path) => 'C:/Users/' + (S.home || 'Kodi') + (path.length ? '/' + path.join('/') : '');

// ── Команды ──────────────────────────────────────────────────────────────────
// Каждая получает (S — копия, argv) и возвращает { out:[{t,c}], code }; c: '' обычный, 'r' красный, 'g' зелёный, 'b' жирный,
// 'd' серый, 'y' жёлтый (хеш), 'cy' голубой, 'e' — ошибка Git (серым, не пугаем).
const GK_CMDS = {
  clear: (S) => ({ out: [], code: 0, clear: true }),
  pwd: (S) => ({ out: [gkO('/c/Users/' + (S.home || 'Kodi') + (S.cwd.length ? '/' + S.cwd.join('/') : ''))], code: 0 }),
  ls: (S, a) => {
    const all = a.indexOf('-a') >= 0 || a.indexOf('-la') >= 0 || a.indexOf('-al') >= 0;
    const rest = a.filter((x) => x[0] !== '-');
    const f = gkFind(S.fs, rest[0] === undefined ? S.cwd : gkResolve(S.cwd, rest[0]));
    if (!f) return { out: [gkO("ls: cannot access '" + rest[0] + "': No such file or directory", 'e')], code: 2 };
    if (f.node.t === 'f') return { out: [gkO(rest[0])], code: 0 };
    const names = Object.keys(f.node.ch).filter((k) => all || k[0] !== '.').sort((x, y) => x.toLowerCase() < y.toLowerCase() ? -1 : 1)
      .map((k) => (f.node.ch[k].t === 'd' ? k + '/' : k));
    const list = (all ? ['./', '../'] : []).concat(names);
    return { out: list.length ? [{ t: list.join('  '), c: 'ls', items: list }] : [], code: 0 };
  },
  dir: (S, a) => GK_CMDS.ls(S, a),
  cd: (S, a) => {
    if (a.length > 1) return { out: [gkO('bash: cd: too many arguments', 'e')], code: 1 };
    const f = gkFind(S.fs, gkResolve(S.cwd, a[0]));
    if (!f || f.node.t !== 'd') return { out: [gkO('bash: cd: ' + a[0] + ': ' + (f ? 'Not a directory' : 'No such file or directory'), 'e')], code: 1 };
    S.cwd = f.path;
    return { out: [], code: 0 };
  },
  git: (S, a) => gkGit(S, a)
};

function gkGit(S, a) {
  const sub = a[0];
  if (!sub) return { out: [gkO('usage: git [--version] [--help] <command> [<args>]')], code: 1 };
  if (GK_GIT_CMDS.indexOf(sub) < 0) {
    const near = gkNear(sub, GK_GIT_CMDS);
    const out = [gkO("git: '" + sub + "' is not a git command. See 'git --help'.", 'e')];
    if (near) out.push(gkO(''), gkO('The most similar command is'), gkO('\t' + near));
    return { out, code: 1, near };
  }
  const A = a.slice(1);
  if (sub === 'config') return gkConfig(S, A);
  if (sub === 'init') return gkInit(S, A);
  if (sub === 'clone') return gkClone(S, A);
  if (sub === 'help') return { out: [gkO('usage: git <command>')], code: 0 };
  const rp = gkRepoOf(S);
  if (!rp) return { out: [gkO(GK_NOREPO, 'e')], code: 128, noRepo: true };
  const fn = { status: gkStatusCmd, add: gkAdd, commit: gkCommit, log: gkLog, diff: gkDiff, restore: gkRestore, reset: gkReset, switch: gkSwitch, checkout: gkCheckout, branch: gkBranch, merge: gkMergeCmd, remote: gkRemote, push: gkPush, pull: gkPull }[sub];
  return fn(S, A, rp);
}
function gkConfig(S, A) {
  const g = A.filter((x) => x !== '--global');
  if (A.indexOf('--list') >= 0 || A.indexOf('-l') >= 0) {
    const out = [];
    if (S.cfg.name) out.push(gkO('user.name=' + S.cfg.name));
    if (S.cfg.email) out.push(gkO('user.email=' + S.cfg.email));
    if (S.cfg.def) out.push(gkO('init.defaultbranch=' + S.cfg.def));
    return { out, code: 0 };
  }
  const keys = { 'user.name': 'name', 'user.email': 'email', 'init.defaultbranch': 'def', 'pull.rebase': 'pullRebase' };
  const k = keys[(g[0] || '').toLowerCase()];
  if (!k) return { out: [gkO('error: key does not contain a section: ' + (g[0] || ''), 'e')], code: 1, badKey: true };
  if (g.length === 1) return { out: S.cfg[k] ? [gkO(S.cfg[k])] : [], code: S.cfg[k] ? 0 : 1 };
  if (g.length > 2) return { out: [gkO('error: wrong number of arguments, should be from 1 to 2', 'e')], code: 129, tooMany: true };
  S.cfg = Object.assign({}, S.cfg, { [k]: g[1] });
  return { out: [], code: 0, set: k };
}
function gkInit(S, A) {
  const key = S.cwd.join('/');
  const win = gkWin(S, S.cwd) + '/.git/';
  if (S.repos[key]) return { out: [gkO('Reinitialized existing Git repository in ' + win)], code: 0, re: true };
  const br = S.cfg.def || 'master';
  S.repos[key] = { commits: {}, order: [], br: { [br]: null }, head: br, idx: {}, remote: {}, up: {}, merging: null };
  gkPut(S.fs, S.cwd.concat('.git'), Object.assign(gkDir(), { git: true }));
  const out = [];
  if (!S.cfg.def) out.push(gkO("hint: Using 'master' as the name for the initial branch.", 'y'), gkO('hint:   git config --global init.defaultBranch <name>', 'y'));
  out.push(gkO('Initialized empty Git repository in ' + win));
  return { out, code: 0 };
}
function gkStatusCmd(S, A, rp) {
  const R = rp.R; const st = gkStatus(S, rp);
  const out = [gkO('On branch ' + R.head)];
  const ahead = gkAhead(S, rp);
  if (R.up[R.head] && R.br[R.head]) out.push(gkO(ahead > 0 ? "Your branch is ahead of 'origin/" + R.head + "' by " + ahead + ' commit' + (ahead > 1 ? 's' : '') + '.' : "Your branch is up to date with 'origin/" + R.head + "'."));
  if (!R.br[R.head]) out.push(gkO(''), gkO('No commits yet'));
  if (R.merging && st.conflict.length) {
    out.push(gkO('You have unmerged paths.'), gkO('  (fix conflicts and run "git commit")', 'd'), gkO(''), gkO('Unmerged paths:'), gkO('  (use "git add <file>..." to mark resolution)', 'd'));
    st.conflict.forEach((p) => out.push(gkO('\tboth modified:   ' + p, 'r')));
  } else if (R.merging) out.push(gkO('All conflicts fixed but you are still merging.'), gkO('  (use "git commit" to conclude merge)', 'd'));
  if (st.staged.length) {
    out.push(gkO(''), gkO('Changes to be committed:'), gkO(R.br[R.head] ? '  (use "git restore --staged <file>..." to unstage)' : '  (use "git rm --cached <file>..." to unstage)', 'd'));
    st.staged.forEach((x) => out.push(gkO('\t' + (x.k + ':').padEnd(12) + x.p, 'g')));
  }
  if (st.unstaged.length) {
    out.push(gkO(''), gkO('Changes not staged for commit:'), gkO('  (use "git add <file>..." to update what will be committed)', 'd'), gkO('  (use "git restore <file>..." to discard changes in working directory)', 'd'));
    st.unstaged.forEach((x) => out.push(gkO('\t' + (x.k + ':').padEnd(12) + x.p, 'r')));
  }
  if (st.untracked.length) {
    out.push(gkO(''), gkO('Untracked files:'), gkO('  (use "git add <file>..." to include in what will be committed)', 'd'));
    const dirs = {};
    st.untracked.forEach((p) => {
      const top = p.indexOf('/') > 0 ? p.split('/')[0] + '/' : p;
      if (dirs[top]) return; dirs[top] = 1;
      // папка целиком новая — одной строкой
      out.push(gkO('\t' + top, 'r'));
    });
  }
  out.push(gkO(''));
  if (!st.staged.length && !st.unstaged.length && !st.untracked.length && !st.conflict.length) out.push(gkO(R.br[R.head] ? 'nothing to commit, working tree clean' : 'nothing to commit (create/copy files and use "git add" to track)'));
  else if (!st.staged.length && st.unstaged.length) out.push(gkO('no changes added to commit (use "git add" and/or "git commit -a")'));
  else if (!st.staged.length && st.untracked.length && !st.conflict.length) out.push(gkO('nothing added to commit but untracked files present (use "git add" to track)'));
  return { out, code: 0, st };
}
function gkAdd(S, A, rp) {
  const R = rp.R;
  if (!A.length) return { out: [gkO('Nothing specified, nothing added.', 'e'), gkO("hint: Maybe you wanted to say 'git add .'?", 'y')], code: 0, empty: true };
  const work = gkWork(S, rp);
  const rel = rp.rel.length ? rp.rel.join('/') + '/' : '';
  const all = A.some((x) => x === '.' || x === '-A' || x === '--all' || x === '*');
  let paths = [];
  if (all) paths = Object.keys(Object.assign({}, work, R.idx)).filter((p) => p.indexOf(rel) === 0);
  else {
    for (const x of A) {
      const p = (rel + x).replace(/\/$/, '');
      const hit = Object.keys(Object.assign({}, work, R.idx)).filter((k) => k === p || k.indexOf(p + '/') === 0);
      if (!hit.length) return { out: [gkO("fatal: pathspec '" + x + "' did not match any files", 'e')], code: 128, badPath: x };
      paths = paths.concat(hit);
    }
  }
  // S.crlf — Windows-ogohlantirish (Урок 4, «страшные сообщения»): файлы с LF при git add.
  const warn = S.crlf ? paths.filter((p) => p in work && !/^@img:/.test(work[p][0] || '') && JSON.stringify(R.idx[p]) !== JSON.stringify(work[p]))
    .map((p) => gkO("warning: in the working copy of '" + p + "', LF will be replaced by CRLF the next time Git touches it", 'y')) : [];
  paths.forEach((p) => {
    if (p in work) R.idx[p] = work[p].slice(); else delete R.idx[p];
    if (R.merging && R.merging.files.indexOf(p) >= 0) R.merging.done[p] = true;
  });
  return { out: warn, code: 0, added: paths, crlf: warn.length > 0 };
}
function gkAhead(S, rp) {
  const R = rp.R; const hub = S.hub && S.hub.repos[gkRemoteName(R)];
  if (!hub || !R.br[R.head]) return 0;
  const remote = hub.br[R.head];
  const anc = gkAnc(R.commits, R.br[R.head]); const ranc = remote ? gkAnc(Object.assign({}, hub.commits, R.commits), remote) : {};
  return Object.keys(anc).filter((x) => !ranc[x]).length;
}
function gkCommit(S, A, rp) {
  const R = rp.R;
  const mi = A.findIndex((x) => x === '-m' || x === '-am');
  const extra = A.filter((x, i) => x !== '-m' && x !== '-am' && (mi < 0 || i !== mi + 1));
  if (mi < 0 && extra.length) return { out: [gkO("error: pathspec '" + extra[0] + "' did not match any file(s) known to git", 'e')], code: 1, noM: true };
  if (mi >= 0 && (A[mi + 1] === undefined || A[mi + 1] === '')) return { out: [gkO("error: switch `m' requires a value", 'e')], code: 129, noMsg: true };
  if (!S.cfg.name || !S.cfg.email) {
    return { out: [gkO('Author identity unknown'), gkO(''), gkO('*** Please tell me who you are.'), gkO(''), gkO('  git config --global user.email "you@example.com"'), gkO('  git config --global user.name "Your Name"'), gkO(''), gkO('fatal: unable to auto-detect email address', 'e')], code: 128, noId: true };
  }
  const st = gkStatus(S, rp);
  if (st.conflict.length) return { out: [gkO('error: Committing is not possible because you have unmerged files.', 'e'), gkO("hint: Fix them up in the work tree, and then use 'git add <file>'", 'y')], code: 128, unmerged: true };
  if (mi < 0) return { out: [gkO('hint: Waiting for your editor to close the file...', 'y')], code: 1, editor: true };
  if (!st.staged.length && !R.merging) {
    const out = [gkO('On branch ' + R.head)];
    if (st.unstaged.length || st.untracked.length) out.push(gkO(st.unstaged.length ? 'Changes not staged for commit:' : 'Untracked files:'), ...st.unstaged.map((x) => gkO('\t' + x.k + ':   ' + x.p, 'r')), ...st.untracked.map((p) => gkO('\t' + p, 'r')), gkO(st.unstaged.length ? 'no changes added to commit (use "git add" and/or "git commit -a")' : 'nothing added to commit but untracked files present (use "git add" to track)'));
    else out.push(gkO('nothing to commit, working tree clean'));
    return { out, code: 1, nothing: true };
  }
  const msg = mi >= 0 ? A[mi + 1] : "Merge branch '" + R.merging.name + "'";
  const par = [gkHeadId(R)].filter(Boolean).concat(R.merging ? [R.merging.other] : []);
  const C = gkCommitObj(S, R, msg, par);
  C.au = S.cfg.name;
  R.commits[C.id] = C; R.order.push(C.id);
  const root = !gkHeadId(R);
  const prev = root ? {} : R.commits[par[0]].snap;
  const stat = gkStat(prev, C.snap);
  R.br[R.head] = C.id; R.merging = null;
  return { out: [gkO('[' + R.head + (root ? ' (root-commit)' : '') + ' ' + C.id + '] ' + msg), gkO(stat.line)].concat(stat.per.filter((x) => x.add).map((x) => gkO(' create mode 100644 ' + x.p))), code: 0, commit: C.id };
}
function gkLog(S, A, rp) {
  const R = rp.R;
  if (A.some((x) => x[0] === '-' && ['--oneline', '-n', '--all', '--graph'].indexOf(x) < 0 && !/^-\d+$/.test(x))) return { out: [gkO('fatal: unrecognized argument: ' + A.find((x) => x[0] === '-' && ['--oneline', '-n', '--all', '--graph'].indexOf(x) < 0), 'e')], code: 128, badArg: true };
  if (!gkHeadId(R)) return { out: [gkO("fatal: your current branch '" + R.head + "' does not have any commits yet", 'e')], code: 128 };
  // первая цепочка от HEAD (и вторые родители — по времени создания)
  const anc = gkAnc(R.commits, gkHeadId(R));
  const ids = R.order.filter((x) => anc[x]).reverse();
  const lab = (id) => {
    const names = Object.keys(R.br).filter((b) => R.br[b] === id).sort((x, y) => (x === R.head ? -1 : y === R.head ? 1 : 0));
    const remote = S.hub && S.hub.repos[gkRemoteName(R)] ? Object.keys(S.hub.repos[gkRemoteName(R)].br).filter((b) => R.remote.origin && R.up[b] && S.hub.repos[gkRemoteName(R)].br[b] === id).map((b) => 'origin/' + b) : [];
    const parts = names.map((b) => (b === R.head ? 'HEAD -> ' + b : b)).concat(remote);
    return parts.length ? ' (' + parts.join(', ') + ')' : '';
  };
  const out = [];
  if (A.indexOf('--oneline') >= 0) ids.forEach((id) => out.push({ t: id + lab(id) + ' ' + R.commits[id].msg, c: '', hash: id, lab: lab(id), msg: R.commits[id].msg }));
  else ids.forEach((id, i) => {
    out.push({ t: 'commit ' + id + gkHash(id + 'x') + gkHash(id + 'y') + lab(id), c: 'y', hash: id });
    out.push(Object.assign(gkO('Author: ' + (R.commits[id].au || S.cfg.name || 'Kodi') + ' <' + (S.cfg.email || 'kodi@mail.uz') + '>'), { cm: id, author: true }));
    const n = R.commits[id].n || 1; const hh = 9 + ((n * 7) % 9); const mm = (n * 13) % 60;
    out.push(gkO('Date:   Thu Dec ' + (10 + Math.min(n, 18)) + ' ' + (hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm + ':00 2026 +0500'));
    out.push(gkO(''), Object.assign(gkO('    ' + R.commits[id].msg), { cm: id, body: R.commits[id].msg }));
    if (i < ids.length - 1) out.push(gkO(''));
  });
  return { out, code: 0, ids };
}
function gkDiff(S, A, rp) {
  const R = rp.R; const staged = A.indexOf('--staged') >= 0 || A.indexOf('--cached') >= 0;
  const files = A.filter((x) => x[0] !== '-');
  const from = staged ? gkHeadSnap(R) : R.idx; const to = staged ? R.idx : gkWork(S, rp);
  let paths = Object.keys(Object.assign({}, from, staged ? to : {})).filter((p) => staged || p in from);
  paths = paths.filter((p) => staged || p in R.idx);
  if (files.length) paths = paths.filter((p) => files.some((f) => p === f || p.indexOf(f + '/') === 0));
  return { out: gkDiffOut(paths.sort(), from, to), code: 0 };
}
// git reset без аргументов — убрать всё из подготовки (файлы не возвращает; в курсе — только как «не то»)
function gkReset(S, A, rp) {
  const R = rp.R; const head = gkHeadSnap(R); const before = gkStatus(S, rp).staged.map((x) => x.p);
  R.idx = gkCopy(head);
  const after = gkStatus(S, rp).unstaged.map((x) => x.p).filter((p) => before.indexOf(p) >= 0);
  return { out: after.length ? [gkO('Unstaged changes after reset:')].concat(after.map((p) => gkO('M\t' + p))) : [], code: 0, reset: true };
}
function gkRestore(S, A, rp) {
  const R = rp.R; const staged = A.indexOf('--staged') >= 0 || A.indexOf('-S') >= 0;
  const files = A.filter((x) => x[0] !== '-');
  if (!files.length) return { out: [gkO('fatal: you must specify path(s) to restore', 'e')], code: 128, noPath: true };
  const work = gkWork(S, rp); const head = gkHeadSnap(R);
  let paths = [];
  for (const f of files) {
    const all = f === '.';
    const pool = Object.keys(Object.assign({}, R.idx, staged ? head : {}));
    const hit = pool.filter((p) => all || p === f || p.indexOf(f + '/') === 0);
    if (!hit.length && !all) return { out: [gkO("error: pathspec '" + f + "' did not match any file(s) known to git", 'e')], code: 1, badPath: f };
    paths = paths.concat(hit);
  }
  paths.forEach((p) => {
    if (staged) { if (p in head) R.idx[p] = head[p].slice(); else delete R.idx[p]; } else if (p in R.idx) gkPut(S.fs, rp.root.concat(p.split('/')), gkFile(R.idx[p]));
  });
  void work;
  return { out: [], code: 0, restored: paths, staged };
}
function gkDirty(S, rp) { const st = gkStatus(S, rp); return st.staged.length + st.unstaged.length > 0; }
function gkGo(S, rp, name) {
  const R = rp.R;
  const snap = R.br[name] ? R.commits[R.br[name]].snap : {};
  const tracked = gkHeadSnap(R);
  const work = gkWork(S, rp);
  // неотслеживаемые файлы остаются; отслеживаемые — как в ветке
  const next = {};
  Object.keys(work).forEach((p) => { if (!(p in tracked) && !(p in R.idx)) next[p] = work[p]; });
  Object.assign(next, gkCopy(snap));
  gkSetWork(S, rp, next);
  R.idx = gkCopy(snap); R.head = name;
}
// Имя ветки: без пробелов и спецзнаков Git (~ ^ : ? * [ \\ ..), не с дефиса
const gkBrOk = (n) => !!n && !/[\s~^:?*\[\\]|\.\.|^-|\/$|\.lock$|^@$/.test(n);
function gkSwitch(S, A, rp) {
  const R = rp.R;
  const c = A.indexOf('-c') >= 0 || A.indexOf('--create') >= 0;
  const name = A.filter((x) => x[0] !== '-')[0];
  if (!name) return { out: [gkO('fatal: missing branch or commit argument', 'e')], code: 128, noName: true };
  if (c) {
    if (!gkBrOk(name)) return { out: [gkO("fatal: '" + name + "' is not a valid branch name", 'e')], code: 128, badName: true };
    if (R.br[name] !== undefined) return { out: [gkO("fatal: a branch named '" + name + "' already exists", 'e')], code: 128, exists: true };
    const from = A.filter((x) => x[0] !== '-')[1];
    if (from !== undefined && R.br[from] === undefined) return { out: [gkO('fatal: invalid reference: ' + from, 'e')], code: 128, noBranch: true, badFrom: true };
    R.br[name] = from !== undefined ? R.br[from] : gkHeadId(R); R.head = name;
    return { out: [gkO("Switched to a new branch '" + name + "'")], code: 0, created: name };
  }
  if (R.br[name] === undefined) {
    const hub = S.hub && S.hub.repos[gkRemoteName(R)];
    if (hub && hub.br[name]) { // ветка есть только на GitHub — Git создаёт её сам
      Object.assign(R.commits, gkCopy(hub.commits)); R.br[name] = hub.br[name]; R.up[name] = true;
      gkGo(S, rp, name);
      return { out: [gkO("branch '" + name + "' set up to track 'origin/" + name + "'."), gkO("Switched to a new branch '" + name + "'")], code: 0 };
    }
    return { out: [gkO('fatal: invalid reference: ' + name, 'e')], code: 128, noBranch: name };
  }
  if (name === R.head) return { out: [gkO("Already on '" + name + "'")], code: 0, already: true };
  if (gkDirty(S, rp)) {
    const st = gkStatus(S, rp); const other = R.br[name] ? R.commits[R.br[name]].snap : {}; const head = gkHeadSnap(R);
    const clash = st.unstaged.concat(st.staged).map((x) => x.p).filter((p) => !gkSame(other[p], head[p]));
    if (clash.length) return { out: [gkO('error: Your local changes to the following files would be overwritten by checkout:', 'e')].concat(clash.map((p) => gkO('\t' + p, 'e'))).concat([gkO('Please commit your changes or stash them before you switch branches.', 'e'), gkO('Aborting', 'e')]), code: 1, dirty: true };
  }
  gkGo(S, rp, name);
  return { out: [gkO("Switched to branch '" + name + "'")], code: 0, switched: name };
}
function gkCheckout(S, A, rp) {
  if (A[0] === '-b') { const r = gkSwitch(S, ['-c'].concat(A.slice(1)), rp); return Object.assign(r, { old: true }); }
  // git checkout -- файл — старое имя restore
  if (A[0] === '--') { const r = gkRestore(S, A.slice(1), rp); return Object.assign(r, { old: true, oldRestore: true }); }
  const r = gkSwitch(S, A, rp);
  if (r.noBranch) r.out = [gkO("error: pathspec '" + A[0] + "' did not match any file(s) known to git", 'e')];
  return Object.assign(r, { old: true });
}
function gkBranch(S, A, rp) {
  const R = rp.R;
  const d = A.indexOf('-d') >= 0 || A.indexOf('-D') >= 0;
  const name = A.filter((x) => x[0] !== '-')[0];
  if (d) {
    if (!name) return { out: [gkO('fatal: branch name required', 'e')], code: 128 };
    if (R.br[name] === undefined) return { out: [gkO("error: branch '" + name + "' not found", 'e')], code: 1, noBranch: name };
    if (name === R.head) return { out: [gkO("error: cannot delete branch '" + name + "' used by worktree at '" + gkWin(S, rp.root) + "'", 'e')], code: 1, current: true };
    if (A.indexOf('-D') < 0 && R.br[name] && !gkAnc(R.commits, gkHeadId(R))[R.br[name]]) return { out: [gkO("error: the branch '" + name + "' is not fully merged.", 'e'), gkO("hint: If you are sure you want to delete it, run 'git branch -D " + name + "'", 'y')], code: 1, notMerged: true };
    const was = R.br[name]; delete R.br[name];
    return { out: [gkO('Deleted branch ' + name + ' (was ' + (was || '0000000') + ').')], code: 0, deleted: name };
  }
  if (name) {
    if (R.br[name] !== undefined) return { out: [gkO("fatal: a branch named '" + name + "' already exists", 'e')], code: 128 };
    R.br[name] = gkHeadId(R);
    return { out: [], code: 0, created: name };
  }
  return { out: Object.keys(R.br).sort().map((b) => gkO((b === R.head ? '* ' : '  ') + b, b === R.head ? 'g' : '')), code: 0 };
}
// Слияние ветки other (id) в текущую. name — имя для меток и сообщения.
function gkMergeInto(S, rp, other, name, opt) {
  const o = opt || {};
  const R = rp.R; const head = gkHeadId(R);
  if (!other) return { out: [gkO('merge: ' + name + ' - not something we can merge', 'e')], code: 1, noBranch: name };
  if (head && gkAnc(R.commits, head)[other]) return { out: [gkO('Already up to date.')], code: 0, upToDate: true };
  const before = gkHeadSnap(R);
  if (!head || gkAnc(R.commits, other)[head]) {
    const snap = R.commits[other].snap;
    const ch = Object.keys(Object.assign({}, before, snap)).filter((p) => !gkSame(before[p], snap[p]));
    R.br[R.head] = other; R.idx = gkCopy(snap); gkSetWork(S, rp, Object.assign(gkUntracked(S, rp), gkCopy(snap)));
    const stat = gkStat(before, snap);
    const w = Math.max(...stat.per.map((x) => x.p.length), 1);
    return { out: [gkO('Updating ' + (head || '0000000') + '..' + other), gkO('Fast-forward')].concat(stat.per.map((x) => gkO(' ' + x.p.padEnd(w) + ' | ' + (x.pl + x.mi) + ' ' + '+'.repeat(x.pl) + '-'.repeat(x.mi), 'd')), [gkO(stat.line, 'd')]), code: 0, ff: true, files: ch };
  }
  const base = gkBase(R.commits, head, other);
  const bs = base ? R.commits[base].snap : {}; const os = before; const ts = R.commits[other].snap;
  const res = {}; const conf = []; const out = [];
  Object.keys(Object.assign({}, bs, os, ts)).sort().forEach((p) => {
    const m = gkMerge3(bs[p], os[p], ts[p], name);
    if (!(p in os) && !(p in ts)) return;
    if (gkSame(os[p], ts[p]) && !(p in os)) return;
    if (!(p in ts) && gkSame(bs[p], os[p]) && p in bs) return; // удалён в той ветке
    res[p] = m.c;
    if (!gkSame(bs[p], os[p]) && !gkSame(bs[p], ts[p])) out.push(gkO('Auto-merging ' + p));
    if (m.conflict) { conf.push(p); out.push(gkO('CONFLICT (content): Merge conflict in ' + p)); }
  });
  // commit слияния без -m: Git Bash открыл бы редактор (vim) — в курсе пишем с -m
  if (!conf.length && o.ed && !o.msg) return { out: [gkO('hint: Waiting for your editor to close the file...', 'd')], code: 1, editor: true };
  gkSetWork(S, rp, Object.assign(gkUntracked(S, rp), res));
  if (conf.length) {
    const idx = gkCopy(res); conf.forEach((p) => { idx[p] = os[p]; });
    R.idx = idx; R.merging = { other, name, files: conf, done: {} };
    out.push(gkO('Automatic merge failed; fix conflicts and then commit the result.', 'r'));
    return { out, code: 1, conflict: conf };
  }
  R.idx = gkCopy(res);
  const C = gkCommitObj(S, R, o.msg || ("Merge branch '" + name + "'"), [head, other]);
  C.au = S.cfg.name; R.commits[C.id] = C; R.order.push(C.id); R.br[R.head] = C.id;
  out.push(gkO("Merge made by the 'ort' strategy."));
  return { out, code: 0, mergeCommit: C.id };
}
function gkUntracked(S, rp) {
  const work = gkWork(S, rp); const R = rp.R; const head = gkHeadSnap(R); const out = {};
  Object.keys(work).forEach((p) => { if (!(p in head) && !(p in R.idx)) out[p] = work[p]; });
  return out;
}
function gkMergeCmd(S, A, rp) {
  const R = rp.R;
  if (A.indexOf('--abort') >= 0) {
    if (!R.merging) return { out: [gkO('fatal: There is no merge to abort (MERGE_HEAD missing).', 'e')], code: 128 };
    R.merging = null; R.idx = gkCopy(gkHeadSnap(R)); gkSetWork(S, rp, Object.assign(gkUntracked(S, rp), gkCopy(gkHeadSnap(R))));
    return { out: [], code: 0, aborted: true };
  }
  if (R.merging) return { out: [gkO('error: Merging is not possible because you have unmerged files.', 'e')], code: 128 };
  const mi = A.indexOf('-m'); const msg = mi >= 0 ? A[mi + 1] : null;
  const name = A.filter((x, i) => x[0] !== '-' && !(mi >= 0 && i === mi + 1))[0];
  if (mi >= 0 && !msg) return { out: [gkO("error: switch `m' requires a value", 'e')], code: 129, noMsg: true };
  if (!name) return { out: [gkO('fatal: No remote for the current branch.', 'e')], code: 128, noName: true };
  if (gkDirty(S, rp)) return { out: [gkO('error: Your local changes to the following files would be overwritten by merge:', 'e'), gkO('Please commit your changes or stash them before you merge.', 'e'), gkO('Aborting', 'e')], code: 1, dirty: true };
  return gkMergeInto(S, rp, R.br[name], name, { msg, ed: true });
}
// ── GitHub ───────────────────────────────────────────────────────────────────
function gkRemoteName(R) { const u = R.remote && R.remote.origin; const m = u && u.match(/github\.com\/([^/]+)\/([^/.]+)(\.git)?\/?$/); return m ? m[2] : null; }
function gkRemoteUser(R) { const u = R.remote && R.remote.origin; const m = u && u.match(/github\.com\/([^/]+)\//); return m ? m[1] : null; }
function gkRemote(S, A, rp) {
  const R = rp.R;
  if (!A.length) return { out: Object.keys(R.remote).map((k) => gkO(k)), code: 0 };
  if (A[0] === '-v') return { out: Object.keys(R.remote).reduce((o, k) => o.concat([gkO(k + '\t' + R.remote[k] + ' (fetch)'), gkO(k + '\t' + R.remote[k] + ' (push)')]), []), code: 0 };
  if (A[0] === 'add') {
    if (A.length !== 3) return { out: [gkO('usage: git remote add [<options>] <name> <url>', 'e')], code: 129, badAdd: true };
    if (R.remote[A[1]]) return { out: [gkO('error: remote ' + A[1] + ' already exists.', 'e')], code: 3, exists: true };
    R.remote[A[1]] = A[2];
    return { out: [], code: 0, added: A[1] };
  }
  if (A[0] === 'remove' || A[0] === 'rm') { delete R.remote[A[1]]; return { out: [], code: 0 }; }
  if (A[0] === 'set-url') { // 23.12.2026: опечатку в адресе чинят так и в настоящем Git
    if (A.length !== 3) return { out: [gkO('usage: git remote set-url [--push] <name> <newurl> [<oldurl>]', 'e')], code: 129, badAdd: true };
    if (!R.remote[A[1]]) return { out: [gkO("error: No such remote '" + A[1] + "'", 'e')], code: 2 };
    R.remote[A[1]] = A[2];
    return { out: [], code: 0, added: A[1] };
  }
  return { out: [gkO("error: unknown subcommand: `" + A[0] + "'", 'e')], code: 129 };
}
function gkPush(S, A, rp) {
  const R = rp.R;
  const u = A.indexOf('-u') >= 0 || A.indexOf('--set-upstream') >= 0;
  const rest = A.filter((x) => x[0] !== '-');
  const rname = rest[0] || 'origin'; const br = rest[1] || R.head;
  if (!R.remote[rname]) {
    if (!rest.length) return { out: [gkO('fatal: No configured push destination.', 'e'), gkO('Either specify the URL from the command-line or configure a remote repository using', 'e'), gkO('    git remote add <name> <url>', 'e')], code: 128, noRemote: true };
    return { out: [gkO("fatal: '" + rname + "' does not appear to be a git repository", 'e'), gkO('fatal: Could not read from remote repository.', 'e')], code: 128, noRemote: true };
  }
  if (!rest.length && !R.up[R.head]) return { out: [gkO('fatal: The current branch ' + R.head + ' has no upstream branch.', 'e'), gkO('To push the current branch and set the remote as upstream, use', 'e'), gkO(''), gkO('    git push --set-upstream origin ' + R.head, 'e')], code: 128, noUp: true };
  if (R.br[br] === undefined || R.br[br] === null) return { out: [gkO('error: src refspec ' + br + ' does not match any', 'e'), gkO("error: failed to push some refs to '" + R.remote[rname] + "'", 'e')], code: 1, noSrc: br };
  const name = gkRemoteName(R); const user = gkRemoteUser(R);
  const hub = S.hub && S.hub.repos[name];
  if (!hub || (user && user !== (S.hub.user || GK_USER))) return { out: [gkO('remote: Repository not found.', 'e'), gkO("fatal: repository '" + R.remote[rname].replace(/\.git$/, '') + "/' not found", 'e')], code: 128, notFound: true };
  if (!S.hub.signed) { S.hub.signed = true; S.signIn = true; }
  const loc = R.br[br]; const rem = hub.br[br];
  const url = R.remote[rname];
  if (rem && !gkAnc(R.commits, loc)[rem]) {
    return { out: [gkO('To ' + url), gkO(' ! [rejected]        ' + br + ' -> ' + br + ' (fetch first)', 'r'), gkO("error: failed to push some refs to '" + url + "'", 'e'), gkO('hint: Updates were rejected because the remote contains work that you do not', 'y'), gkO("hint: have locally. Use 'git pull' before pushing again.", 'y')], code: 1, rejected: true };
  }
  if (u) R.up[br] = true;
  if (rem === loc) return { out: [gkO('Everything up-to-date')].concat(u ? [gkO("branch '" + br + "' set up to track 'origin/" + br + "'.")] : []), code: 0, upToDate: true };
  Object.keys(R.commits).forEach((id) => { if (gkAnc(R.commits, loc)[id]) hub.commits[id] = gkCopy(R.commits[id]); });
  hub.br[br] = loc;
  if (hub.pages && hub.pages.br === br) hub.pages = Object.assign({}, hub.pages, { next: loc, state: 'building' });
  const nNew = Object.keys(R.commits).filter((id) => gkAnc(R.commits, loc)[id] && !(rem && gkAnc(R.commits, rem)[id])).length;
  const nObj = Math.max(3, nNew * 3);
  const out = [gkO('Enumerating objects: ' + nObj + ', done.', 'd'), gkO('Writing objects: 100% (' + nObj + '/' + nObj + '), done.', 'd'), gkO('To ' + url)];
  out.push(gkO(rem ? '   ' + rem + '..' + loc + '  ' + br + ' -> ' + br : ' * [new branch]      ' + br + ' -> ' + br));
  if (u) out.push(gkO("branch '" + br + "' set up to track 'origin/" + br + "'."));
  return { out, code: 0, pushed: br, newBranch: !rem };
}
function gkPull(S, A, rp) {
  const R = rp.R;
  if (!R.remote.origin) return { out: [gkO('fatal: No remote repository specified.', 'e')], code: 128, noRemote: true };
  if (!R.up[R.head]) return { out: [gkO('There is no tracking information for the current branch.', 'e'), gkO('    git branch --set-upstream-to=origin/' + R.head + ' ' + R.head, 'e')], code: 1, noUp: true };
  const hub = S.hub && S.hub.repos[gkRemoteName(R)];
  const rem = hub && hub.br[R.head];
  if (!rem) return { out: [gkO("fatal: couldn't find remote ref " + R.head, 'e')], code: 1 };
  if (gkDirty(S, rp)) return { out: [gkO('error: Your local changes to the following files would be overwritten by merge:', 'e'), gkO('Aborting', 'e')], code: 1, dirty: true };
  Object.keys(hub.commits).forEach((id) => { if (!R.commits[id]) { R.commits[id] = gkCopy(hub.commits[id]); R.order.push(id); } });
  const pre = [gkO('From ' + R.remote.origin.replace(/\.git$/, '')), gkO('   ' + (R.br[R.head] || '0000000') + '..' + rem + '  ' + R.head + '     -> origin/' + R.head, 'd')];
  // истории разошлись: без pull.rebase современный Git просит выбрать способ; с false — commit слияния (без --no-edit — редактор)
  const head = gkHeadId(R);
  const diverged = head && !gkAnc(R.commits, head)[rem] && !gkAnc(R.commits, rem)[head];
  if (diverged && S.cfg.pullRebase === undefined) {
    return { out: pre.concat([gkO('hint: You have divergent branches and need to specify how to reconcile them.', 'y'), gkO('hint:   git config pull.rebase false  # merge', 'y'), gkO('fatal: Need to specify how to reconcile divergent branches.', 'e')]), code: 128, divergent: true };
  }
  const res = gkMergeInto(S, rp, rem, 'origin/' + R.head, diverged ? { ed: true, msg: A.indexOf('--no-edit') >= 0 ? "Merge branch '" + R.head + "' of " + R.remote.origin.replace(/\.git$/, '') : null } : {});
  if (res.upToDate) return { out: [gkO('Already up to date.')], code: 0, upToDate: true };
  if (res.editor) return Object.assign(res, { out: pre.concat(res.out), pullEditor: true });
  return Object.assign(res, { out: pre.concat(res.out), pulled: true });
}
function gkClone(S, A) {
  const url = A.filter((x) => x[0] !== '-')[0];
  if (!url) return { out: [gkO('fatal: You must specify a repository to clone.', 'e')], code: 129, noUrl: true };
  const m = url.match(/github\.com\/([^/]+)\/([^/.]+)(\.git)?\/?$/);
  const hub = m && S.hub && S.hub.repos[m[2]];
  if (!m || !hub || m[1] !== (S.hub.user || GK_USER)) return { out: [gkO("Cloning into '" + (m ? m[2] : url) + "'..."), gkO('remote: Repository not found.', 'e'), gkO("fatal: repository '" + url + "' not found", 'e')], code: 128, notFound: true };
  const dir = A.filter((x) => x[0] !== '-')[1] || m[2];
  const at = S.cwd.concat(dir);
  const ex = gkNode(S.fs, at);
  if (ex && (ex.t !== 'd' || Object.keys(ex.ch).length)) return { out: [gkO("fatal: destination path '" + dir + "' already exists and is not an empty directory.", 'e')], code: 128, exists: true };
  const head = hub.br.main ? 'main' : Object.keys(hub.br)[0];
  const R = { commits: gkCopy(hub.commits), order: Object.values(hub.commits).sort((x, y) => x.n - y.n).map((c) => c.id), br: { [head]: hub.br[head] }, head, idx: gkCopy(hub.commits[hub.br[head]].snap), remote: { origin: url.replace(/\/$/, '').replace(/(\.git)?$/, '.git') }, up: { [head]: true }, merging: null };
  gkPut(S.fs, at, gkDir());
  gkPut(S.fs, at.concat('.git'), Object.assign(gkDir(), { git: true }));
  S.repos[at.join('/')] = R;
  gkSetWork(S, { root: at, R }, gkCopy(R.idx));
  const nObj = Math.max(3, R.order.length * 3);   // как у настоящего Git: число объектов (примерно по три на commit)
  return { out: [gkO("Cloning into '" + dir + "'..."), gkO('remote: Enumerating objects: ' + nObj + ', done.', 'd'), gkO('Receiving objects: 100% (' + nObj + '/' + nObj + '), done.', 'd')], code: 0, cloned: dir };
}

// ── Главный вход ─────────────────────────────────────────────────────────────
// Возвращает { S, out, code, cmd, argv, r } — r: всё, что вернула команда (флаги для разбора причин).
function gkRun(S0, line) {
  const S = gkCopy(S0);
  delete S.signIn;
  const { argv, open } = gkArgs(line);
  if (!argv.length) return { S, out: [], code: 0, cmd: '', argv, r: { empty: true } };
  if (open) return { S, out: [gkO('> ', 'd'), gkO("bash: unexpected EOF while looking for matching quote", 'e')], code: 2, cmd: argv[0], argv, r: { openQuote: true } };
  const cmd = argv[0];
  const fn = GK_CMDS[cmd];
  if (!fn) return { S, out: [gkO('bash: ' + cmd + ': command not found', 'e')], code: 127, cmd, argv, r: { notFound: true } };
  const r = fn(S, argv.slice(1)) || { out: [], code: 0 };
  return { S, out: r.out || [], code: r.code || 0, cmd, argv, r, clear: !!r.clear };
}
// Несколько команд подряд (для готовых состояний и показов).
function gkRunAll(S, lines) { let s = S; lines.forEach((l) => { s = gkRun(s, l).S; }); return s; }

// ── Сайт ученика ─────────────────────────────────────────────────────────────
// Готовые файлы сайта Коди: index.html, style.css, rasmlar/kodi.png, rasmlar/fon.jpg. Картинки — строка-заглушка (рисует GPage).
const GK_SITE = {
  'index.html': [
    '<!DOCTYPE html>',
    '<html>',
    '<head>',
    '  <title>Kodi</title>',
    '  <link rel="stylesheet" href="style.css">',
    '</head>',
    '<body>',
    '  <h1>Salom!</h1>',
    '  <p>Men Kodi. Bu robotlar haqida sayt.</p>',
    '  <img src="rasmlar/kodi.png" alt="Kodi">',
    '</body>',
    '</html>'
  ],
  'style.css': [
    'body { background: #FFF7F2; font-family: sans-serif; }',
    'h1 { color: #FA4F28; }'
  ],
  'rasmlar/kodi.png': ['@img:kodi'],
  'rasmlar/fon.jpg': ['@img:fon']
};
// Готовое состояние: дерево курса, терминал в «~». opt: { site, cwd, cfg, repo:true|'commits' }
// Папка проекта — на рабочем столе: ~/Desktop/sayt (12.12.2026, заказчик: «на рабочем столе» — как в показе VS Code).
// S.pp — путь к папке проекта; GK_PP — тот же путь для сайта Коди.
const GK_DESK = 'Desktop';
const GK_PP = [GK_DESK, 'sayt'];
const gkPP = (S, proj) => (S && S.pp) || [GK_DESK, proj || (S && S.proj) || 'sayt'];
function gkWorld(opt) {
  const o = opt || {};
  const fs = gkDir({
    Desktop: gkDir({ maktab: gkDir(), musiqa: gkDir() }), Documents: gkDir(), Downloads: gkDir(),
    loyihalar: gkDir({ portfolio: gkDir({ 'index.html': gkFile(['<!DOCTYPE html>', '<html>', '<body>', '  <h1>Portfolio</h1>', '</body>', '</html>']) }) })
  });
  const pp = [GK_DESK, o.proj || 'sayt'];
  const site = 'site' in o ? o.site : GK_SITE;
  if (site) Object.keys(site).forEach((p) => gkPut(fs, pp.concat(p.split('/')), gkFile(site[p])));
  const S = { proj: o.proj || 'sayt', pp, fs, cwd: o.cwd || [], cfg: Object.assign({ name: 'Kodi', email: 'kodi@example.com', def: 'main' }, o.cfg || {}), repos: {}, hub: o.hub || { user: GK_USER, repos: {} }, home: 'Kodi', seq: 0 };
  return S;
}
// Короткий хелпер: изменить файл в рабочей папке (правка «в редакторе»).
function gkEdit(S0, path, lines) {
  const S = gkCopy(S0);
  const p = gkResolve(S.cwd, path);
  gkPut(S.fs, p, gkFile(lines));
  return S;
}
// Файлы сайта, как их видит браузер (рабочая папка репозитория или сама папка).
function gkSiteFiles(S, at) { return gkFiles(gkNode(S.fs, at || gkPP(S))); }
// ── GitHub-сторона симулятора (Уроки 10–14): репозиторий, Pages, Pull Request ──
// Всё — чистые функции: берут S, отдают новое S.
function gkHubNew(S0, name) { const S = gkCopy(S0); S.hub.repos[name] = { commits: {}, br: {}, pages: null, prs: [] }; return S; }
const gkHubRepo = (S, name) => (S.hub && S.hub.repos[name]) || null;
const gkHubTip = (S, name, br) => { const h = gkHubRepo(S, name); return h ? h.br[br || 'main'] || null : null; };
const gkHubCount = (S, name, br) => { const h = gkHubRepo(S, name); const t = gkHubTip(S, name, br); return h && t ? Object.keys(gkAnc(h.commits, t)).length : 0; };
const gkHubFiles = (S, name, br) => { const h = gkHubRepo(S, name); const t = gkHubTip(S, name, br); return h && t ? gkCopy(h.commits[t].snap) : {}; };
const gkHubAt = (S, name, id) => { const h = gkHubRepo(S, name); return h && id && h.commits[id] ? gkCopy(h.commits[id].snap) : {}; };
// Pages: { br, dir: '/' | '/docs', state: 'building' | 'live', at } — сборка берёт commit ветки в момент Save или push
function gkPagesSet(S0, name, br, dir) {
  const S = gkCopy(S0); const h = S.hub.repos[name];
  h.pages = br ? { br, dir: dir || '/', state: 'building', at: (h.pages && h.pages.at) || null, next: h.br[br] || null } : null;
  return S;
}
function gkPagesTick(S0, name) { const S = gkCopy(S0); const h = S.hub.repos[name]; if (h && h.pages) h.pages = Object.assign({}, h.pages, { state: 'live', at: h.pages.next || h.pages.at }); return S; }
// Файлы, которые отдаёт Pages; null — 404 (нет index.html в выбранной папке, регистр букв важен — как на сервере)
function gkPagesFiles(S, name) {
  const h = gkHubRepo(S, name); if (!h || !h.pages || !h.pages.at) return null;
  const snap = h.commits[h.pages.at].snap; const pre = h.pages.dir === '/docs' ? 'docs/' : '';
  const out = {}; Object.keys(snap).forEach((p) => { if (p.indexOf(pre) === 0) out[p.slice(pre.length)] = snap[p]; });
  return out['index.html'] ? out : null;
}
// Pull Request: { n, title, body, head, base, state: 'open' | 'merged', comments: [{ who, text }], deleted }
function gkPrOpen(S0, name, pr) {
  const S = gkCopy(S0); const h = S.hub.repos[name];
  const n = (h.prs || []).length + 1; h.prs = (h.prs || []).concat([Object.assign({ n, state: 'open', comments: [], body: '' }, pr)]);
  return S;
}
const gkPr = (S, name, n) => { const h = gkHubRepo(S, name); return h ? (h.prs || []).find((p) => p.n === n) || null : null; };
function gkPrComment(S0, name, n, who, text) { const S = gkCopy(S0); const p = gkPr(S, name, n); if (p) p.comments = p.comments.concat([{ who, text }]); return S; }
// commit ветки head, которых нет в base (по порядку)
function gkPrCommits(S, name, n) {
  const h = gkHubRepo(S, name); const p = gkPr(S, name, n); if (!h || !p) return [];
  const H = h.br[p.head] || p.at; const B = h.br[p.base];
  if (!H) return [];
  const inB = B ? gkAnc(h.commits, B) : {};
  return Object.keys(gkAnc(h.commits, H)).filter((id) => !inB[id]).map((id) => h.commits[id]).sort((a, b) => a.n - b.n);
}
// разница файлов PR: [{ p, rows: [{ k, t }] }]
function gkPrDiff(S, name, n) {
  const h = gkHubRepo(S, name); const p = gkPr(S, name, n); if (!h || !p) return [];
  const H = h.br[p.head] || p.at; const B = h.br[p.base]; if (!H || !B) return [];
  const base = gkBase(h.commits, B, H); const a = base ? h.commits[base].snap : {}; const b = h.commits[H].snap;
  return Object.keys(Object.assign({}, a, b)).filter((f) => !gkSame(a[f], b[f])).sort().map((f) => ({ p: f, rows: gkDiffLines(a[f] || [], b[f] || []).filter((r) => r.k !== ' ') }));
}
function gkPrMerge(S0, name, n) {
  const S = gkCopy(S0); const h = S.hub.repos[name]; const p = (h.prs || []).find((x) => x.n === n);
  if (!p || p.state !== 'open') return S;
  const H = h.br[p.head]; const B = h.br[p.base];
  if (gkAnc(h.commits, H)[B]) h.br[p.base] = H; // fast-forward
  else {
    const base = gkBase(h.commits, B, H); const bs = base ? h.commits[base].snap : {}; const os = h.commits[B].snap; const ts = h.commits[H].snap;
    const snap = {}; Object.keys(Object.assign({}, bs, os, ts)).forEach((f) => { if (!(f in os) && !(f in ts)) return; snap[f] = gkMerge3(bs[f], os[f], ts[f], p.head).c; });
    const msg = 'Merge pull request #' + n + ' fr' + 'om ' + (S.hub.user || GK_USER) + '/' + p.head;
    const mx = Object.values(h.commits).reduce((m, c) => Math.max(m, c.n || 0), 0);
    const id = gkHash(msg + '|' + mx + '|' + B + '|' + H);
    h.commits[id] = { id, msg, par: [B, H], snap, n: mx + 1, au: S.hub.user || GK_USER };
    h.br[p.base] = id;
  }
  p.state = 'merged';
  if (h.pages && h.pages.br === p.base) h.pages = Object.assign({}, h.pages, { next: h.br[p.base], state: 'building' });
  return S;
}
function gkPrDeleteBranch(S0, name, n) { const S = gkCopy(S0); const h = S.hub.repos[name]; const p = (h.prs || []).find((x) => x.n === n); if (p) { delete h.br[p.head]; p.deleted = true; } return S; }
