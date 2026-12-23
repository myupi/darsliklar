// УРОК 3 «Первый репозиторий: config, init, status» (lessons/git/02q1-pervyj-kommit.jsx). Решение — docs/resheniya-git/urok-03/03-reshenie.md.
// Терминал + дерево папок (у sayt после init — бледная .git) + «Tarix» (пустая до Урока 4) + карточка автора (config).
const META = {
  lessonId: 'git-02q1-pervyj-kommit',
  module: 'git-m1',
  lessonTitle: TX.meta
};
const P = (uz, ru, en) => L3(uz, ru, en);
const Q = (s) => L3(s, s, s);
const C = gkC(TX, {
  s1: { eyebrow: P('git init', 'git init', 'git init'), ask: P("Kodi git init yozdi. Nima bo'ldi?", 'Коди написал git init. Что случилось?', 'Kodi typed git init. What happened?') },
  s2: { eyebrow: P('git config', 'git config', 'git config'), ask: P('Git sizni qanday eslab qolishini kuzating', 'Смотри, как Git запоминает тебя', 'Watch how Git remembers you'),
    askDone: P('Git muallifni bilsa, commit qilishga ruxsat beradi', 'Зная автора, Git разрешит commit', 'Knowing the author, Git allows commits') },
  s3: { eyebrow: P('Tanishamiz', 'Знакомимся', 'Getting acquainted'), askDone: P('Git sizni eslab qoldi', 'Git тебя запомнил', 'Git remembers you') },
  s4: { eyebrow: P('git init', 'git init', 'git init'), ask: P('git init ishini kuzating', 'Смотри, что делает git init', 'Watch what git init does'),
    askDone: P('sayt endi repozitoriy: ichida .git bor', 'sayt теперь репозиторий: внутри .git', 'sayt is now a repository: .git is inside') },
  s5: { eyebrow: P("Nima bo'ladi?", 'Что будет?', 'What happens?'), askDone: P("Git javoblarini to'g'ri topdingiz", 'Ответы Git угаданы верно', 'You guessed Git right') },
  s6: { eyebrow: P('Gitni ulaymiz', 'Подключаем Git', 'Connecting Git'), askDone: P('Git sayt papkasini kuzatyapti', 'Git следит за папкой sayt', 'Git is watching the sayt folder'),
    right: [P("Zo'r! sayt endi repozitoriy.", 'Здорово! sayt теперь репозиторий.', 'Great! sayt is a repository now.'), P('Barakalla! Git javobini oldingiz.', 'Молодец! Ответ Git получен.', 'Well done! You got Git’s answer.')] },
  s7: { eyebrow: P("status'ni o'qiymiz", 'Читаем status', 'Reading status'), ask: P('git status javobini qatorma-qator kuzating', 'Смотри ответ git status строка за строкой', 'Watch the git status answer line by line'),
    askDone: P("Qizil fayllar hali saqlanmagan", 'Красные файлы ещё не сохранены', 'Red files are not saved yet') },
  s8: { eyebrow: P('Tuzatamiz', 'Чиним', 'Fixing'), ask: P('Muammoli qatorni bosing', 'Нажми строку с проблемой', 'Tap the line with the problem'),
    askDone: P('Hamma buyruq ishladi', 'Все команды сработали', 'Every command worked') },
  e1: { eyebrow: P('Xulosa', 'Итог', 'Summary'), eyebrowNext: TX.e1.eyebrow,
    roles: [P('config — ism va pochta', 'config — имя и почта', 'config: name and email'), P('init — repozitoriy yaratadi', 'init — создаёт репозиторий', 'init: creates a repository'),
      P(".git — tarix shu yerda", '.git — здесь история', '.git: the history lives here'), P("status — Git nima ko'ryapti", 'status — что видит Git', 'status: what Git sees')] }
});
const AU = { name: P('Ism', 'Имя', 'Name'), email: P('Pochta', 'Почта', 'Email'), def: P('Branch', 'Ветка', 'Branch'), none: P("hali yo'q", 'пока нет', 'not yet') };
// Карточка автора: что Git запомнил после git config.
function GAuthor({ S, fresh }) {
  const pick = usePick();
  const c = S.cfg || {};
  const row = (k) => [<dt key={k + 't'}>{pick(AU[k])}</dt>, <dd key={k} className={c[k] ? (fresh === k ? 'is-new' : '') : 'is-empty'}>{c[k] || pick(AU.none)}</dd>];
  return (
    <div className="gk-panel">
      <div className="gk-panel-h"><i className="gk-tree-ico" aria-hidden="true" style={{ background: '#FA4F28', borderRadius: '50%', width: 12, height: 12 }} />{pick(UI.author)}</div>
      <dl className="gk-card-a">{row('name')}{row('email')}{row('def')}</dl>
    </div>
  );
}
const NOCFG = { name: null, email: null, def: null };
const sayt = (S) => gkRepoOf(S, GK_PP);
const Tarix = ({ S }) => { const x = sayt(S); return <GGraph R={x ? x.R : null} small />; };
const TreeS = ({ S }) => <GTree S={S} showGit />;
// терминал слева; справа дерево и «Tarix»
const TTH = ({ term, f, typed, hlRe }) => (
  <>
    {f ? <GkInTerm term={term} f={f} /> : <GTerm hist={term.hist} prompt={gkPrompt(term.S)} typed={term.typed !== null ? term.typed : typed} hlRe={hlRe} />}
    <div className="gk-col"><TreeS S={term.S} /><Tarix S={term.S} /></div>
  </>
);
const W = (o) => () => gkWorld(Object.assign({ cwd: GK_PP }, o || {}));
const WH = (o, lines) => () => gkHist(gkWorld(Object.assign({ cwd: GK_PP }, o || {})), lines);
const DESK = ['Desktop'];
const isGit = (res, sub) => !res.code && res.argv && res.argv[0] === 'git' && res.argv[1] === sub;
const baseWhy = (line, res) => {
  const t = String(line || '').trim();
  if (!t) return 'empty';
  if (GK_CYR.test(t.replace(/"[^"]*"/g, ''))) return 'cyr';
  if (/^git\S/i.test(t) && !/^git$/i.test(t)) return 'glued';
  if (/^git\b/.test(t) === false && /^git\b/i.test(t)) return 'case';
  return null;
};
// S3: имя, почта, ветка
const cfgVal = (line) => { const m = /^\s*git\s+config\s+(?:--global\s+)?\S+\s+(.*)$/i.exec(line || ''); return m ? m[1].trim() : ''; };
function whyCfg(round, line, res) {
  const t = String(line || '').trim();
  if (!t) return 'empty';
  if (GK_CYR.test(t.replace(/"[^"]*"/g, ''))) return 'cyr';
  if (/^git[^\s]/i.test(t) || /^git\s+config\S/i.test(t)) return 'glued';
  if (/^git\b/i.test(t) && !/^git\b/.test(t)) return GK_WHY.case;
  if (res.r && res.r.near) return 'gitTypo';
  if (!/^git\s+config\b/.test(t)) return null;
  const v = cfgVal(t);
  if (/^""$/.test(v) || (res.r && res.r.set && !v.replace(/"/g, '').trim())) return 'empty';
  if (round === 1 && res.r && res.r.tooMany) return 'noQuotes2';
  if (round === 2 && !/@/.test(v)) return 'noAt';
  if (round === 2 && (/\s/.test(v.replace(/^"|"$/g, '')) || (res.r && res.r.tooMany))) return 'spaces';
  if (round === 3 && /^master$/i.test(v.replace(/"/g, ''))) return 'master';
  if (round === 3 && /^main$/i.test(v.replace(/"/g, '')) && v.replace(/"/g, '') !== 'main') return 'case';
  return null;
}
// S6: подключить Git, узнать status
function whyInit(line, res) {
  const b = baseWhy(line, res);
  if (b) return b;
  if (res.r && res.r.near) return 'typo';
  return null;
}
const homeInit = (line, S) => (/^\s*git\s+init\s*$/.test(line) && S.cwd.join('/') !== GK_PP.join('/') && !gkRepoOf(S) ? 'wrongPlace' : null);
const freshCfg = (S) => (S.cfg.def ? 'def' : S.cfg.email ? 'email' : S.cfg.name ? 'name' : null);

const SCREENS = gkScreens([
  { id: 's1', code: 'HOOK', kind: 'show', init: W(), sceneCls: 'gk-hook',
    script: [{ cmd: 'git init' }, { say: 0, pose: 'cheer' }, { say: 1, pose: 'wonder' }],
    view: (term) => <TTH term={term} /> },
  { id: 's2', code: 'SHOW', kind: 'show', init: () => gkWorld({ cwd: [], cfg: NOCFG }),
    script: [{ say: 0 }, { cmd: 'git config --global user.name "Kodi"' }, { cmd: 'git config --global user.email kodi@example.com' }, { say: 1, pose: 'point' },
      { cmd: 'git config --global init.defaultBranch main' }, { say: 2, pose: 'point' }, { say: 3, pose: 'rule' }],
    view: (term) => <><GTerm hist={term.hist} prompt={gkPrompt(term.S)} typed={term.typed} /><GAuthor S={term.S} fresh={freshCfg(term.S)} /></> },
  { id: 's3', code: 'LEVEL-1', kind: 'fill', log: 'config-fill',
    view: (term, f) => <><GkInTerm term={term} f={f} /><GAuthor S={term.S} fresh={freshCfg(term.S)} /></>,
    rounds: [
      { init: () => gkWorld({ cwd: [], cfg: NOCFG }), pre: 'git config --global user.name ""', back: 1, sample: 'git config --global user.name "Ali Valiyev"', undoMiss: true,
        goal: (res, l, S0, S) => res.r && res.r.set === 'name' && !!String(S.cfg.name || '').trim(), why: (l, res) => whyCfg(1, l, res) },
      { keep: true, pre: 'git config --global user.email ""', back: 1, sample: 'git config --global user.email ali@example.com', undoMiss: true,
        goal: (res, l, S0, S) => res.r && res.r.set === 'email' && /^[^\s@]+@[^\s@]+$/.test(S.cfg.email || ''), why: (l, res) => whyCfg(2, l, res) },
      { keep: true, pre: 'git config --global init.defaultBranch ', sample: 'git config --global init.defaultBranch main', undoMiss: true,
        goal: (res, l, S0, S) => res.r && res.r.set === 'def' && S.cfg.def === 'main', why: (l, res) => whyCfg(3, l, res) }
    ] },
  { id: 's4', code: 'SHOW', kind: 'show', init: () => gkWorld({ cwd: DESK }),
    script: [{ cmd: 'cd sayt' }, { cmd: 'git init' }, { say: 0 }, { cmd: 'ls' }, { cmd: 'ls -a' }, { say: 1, pose: 'point' }, { say: 2, pose: 'rule' }, { say: 3, pose: 'point' }],
    view: (term) => <TTH term={term} /> },
  { id: 's5', code: 'PREDICT', kind: 'predict', log: 'predict-init', view: (term, ph) => <><GTerm hist={term.hist} prompt={gkPrompt(term.S)} typed={term.typed !== null ? term.typed : ph.typed} /><Tarix S={term.S} /></>,
    rounds: [
      { init: W(), cmd: 'git init', a: 0, q: P("git init'dan keyin Tarix chizig'ida nima bo'ladi?", 'Что будет на полосе «История» после git init?', 'What will the History line show after git init?'),
        opts: [P("Bo'sh: commit hali yo'q", 'Пусто: commit ещё нет', 'Empty: no commits yet'), P('Bitta doiracha', 'Один кружок', 'One circle'), P('Har bir faylga bittadan doiracha', 'По кружку на каждый файл', 'One circle for each file'), P('Qizil xabar', 'Красная ошибка', 'A red error')],
        twin: { init: WH({}, ['git init']), cmd: 'git init', a: 2, q: P("init ikkinchi marta yozilsa-chi?", 'А если написать init второй раз?', 'And if init is typed a second time?'),
          opts: [P("Tarix o'chadi", 'История сотрётся', 'The history is erased'), P('Qizil xabar', 'Красная ошибка', 'A red error'), P('Reinitialized: tarix joyida qoladi', 'Reinitialized: история остаётся', 'Reinitialized: the history stays'), P("Ikkinchi .git paydo bo'ladi", 'Появится вторая .git', 'A second .git appears')] } },
      { init: WH({}, ['git init']), cmd: 'git status', a: 1, q: P("git status nima deydi?", 'Что скажет git status?', 'What will git status say?'),
        opts: [P("nothing to commit — hammasi saqlangan", 'nothing to commit — всё сохранено', 'nothing to commit: all saved'), P("Untracked files — fayllar qizil", 'Untracked files — файлы красные', 'Untracked files: the files are red'),
          P("Fayllar yashil", 'Файлы зелёные', 'The files are green'), P('not a git repository', 'not a git repository', 'not a git repository')] },
      { init: () => gkWorld({ cwd: [] }), a: 0, q: P("Uy papkasida git init yozilsa-chi?", 'А если написать git init в домашней папке?', 'What if git init is typed in the home folder?'),
        opts: [P('Git butun uy papkasini kuzata boshlaydi', 'Git начнёт следить за всей домашней папкой', 'Git starts watching the whole home folder'), P('Faqat sayt papkasini kuzatadi', 'Будет следить только за sayt', 'It watches only the sayt folder'),
          P("Hech narsa bo'lmaydi", 'Ничего не будет', 'Nothing happens'), P('Qizil xabar chiqadi', 'Появится красная ошибка', 'A red error appears')],
        view: (term) => <><GTerm hist={term.hist} prompt={gkPrompt(term.S)} typed="git init" /><TreeS S={term.S} /></> }
    ] },
  { id: 's6', code: 'LEVEL-2', kind: 'fill', log: 'init-status-fill', view: (term, f) => <TTH term={term} f={f} />,
    rounds: [
      { init: () => gkWorld({ cwd: DESK }), sample: (S) => (S.cwd.join('/') === GK_PP.join('/') ? 'git init' : 'cd sayt'), guard: homeInit, undoMiss: true,
        goal: (res, l, S0, S) => !!sayt(S) && isGit(res, 'init'),
        wait: (res, l, S0, S) => (!res.code && res.cmd === 'cd' && S.cwd.join('/') === GK_PP.join('/') && !sayt(S) ? true : null),
        why: whyInit },
      { keep: true, sample: 'git status', undoMiss: true, goal: (res) => isGit(res, 'status') && !!sayt(res.S), why: whyInit }
    ] },
  { id: 's7', code: 'SHOW', kind: 'show', init: WH({}, ['git init', 'git status']),
    script: [{ act: (t, x) => { x.hl = /^On branch/; }, wait: 200 }, { say: 0, pose: 'point' }, { act: (t, x) => { x.hl = /^No commits yet/; }, wait: 200 }, { say: 1, pose: 'point' },
      { act: (t, x) => { x.hl = /^\t|^Untracked/; }, wait: 200 }, { say: 2, pose: 'explain' }, { act: (t, x) => { x.hl = /git add/; }, wait: 200 }, { say: 3, pose: 'rule' }],
    view: (term, x) => <TTH term={term} hlRe={x.hl} /> },
  { id: 's8', code: 'LEVEL-2', kind: 'fix', log: 'fix-init', side: (term) => <div className="gk-col gk-ph-low"><TreeS S={term.S} /></div>,
    rounds: [
      { init: W(), lines: ['git int'], bad: 0, sample: 'git init', fix: (res, l, S) => isGit(res, 'init') && !!sayt(S) },
      { init: WH({}, ['git init']).bind(null), lines: ['git stauts'], bad: 0, sample: 'git status', fix: (res) => isGit(res, 'status') },
      { init: () => { const x = gkHist(gkWorld({ cwd: GK_PP }), ['git init', 'cd ..']); return { S: x.S, hist: [] }; }, lines: ['cd maktab', 'git status'], bad: 0, sample: 'cd sayt',
        fix: (res, l, S) => !res.code && S.cwd.join('/') === GK_PP.join('/') }
    ] },
  { id: 'e1', code: 'ACHIEVEMENT', kind: 'final', view: () => { const x = gkHist(gkWorld({ cwd: GK_PP }), ['git init', 'git status']); return <TTH term={{ hist: x.hist, S: x.S, typed: null }} />; } }
]);
