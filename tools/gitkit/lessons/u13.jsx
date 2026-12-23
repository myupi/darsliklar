// УРОК 13 «Pull Request: ветка на GitHub и слияние» (lessons/git/07q1-pull-request.jsx). Решение — docs/resheniya-git/urok-13/03-reshenie.md.
// PR внутри одного репозитория (одноклассник — соавтор). Страница PR — симулятор gk-hub.jsx; слияние — gkPrMerge.
const META = {
  lessonId: 'git-07q1-pull-request',
  module: 'git-m5',
  lessonTitle: TX.meta
};
const P = (uz, ru, en) => L3(uz, ru, en);
const C = gkC(TX, {
  s1: { steps: TX.s1.say, eyebrow: P("So'rov", 'Запрос', 'Request'), ask: P("GitHub sahifasida sariq yozuv paydo bo'ldi", 'На GitHub появилась жёлтая полоса', 'A yellow bar appeared on GitHub') },
  s2: { eyebrow: P("So'rov ochish", 'Открыть запрос', 'Opening a request'), ask: P("So'rov qanday ochilishini kuzating", 'Смотри, как открывают запрос', 'Watch how a request is opened'), askDone: P("So'rov ochildi: Open", 'Запрос открыт: Open', 'The request is open') },
  s3: { eyebrow: P('Tekshirish', 'Проверка', 'Review'), ask: P("Tekshirish va birlashtirishni kuzating", 'Смотри, как проверяют и сливают', 'Watch the review and the merge'), askDone: P('Galereya uyda ham bor', 'Галерея и дома тоже', 'The gallery is home too') },
  s4: { eyebrow: P("Nima bo'ladi?", 'Что будет?', 'What happens?'), askDone: P("So'rov yo'li aniq", 'Путь запроса понятен', 'The request path is clear'),
    right: [P("To'g'ri! Merge bosilmaguncha sayt eski.", 'Верно! Пока не нажали Merge, сайт старый.', "Right! Until Merge, the site is old."), P("To'g'ri! So'rov o'zi yangilandi.", 'Верно! Запрос обновился сам.', 'Right! The request updated itself.'), P("To'g'ri! Uyga faqat pull olib keladi.", 'Верно! Домой приносит только pull.', 'Right! Only pull brings it home.')] },
  s5: { eyebrow: P('Yozamiz', 'Пишем', 'Typing'), askDone: P("O'zgarish uyda", 'Правка дома', 'The change is home'),
    hints: [P("Kerakli buyruq: switch, push yoki pull.", 'Нужная команда: switch, push или pull.', 'The command you need: switch, push or pull.'), P("Branch nomi: menyu.", 'Имя ветки — menyu.', 'The branch name is menyu.')],
    why: Object.assign({}, TX.s5.why, {
      noC: P("Yangi branch ochish uchun switch so'zidan keyin -c kerak.", 'Чтобы создать ветку, после switch нужен -c.', 'To create a branch, switch needs -c.'),
      cyr: P('Klaviatura ruschada qolibdi: lotin harflari bilan yozing.', 'Раскладка русская: пиши латиницей.', 'The keyboard is in Russian: type in Latin letters.'),
      glued: P("So'zlar o'rtasida bo'sh joy kerak.", 'Между словами нужен пробел.', 'Words need a space between them.'),
      typo: P("Git bu so'zni tanimadi: buyruqda harf xato. Git javobining oxirida to'g'ri so'zni taklif qiladi.", 'Git не узнал слово: в команде опечатка. В конце ответа Git предлагает правильное слово.', "Git didn't know the word: there's a typo in the command. At the end of its answer, Git suggests the right word.") }),
    right: [P("To'g'ri! Branch tayyor.", 'Верно! Ветка готова.', 'Right! The branch is ready.'), P("To'g'ri! Branch GitHub saytida.", 'Верно! Ветка на GitHub.', 'Right! The branch is on GitHub.'), P("Zo'r! Birlashtirilgan sayt uyda.", 'Здорово! Слитый сайт дома.', 'Great! The merged site is home.')] },
  s6: { eyebrow: P('Butun yo\'l', 'Весь путь', 'The whole path'), ask: P('Kartochkalarni bajarilish tartibida bosing', 'Нажми карточки в порядке выполнения', 'Tap the cards in the order they happen'), askDone: P("Yo'l to'g'ri", 'Путь верный', 'The path is right'),
    right: P("Zo'r! Terminal, GitHub va yana terminal.", 'Здорово! Терминал, GitHub и снова терминал.', 'Great! Terminal, GitHub, then terminal again.') },
  s7: { eyebrow: P('Tuzatamiz', 'Чиним', 'Fixing'), ask: P('Muammoli qatorni bosing', 'Нажми строку с проблемой', 'Tap the line with the problem'), askDone: P("Uchala so'rov joyida", 'Все три запроса в порядке', 'All three requests are fine'),
    why: Object.assign({}, TX.s7.why, { below: P("Bu qator hali ishlamadi. Muammo tepada.", 'Эта строка ещё не запускалась. Проблема выше.', "This line hasn't run yet. The problem is above.") }) },
  s8: { eyebrow: P("O'z so'rovingiz", 'Свой запрос', 'Your request'), ask: P("O'zgarishni so'rov orqali saytga qo'shing", 'Добавь правку на сайт через запрос', 'Add your change to the site through a request'), askDone: P("So'rov birlashtirildi", 'Запрос слит', 'The request is merged') },
  e1: { eyebrow: P('Xulosa', 'Итог', 'Summary'), eyebrowNext: TX.e1.eyebrow,
    roles: [P('branch va push', 'ветка и push', 'a branch and push'), P("Pull Request — so'rov", 'Pull Request — запрос', 'Pull Request: a request'), P("izoh → o'sha branchga commit", 'комментарий → commit в ту же ветку', 'a comment → a commit to the same branch'), P('Merge, keyin uyda pull', 'Merge, потом дома pull', 'Merge, then pull at home')] }
});
const URL0 = 'https://github.com/kodi/sayt.git';
const R_ = (S) => { const x = gkRepoOf(S, GK_PP); return x ? x.R : null; };
const GAL = gkBody('<section id="galereya"><img src="rasmlar/kodi.png"></section>');
const ALT = gkSub('index.html', '<img src="rasmlar/kodi.png"></section>', '<img src="rasmlar/kodi.png" alt="Kodi"></section>');
const MENU = gkBody('<nav>Bosh sahifa | Robotlar | Aloqa</nav>');
const PR_T = "Galereya bo'limi";
const PR_B = "Uchta rasm qo'shdim";
const KODI_C = P('Rasmlarga alt yozing', 'Добавь alt к картинкам', 'Add alt to the pictures');
const HOME = () => gkHist(gkHubNew(gkSiteHist([['menu', 'Add menu'], ['colour', 'Change colour']]), 'sayt'), ['git remote add origin ' + URL0, 'git push -u origin main']).S;
const GAL_PUSHED = () => gkHist(GAL(gkHist(HOME(), ['git switch -c galereya']).S), ['git add .', 'git commit -m "Add gallery"', 'git push -u origin galereya']).S;
const PR_OPEN = () => gkPrOpen(GAL_PUSHED(), 'sayt', { head: 'galereya', base: 'main', title: PR_T, body: PR_B });
const PR_FIXED = () => gkHist(ALT(gkPrComment(PR_OPEN(), 'sayt', 1, 'Kodi', KODI_C)), ['git add .', 'git commit -m "Add alt"', 'git push']).S;
const MERGED = () => gkPrMerge(PR_FIXED(), 'sayt', 1);
const W = (fn, h) => () => ({ S: fn(), hist: h || [] });
const hubTip = (S, b) => gkHubTip(S, 'sayt', b || 'main');
const locTip = (S, b) => { const R = R_(S); return R ? R.br[b || 'main'] : null; };
const hubR = (S) => { const h = gkHubRepo(S, 'sayt'); if (!h) return null; const order = Object.values(h.commits).sort((x, y) => x.n - y.n).map((c) => c.id); return { commits: h.commits, order, br: Object.assign({}, h.br), head: '-' }; };
const Graphs = ({ S }) => {
  const pick = usePick();
  return <><GGraph R={R_(S)} small title={pick(P('Kompyuter', 'Компьютер', 'Computer'))} /><GGraph R={hubR(S)} small title="GitHub" /></>;
};
const ShowH = ({ term, ctx, d }) => {
  const h = ghOf(ctx, d);
  return (
    <>
      {term.hist.length || term.typed ? <GTerm hist={term.hist} prompt={gkPrompt(term.S)} typed={term.typed} /> : null}
      <div className={'gk-col' + (term.hist.length || term.typed ? '' : ' gk-wide')}>
        {h.page === 'graph' ? <Graphs S={term.S} /> : <GHub S={term.S} name="sayt" page={h.page} v={h.v} pt={h.pt} press={h.press} />}
      </div>
    </>
  );
};
const Side = (term) => <div className="gk-col"><Graphs S={term.S} /></div>;
const TermG = ({ term, typed, f }) => <>{f ? <GkInTerm term={term} f={f} /> : <GTerm hist={term.hist} prompt={gkPrompt(term.S)} typed={term.typed !== null && term.typed !== undefined ? term.typed : typed} />}<div className="gk-col"><Graphs S={term.S} /></div></>;
function whyPr(line, res, r) {
  const t = String(line || '').trim();
  if (!t) return null;
  if (GK_CYR.test(t)) return 'cyr';
  if (/^git(switch|push|pull)/i.test(t) || /^git\s+(switch|push)-/.test(t)) return 'glued';
  if (r === 0 && /^git\s+switch\s+(?!-c)\S+/.test(t)) return 'noC';
  if (r === 1 && /^git\s+push\b.*\bmain\s*$/.test(t)) return 'pushMain';
  if (/^git\s+push(\s+-u)?\s+origin\s*$/.test(t)) return 'noBranchName';
  if (r === 2 && R_(res.S) && R_(res.S).head !== 'main') return 'notMain';
  if (res.r && res.r.near) return 'typo';
  return null;
}
// правка после комментария: ветка ушла дальше того места, где был открыт запрос (после слияния тоже видно)
const prFixed = (S) => { const p = gkPr(S, 'sayt', 1); return !!p && p.comments.length > 0 && !!p.h0 && hubTip(S, p.head) !== p.h0; };
// S8: страница GitHub для своего запроса (свой экран со своими страницами)
function PrDesk({ term }) {
  const S = term.S;
  const pr = gkPr(S, 'sayt', 1);
  const br = (() => { const h = gkHubRepo(S, 'sayt'); return h ? Object.keys(h.br).find((b) => b !== 'main') : null; })();
  const [page, setPage] = useState('repo');
  const [v, setV] = useState({});
  useEffect(() => { if (pr && page !== 'pr') { setPage('pr'); setV((o) => Object.assign({}, o, { pr: 1 })); } }, [!!pr]); // eslint-disable-line react-hooks/exhaustive-deps
  // Коди-проверяющий оставляет комментарий сразу после открытия запроса
  useEffect(() => {
    if (!pr || pr.comments.length) return undefined;
    const t = setTimeout(() => term.set(gkPrComment(term.get(), 'sayt', 1, 'Kodi', C.s8.kodi)), reduceMotion() ? 300 : 1400);
    return () => clearTimeout(t);
  }, [!!pr]); // eslint-disable-line react-hooks/exhaustive-deps
  const fixed = prFixed(S);
  const on = (id, val) => {
    if (id === 'compare' && br && !pr) { setPage('prnew'); setV({ head: br, title: '' }); return; }
    if (id === 'title') { setV((o) => Object.assign({}, o, { title: val })); return; }
    if (id === 'create-pr' && !pr && br) { const x = gkPrOpen(term.get(), 'sayt', { head: br, base: 'main', title: (v.title || '').trim() || br, body: '' }); const p1 = gkPr(x, 'sayt', 1); p1.h0 = hubTip(x, br); term.set(x); sfx('ok', true); return; }
    if (/^tab-(conv|commits|files)$/.test(id)) { setV((o) => Object.assign({}, o, { tab: id.slice(4) })); return; }
    if (id === 'merge' && pr && fixed) { setV((o) => Object.assign({}, o, { confirm: true })); return; }
    if (id === 'confirm' && pr && pr.state === 'open') { term.set(gkPrMerge(term.get(), 'sayt', 1)); setV((o) => Object.assign({}, o, { confirm: false })); sfx('ok', true); }
  };
  const pt = !br ? null : !pr ? (page === 'prnew' ? ((v.title || '').trim() ? 'create-pr' : 'title') : 'compare') : pr.state === 'open' ? (fixed ? (v.confirm ? 'confirm' : 'merge') : null) : null;
  return <GHub S={S} name="sayt" page={page} v={Object.assign({ banner: br && !pr ? br : null }, v)} on={on} pt={pt} />;
}
const CARDS8 = [
  { label: P('Menyu', 'Меню', 'Menu'), act: MENU },
  { label: P('Aloqa tugmasi', 'Кнопка контактов', 'Contact button'), act: gkBody('<button>Aloqa</button>') },
  { label: P('Footer', 'Подвал', 'Footer'), act: gkBody('<footer>Kodi, 2026</footer>') },
  { label: P("Bitta so'z", 'Одно слово', 'One word'), act: gkSub('index.html', '<h1>Salom!</h1>', '<h1>Assalomu alaykum!</h1>') }
];
const EV6 = {
  '# GitHub: Create pull request': (S) => (hubTip(S, 'galereya') ? gkPrOpen(S, 'sayt', { head: 'galereya', base: 'main', title: PR_T, body: PR_B }) : S),
  '# GitHub: Merge pull request': (S) => (gkPr(S, 'sayt', 1) ? gkPrMerge(S, 'sayt', 1) : S)
};

const SCREENS = gkScreens([
  { id: 's1', code: 'HOOK', kind: 'show', log: 'hook-pr', init: W(GAL_PUSHED), script: [{ say: 0, pose: 'point' }, { say: 1, pose: 'wonder' }],
    view: (term) => <div className="gk-col gk-wide"><GHub S={term.S} name="sayt" page="repo" v={{ banner: 'galereya' }} pt="compare" /></div> },
  { id: 's2', code: 'SHOW', kind: 'show', init: W(HOME),
    script: [{ say: 0 }, { cmd: 'git switch -c galereya' }, { act: (t) => t.set(GAL(t.get())), wait: 500 }, { cmd: 'git add .' }, { cmd: 'git commit -m "Add gallery"' }, { cmd: 'git push -u origin galereya' },
      ghSet({ page: 'repo', v: { banner: 'galereya' } }, 600), { say: 1, pose: 'point' }].concat(
      ghClick('compare', { page: 'prnew', v: { banner: null, head: 'galereya' } }), [{ say: 2, pose: 'explain' }], ghType('title', 'title', PR_T), [ghSet({ v: { body: PR_B } }, 500)],
      ghClick('create-pr', { page: 'pr', v: { pr: 1 }, S: (S) => gkPrOpen(S, 'sayt', { head: 'galereya', base: 'main', title: PR_T, body: PR_B }) }), [{ say: 3, pose: 'cheer' }]),
    view: (term, ctx) => <ShowH term={term} ctx={ctx} d={{ page: 'repo' }} /> },
  { id: 's3', code: 'SHOW', kind: 'show', init: W(PR_OPEN),
    script: ghClick('tab-files', { page: 'pr', v: { pr: 1, tab: 'files' } }).concat([{ say: 0 }, ghSet({ v: { tab: 'conv' }, S: (S) => gkPrComment(S, 'sayt', 1, 'Kodi', KODI_C) }, 700), { say: 1, pose: 'explain' },
      { act: (t) => t.set(ALT(t.get())), wait: 400 }, { cmd: 'git add .' }, { cmd: 'git commit -m "Add alt"' }, { cmd: 'git push' }, { say: 2, pose: 'cheer' }],
      ghClick('merge', { v: { confirm: true } }), ghClick('confirm', { v: { confirm: false }, S: (S) => gkPrMerge(S, 'sayt', 1) }),
      [{ say: 3, pose: 'rule' }, ghSet({ page: 'graph' }, 300), { cmd: 'git switch main' }, { cmd: 'git pull' }]),
    view: (term, ctx) => <ShowH term={term} ctx={ctx} d={{ page: 'pr', v: { pr: 1 } }} /> },
  { id: 's4', code: 'PREDICT', kind: 'predict', log: 'predict-pr',
    rounds: [
      { init: W(PR_OPEN), a: 1, q: P("So'rov ochildi, birlashtirilmadi. main branchida nima bor?", 'Запрос открыт, но не слит. Что на сайте (main)?', 'The request is open, not merged. What is on the site (main)?'),
        opts: [P('Galereya allaqachon bor', 'Галерея уже есть', 'The gallery is already there'), P('Eski sayt', 'Старый сайт', 'The old site'), P("Sayt bo'sh", 'Сайт пустой', 'The site is empty'), P('Qizil xabar', 'Красная ошибка', 'A red error')], },
      { init: () => ({ S: gkHist(ALT(gkPrComment(PR_OPEN(), 'sayt', 1, 'Kodi', KODI_C)), ['git add .', 'git commit -m "Add alt"']).S, hist: [] }), cmd: 'git push', a: 0,
        q: P("Izohdan keyin shu branchga commit va push. So'rov-chi?", 'После комментария — commit и push в ту же ветку. А запрос?', 'After the comment: commit and push to the same branch. And the request?'),
        opts: [P("O'zi yangilanadi", 'Обновится сам', 'It updates itself'), P("Yangi so'rov kerak", 'Нужен новый запрос', 'A new request is needed'), P("Commit yo'qoladi", 'commit пропадёт', 'The commit is lost'), P("So'rov yopiladi", 'Запрос закроется', 'The request closes')] },
      { init: () => ({ S: gkHist(MERGED(), ['git switch main']).S, hist: [] }), a: 2,
        q: P("GitHub saytida Merge bosildi. Uyda pull gacha nima?", 'На GitHub нажали Merge. Что дома до pull?', 'Merge was clicked on GitHub. What is home before pull?'),
        opts: [P('Yangi sayt', 'Новый сайт', 'The new site'), P("Branch uyda o'chdi", 'Ветка дома удалилась', 'The branch at home is gone'), P('Eski sayt', 'Старый сайт', 'The old site'), P('Konflikt', 'Конфликт', 'A conflict')],
        view: (term) => <div className="gk-col gk-wide"><Graphs S={term.S} /></div> }
    ],
    view: (term, ph, R) => (R.key === 'R1' ? <div className="gk-col gk-wide"><GHub S={term.S} name="sayt" page="pr" v={{ pr: 1 }} /></div>
      : <><GTerm hist={term.hist} prompt={gkPrompt(term.S)} typed={term.typed !== null ? term.typed : ph.typed} /><div className="gk-col"><GHub S={term.S} name="sayt" page="pr" v={{ pr: 1, tab: 'commits' }} /></div></>) },
  { id: 's5', code: 'LEVEL-1', kind: 'fill', log: 'pr-fill', view: (term, f) => <TermG term={term} f={f} />,
    rounds: [
      { init: W(HOME), sample: 'git switch -c menyu', goal: (res, l, S0, S) => R_(S).head === 'menyu', why: (l, res) => whyPr(l, res, 0) },
      { init: () => gkHist(MENU(gkHist(HOME(), ['git switch -c menyu']).S), ['git add .', 'git commit -m "Add menu"']), sample: 'git push -u origin menyu', goal: (res, l, S0, S) => !!hubTip(S, 'menyu'), why: (l, res) => whyPr(l, res, 1) },
      { init: () => { const x = gkHist(MENU(gkHist(HOME(), ['git switch -c menyu']).S), ['git add .', 'git commit -m "Add menu"', 'git push -u origin menyu']); const S = gkPrMerge(gkPrOpen(x.S, 'sayt', { head: 'menyu', base: 'main', title: 'Menyu' }), 'sayt', 1); return gkHist(S, ['git switch main']); },
        sample: 'git pull', goal: (res, l, S0, S) => locTip(S) === hubTip(S), why: (l, res) => whyPr(l, res, 2) }
    ] },
  { id: 's6', code: 'ORDER', kind: 'order', log: 'order-pr', init: () => gkHist(GAL(HOME()), ["# index.html o'zgardi", 'git add .']), ev: EV6,
    first: 'git switch -c galereya',
    cards: ['# GitHub: Merge pull request', 'git push -u origin galereya', 'git switch -c galereya', 'git pull', '# GitHub: Create pull request', 'git commit -m "Add gallery"'],
    goal: (S, lines) => lines.join('|') === ['git switch -c galereya', 'git commit -m "Add gallery"', 'git push -u origin galereya', '# GitHub: Create pull request', '# GitHub: Merge pull request', 'git pull'].join('|'),
    why: (lines) => { const iPu = lines.indexOf('git push -u origin galereya'), iCr = lines.indexOf('# GitHub: Create pull request'), iM = lines.indexOf('# GitHub: Merge pull request'), iPl = lines.indexOf('git pull');
      if (iCr < iPu) return 'prBeforePush'; if (iPl < iM) return 'pullBeforeMerge'; return null; },
    side: Side },
  { id: 's7', code: 'LEVEL-2', kind: 'fix', log: 'fix-pr', side: Side,
    rounds: [
      { init: () => gkHist(gkSub('style.css', '#2563EB', '#16A34A')(HOME()), ["# style.css o'zgardi", 'git add .']), lines: ['git switch -c rang', 'git commit -m "Change colour"', 'git push origin main'], bad: 2, sample: 'git push -u origin rang',
        fix: (res, l, S) => !!hubTip(S, 'rang'), why: () => 'R1' },
      { init: () => gkHist(ALT(gkPrComment(PR_OPEN(), 'sayt', 1, 'Kodi', KODI_C)), ['git add .']), lines: ['git commit -m "Add alt"', 'git push -u origin galereya-2'], bad: 1, sample: 'git push',
        fix: (res, l, S) => hubTip(S, 'galereya') === locTip(S, 'galereya'), why: () => 'R2' },
      { init: () => ({ S: MERGED(), hist: [] }), lines: ['git switch main', 'git push'], bad: 1, sample: 'git pull', fix: (res, l, S) => locTip(S) === hubTip(S), why: () => 'R3' }
    ] },
  { id: 's8', code: 'CHECK', kind: 'own', log: 'own-pr', sample: 'git push -u origin menyu', init: W(HOME),
    actions: CARDS8.map((c) => ({ label: c.label, act: c.act })),
    checks: [
      (S) => { const R = R_(S); return Object.keys(R.br).some((b) => b !== 'main'); },
      (S) => !!gkPr(S, 'sayt', 1),
      (S) => prFixed(S),
      (S) => { const p = gkPr(S, 'sayt', 1); return !!p && p.state === 'merged'; },
      (S) => { const p = gkPr(S, 'sayt', 1); return !!p && p.state === 'merged' && locTip(S) === hubTip(S); }
    ],
    why: (line, res) => {
      const t = String(line || '').trim();
      if (/^git\s+push\b.*\bmain\s*$/.test(t) && R_(res.S).head === 'main') return TX.s5.why.pushMain;
      if (res.r && res.r.noUp) return P("Birinchi marta branchni -u origin va nomi bilan yuboring.", 'В первый раз отправь ветку с -u origin и именем.', 'The first time, push the branch with -u origin and its name.');
      const k = whyPr(line, res, -1); return k ? (C.s5.why[k] || null) : null;
    },
    store: { key: 'git13', val: (S) => { const p = gkPr(S, 'sayt', 1); return { title: p ? p.title : '' }; } }, artifact: { type: 'git-pr' },
    view: (term, f) => <><GkInTerm term={term} f={f} /><div className="gk-col"><PrDesk term={term} /></div></> },
  { id: 'e1', code: 'ACHIEVEMENT', kind: 'final', view: () => { const S = gkHist(MERGED(), ['git switch main', 'git pull']).S; return <div className="gk-col gk-wide"><GHub S={S} name="sayt" page="pr" v={{ pr: 1 }} /></div>; } }
]);
