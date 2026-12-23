// УРОК 7 «Ветки: switch -c и switch main» (lessons/git/04q1-vetki.jsx). Решение — docs/resheniya-git/urok-07/03-reshenie.md.
// Граф: main — нижняя линия, ветка поднимается вверх; метка HEAD — оранжевая. switch меняет файлы — сайт в окне светлый или тёмный.
const META = {
  lessonId: 'git-04q1-vetki',
  module: 'git-m2',
  lessonTitle: TX.meta
};
const P = (uz, ru, en) => L3(uz, ru, en);
const C = gkC(TX, {
  s1: { eyebrow: P('Yangi dizayn', 'Новый дизайн', 'A new design'), ask: P("Kodi saytni tungi temaga o'tkazmoqchi", 'Коди хочет тёмную тему для сайта', 'Kodi wants a dark theme for the site') },
  s2: { eyebrow: P('Yangi branch', 'Новая ветка', 'A new branch'), ask: P('switch -c ishini kuzating', 'Смотри, как работает switch -c', 'Watch switch -c at work'),
    askDone: P('dizayn — alohida chiziq, main joyida', 'dizayn — своя линия, main на месте', 'dizayn is its own line, main stays') },
  s3: { eyebrow: P('Borib-kelish', 'Туда и обратно', 'There and back'), ask: P('Branchlar orasida yurishni kuzating', 'Смотри, как переходить между ветками', 'Watch moving between branches'),
    askDone: P('Bitta papka, ikki xil sayt', 'Одна папка, два разных сайта', 'One folder, two different sites') },
  s4: { eyebrow: P("Nima bo'ladi?", 'Что будет?', 'What happens?'), askDone: P("Branchlarni to'g'ri tushundingiz", 'Ветки поняты верно', 'You understood branches'),
    right: [P("To'g'ri!", 'Верно!', 'Right!'), P('Barakalla!', 'Молодец!', 'Well done!'), P("Zo'r!", 'Здорово!', 'Great!')] },
  s5: { eyebrow: P('Branch bilan ishlaymiz', 'Работаем с ветками', 'Working with branches'), askDone: P('tungi tayyor, siz main ustidasiz', 'tungi готова, ты на main', "tungi is ready, you're on main"),
    hints: [P("Qaysi buyruq branchga o'tadi? Yangisi uchun nima qo'shiladi?", 'Какая команда переходит на ветку? Что добавить для новой?', 'Which command moves to a branch? What do you add for a new one?'), P('Yangi: git switch -c nom. Qaytish: git switch main. Ro\'yxat: git branch.', 'Новая: git switch -c имя. Назад: git switch main. Список: git branch.', 'New: git switch -c name. Back: git switch main. List: git branch.')],
    right: [P("Zo'r! Siz endi tungi ustidasiz.", 'Здорово! Теперь ты на tungi.', "Great! You're on tungi now."), P('Barakalla! Asosiy saytga qaytdingiz.', 'Молодец! Ты вернулся на рабочий сайт.', "Well done! You're back on the working site."), P("To'g'ri! Yulduzcha — hozirgi branch.", 'Верно! Звёздочка — текущая ветка.', 'Right! The star marks the current branch.')] },
  s6: { eyebrow: P('Tartib', 'Порядок', 'Order'), ask: P('Qatorlarni bajarilish tartibida bosing', 'Нажми строки в порядке выполнения', 'Tap the lines in the order they run'),
    askDone: P('Tajriba branchda, main toza', 'Эксперимент на ветке, main чистый', 'The experiment is on a branch, main is clean'),
    right: P("Zo'r! Katta sarlavha o'z branchida, asosiy sayt o'zgarmadi.", 'Здорово! Большой заголовок на своей ветке, рабочий сайт не изменился.', 'Great! The big title is on its own branch, the working site is unchanged.') },
  s7: { eyebrow: P('Tuzatamiz', 'Чиним', 'Fixing'), ask: P('Muammoli qatorni bosing', 'Нажми строку с проблемой', 'Tap the line with the problem'), askDone: P('Hamma qator ishladi', 'Все строки сработали', 'Every line worked'),
    why: { below: P("Bu qator to'g'ri. Muammo tepada.", 'Эта строка верная. Проблема выше.', 'This line is fine. The problem is above.') } },
  s8: { eyebrow: P('Tajriba', 'Эксперимент', 'Experiment'), ask: P("Tajriba uchun branch yarating, o'zgartiring, saqlang va main ustiga qayting", 'Создай ветку для эксперимента, измени, сохрани и вернись на main', 'Create a branch for the experiment, change, save and go back to main'),
    askDone: P('Tajriba saqlandi, asosiy sayt butun', 'Эксперимент сохранён, рабочий сайт цел', 'The experiment is saved, the main site is whole') },
  e1: { eyebrow: P('Xulosa', 'Итог', 'Summary'), eyebrowNext: TX.e1.eyebrow,
    roles: [P('switch -c nom — yangi branch', 'switch -c имя — новая ветка', 'switch -c name: a new branch'), P('switch main — qaytish', 'switch main — назад', 'switch main: go back'),
      P("git branch — ro'yxat", 'git branch — список', 'git branch: the list'), P('yulduzcha — hozirgi', 'звёздочка — текущая', 'the star: the current one')] }
});
const DARK = gkSub('style.css', 'background: #FFF7F2;', 'background: #1F2433; color: #F8FAFC;');
const BIGT = gkSub('index.html', '<h1>Salom!</h1>', '<h1 style="font-size: 48px">Salom!</h1>');
const BTN = gkBody('<button>Robotlar bilan tanishish</button>');
const FONT = gkSub('style.css', 'font-family: sans-serif;', 'font-family: Georgia, serif;');
const B0 = () => gkSiteHist([]);
const BD = () => gkHist(DARK(gkHist(B0(), ['git switch -c dizayn']).S), ['git add .', 'git commit -m "Dark theme"']).S;
const rp = (S) => gkSiteRp(S);
const G = ({ term, f, typed }) => (
  <>
    {f ? <GkInTerm term={term} f={f} /> : <GTerm hist={term.hist} prompt={gkPrompt(term.S)} typed={term.typed !== null ? term.typed : typed} />}
    <div className="gk-col"><GGraph R={rp(term.S).R} small /><GPage files={gkSiteFiles(term.S)} cls="gk-ph-low" /></div>
  </>
);
const head = (S) => rp(S).R.head;
const brs = (S) => Object.keys(rp(S).R.br);
const isGit = (res, sub) => !res.code && res.argv && res.argv[0] === 'git' && res.argv[1] === sub;
function whyBr(line, res) {
  const t = String(line || '').trim();
  if (!t) return null;
  if (GK_CYR.test(t)) return 'cyr';
  if (/^git\S/i.test(t) || /^git\s+switch-/i.test(t)) return P("So'zlar o'rtasida bo'sh joy kerak.", 'Между словами нужен пробел.', 'Words need a space between them.');
  if ((res.r && res.r.badName) || (res.r && res.r.badFrom)) return 'spaceName';
  if (res.r && res.r.created && res.argv[1] === 'branch') return 'branchOnly';
  if (res.r && res.r.noBranch) return 'noC';
  if (res.r && res.r.near) return P("Git bu so'zni tanimadi. Uning javobini o'qing.", 'Git не узнал слово. Прочитай его ответ.', "Git didn't know the word. Read its answer.");
  return null;
}
const mainTip = (S) => rp(S).R.br.main;
const CARDS = [
  { label: P('Tungi tema', 'Тёмная тема', 'Dark theme'), act: DARK },
  { label: P('Katta tugma', 'Большая кнопка', 'A big button'), act: BTN },
  { label: P('Yangi shrift', 'Новый шрифт', 'A new font'), act: FONT }
];
let S8_MAIN = null;

const SCREENS = gkScreens([
  { id: 's1', code: 'HOOK', kind: 'show', init: () => ({ S: B0(), hist: [] }), script: [{ say: 0, pose: 'think' }, { cmd: 'ls ..' }, { say: 1, pose: 'wonder' }],
    view: (term) => <G term={term} /> },
  { id: 's2', code: 'SHOW', kind: 'show', init: () => ({ S: B0(), hist: [] }),
    script: [{ cmd: 'git switch -c dizayn' }, { say: 0 }, { say: 1, pose: 'point' },
      { act: (t) => { t.set(DARK(t.get())); t.setHist((h) => h.concat([{ k: 'out', t: '# style.css: qora fon', c: 'd' }])); }, wait: 600 }, { cmd: 'git add .' }, { cmd: 'git commit -m "Dark theme"' }, { say: 2, pose: 'cheer' }],
    view: (term) => <G term={term} /> },
  { id: 's3', code: 'SHOW', kind: 'show', init: () => ({ S: BD(), hist: [] }),
    script: [{ cmd: 'git switch main' }, { say: 0, pose: 'cheer' }, { cmd: 'git switch dizayn' }, { say: 1, pose: 'point' }, { cmd: 'git branch' }, { say: 2, pose: 'explain' }],
    view: (term) => <G term={term} /> },
  { id: 's4', code: 'PREDICT', kind: 'predict', log: 'predict-branch', view: (term, ph) => <G term={term} typed={ph.typed} />,
    rounds: [
      { init: () => ({ S: BD(), hist: [] }), cmd: 'git switch main', a: 0, q: P("dizayn ustida qora fon saqlandi. git switch main'dan keyin sayt qanday?", 'На dizayn сохранён тёмный фон. Какой сайт после git switch main?', 'The dark background is saved on dizayn. What does the site look like after git switch main?'),
        opts: [P('Yorug\'', 'Светлый', 'Light'), P('Qora', 'Тёмный', 'Dark'), P("Bo'sh", 'Пустой', 'Empty'), P('Qizil xabar', 'Красная ошибка', 'A red error')] },
      { init: () => ({ S: BD(), hist: [] }), cmd: 'git branch', a: 1, q: P('Biz dizayn ustidamiz. git branch yulduzchani qayerga qo\'yadi?', 'Мы на dizayn. Где git branch поставит звёздочку?', "We're on dizayn. Where will git branch put the star?"),
        opts: [P('main yonida', 'Рядом с main', 'Next to main'), P('dizayn yonida', 'Рядом с dizayn', 'Next to dizayn'), P('Ikkalasida', 'У обеих', 'On both'), P('Hech qayerda', 'Нигде', 'Nowhere')] },
      { init: () => ({ S: gkSub('style.css', 'background: #1F2433;', 'background: #2D1B4E;')(BD()), hist: [{ k: 'out', t: "# style.css o'zgardi, commit qilinmadi", c: 'd' }] }), cmd: 'git switch main', a: 2,
        q: P("style.css o'zgardi, lekin commit qilinmadi. git switch main-chi?", 'style.css изменён без commit. А git switch main?', 'style.css changed without a commit. And git switch main?'),
        opts: [P("Indamay o'tadi", 'Перейдёт молча', 'It switches silently'), P("O'zgarish o'chadi", 'Правка удалится', 'The change is deleted'), P("Git o'tkazmasligi mumkin: oldin commit", 'Git может не пустить: сначала commit', 'Git may refuse: commit first'), P('Yangi branch yaratadi', 'Создаст новую ветку', 'It creates a new branch')] }
    ] },
  { id: 's5', code: 'LEVEL-1', kind: 'fill', log: 'branch-fill', view: (term, f) => <G term={term} f={f} />,
    rounds: [
      { init: () => ({ S: B0(), hist: [] }), sample: 'git switch -c tungi', goal: (res, l, S0, S) => head(S) === 'tungi',
        note: (l) => (/checkout/.test(l) ? TX.s5.why.oldWay : null),
        wait: (res) => (res.r && res.r.created && res.argv[1] === 'branch' ? TX.s5.why.branchOnly : null), why: whyBr },
      { keep: true, sample: 'git switch main', goal: (res, l, S0, S) => head(S) === 'main' && (isGit(res, 'switch') || isGit(res, 'checkout')), why: whyBr },
      { keep: true, sample: 'git branch', goal: (res) => isGit(res, 'branch') && res.argv.length === 2, why: whyBr }
    ] },
  { id: 's6', code: 'ORDER', kind: 'order', log: 'order-branch', init: () => ({ S: B0(), hist: [] }), ev: { "# index.html o'zgardi": BIGT },
    cards: ['git add .', 'git switch main', "# index.html o'zgardi", 'git switch -c katta-sarlavha', 'git commit -m "Big title"'],
    // несохранённая правка переходит в новую ветку вместе с учеником: порядок «правка → switch -c → add → commit» тоже верный (23.12.2026)
    first: 'git switch -c katta-sarlavha',
    goal: (S, lines) => { const R = rp(S).R; const b = R.br['katta-sarlavha']; return R.head === 'main' && !!b && b !== R.br.main && R.commits[b].msg === 'Big title' && !/48px/.test((R.commits[R.br.main].snap['index.html'] || []).join('')) && lines.length === 5; },
    why: (lines) => { const iB = lines.indexOf('git switch -c katta-sarlavha'), iE = lines.findIndex((l) => l[0] === '#'), iC = lines.findIndex((l) => /commit/.test(l)), iM = lines.indexOf('git switch main');
      const iA = lines.indexOf('git add .');
      if (iC < iB) return 'commitOnMain'; if (iA < iE || iC < iE) return 'addFirst'; if (iC < iA) return 'commitFirst'; if (iM < iC) return 'switchEarly'; return null; },
    side: (term) => <div className="gk-col"><GGraph R={rp(term.S).R} small /></div> },
  { id: 's7', code: 'LEVEL-2', kind: 'fix', log: 'fix-branch', side: (term) => <div className="gk-col gk-ph-low"><GGraph R={rp(term.S).R} small /></div>,
    rounds: [
      { init: () => ({ S: B0(), hist: [] }), lines: ['git switch dizayn2', 'git branch'], bad: 0, sample: 'git switch -c dizayn2', fix: (res, l, S) => head(S) === 'dizayn2' },
      { init: () => ({ S: BD(), hist: [] }), lines: ['git switch -c main', 'git branch'], bad: 0, sample: 'git switch main', fix: (res, l, S) => head(S) === 'main' },
      { init: () => ({ S: BD(), hist: [] }), lines: ['git switch maim', 'git branch'], bad: 0, sample: 'git switch main', fix: (res, l, S) => head(S) === 'main' }
    ] },
  { id: 's8', code: 'CHECK', kind: 'own', log: 'own-branch', init: () => { const S = B0(); S8_MAIN = mainTip(S); return { S: S, hist: [] }; }, sample: 'git switch -c tajriba',
    actions: CARDS.map((c) => ({ label: c.label, act: c.act })),
    dead: (S) => (mainTip(S) !== S8_MAIN ? P("Bu commit main ustiga tushdi, asosiy sayt o'zgardi. «Qaytadan» tugmasini bosing va oldin yangi branch yarating.", 'Этот commit попал в main, основной сайт изменился. Нажми «Заново» и сначала создай ветку.', 'This commit went to main, so the main site changed. Press “Start again” and create a branch first.') : null),
    checks: [
      (S) => brs(S).some((b) => b !== 'main'),
      (S) => brs(S).some((b) => b !== 'main' && rp(S).R.br[b] !== mainTip(S)),
      (S) => head(S) === 'main' && brs(S).length > 1,
      (S) => mainTip(S) === S8_MAIN && head(S) === 'main' && gkStatus(S, rp(S)).unstaged.length === 0 && brs(S).some((b) => b !== 'main' && rp(S).R.br[b] !== mainTip(S))
    ],
    why: (line, res, S0, S) => {
      if (isGit(res, 'commit') && head(S0) === 'main') return P("Bu commit main ustida bo'ldi. Tajriba uchun oldin yangi branch yarating.", 'Этот commit попал в main. Для эксперимента сначала создай ветку.', 'This commit went to main. Create a branch first for the experiment.');
      const k = whyBr(line, res); return k ? (typeof k === 'string' ? C.s5.why[k] : k) : null;
    },
    store: { key: 'git07', val: (S) => ({ name: brs(S).filter((b) => b !== 'main').pop() }) }, artifact: { type: 'git-branch' },
    view: (term, f) => <G term={term} f={f} /> },
  { id: 'e1', code: 'ACHIEVEMENT', kind: 'final', view: () => { const x = gkHist(BD(), ['git branch']); return <G term={{ hist: x.hist, S: x.S, typed: null }} />; } }
]);
