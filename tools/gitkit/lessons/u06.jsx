// УРОК 6 «Спасаем испорченный файл: restore» (lessons/git/03q2-istoriya.jsx). Решение — docs/resheniya-git/urok-06/03-reshenie.md.
// Терминал + три зоны Урока 4 + окно сайта: restore берёт файл из последнего commit, кружки «Tarix» не трогает.
const META = {
  lessonId: 'git-03q2-istoriya',
  module: 'git-m2',
  lessonTitle: TX.meta
};
const P = (uz, ru, en) => L3(uz, ru, en);
const C = gkC(TX, {
  h2: { eyebrow: P('restore', 'restore', 'restore'), ask: P('Nima bo\'ladi? Tanlang', 'Что будет? Выбери', 'What will happen? Choose') },
  s1: { eyebrow: P('git restore', 'git restore', 'git restore'), ask: P('restore ishini kuzating', 'Смотри, как работает restore', 'Watch restore at work'),
    askDone: P('Fayl tiklandi, Tarix joyida', 'Файл восстановлен, история на месте', 'The file is back, the history stays') },
  s2: { eyebrow: P("Nima bo'ladi?", 'Что будет?', 'What happens?'), askDone: P("restore'ni to'g'ri tushundingiz", 'restore понят верно', 'You understood restore'),
    right: [P("To'g'ri!", 'Верно!', 'Right!'), P('Barakalla!', 'Молодец!', 'Well done!'), P("Zo'r!", 'Здорово!', 'Great!')] },
  s3: { eyebrow: P('Tiklaymiz', 'Восстанавливаем', 'Restoring'), askDone: P('Ikkala fayl tiklandi', 'Оба файла восстановлены', 'Both files are restored'),
    hints: [P('Qaysi buyruq faylni tiklaydi? Unga fayl nomi kerak.', 'Какая команда восстанавливает файл? Ей нужно имя файла.', 'Which command restores a file? It needs a file name.'), P('git restore va fayl nomi. Hammasi uchun — nuqta.', 'git restore и имя файла. Для всех — точка.', 'git restore and the file name. For all of them: a dot.')] },
  s4: { eyebrow: P('Odat', 'Привычка', 'The habit'), ask: P("Oldin qarash, keyin tiklash", 'Сначала смотрим, потом восстанавливаем', 'First look, then restore'),
    askDone: P('status → diff → restore', 'status → diff → restore', 'status → diff → restore') },
  s5: { eyebrow: P('Nima qilamiz?', 'Что делать?', 'What do we do?'), askDone: P("Har holatda to'g'ri yo'l topildi", 'В каждой ситуации найден верный путь', 'You found the right way each time'),
    right: [P("To'g'ri!", 'Верно!', 'Right!'), P('Barakalla!', 'Молодец!', 'Well done!'), P("Zo'r!", 'Здорово!', 'Great!')] },
  s6: { eyebrow: P('Tuzatamiz', 'Чиним', 'Fixing'), ask: P('Muammoli qatorni bosing', 'Нажми строку с проблемой', 'Tap the line with the problem'), askDone: P('Sayt yana butun', 'Сайт снова целый', 'The site is whole again'),
    why: { below: P('Bu qator to\'g\'ri. Muammo tepada.', 'Эта строка верная. Проблема выше.', 'This line is fine. The problem is above.') } },
  s7: { eyebrow: P('Qutqaruv', 'Спасательная операция', 'Rescue'), ask: P("Oldin index.html'ni tiklang, keyin style.css'ni saqlang", 'Сначала верни index.html, потом сохрани style.css', 'First restore index.html, then save style.css'), askDone: P('Operatsiya bajarildi', 'Операция выполнена', 'Mission done') },
  s8: { eyebrow: P("To'g'rimi?", 'Верно?', 'True?'), ask: P("Gap to'g'rimi yoki yo'q?", 'Утверждение верно или нет?', 'Is the statement true or not?'), askDone: P('Hammasi topildi', 'Всё угадано', 'All answered'),
    why: [P("Unday emas: Tarix joyida qoladi, restore faqat faylni qaytaradi.", 'Нет: история остаётся, restore возвращает только файл.', 'No: the history stays, restore only brings the file back.'),
      P("To'g'ri: saqlanmagan o'zgarishni qaytarib bo'lmaydi.", 'Верно: несохранённое уже не вернуть.', "True: unsaved changes can't be brought back."),
      P("To'g'ri: fayl oxirgi saqlangan holatiga qaytadi.", 'Верно: файл возвращается к последнему сохранению.', 'True: the file goes back to the last save.'),
      P("Unday emas: tiklangan fayl oddiy bo'ladi, hech qanday rangsiz.", 'Нет: восстановленный файл — обычный, без цвета.', 'No: a restored file is plain, without colour.'),
      P("To'g'ri: diff nima yo'qolishini ko'rsatadi.", 'Верно: diff покажет, что пропадёт.', 'True: diff shows what will be lost.')] },
  e2: { eyebrow: P('Xulosa', 'Итог', 'Summary'), eyebrowNext: TX.e2.eyebrow,
    roles: [P('restore fayl — tiklaydi', 'restore файл — восстанавливает', 'restore file: brings it back'), P('restore . — hammasini', 'restore . — все файлы', 'restore .: all files'),
      P('oldin diff', 'сначала diff', 'diff first'), P('--staged — qutidan chiqaradi', '--staged — из подготовки', '--staged: out of staging')] }
});
const H4 = () => gkSiteHist(GK_H4);
const BROKE = (S) => GK_ED.unlink(S);
const GOODP = gkBody('<p>Yangi robotlar har hafta!</p>');
const GREEN = gkSub('style.css', '#2563EB', '#16A34A');
const NOMENU = (S) => gkSet(S, 'index.html', (L) => L.filter((t) => !/<nav>/.test(t)));
const Z = ({ term, f, typed, page }) => (
  <>
    {f ? <GkInTerm term={term} f={f} /> : <GTerm hist={term.hist} prompt={gkPrompt(term.S)} typed={term.typed !== null ? term.typed : typed} />}
    <div className="gk-col"><GZones S={term.S} />{page !== false ? <GPage files={gkSiteFiles(term.S)} cls="gk-ph-low" /> : null}</div>
  </>
);
const isGit = (res, sub) => !res.code && res.argv && res.argv[0] === 'git' && res.argv[1] === sub;
const fileOf = (S, f) => (gkNode(S.fs, GK_PP.concat(f.split('/'))) || { c: [] }).c.join('\n');
const headOf = (S, f) => { const x = gkSiteRp(S); const R = x.R; const id = R.br[R.head]; return ((R.commits[id] && R.commits[id].snap[f]) || []).join('\n'); };
const same = (S, f) => fileOf(S, f) === headOf(S, f);
const stOf = (S) => gkStatus(S, gkSiteRp(S));
const clean = (S) => { const st = stOf(S); return !st.staged.length && !st.unstaged.length && !st.untracked.length; };
const nC = (S) => gkSiteRp(S).R.order.length;
function whyRestore(line, res) {
  const t = String(line || '').trim();
  if (!t) return null;
  if (GK_CYR.test(t)) return P('Klaviatura ruschada qolibdi: lotin harflari bilan yozing.', 'Раскладка русская: пиши латиницей.', 'The keyboard is in Russian: type in Latin letters.');
  if (/^git\S/i.test(t) || /^git\s+restore\S/i.test(t)) return P("So'zlar orasida bo'sh joy kerak.", 'Между словами нужен пробел.', 'Words need a space between them.');
  if (res.r && res.r.reset) return 'reset';
  if (res.r && res.r.noPath) return 'noPath';
  if (res.out.some((o) => /did not match/.test(o.t))) return 'pathspec';
  if (res.r && res.r.near) return P("Git bu so'zni tanimadi. Uning javobini o'qing.", 'Git не узнал слово. Прочитай его ответ.', "Git didn't know the word. Read its answer.");
  return null;
}
const restored = (res) => !res.code && res.argv && res.argv[0] === 'git' && (res.argv[1] === 'restore' || (res.argv[1] === 'checkout' && res.argv[2] === '--'));
const W = (fn, msg) => () => ({ S: fn(H4()), hist: msg ? [{ k: 'out', t: msg, c: 'd' }] : [] });
const S7 = () => GREEN(NOMENU(H4()));

const SCREENS = gkScreens([
  { id: 'h2', code: 'HOOK', kind: 'guess', init: W(BROKE), cmd: 'git restore index.html', a: 0, view: (term, ph) => <Z term={term} typed={ph.typed} /> },
  { id: 's1', code: 'SHOW', kind: 'show', init: W(BROKE),
    script: [{ cmd: 'git restore index.html' }, { say: 0 }, { cmd: 'git status' }, { say: 1, pose: 'smile' }, { say: 2, pose: 'point' }],
    view: (term) => <Z term={term} /> },
  { id: 's2', code: 'PREDICT', kind: 'predict', log: 'predict-restore', view: (term, ph) => <Z term={term} typed={ph.typed} page={false} />,
    rounds: [
      { init: W(BROKE), cmd: 'git restore index.html', a: 2, q: P('Tarixda 4 ta doiracha. restore dan keyin nechta qoladi?', 'В «Истории» 4 кружка. Сколько останется после restore?', 'History has 4 circles. How many after restore?'),
        opts: [P('3 ta', '3', '3'), P('0 ta', '0', '0'), P('4 ta', '4', '4'), P('5 ta', '5', '5')] },
      { init: W((S) => GOODP(BROKE(S)), "# index.html: link o'chdi, yangi abzats qo'shildi"), cmd: 'git restore index.html', a: 3,
        q: P("index.html'da ikki o'zgarish: buzuq va yaxshi. restore'dan keyin-chi?", 'В index.html две правки: плохая и хорошая. А после restore?', 'index.html has two changes: a bad one and a good one. After restore?'),
        opts: [P('Faqat buzuqi yo\'qoladi', 'Пропадёт только плохая', 'Only the bad one goes'), P('Faqat yaxshisi yo\'qoladi', 'Пропадёт только хорошая', 'Only the good one goes'), P('Hech biri yo\'qolmaydi', 'Ни одна не пропадёт', 'Neither goes'), P('Ikkalasi ham yo\'qoladi', 'Пропадут обе', 'Both go')],
        twin: { init: W((S) => GREEN(BROKE(S)), "# index.html buzildi, style.css'da yangi rang"), cmd: 'git restore index.html', a: 0,
          q: P("Endi o'zgarishlar ikki faylda. restore index.html'dan keyin style.css-chi?", 'Теперь правки в двух файлах. Что с style.css после restore index.html?', 'Now the changes are in two files. What about style.css after restore index.html?'),
          opts: [P('Yangi rang joyida qoladi', 'Новый цвет остаётся', 'The new colour stays'), P('U ham tiklanadi', 'Он тоже восстановится', 'It is restored too'), P("O'chib ketadi", 'Удалится', 'It is deleted'), P('Qizil xabar', 'Красная ошибка', 'A red error')] } },
      { init: W(BROKE), cmd: 'git restore style.css', a: 1, q: P("style.css o'zgarmagan. git restore style.css nima qiladi?", 'style.css не менялся. Что сделает git restore style.css?', 'style.css did not change. What will git restore style.css do?'),
        opts: [P("style.css o'chadi", 'Удалит style.css', 'Deletes style.css'), P("Hech narsa o'zgarmaydi", 'Ничего не изменится', 'Nothing changes'), P('index.html ham tiklanadi', 'Восстановит и index.html', 'Restores index.html too'), P('Qizil xabar', 'Красная ошибка', 'A red error')] }
    ] },
  { id: 's3', code: 'LEVEL-1', kind: 'fill', log: 'restore-fill', view: (term, f) => <Z term={term} f={f} />,
    rounds: [
      { init: W(BROKE, "# index.html buzildi"), sample: 'git restore index.html', undoMiss: true, goal: (res, l, S0, S) => restored(res) && same(S, 'index.html'),
        note: (l) => (/checkout/.test(l) ? TX.s3.why.oldWay : null), why: whyRestore },
      { init: W((S) => gkSub('style.css', '#2563EB', 'pink')(BROKE(S)), "# index.html va style.css buzildi"), sample: 'git restore .', undoMiss: true,
        goal: (res, l, S0, S) => restored(res) && same(S, 'index.html') && same(S, 'style.css'),
        wait: (res, l, S0, S) => (restored(res) && (same(S, 'index.html') !== same(S, 'style.css')) ? P('Bittasi tiklandi. Ikkinchisi-chi?', 'Один восстановлен. А второй?', 'One is back. And the other?') : null),
        note: (l) => (/checkout/.test(l) ? TX.s3.why.oldWay : null), why: whyRestore }
    ] },
  { id: 's4', code: 'SHOW', kind: 'show', init: W(BROKE, "# index.html buzildi"),
    script: [{ cmd: 'git status' }, { cmd: 'git diff' }, { say: 0, pose: 'rule' }, { cmd: 'git restore index.html' },
      { act: (t) => { t.set(BROKE(t.get())); t.setHist((h) => h.concat([{ k: 'out', t: "# index.html yana buzildi", c: 'd' }])); }, wait: 600 },
      { cmd: 'git add .' }, { cmd: 'git restore index.html' }, { say: 1, pose: 'think' }, { cmd: 'git restore --staged index.html' }, { cmd: 'git restore index.html' }, { say: 2, pose: 'point' }],
    view: (term) => <Z term={term} page={false} /> },
  { id: 's5', code: 'DECIDE', kind: 'predict', log: 'restore-decide', view: (term) => <Z term={term} />,
    rounds: [
      { init: W(BROKE, "# index.html buzildi, add qilinmagan"), a: 1, q: P("Fayl buzildi, add qilinmagan. Nima qilamiz?", 'Файл сломан, add не делали. Что делаем?', 'The file is broken, not added. What do we do?'),
        opts: [P('add va commit', 'add и commit', 'add and commit'), P('git restore index.html', 'git restore index.html', 'git restore index.html'), P('Hech narsa', 'Ничего', 'Nothing'), P(".git papkasini o'chiramiz", 'Удаляем папку .git', 'Delete the .git folder')] },
      { init: W(GREEN, "# style.css: chiroyli yangi tugma rangi"), a: 2, q: P("Chiroyli tugma qo'shdim, hammasi ishlayapti. Nima qilamiz?", 'Добавил красивую кнопку, всё работает. Что делаем?', 'I added a nice button, everything works. What do we do?'),
        opts: [P('git restore style.css', 'git restore style.css', 'git restore style.css'), P('Hech narsa', 'Ничего', 'Nothing'), P('add va commit', 'add и commit', 'add and commit'), P('git restore .', 'git restore .', 'git restore .')] },
      { init: () => gkHist(BROKE(H4()), ['git add .']), a: 0, q: P("Faylni buzib, add ham qilib qo'ydim. Nima qilamiz?", 'Сломал файл и уже сделал add. Что делаем?', 'I broke the file and already ran add. What do we do?'),
        opts: [P('restore --staged, keyin restore', 'restore --staged, потом restore', 'restore --staged, then restore'), P('Faqat restore', 'Только restore', 'Only restore'), P('commit', 'commit', 'commit'), P('Hech narsa', 'Ничего', 'Nothing')] }
    ] },
  { id: 's6', code: 'LEVEL-2', kind: 'fix', log: 'fix-restore', side: (term) => <div className="gk-col"><GPage files={gkSiteFiles(term.S)} /></div>,
    rounds: [
      { init: W(BROKE), lines: ['git restore', 'git status'], bad: 0, sample: 'git restore index.html', fix: (res, l, S) => same(S, 'index.html') },
      { init: W(BROKE), lines: ['git restore indx.html', 'git status'], bad: 0, sample: 'git restore index.html', fix: (res, l, S) => same(S, 'index.html') },
      { init: W(BROKE), lines: ['git restore style.css', 'git status'], bad: 0, sample: 'git restore index.html', fix: (res, l, S) => same(S, 'index.html') }
    ] },
  { id: 's7', code: 'CHECK', kind: 'own', log: 'own-restore', init: () => ({ S: S7(), hist: [{ k: 'out', t: "# index.html: menyu yo'qoldi · style.css: yangi tugma rangi", c: 'd' }] }), sample: 'git restore index.html',
    actions: [{ label: TX.ui.again, act: () => S7() }],
    checks: [
      (S) => /<nav>/.test(fileOf(S, 'index.html')),
      (S) => /#16A34A/.test(headOf(S, 'style.css')) && /<nav>/.test(headOf(S, 'index.html')),
      (S) => clean(S)
    ],
    why: (line, res, S0, S) => {
      if (!/#16A34A/.test(fileOf(S, 'style.css')) && !/#16A34A/.test(headOf(S, 'style.css'))) return 'lostGood';
      if (isGit(res, 'commit') && !/<nav>/.test(headOf(S, 'index.html'))) return 'savedBad';
      const k = whyRestore(line, res); return k ? (typeof k === 'string' ? C.s3.why[k] : k) : null;
    },
    view: (term, f) => <Z term={term} f={f} /> },
  { id: 's8', code: 'QUIZ', kind: 'tf', log: 'tf-restore' },
  { id: 'e2', code: 'ACHIEVEMENT', kind: 'final', view: () => { const x = gkHist(BROKE(H4()), ['git restore index.html', 'git log --oneline']); return <Z term={{ hist: x.hist, S: x.S, typed: null }} page={false} />; } }
]);
