// УРОК 9 «Конфликт: прочитать и решить» (lessons/git/05q1-konflikt-i-github.jsx). Решение — docs/resheniya-git/urok-09/03-reshenie.md.
// Редактор VS Code с метками конфликта (зелёный — Current, синий — Incoming, кнопки Accept…), окно сайта честно показывает метки текстом.
const META = {
  lessonId: 'git-05q1-konflikt-i-github',
  module: 'git-m3',
  lessonTitle: TX.meta
};
const P = (uz, ru, en) => L3(uz, ru, en);
const C = gkC(TX, {
  s1: { eyebrow: P('Ikki sarlavha', 'Два заголовка', 'Two titles'), ask: P('Ikkala branch bitta qatorni o\'zgartirdi', 'Обе ветки поменяли одну строку', 'Both branches changed one line') },
  s2: { eyebrow: P('Belgilar', 'Метки', 'Markers'), ask: P("Konflikt belgilarini o'qiymiz", 'Читаем метки конфликта', 'Reading the conflict markers'),
    askDone: P('Ikki versiya va chegara', 'Две версии и граница', 'Two versions and a border') },
  s3: { eyebrow: P("Nima bo'ladi?", 'Что будет?', 'What happens?'), askDone: P("Konfliktni to'g'ri tushundingiz", 'Конфликт понят верно', 'You understood the conflict'),
    right: [P("To'g'ri!", 'Верно!', 'Right!'), P('Barakalla!', 'Молодец!', 'Well done!'), P("Zo'r!", 'Здорово!', 'Great!')] },
  s4: { eyebrow: P('Tugma bilan', 'Кнопкой', 'With a button'), askDone: P('Konflikt hal qilindi', 'Конфликт решён', 'The conflict is solved'),
    hints: [P("Qaysi versiya kerak: tepadagi hozirgimi, pastdagi kelayotganmi?", 'Какая версия нужна: верхняя текущая или нижняя входящая?', 'Which version do we need: the current one on top or the incoming one below?'), P('Kodi olami pastda, kelayotgan versiyada: Accept Incoming Change.', '«Мир Коди» внизу, во входящей версии: Accept Incoming Change.', "“Kodi's world” is below, in the incoming version: Accept Incoming Change.")] },
  s5: { eyebrow: P('Yakunlaymiz', 'Завершаем', 'Finishing'), askDone: P('Birlashtirish yakunlandi', 'Слияние завершено', 'The merge is finished'),
    hints: [P("Fayl hal qilindi. Gitga buni qaysi buyruq aytadi?", 'Файл решён. Какая команда скажет это Git?', 'The file is solved. Which command tells Git?'), P('git add index.html, keyin git commit -m "Merge sarlavha".', 'git add index.html, потом git commit -m "Merge sarlavha".', 'git add index.html, then git commit -m "Merge sarlavha".')],
    right: [P("To'g'ri! Fayl hal qilindi deb belgilandi.", 'Верно! Файл отмечен как решённый.', 'Right! The file is marked as solved.'), TX.s5.right] },
  s6: { eyebrow: P("Qo'lda", 'Руками', 'By hand'), ask: P("Ortiqcha qatorlarni bosib o'chiring", 'Нажми лишние строки, чтобы удалить', 'Tap the extra lines to delete them'), askDone: P('Bitta kerakli qator qoldi', 'Осталась одна нужная строка', 'One needed line is left'),
    hints: [P("Uchta belgi qatori va eski nom ortiqcha.", 'Лишние — три строки меток и старое название.', 'The extras are the three marker lines and the old name.'), P("Uchta belgi qatorini va Robotlar klubi qatorini bosing.", 'Нажми три строки меток и строку «Клуб роботов».', 'Tap the three marker lines and the “Robot club” line.')] },
  s7: { eyebrow: P('Tuzatamiz', 'Чиним', 'Fixing'), askDone: P('Hammasi joyida', 'Всё на месте', 'All in place'),
    why: { below: P("Bu qator to'g'ri. Muammo tepada.", 'Эта строка верная. Проблема выше.', 'This line is fine. The problem is above.'), fine: P("Bu qator kerak. Ortiqchasini toping.", 'Эта строка нужна. Найди лишнюю.', 'This line is needed. Find the extra one.') } },
  s8: { eyebrow: P('Konflikt', 'Свой конфликт', 'Your conflict'), ask: P("Rang konfliktini oxirigacha hal qiling", 'Реши конфликт цвета до конца', 'Solve the colour conflict to the end'), askDone: P('Konflikt yakunlandi', 'Конфликт завершён', 'The conflict is finished'),
    hints: [P("Buyurtmaga qarang: qaysi rang kerak? Keyin add va commit.", 'Посмотри заказ: какой цвет нужен? Потом add и commit.', 'Look at the order: which colour? Then add and commit.'), P('green qaysi versiyada? Tugmani bosing, keyin git add style.css va git commit -m "Merge rang".', 'В какой версии green? Нажми кнопку, потом git add style.css и git commit -m "Merge rang".', 'Which version has green? Press the button, then git add style.css and git commit -m "Merge rang".')] },
  e1: { eyebrow: P('Xulosa', 'Итог', 'Summary'), eyebrowNext: TX.e1.eyebrow,
    roles: [P('belgilar — ikki versiya chegarasi', 'метки — граница двух версий', 'markers: the border of two versions'), P('kerakligini qoldiring', 'оставь нужное', 'keep what you need'),
      P('add — hal qilindi', 'add — решено', 'add: solved'), P('commit — yakunlandi', 'commit — завершено', 'commit: finished')] }
});
const sub = (f, a, b) => gkSub(f, a, b);
const onBr = (S, br, fn, msg) => gkHist(fn(gkHist(S, ['git switch -c ' + br]).S), ['git add .', 'git commit -m "' + msg + '"', 'git switch main']).S;
const B0 = () => gkSiteHist([]);
// sarlavha: «Kodi olami»; main: футер (только здесь) и «Kodi sayti»
const WORLD = () => gkHist(sub('index.html', '<h1>Salom!</h1>', '<h1>Kodi sayti</h1>')(gkHist(gkBody('<footer>Kodi · 2026</footer>')(onBr(B0(), 'sarlavha', sub('index.html', '<h1>Salom!</h1>', '<h1>Kodi olami</h1>'), 'New title')), ['git add .', 'git commit -m "Add footer"']).S), ['git add .', 'git commit -m "Title site"']).S;
const CONF = () => gkHist(WORLD(), ['git merge sarlavha']).S;
const RES = () => gkEdit(CONF(), 'index.html', gkAccept(gkSiteFiles(CONF())['index.html'], 'inc'));
const W = (fn, msg) => () => ({ S: fn(), hist: msg ? [{ k: 'out', t: msg, c: 'd' }] : [] });
const R_ = (S) => gkSiteRp(S).R;
const fileL = (S, f) => gkSiteFiles(S)[f] || [];
const merging = (S) => !!R_(S).merging;
const lastMerge = (S) => { const R = R_(S); const c = R.commits[R.br[R.head]]; return !!c && c.par.length > 1; };
const stOf = (S) => gkStatus(S, gkSiteRp(S));
const clean = (S) => { const st = stOf(S); return !st.staged.length && !st.unstaged.length && !st.conflict.length; };
const Sd = ({ term, from, to, file }) => <GConflict name={file || 'index.html'} lines={fileL(term.S, file || 'index.html')} mode="view" from={from} to={to} />;
const TP = ({ term, typed, f, conf, page }) => (
  <>
    {f ? <GkInTerm term={term} f={f} /> : <GTerm hist={term.hist} prompt={gkPrompt(term.S)} typed={term.typed !== null ? term.typed : typed} />}
    <div className="gk-col">{conf || null}{page !== false ? <GPage files={gkSiteFiles(term.S)} cls="gk-ph-low" /> : null}</div>
  </>
);
// клуб: main — «Robotlar klubi», klub — «Robototexnika klubi»
const P0 = '<p>Men Kodi. Bu robotlar haqida sayt.</p>';
const KLUB = () => gkHist(sub('index.html', P0, '<p>Robotlar klubi</p>')(onBr(B0(), 'klub', sub('index.html', P0, '<p>Robototexnika klubi</p>'), 'Club name')), ['git add .', 'git commit -m "Club"', 'git merge klub']).S;
// rang: main — blue, rang — green (style.css)
const RANG = () => gkHist(sub('style.css', 'h1 { color: #FA4F28; }', 'h1 { color: blue; }')(onBr(B0(), 'rang', sub('style.css', 'h1 { color: #FA4F28; }', 'h1 { color: green; }'), 'Green title')), ['git add .', 'git commit -m "Blue title"', 'git merge rang']).S;
let RANG_L = null;
const BRIEF_L = P('Buyurtma', 'Заказ', 'Order');
const Brief = ({ t }) => { const pick = usePick(); return <div className="gk-brief"><b>{pick(BRIEF_L)}</b><span>{pick(t)}</span></div>; };
// S7 R1: в файле забыта строка =======
const HALF = () => { const S = CONF(); const L = fileL(S, 'index.html'); const k = gkConfOf(L); return gkEdit(S, 'index.html', L.filter((x, i) => i !== k.a && i !== k.a + 1 && i !== k.b)); };
function whyEnd(line, res) {
  const t = String(line || '').trim();
  if (!t) return null;
  if (GK_CYR.test(t)) return P('Klaviatura ruschada qolibdi: lotin harflari bilan yozing.', 'Раскладка русская: пиши латиницей.', 'The keyboard is in Russian: type in Latin letters.');
  if (/^git\S/i.test(t) || /^git\s+(add|commit)\S/i.test(t)) return P("So'zlar o'rtasida bo'sh joy kerak.", 'Между словами нужен пробел.', 'Words need a space between them.');
  if (res.r && res.r.editor) return 'noM';
  if (res.r && res.r.unmerged) return 'commitFirst';
  if (res.out.some((o) => /did not match/.test(o.t))) return P("Bunday fayl yo'q. Nomini tekshiring: index.html.", 'Такого файла нет. Проверь имя: index.html.', 'No such file. Check the name: index.html.');
  if (res.r && res.r.near) return P("Git bu so'zni tanimadi. Uning javobini o'qing.", 'Git не узнал слово. Прочитай его ответ.', "Git didn't know the word. Read its answer.");
  return null;
}

const SCREENS = gkScreens([
  { id: 's1', code: 'HOOK', kind: 'show', init: W(WORLD),
    script: [{ say: 0, pose: 'think' }, { cmd: 'git merge sarlavha' }, { say: 1, pose: 'wonder' }],
    view: (term) => <TP term={term} /> },
  { id: 's2', code: 'SHOW', kind: 'show', init: W(CONF),
    script: [{ cmd: 'git status' }, { say: 0 }, { say: 1, pose: 'point' }, { say: 2, pose: 'point' }, { say: 3, pose: 'explain' }],
    view: (term) => <TP term={term} page={false} conf={<Sd term={term} from={6} to={13} />} /> },
  { id: 's3', code: 'PREDICT', kind: 'predict', log: 'predict-conflict', view: (term, ph) => <TP term={term} typed={ph.typed} page={false} conf={gkConfOf(fileL(term.S, 'index.html')) ? <Sd term={term} from={6} to={13} /> : <GGraph R={R_(term.S)} small />} />,
    rounds: [
      { init: W(CONF), a: 1, q: P('Qaysi qator main versiyasi?', 'Какая строка — версия main?', 'Which line is the main version?'),
        opts: [P("======= va >>>>>>> o'rtasida", 'Между ======= и >>>>>>>', 'Between ======= and >>>>>>>'), P("<<<<<<< HEAD va ======= o'rtasida", 'Между <<<<<<< HEAD и =======', 'Between <<<<<<< HEAD and ======='), P('Ikkalasi', 'Обе', 'Both'), P('Hech biri', 'Ни одна', 'Neither')] },
      { init: W(CONF), a: 2, q: P("Belgilarni o'chirmasdan commit qilsak-chi?", 'А если сделать commit, не убрав метки?', 'What if we commit without removing the markers?'),
        opts: [P("Git ularni o'zi o'chiradi", 'Git сам их уберёт', 'Git removes them itself'), P('Sayt orqaga qaytadi', 'Сайт откатится', 'The site rolls back'), P('Belgilar saytga tushadi', 'Метки попадут на сайт', 'The markers end up on the site'), P('Hech narsa', 'Ничего', 'Nothing')] },
      { init: W(() => gkHist(gkBody('<footer>Kodi · 2026</footer>')(onBr(B0(), 'sarlavha', sub('index.html', '<h1>Salom!</h1>', '<h1>Kodi olami</h1>'), 'New title')), ['git add .', 'git commit -m "Add footer"']).S, '# main: futer · sarlavha: sarlavha'), cmd: 'git merge sarlavha -m "Merge"', a: 0,
        q: P("main futerni, sarlavha esa sarlavhani o'zgartirdi. Nima bo'ladi?", 'main поменял футер, sarlavha — заголовок. Что будет?', 'main changed the footer, sarlavha changed the title. What happens?'),
        opts: [P("Git o'zi birlashtiradi", 'Git сольёт сам', 'Git merges it itself'), P('Konflikt', 'Конфликт', 'A conflict'), P('Qizil xabar', 'Красная ошибка', 'A red error'), P("Bittasi o'chadi", 'Одно удалится', 'One is deleted')] }
    ] },
  { id: 's4', code: 'ACTION', kind: 'conf', log: 'resolve-button',
    rounds: [{ init: W(CONF), file: 'index.html', mode: 'buttons', ask: TX.s4.ask, right: TX.s4.right,
      goal: (L) => !gkHasMarks(L) && L.some((x) => /Kodi olami/.test(x)) && !L.some((x) => /Kodi sayti/.test(x)),
      why: (L, kind) => (kind === 'cur' ? TX.s4.no.current[0] : TX.s4.no.current[1]) }],
    view: (term, x) => <>{x.conf}<div className="gk-col"><GPage files={gkSiteFiles(term.S)} /></div></> },
  { id: 's5', code: 'LEVEL-1', kind: 'fill', log: 'conflict-fill', view: (term, f) => <TP term={term} f={f} page={false} conf={<GGraph R={R_(term.S)} small />} />,
    rounds: [
      { init: W(RES, '# index.html: Kodi olami qoldi'), sample: 'git add index.html', goal: (res, l, S0, S) => !stOf(S).conflict.length && merging(S), why: whyEnd },
      { keep: true, sample: 'git commit -m "Merge sarlavha"', goal: (res, l, S0, S) => !merging(S) && lastMerge(S), why: whyEnd }
    ] },
  { id: 's6', code: 'ACTION', kind: 'conf', log: 'resolve-manual',
    rounds: [{ init: W(KLUB), file: 'index.html', mode: 'manual', right: TX.s6.right,
      goal: (L) => !gkHasMarks(L) && L.some((x) => /Robototexnika klubi/.test(x)) && !L.some((x) => /Robotlar klubi/.test(x)),
      keepLine: (t) => /Robototexnika klubi/.test(t), why: () => 'keep' }],
    view: (term, x) => <>{x.conf}<div className="gk-col"><GPage files={gkSiteFiles(term.S)} /></div></> },
  { id: 's7', code: 'LEVEL-2', kind: 'fix', log: 'fix-conflict', side: (term) => <div className="gk-col"><GPage files={gkSiteFiles(term.S)} cls="gk-ph-low" /></div>,
    rounds: [
      { init: W(HALF), file: 'index.html', lines: [], bad: -1, badLine: (t) => /^={7}/.test(t), sample: '' },
      { init: W(RES), lines: ['git add idex.html', 'git commit -m "Merge sarlavha"'], bad: 0, sample: 'git add index.html', fix: (res, l, S) => !merging(S) && lastMerge(S) },
      { init: () => ({ S: gkHist(RES(), ['git add index.html']).S, hist: [] }), lines: ['git commit'], bad: 0, sample: 'git commit -m "Merge sarlavha"', fix: (res, l, S) => !merging(S) && lastMerge(S) }
    ] },
  { id: 's8', code: 'CHECK', kind: 'own', log: 'own-conflict', init: () => { const S = RANG(); RANG_L = fileL(S, 'style.css'); return { S: S, hist: [{ k: 'out', t: '# CONFLICT: style.css', c: 'd' }] }; }, sample: 'git commit -m "Merge rang"',
    // слияние закончили не тем цветом: конфликта больше нет, выбрать заново можно только с начала
    dead: (S) => (!merging(S) && lastMerge(S) && !fileL(S, 'style.css').some((x) => /green/.test(x)) ? P("Mijoz yashil rangni so'ragan edi, birlashtirish esa boshqa rang bilan tugadi. «Qaytadan» tugmasini bosing va Accept Incoming Change'ni tanlang.", 'Клиент просил зелёный, а слияние закончилось с другим цветом. Нажми «Заново» и выбери Accept Incoming Change.', 'The client asked for green, but the merge ended with another colour. Press “Start again” and choose Accept Incoming Change.') : null),
    checks: [
      (S) => !gkHasMarks(fileL(S, 'style.css')),
      (S) => { const L = fileL(S, 'style.css'); return L.some((x) => /green/.test(x)) && !L.some((x) => /blue/.test(x)) && !gkHasMarks(L); },
      (S) => !stOf(S).conflict.length && (!merging(S) || stOf(S).staged.length > 0) && !gkHasMarks(fileL(S, 'style.css')),
      (S) => !merging(S) && lastMerge(S) && clean(S)
    ],
    why: (line, res, S0, S) => {
      const k = whyEnd(line, res); return k ? (typeof k === 'string' ? C.s5.why[k] : k) : null;
    },
    view: (term, f) => (
      <>
        <GkInTerm term={term} f={f} />
        <div className="gk-col">
          <Brief t={TX.s8.order} />
          <GConflict name="style.css" lines={fileL(term.S, 'style.css')} mode="buttons" dis={f.disabled || !merging(term.S) || !gkConfOf(fileL(term.S, 'style.css'))} onAccept={(k) => term.set(gkEdit(term.get(), 'style.css', gkAccept(fileL(term.get(), 'style.css'), k)))} />
        </div>
      </>
    ) },
  { id: 'e1', code: 'ACHIEVEMENT', kind: 'final', view: () => { const x = gkHist(RES(), ['git add index.html', 'git commit -m "Merge sarlavha"']); return <TP term={{ hist: x.hist, S: x.S, typed: null }} conf={<GGraph R={R_(x.S)} small />} />; } }
]);
