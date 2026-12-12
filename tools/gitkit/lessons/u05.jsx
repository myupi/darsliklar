// УРОК 5 «История: log и diff» (lessons/git/03q1-istoriya.jsx). Решение — docs/resheniya-git/urok-05/03-reshenie.md.
// Терминал + «Tarix» (4 commit сайта Коди) + окно сайта. Строки ответа Git можно нажимать (найти commit, автора, строку diff).
const META = {
  lessonId: 'git-03q1-istoriya',
  module: 'git-m2',
  lessonTitle: TX.meta
};
const P = (uz, ru, en) => L3(uz, ru, en);
const C = gkC(TX, {
  s1: { eyebrow: P("Nima o'zgardi?", 'Что изменилось?', 'What changed?'), ask: P("Kodi saytida nimadir o'zgardi", 'На сайте Коди что-то изменилось', "Something changed on Kodi's site") },
  s2: { eyebrow: P('git log', 'git log', 'git log'), ask: P('Tarix qanday ko\'rinishini kuzating', 'Смотри, как выглядит история', 'Watch what the history looks like'),
    askDone: P('Eng yangisi tepada', 'Самый новый — сверху', 'The newest is on top') },
  s3: { eyebrow: P("Nima bo'ladi?", 'Что будет?', 'What happens?'), askDone: P("Tarixni to'g'ri o'qidingiz", 'История прочитана верно', 'You read the history right'),
    right: [P("To'g'ri!", 'Верно!', 'Right!'), P('Barakalla!', 'Молодец!', 'Well done!'), P("Zo'r!", 'Здорово!', 'Great!')] },
  s4: { eyebrow: P('Tarixni ochamiz', 'Открываем историю', 'Opening the history'), askDone: P('Tarix ochildi', 'История открыта', 'The history is open'),
    hints: [P("log so'zidan keyin nima kerak? Ikki minus va bir so'z.", 'Что нужно после log? Два минуса и одно слово.', 'What goes after log? Two minuses and one word.'), P('Qisqa tarix: git log --oneline. To\'liq tarix: git log.', 'Коротко: git log --oneline. Полностью: git log.', 'Short: git log --oneline. Full: git log.')],
    right: [P('Barakalla! Har bir commit bitta qatorda.', 'Молодец! Каждый commit в одной строке.', 'Well done! Each commit on one line.'), P("Zo'r! Bu to'liq tarix.", 'Здорово! Это полная история.', "Great! That's the full history.")] },
  s5: { eyebrow: P('Versiyani topamiz', 'Ищем версию', 'Finding a version'), askDone: P('Versiya topildi', 'Версия найдена', 'The version is found') },
  s6: { eyebrow: P('git diff', 'git diff', 'git diff'), ask: P("diff nimani ko'rsatishini kuzating", 'Смотри, что показывает diff', 'Watch what diff shows'),
    askDone: P("Minus — olib tashlandi, plyus — qo'shildi", 'Минус — убрано, плюс — добавлено', 'Minus: removed, plus: added') },
  s7: { eyebrow: P("Nima bo'ladi?", 'Что будет?', 'What happens?'), askDone: P("diff'ni to'g'ri o'qidingiz", 'diff прочитан верно', 'You read the diff right'),
    right: [P("To'g'ri!", 'Верно!', 'Right!'), P('Barakalla!', 'Молодец!', 'Well done!')] },
  s8: { eyebrow: P('Detektiv', 'Детектив', 'Detective'), askDone: P('Aybdor qator topildi', 'Виноватая строка найдена', 'The guilty line is found'),
    hints: [P('Oldin git diff yozing.', 'Сначала напиши git diff.', 'First type git diff.'), P('Minus belgili qator olib tashlangan. Qaysi biri stilni ulardi?', 'Строка с минусом убрана. Какая из них подключала стиль?', 'A minus line was removed. Which one linked the style?')] },
  e1: { eyebrow: P('Xulosa', 'Итог', 'Summary'), eyebrowNext: TX.e1.eyebrow,
    roles: [P('log --oneline — qisqa tarix', 'log --oneline — короткая история', 'log --oneline: a short history'), P('eng yangisi tepada', 'самое новое сверху', 'the newest on top'),
      P("diff — nima o'zgardi", 'diff — что изменилось', 'diff: what changed'), P("minus — olib tashlandi, plyus — qo'shildi", 'минус — убрано, плюс — добавлено', 'minus: removed, plus: added')] }
});
const H4 = () => gkSiteHist(GK_H4);
const site = (S) => gkSiteFiles(S);
const TH = ({ term, f, typed, page, outTap }) => (
  <>
    {f ? <GkInTerm term={term} f={f} /> : <GTerm hist={term.hist} prompt={gkPrompt(term.S)} typed={term.typed !== null ? term.typed : typed} outTap={outTap} />}
    <div className="gk-col">
      <GGraph R={gkSiteRp(term.S) ? gkSiteRp(term.S).R : null} small />
      {page !== false ? <GPage files={page || site(term.S)} cls="gk-ph-low" /> : null}
    </div>
  </>
);
const isGit = (res, sub) => !res.code && res.argv && res.argv[0] === 'git' && res.argv[1] === sub;
function whyLog(line, res) {
  const t = String(line || '').trim();
  if (!t) return 'empty';
  if (GK_CYR.test(t)) return P("Klaviatura ruschada qolibdi: lotin harflari bilan yozing.", 'Раскладка русская: пиши латиницей.', 'The keyboard is in Russian: type in Latin letters.');
  if (/^git\S/i.test(t) || /^git\s+log-/i.test(t)) return P("So'zlar orasida bo'sh joy kerak.", 'Между словами нужен пробел.', 'Words need a space between them.');
  if (/\s-oneline\b/.test(t)) return 'oneDash';
  if (/--\s+oneline/.test(t)) return 'space';
  if (/--online/.test(t)) return 'online';
  if (res.r && res.r.near) return P("Git bu so'zni tanimadi. Uning javobini o'qing.", 'Git не узнал слово. Прочитай его ответ.', "Git didn't know the word. Read its answer.");
  return null;
}
const MSG_NO = { 'Add first version': 0, 'Add menu': 1, 'Add contacts': 2 };
const W1 = () => { const S = H4(); return { S: S, hist: [] }; };

const SCREENS = gkScreens([
  { id: 's1', code: 'HOOK', kind: 'show', init: () => ({ S: GK_ED.hello(H4()), hist: [] }),
    script: [{ cmd: 'git status' }, { say: 0, pose: 'think' }, { say: 1, pose: 'wonder' }],
    view: (term) => <TH term={term} /> },
  { id: 's2', code: 'SHOW', kind: 'show', init: W1,
    script: [{ cmd: 'git log' }, { say: 0 }, { cmd: 'git log --oneline' }, { say: 1, pose: 'point' }, { say: 2, pose: 'point' }],
    view: (term) => <TH term={term} page={false} /> },
  { id: 's3', code: 'PREDICT', kind: 'predict', log: 'predict-log', view: (term, ph) => <TH term={term} typed={ph.typed} page={false} />,
    rounds: [
      { init: W1, cmd: 'git log --oneline', a: 2, q: P('Commit 4 ta. git log --oneline nechta qator chiqaradi?', 'Commit — 4. Сколько строк выведет git log --oneline?', 'There are 4 commits. How many lines will git log --oneline print?'),
        opts: [P('1 ta', '1', '1'), P('3 ta', '3', '3'), P('4 ta', '4', '4'), P('8 ta', '8', '8')] },
      { init: W1, cmd: 'git log --oneline', a: 3, q: P('Eng tepada qaysi qator turadi?', 'Какая строка будет сверху?', 'Which line will be on top?'), code: true,
        opts: [L3('Add first version', 'Add first version', 'Add first version'), L3('Add menu', 'Add menu', 'Add menu'), L3('Change colour', 'Change colour', 'Change colour'), L3('Add contacts', 'Add contacts', 'Add contacts')] },
      { init: () => gkHist(H4(), ['git log --oneline']), a: 1, q: P('Tepada «HEAD -> main» yozuvi. U nimani bildiradi?', 'Сверху надпись «HEAD -> main». Что она значит?', 'On top it says “HEAD -> main”. What does it mean?'),
        opts: [P('Bu eng birinchi commit', 'Это самый первый commit', 'This is the very first commit'), P('Biz shu yerdamiz: main ning oxirgi versiyasi', 'Мы здесь: последняя версия main', "We're here: the latest version of main"), P('Bu xato xabari', 'Это сообщение об ошибке', 'This is an error message'), P('Bu muallifning ismi', 'Это имя автора', "This is the author's name")] }
    ] },
  { id: 's4', code: 'LEVEL-1', kind: 'fill', log: 'log-fill', view: (term, f) => <TH term={term} f={f} page={false} />,
    rounds: [
      { init: W1, sample: 'git log --oneline', goal: (res) => isGit(res, 'log') && res.argv.indexOf('--oneline') >= 0, why: whyLog },
      { keep: true, sample: 'git log', goal: (res) => isGit(res, 'log') && res.argv.indexOf('--oneline') < 0, why: whyLog }
    ] },
  { id: 's5', code: 'LEVEL-2', kind: 'tap', log: 'find-commit',
    rounds: [
      { init: () => gkHist(H4(), ['git log']), ask: TX.s4.ask.R2q, can: (h) => !!h.author || !!h.body || /^Date/.test(h.t) || !!h.hash,
        ok: (h, i, hist) => !!h.author && hist.findIndex((x) => x.author) === i,
        no: (h) => (h.author ? P('Bu ham muallif qatori, lekin eskiroq commitniki. Eng yangisi tepada.', 'Это тоже строка автора, но у более старого commit. Самый новый — сверху.', "That's an author line too, but of an older commit. The newest is on top.") : P("Bu qatorda muallif yo'q. Author so'zli qatorni toping.", 'В этой строке нет автора. Найди строку со словом Author.', 'No author on this line. Find the line with the word Author.')),
        right: P("To'g'ri! Muallif shu qatorda yozilgan.", 'Верно! Автор записан в этой строке.', 'Right! The author is written on this line.') },
      { init: () => gkHist(H4(), ['git log --oneline']), ask: P("Rang o'zgargan commit qatorini bosing", 'Нажми строку commit, где поменяли цвет', 'Tap the commit line where the colour changed'),
        can: (h) => !!h.hash, ok: (h) => h.msg === 'Change colour', no: (h) => (MSG_NO[h.msg] !== undefined ? TX.s5.no.first[MSG_NO[h.msg]] : null), right: TX.s5.right }
    ],
    side: (term, x) => { const hs = term.hist; const h = x.sel !== null && x.sel !== undefined ? hs[x.sel] : null; const snap = h && h.hash ? gkSnapOf(term.S, h.hash) : null;
      return <div className="gk-col"><GGraph R={gkSiteRp(term.S).R} sel={h && h.hash} small />{snap ? <GPage files={snap} url={h.hash} cls="gk-ph-low" /> : null}</div>; } },
  { id: 's6', code: 'SHOW', kind: 'show', init: W1,
    script: [{ act: (t) => { t.set(GK_ED.hello(t.get())); t.setHist((h) => h.concat([{ k: 'out', t: "# index.html o'zgardi", c: 'd' }])); }, wait: 700 }, { say: 0 },
      { cmd: 'git diff' }, { say: 1, pose: 'point' }, { cmd: 'git add .' }, { cmd: 'git diff' }, { say: 2, pose: 'rule' }],
    view: (term) => <TH term={term} /> },
  { id: 's7', code: 'PREDICT', kind: 'predict', log: 'predict-diff', view: (term, ph) => <TH term={term} typed={ph.typed} page={false} />,
    rounds: [
      { init: () => ({ S: gkSub('style.css', '#FA4F28', 'green')(H4()), hist: [{ k: 'out', t: "# style.css: #FA4F28 → green", c: 'd' }] }), cmd: 'git diff', a: 0, code: true,
        q: P("Rang green bo'ldi. diff nima ko'rsatadi?", 'Цвет стал green. Что покажет diff?', 'The colour became green. What will diff show?'),
        opts: [L3('- color: #FA4F28;  + color: green;', '- color: #FA4F28;  + color: green;', '- color: #FA4F28;  + color: green;'), L3('+ color: green;', '+ color: green;', '+ color: green;'), L3('- color: #FA4F28;', '- color: #FA4F28;', '- color: #FA4F28;'), P("Hech narsa", 'Ничего', 'Nothing')],
        twin: { init: () => ({ S: gkSet(H4(), 'index.html', (L) => L.filter((t) => !/<p>Men Kodi/.test(t))), hist: [{ k: 'out', t: "# index.html: <p> o'chirildi", c: 'd' }] }), cmd: 'git diff', a: 2, code: true,
          q: P("Endi qator o'chirildi. diff nima ko'rsatadi?", 'Теперь строку удалили. Что покажет diff?', 'Now a line was deleted. What will diff show?'),
          opts: [L3('+ <p>Men Kodi…</p>', '+ <p>Men Kodi…</p>', '+ <p>Men Kodi…</p>'), P('Hech narsa', 'Ничего', 'Nothing'), L3('- <p>Men Kodi…</p>', '- <p>Men Kodi…</p>', '- <p>Men Kodi…</p>'), P('Qizil xabar', 'Красная ошибка', 'A red error')] } },
      { init: () => gkHist(gkSub('style.css', '#FA4F28', 'green')(H4()), ['git add .']), cmd: 'git diff', a: 1,
        q: P("O'zgarish add qilindi. Endi git diff nima ko'rsatadi?", 'Изменение добавлено (add). Что покажет git diff?', 'The change was added. What will git diff show now?'),
        opts: [P("O'sha minus va plyus qatorlar", 'Те же строки с минусом и плюсом', 'The same minus and plus lines'), P("Bo'sh: hech narsa chiqmaydi", 'Пусто: ничего не выведет', 'Empty: nothing is printed'), P('Faqat plyus qator', 'Только строку с плюсом', 'Only the plus line'), P('Qizil xabar', 'Красная ошибка', 'A red error')] }
    ] },
  { id: 's8', code: 'CHECK', kind: 'tap', log: 'diff-detective',
    rounds: [
      { init: () => gkHist(GK_ED.unlink(H4()), ['git status']), ask: TX.s8.ask,
        input: { ask: P("diff bilan nima o'zgarganini ko'ring", 'Посмотри через diff, что изменилось', 'Use diff to see what changed'), sample: 'git diff', goal: (res) => isGit(res, 'diff'), why: whyLog,
          then: P('Endi saytni buzgan qatorni bosing.', 'Теперь нажми строку, которая сломала сайт.', 'Now tap the line that broke the site.') },
        can: (h) => /^[-+ ]/.test(h.t || '') && !/^(---|\+\+\+)/.test(h.t || '') && /</.test(h.t || ''),
        ok: (h) => /^-.*<link/.test(h.t || ''), no: () => 'other' }
    ],
    side: (term) => <div className="gk-col"><GPage files={site(term.S)} /></div> },
  { id: 'e1', code: 'ACHIEVEMENT', kind: 'final', view: () => { const x = gkHist(GK_ED.unlink(H4()), ['git diff']); return <TH term={{ hist: x.hist, S: x.S, typed: null }} page={false} />; } }
]);
