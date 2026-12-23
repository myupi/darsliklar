// УРОК 8 «Сливаем ветки: merge» (lessons/git/04q2-vetki.jsx). Решение — docs/resheniya-git/urok-08/03-reshenie.md.
// Граф Урока 7: fast-forward — ярлык main едет к кружку dizayn; commit слияния — кружок с двумя стрелками; branch -d — ярлык тает.
const META = {
  lessonId: 'git-04q2-vetki',
  module: 'git-m2',
  lessonTitle: TX.meta
};
const P = (uz, ru, en) => L3(uz, ru, en);
const C = gkC(TX, {
  h2: { eyebrow: P('merge', 'merge', 'merge'), ask: P("Nima bo'ladi? Tanlang", 'Что будет? Выбери', 'What will happen? Choose') },
  s1: { eyebrow: P('Birlashtirish', 'Слияние', 'Merging'), ask: P('merge ishini kuzating', 'Смотри, как работает merge', 'Watch merge at work'),
    askDone: P('main oldinga surildi, sayt qora', 'main сдвинулся вперёд, сайт тёмный', 'main moved forward, the site is dark') },
  s2: { eyebrow: P('Ikki strelka', 'Две стрелки', 'Two arrows'), ask: P('Birlashtirish commitini kuzating', 'Смотри на commit слияния', 'Watch the merge commit'),
    askDone: P("Ikkala branchning o'zgarishi birga", 'Изменения обеих веток вместе', 'Changes from both branches together') },
  s3: { eyebrow: P("Nima bo'ladi?", 'Что будет?', 'What happens?'), askDone: P("merge'ni to'g'ri tushundingiz", 'merge понят верно', 'You understood merge'),
    right: [P("To'g'ri!", 'Верно!', 'Right!'), P('Barakalla!', 'Молодец!', 'Well done!'), P("Zo'r!", 'Здорово!', 'Great!')] },
  s4: { eyebrow: P('Birlashtiramiz', 'Сливаем', 'Merging'), askDone: P('Dizayn asosiy saytda, branch tozalandi', 'Дизайн на рабочем сайте, ветка убрана', 'The design is on the main site, the branch is gone'),
    hints: [P("Qaysi branch qabul qiladi? Oldin unga o'ting.", 'Какая ветка принимает? Сначала перейди на неё.', 'Which branch receives? Go to it first.'), P('git switch main, git merge dizayn, git branch -d dizayn.', 'git switch main, git merge dizayn, git branch -d dizayn.', 'git switch main, git merge dizayn, git branch -d dizayn.')],
    right: [P("To'g'ri! Siz main ustidasiz.", 'Верно! Ты на main.', "Right! You're on main."), P("Zo'r! main dizaynni oldi: sayt qora.", 'Здорово! main получил дизайн: сайт тёмный.', 'Great! main got the design: the site is dark.'), P('Barakalla! Ortiqcha branch tozalandi.', 'Молодец! Лишняя ветка убрана.', 'Well done! The extra branch is gone.')] },
  s5: { eyebrow: P('Tartib', 'Порядок', 'Order'), ask: P('Qatorlarni bajarilish tartibida bosing', 'Нажми строки в порядке выполнения', 'Tap the lines in the order they run'),
    askDone: P("Katta sarlavha main'da", 'Большой заголовок на main', 'The big title is on main'),
    right: P("Zo'r! Katta sarlavha asosiy saytda, branch tozalandi.", 'Здорово! Большой заголовок на рабочем сайте, ветка убрана.', 'Great! The big title is on the main site, the branch is gone.') },
  s6: { eyebrow: P('Tuzatamiz', 'Чиним', 'Fixing'), ask: P('Muammoli qatorni bosing', 'Нажми строку с проблемой', 'Tap the line with the problem'), askDone: P('Hamma qator ishladi', 'Все строки сработали', 'Every line worked'),
    why: { below: P("Bu qator to'g'ri. Muammo tepada.", 'Эта строка верная. Проблема выше.', 'This line is fine. The problem is above.') } },
  s7: { eyebrow: P('Birlashtirish', 'Своё слияние', 'Your merge'), ask: P("katta-tugma branchini main'ga olib keling va o'chiring", 'Влей ветку katta-tugma в main и удали её', 'Merge the katta-tugma branch into main and delete it'),
    askDone: P('Tajriba asosiy saytda', 'Эксперимент на рабочем сайте', 'The experiment is on the main site') },
  s8: { eyebrow: P("To'g'rimi?", 'Верно?', 'True?'), ask: P("Gap to'g'rimi yoki yo'q?", 'Утверждение верно или нет?', 'Is the statement true or not?'), askDone: P('Hammasi topildi', 'Всё угадано', 'All answered'),
    why: [P("To'g'ri: merge boshqa branchni hozirgisiga olib keladi.", 'Верно: merge приносит другую ветку в текущую.', 'True: merge brings another branch into the current one.'),
      P("Unday emas: branch o'zi o'chmaydi, uni minus d bilan o'chiramiz.", 'Нет: ветка сама не удаляется, её удаляют с минус d.', "No: the branch isn't deleted by itself, we delete it with minus d."),
      P("To'g'ri: Git ishingizni himoya qiladi.", 'Верно: Git бережёт твою работу.', 'True: Git protects your work.'),
      P("To'g'ri: hammasi allaqachon shu yerda.", 'Верно: всё уже здесь.', 'True: everything is already here.')] },
  e2: { eyebrow: P('Xulosa', 'Итог', 'Summary'), eyebrowNext: TX.e2.eyebrow,
    roles: [P('switch main → merge', 'switch main → merge', 'switch main → merge'), P('merge — olib keladi', 'merge — приносит', 'merge: brings it in'),
      P("ikki strelkali doiracha — birlashtirish", 'кружок с двумя стрелками — слияние', 'a circle with two arrows: a merge'), P('branch -d — tozalash', 'branch -d — уборка', 'branch -d: cleaning up')] }
});
const DARK = gkSub('style.css', 'background: #FFF7F2;', 'background: #1F2433; color: #F8FAFC;');
const FOOT = gkBody('<footer>Kodi · 2026</footer>');
const BIGT = gkSub('index.html', '<h1>Salom!</h1>', '<h1 style="font-size: 48px">Salom!</h1>');
const BTN = gkBody('<button>Robotlar bilan tanishish</button>');
const B0 = () => gkSiteHist([]);
const onBr = (S, br, fn, msg) => gkHist(fn(gkHist(S, ['git switch -c ' + br]).S), ['git add .', 'git commit -m "' + msg + '"']).S;
const BD = () => onBr(B0(), 'dizayn', DARK, 'Dark theme');
const BDm = () => gkHist(BD(), ['git switch main']).S;
const BF = () => gkHist(FOOT(BDm()), ['git add .', 'git commit -m "Add footer"']).S;
const rp = (S) => gkSiteRp(S);
const R_ = (S) => rp(S).R;
const head = (S) => R_(S).head;
const tip = (S, b) => R_(S).br[b];
const has = (S, b) => R_(S).br[b] !== undefined;
const anc = (S, a, b) => !!(tip(S, a) && gkAnc(R_(S).commits, tip(S, a))[b]);
const G = ({ term, f, typed }) => (
  <>
    {f ? <GkInTerm term={term} f={f} /> : <GTerm hist={term.hist} prompt={gkPrompt(term.S)} typed={term.typed !== null ? term.typed : typed} />}
    <div className="gk-col"><GGraph R={R_(term.S)} small /><GPage files={gkSiteFiles(term.S)} cls="gk-ph-low" /></div>
  </>
);
const W = (fn, msg) => () => ({ S: fn(), hist: msg ? [{ k: 'out', t: msg, c: 'd' }] : [] });
// удаление силой не выполняем: ветка с работой пропала бы, и задание стало бы невыполнимым (23.12.2026)
const bigD = (line) => (/^\s*git\s+branch\s+(-D|--delete\s+--force|-d\s+-f)\b/.test(line || '') ? P("Katta D ishni majburan o'chirib yuboradi, shuning uchun buyruqni bajarmadim. Kichik minus d yozing.", 'Большая D удаляет ветку вместе с работой, поэтому команда не выполнена. Пиши маленькую минус d.', 'Capital D deletes the branch together with the work, so the command was not run. Use small minus d.') : null);
function whyMerge(line, res, S0) {
  const t = String(line || '').trim();
  if (!t) return null;
  if (GK_CYR.test(t)) return P('Klaviatura ruschada qolibdi: lotin harflari bilan yozing.', 'Раскладка русская: пиши латиницей.', 'The keyboard is in Russian: type in Latin letters.');
  if (/^git\S/i.test(t) || /^git\s+(merge|branch|switch)\S/i.test(t)) return P("So'zlar o'rtasida bo'sh joy kerak.", 'Между словами нужен пробел.', 'Words need a space between them.');
  if (/^git\s+branch\s+d\s/i.test(t)) return 'noDash';
  if (bigD(t)) return bigD(t);
  if (res.r && res.r.current) return 'deleteCurrent';
  if (res.r && res.r.upToDate && head(S0) !== 'main') return 'mergeHere';
  if (res.r && res.r.upToDate && /\bmain\b/.test(t)) return 'mergeMain';
  if (res.r && res.r.noBranch) return 'notMergeable';
  if (res.r && res.r.notMerged) return P('Bu branch hali birlashtirilmagan. Oldin merge qiling.', 'Эта ветка ещё не слита. Сначала merge.', "This branch isn't merged yet. Merge first.");
  if (res.r && res.r.near) return P("Git bu so'zni tanimadi. Uning javobini o'qing.", 'Git не узнал слово. Прочитай его ответ.', "Git didn't know the word. Read its answer.");
  return null;
}
const isGit = (res, sub) => !res.code && res.argv && res.argv[0] === 'git' && res.argv[1] === sub;
const KT = () => onBr(B0(), 'katta-sarlavha', BIGT, 'Big title');
// 16.12.2026 (повторная проверка): начинаем на самой ветке katta-tugma — первое условие «main ustidasiz» не горит до действия.
const KB = () => onBr(B0(), 'katta-tugma', BTN, 'Big button');
let KB_TIP = null;

const SCREENS = gkScreens([
  { id: 'h2', code: 'HOOK', kind: 'guess', init: W(BD), cmd: 'git merge dizayn', a: 1, view: (term, ph) => <G term={term} typed={ph.typed} /> },
  { id: 's1', code: 'SHOW', kind: 'show', init: W(BD),
    script: [{ cmd: 'git switch main' }, { say: 0 }, { cmd: 'git merge dizayn' }, { say: 1, pose: 'cheer' }, { cmd: 'git log --oneline' }, { say: 2, pose: 'point' }],
    view: (term) => <G term={term} /> },
  { id: 's2', code: 'SHOW', kind: 'show', init: W(BF, '# main: Add footer'),
    script: [{ say: 0, pose: 'think' }, { cmd: 'git merge dizayn' }, { say: 1, pose: 'explain' }, { cmd: 'git merge dizayn -m "Merge dizayn"' }, { say: 2, pose: 'cheer' }],
    view: (term) => <G term={term} /> },
  { id: 's3', code: 'PREDICT', kind: 'predict', log: 'predict-merge', view: (term, ph) => <G term={term} typed={ph.typed} />,
    rounds: [
      { init: W(BD), cmd: 'git merge dizayn', a: 2, q: P('Biz dizayn ustidamiz. git merge dizayn nima qiladi?', 'Мы на dizayn. Что сделает git merge dizayn?', "We're on dizayn. What will git merge dizayn do?"),
        opts: [P('main qora bo\'ladi', 'main станет тёмным', 'main turns dark'), P('Qizil xabar', 'Красная ошибка', 'A red error'), P('Already up to date', 'Already up to date', 'Already up to date'), P("Branch o'chadi", 'Ветка удалится', 'The branch is deleted')] },
      { init: () => gkHist(BDm(), ['git merge dizayn']), cmd: 'git branch', a: 0, q: P("merge'dan keyin git branch nimani ko'rsatadi?", 'Что покажет git branch после merge?', 'What will git branch show after merge?'),
        opts: [P('Ikkala branch ham bor', 'Обе ветки на месте', 'Both branches are there'), P('Faqat main', 'Только main', 'Only main'), P('Faqat dizayn', 'Только dizayn', 'Only dizayn'), P('Hech biri', 'Ни одной', 'Neither')] },
      { init: W(() => gkHist(onBr(B0(), 'tajriba', BTN, 'Try button'), ['git switch main']).S, "# tajriba hali birlashtirilmagan"), cmd: 'git branch -d tajriba', a: 1,
        q: P("tajriba birlashtirilmagan. git branch -d tajriba-chi?", 'tajriba ещё не слита. А git branch -d tajriba?', "tajriba isn't merged. And git branch -d tajriba?"),
        opts: [P("O'chiradi", 'Удалит', 'Deletes it'), P("Git ruxsat bermaydi", 'Git не даст', "Git won't allow it"), P('Birlashtiradi', 'Сольёт', 'Merges it'), P('Hech narsa', 'Ничего', 'Nothing')] }
    ] },
  { id: 's4', code: 'LEVEL-1', kind: 'fill', log: 'merge-fill', view: (term, f) => <G term={term} f={f} />,
    rounds: [
      { init: W(BD), sample: 'git switch main', goal: (res, l, S0, S) => head(S) === 'main', guard: bigD, why: whyMerge },
      { keep: true, sample: 'git merge dizayn', goal: (res, l, S0, S) => isGit(res, 'merge') && anc(S, 'main', tip(S, 'dizayn')), guard: bigD, why: whyMerge },
      { keep: true, sample: 'git branch -d dizayn', goal: (res, l, S0, S) => !has(S, 'dizayn') && head(S) === 'main', guard: bigD, why: whyMerge }
    ] },
  { id: 's5', code: 'ORDER', kind: 'order', log: 'order-merge', init: W(KT),
    cards: ['git branch -d katta-sarlavha', 'git log --oneline', 'git merge katta-sarlavha', 'git switch main'],
    // log можно посмотреть в любой момент (23.12.2026)
    first: 'git switch main',
    goal: (S) => { const R = R_(S); return R.head === 'main' && !has(S, 'katta-sarlavha') && R.commits[R.br.main].msg === 'Big title'; },
    why: (lines) => { const iS = lines.indexOf('git switch main'), iM = lines.findIndex((l) => /merge/.test(l)), iD = lines.findIndex((l) => /-d/.test(l));
      if (iM < iS) return 'mergeBeforeSwitch'; if (iD < iM) return 'deleteFirst'; return null; },
    side: (term) => <div className="gk-col"><GGraph R={R_(term.S)} small /></div> },
  { id: 's6', code: 'LEVEL-2', kind: 'fix', log: 'fix-merge', side: (term) => <div className="gk-col gk-ph-low"><GGraph R={R_(term.S)} small /></div>,
    rounds: [
      { init: W(BD), lines: ['git switch dizayn', 'git merge dizayn'], bad: 0, sample: 'git switch main', fix: (res, l, S) => head(S) === 'main' && anc(S, 'main', tip(S, 'dizayn')) },
      { init: W(BDm), lines: ['git merge dizyan', 'git log --oneline'], bad: 0, sample: 'git merge dizayn', fix: (res, l, S) => anc(S, 'main', tip(S, 'dizayn')) },
      { init: () => ({ S: gkHist(BDm(), ['git merge dizayn']).S, hist: [] }), lines: ['git branch -d main', 'git branch'], bad: 0, sample: 'git branch -d dizayn', fix: (res, l, S) => !has(S, 'dizayn') }
    ] },
  { id: 's7', code: 'CHECK', kind: 'own', log: 'own-merge', init: () => { const S = KB(); KB_TIP = tip(S, 'katta-tugma'); return { S: S, hist: [{ k: 'out', t: '# katta-tugma: Big button', c: 'd' }] }; }, sample: 'git merge katta-tugma',
    guard: bigD,
    checks: [
      (S) => head(S) === 'main',
      (S) => !!KB_TIP && anc(S, 'main', KB_TIP),
      (S) => !has(S, 'katta-tugma') && !!KB_TIP && anc(S, 'main', KB_TIP)
    ],
    why: (line, res, S0) => { const k = whyMerge(line, res, S0); return k ? (typeof k === 'string' ? C.s4.why[k] : k) : null; },
    store: { key: 'git08', val: () => ({ merged: 'katta-tugma' }) }, artifact: { type: 'git-merge' },
    view: (term, f) => <G term={term} f={f} /> },
  { id: 's8', code: 'QUIZ', kind: 'tf', log: 'tf-merge' },
  { id: 'e2', code: 'ACHIEVEMENT', kind: 'final', view: () => { const x = gkHist(BF(), ['git merge dizayn -m "Merge dizayn"', 'git branch -d dizayn']); return <G term={{ hist: x.hist, S: x.S, typed: null }} />; } }
]);
