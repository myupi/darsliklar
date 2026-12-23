// УРОК 12 «clone и pull: дома и в школе» (lessons/git/06q2-pages-i-pull.jsx). Решение — docs/resheniya-git/urok-12/03-reshenie.md.
// Два компьютера — «Uy» и «Maktab»: оба состояния живут в одном S (второй — в S.other с историей терминала), GitHub общий (S.hub).
const META = {
  lessonId: 'git-06q2-pages-i-pull',
  module: 'git-m4',
  lessonTitle: TX.meta
};
const P = (uz, ru, en) => L3(uz, ru, en);
const C = gkC(TX, {
  h2: { eyebrow: P('Maktabda', 'В школе', 'At school'), ask: P("Nima paydo bo'ladi? Tanlang", 'Что появится? Выбери', 'What will appear? Choose') },
  s1: { eyebrow: P('clone', 'clone', 'clone'), ask: P("clone qanday ishlashini kuzating", 'Смотри, как работает clone', 'Watch how clone works'), askDone: P("Sayt maktab kompyuterida", 'Сайт на школьном компьютере', 'The site is on the school computer') },
  s2: { eyebrow: P('pull', 'pull', 'pull'), ask: P("Maktabdan uyga: kuzating", 'Из школы домой: смотри', 'From school to home: watch'), askDone: P('Uy ham yangilandi', 'Дом тоже обновился', 'Home is updated too') },
  s3: { eyebrow: P("Nima bo'ladi?", 'Что будет?', 'What happens?'), askDone: P('clone, pull va push aniq', 'clone, pull и push понятны', 'clone, pull and push are clear'),
    right: [P("To'g'ri! origin allaqachon bor.", 'Верно! origin уже есть.', 'Right! origin is already there.'), P("To'g'ri! pull gacha uyda eski sayt.", 'Верно! До pull дома старый сайт.', 'Right! Until pull, home has the old site.'), P("To'g'ri! Git maktabdagi ishni asradi.", 'Верно! Git сберёг школьную работу.', 'Right! Git kept the school work safe.')] },
  s4: { eyebrow: P('Yozamiz', 'Пишем', 'Typing'), askDone: P('Ikkala kompyuter bir xil', 'Оба компьютера одинаковые', 'Both computers match'),
    hints: [P("Kerakli buyruq: clone, cd yoki pull.", 'Нужная команда: clone, cd или pull.', 'The command you need: clone, cd or pull.'), P("Manzilni GitHub sahifasidagi nusxalash tugmasi beradi.", 'Адрес даст кнопка копирования на GitHub.', 'The copy button on GitHub gives the address.')],
    right: [P("To'g'ri! Sayt butun tarixi bilan keldi.", 'Верно! Сайт пришёл со всей историей.', 'Right! The site came with its whole history.'), P("To'g'ri! Endi siz sayt papkasidasiz.", 'Верно! Теперь ты в папке сайта.', "Right! Now you're in the site folder."), P("Zo'r! Maktabdagi o'zgarish uyga keldi.", 'Здорово! Школьная правка пришла домой.', 'Great! The school change came home.')] },
  s5: { eyebrow: P('rejected', 'rejected', 'rejected'), ask: P("push qabul qilinmasa nima qilamiz? Kuzating", 'Что делать, если push не принят? Смотри', "What if push isn't accepted? Watch"), askDone: P('Ikki tarix birlashdi', 'Две истории соединились', 'The two histories are joined') },
  s6: { eyebrow: P('Bir kun', 'Один день', 'One day'), ask: P('Qatorlarni bajarilish tartibida bosing', 'Нажми строки в порядке выполнения', 'Tap the lines in the order they run'), askDone: P('Kun muvaffaqiyatli', 'День удался', 'A good day'),
    right: P("Zo'r! Oldin pull, oxirida push.", 'Здорово! Сначала pull, в конце push.', 'Great! pull first, push last.') },
  s7: { eyebrow: P('Tuzatamiz', 'Чиним', 'Fixing'), ask: P('Muammoli qatorni bosing', 'Нажми строку с проблемой', 'Tap the line with the problem'), askDone: P('Hammasi ishladi', 'Всё сработало', 'Everything worked'),
    why: { R1: TX.s7.why.R1, R2: TX.s7.why.R2, R3: TX.s7.why.R3, below: P("Bu qator hali ishlamadi. Muammo tepada.", 'Эта строка ещё не запускалась. Проблема выше.', "This line hasn't run yet. The problem is above.") } },
  s8: { eyebrow: P('Ikki kompyuter', 'Два компьютера', 'Two computers'), ask: P("Maktabda oling, tugma bilan yangilik qo'shing, yuboring; uyda olib keling", 'В школе забери, добавь новинку, отправь; дома забери', 'Get it at school, add something, send it; bring it home'), askDone: P('Ikkala kompyuterda yangilik', 'Новинка на обоих компьютерах', 'The update is on both computers') },
  e2: { eyebrow: P('Xulosa', 'Итог', 'Summary'), eyebrowNext: TX.e2.eyebrow }
});
const URL0 = 'https://github.com/kodi/sayt.git';
const R_ = (S, at) => { const x = gkRepoOf(S, at || GK_PP); return x ? x.R : null; };
const afterH1 = (line) => (S) => gkSet(S, 'index.html', (L) => { const i = L.findIndex((t) => /<h1>/.test(t)); L.splice(i + 1, 0, '  ' + line); return L; });
const SCHOOL_NEWS = afterH1('<p>Maktabdan yangilik!</p>');
const FOOTER = gkBody('<footer>Kodi, 2026</footer>');
// ── два компьютера ──
const pcSwap = (S, hist) => {
  const o = S.other; if (!o) return { S, hist };
  const me = gkCopy(S); delete me.other;
  const nx = gkCopy(o.S); nx.hub = gkCopy(S.hub); nx.other = { S: me, hist: hist || [] };
  return { S: nx, hist: o.hist || [] };
};
const pcOf = (S, pc) => (S.pc === pc ? S : S.other && S.other.S);
const homeBase = () => { const S = gkHist(gkHubNew(gkSiteHist(GK_H4), 'sayt'), ['git remote add origin ' + URL0, 'git push -u origin main']).S; S.pc = 'home'; return S; };
const schoolOf = (hub, cloned) => { let S = gkWorld({ site: null, hub: gkCopy(hub), cwd: ['Desktop'] }); if (cloned) S = gkHist(S, ['git clone ' + URL0, 'cd sayt']).S; S.pc = 'school'; return S; };
// пара: at — какой компьютер сейчас; f(home, school) → [home, school] — подготовка
const pair = (at, f) => {
  let H = homeBase(); let Sc = schoolOf(H.hub, true);
  if (f) { const r = f(H, Sc); H = r[0]; Sc = r[1]; }
  const hub = at === 'home' ? H.hub : Sc.hub; H.hub = gkCopy(hub); Sc.hub = gkCopy(hub);
  const me = at === 'home' ? H : Sc; const ot = at === 'home' ? Sc : H;
  me.other = { S: ot, hist: [] }; return me;
};
const schoolPushed = (H, Sc) => { const s = gkHist(SCHOOL_NEWS(Sc), ['git add .', 'git commit -m "Add school news"', 'git push']).S; H.hub = gkCopy(s.hub); return [H, s]; };
const W = (fn) => () => ({ S: fn(), hist: [] });
const hubTip = (S) => gkHubTip(S, 'sayt', 'main');
const locTip = (S) => { const R = R_(S); return R ? R.br.main : null; };
const hubR = (S) => { const h = gkHubRepo(S, 'sayt'); if (!h) return null; const order = Object.values(h.commits).sort((x, y) => x.n - y.n).map((c) => c.id); return { commits: h.commits, order, br: Object.assign({}, h.br), head: '-' }; };

const PcTabs = ({ S, onTap }) => {
  const pick = usePick();
  return (
    <div className="g12-tabs" role="tablist">
      {['home', 'school'].map((k) => (
        <button key={k} type="button" role="tab" aria-selected={S.pc === k} className={'g12-tab' + (S.pc === k ? ' is-on' : '')} disabled={!onTap} onClick={() => onTap && onTap(k)}>
          <i className={'g12-ico is-' + k} aria-hidden="true" />{pick(k === 'home' ? TX.ui.home : TX.ui.school)}
        </button>
      ))}
    </div>
  );
};
// граф выбранного компьютера и граф GitHub
const Graphs = ({ S }) => {
  const pick = usePick();
  const R = R_(S);
  return (
    <>
      <GGraph R={R} small title={pick(S.pc === 'home' ? TX.ui.home : TX.ui.school)} remote={R && hubTip(S) ? { main: hubTip(S) } : null} />
      <GGraph R={hubR(S)} small title="GitHub" cls="g12-hubg" />
    </>
  );
};
const swapIn = (term) => (to) => { if (to !== term.S.pc) { const r = pcSwap(term.get(), term.hist); term.reset(r.S, r.hist); sfx('tap', true); } };
const PcView = ({ term, typed, f, tap, tree }) => (
  <>
    {f ? <GkInTerm term={term} f={f} /> : <GTerm hist={term.hist} prompt={gkPrompt(term.S)} typed={term.typed !== null && term.typed !== undefined ? term.typed : typed} />}
    <div className="gk-col">
      <PcTabs S={term.S} onTap={tap ? swapIn(term) : null} />
      {tree ? <GTree S={term.S} /> : <Graphs S={term.S} />}
    </div>
  </>
);
const swapAct = { act: (t) => { const r = pcSwap(t.get(), t.hist); t.reset(r.S, r.hist); }, wait: 700 };
function whyClone(line, res, r) {
  const t = String(line || '').trim();
  if (!t) return null;
  if (GK_CYR.test(t)) return P('Klaviatura ruschada qolibdi: lotin harflari bilan yozing.', 'Раскладка русская: пиши латиницей.', 'The keyboard is in Russian: type in Latin letters.');
  if (/^git(clone|pull|push)/i.test(t) || /^cd\S/.test(t)) return P("So'zlar o'rtasida bo'sh joy kerak.", 'Между словами нужен пробел.', 'Words need a space between them.');
  if (r === 0 && /^git\s+pull/.test(t)) return P("Bu kompyuterda hali sayt yo'q. Oldin uni clone bilan oling.", 'На этом компьютере сайта ещё нет. Сначала забери его через clone.', "There's no site on this computer yet. Get it with clone first.");
  if (res.r && res.r.noUrl) return 'noUrl';
  if (res.r && res.r.exists) return 'cloneAgain';
  if (res.r && res.r.noRepo) return 'notRepo';
  if (res.r && res.r.notFound && res.code !== 127) return 'badUrl';
  if (res.r && res.r.near) return P("Git bu so'zni tanimadi. Uning javobini o'qing.", 'Git не узнал слово. Прочитай его ответ.', "Git didn't know the word. Read its answer.");
  return null;
}
const EDITOR = P("Git nom uchun muharrir ochardi. minus minus no-edit qo'shing.", 'Git открыл бы редактор для подписи — добавь --no-edit.', 'Git would open an editor for the message: add --no-edit.');
const CARDS8 = [
  { label: P("Yangilik qo'shish", 'Добавить новость', 'Add news'), act: afterH1('<p>Yangilik: robot klubi ochildi!</p>') },
  { label: P('Footer', 'Подвал', 'Footer'), act: FOOTER },
  { label: P('Aloqa', 'Контакты', 'Contacts'), act: gkBody('<p>Telefon: +998 90 000 00 00</p>') }
];
let S8_N = 0;

const SCREENS = gkScreens([
  { id: 'h2', code: 'HOOK', kind: 'guess', init: W(() => { const H = homeBase(); const S = schoolOf(H.hub, false); S.other = { S: H, hist: [] }; return S; }), cmd: 'git clone ' + URL0, a: 0,
    view: (term, ph) => <PcView term={term} typed={ph.typed} tree /> },
  { id: 's1', code: 'SHOW', kind: 'show', init: W(() => { const H = homeBase(); return schoolOf(H.hub, false); }),
    script: [{ say: 0 }].concat(ghClick('code', { v: { open: true } }), ghClick('copy', { v: { open: true, copied: true } }), [{ cmd: 'git clone ' + URL0 }, ghSet({ page: 'tree' }, 400), { say: 1, pose: 'point' }, { cmd: 'cd sayt' }, { cmd: 'git log --oneline' }, { say: 2, pose: 'explain' }, { cmd: 'git remote -v' }]),
    view: (term, ctx) => { const h = ghOf(ctx, { page: 'repo' }); return <><GTerm hist={term.hist} prompt={gkPrompt(term.S)} typed={term.typed} /><div className="gk-col">{h.page === 'tree' ? <GTree S={term.S} /> : <GHub S={term.S} name="sayt" page="repo" v={h.v} pt={h.pt} press={h.press} />}</div></>; } },
  { id: 's2', code: 'SHOW', kind: 'show', init: W(() => pair('school')),
    script: [{ say: 0 }, { act: (t) => t.set(SCHOOL_NEWS(t.get())), wait: 600 }, { cmd: 'git add .' }, { cmd: 'git commit -m "Add school news"' }, { cmd: 'git push' },
      swapAct, { say: 1, pose: 'think' }, { say: 2, pose: 'cheer' }, { cmd: 'git pull' }],
    view: (term) => <PcView term={term} /> },
  { id: 's3', code: 'PREDICT', kind: 'predict', log: 'predict-pull', view: (term, ph) => <PcView term={term} typed={ph.typed} />,
    rounds: [
      { init: W(() => pair('school')), a: 1, q: P("Maktabda clone qildik. Endi git remote add kerakmi?", 'В школе сделали clone. Нужен ли теперь git remote add?', 'We cloned at school. Do we need git remote add now?'),
        opts: [P('Ha, albatta', 'Да, обязательно', 'Yes, definitely'), P("Yo'q, origin allaqachon bor", 'Нет, origin уже есть', 'No, origin is already there'), P('Oldin push kerak', 'Сначала нужен push', 'push comes first'), P('Oldin git init kerak', 'Сначала нужен git init', 'git init comes first')] },
      { init: W(() => pair('home', schoolPushed)), a: 0, q: P("Maktabda push qildik. Uyda pull gacha sayt qanday?", 'В школе сделали push. Какой сайт дома до pull?', 'We pushed at school. What does home have before pull?'),
        opts: [P('Eski', 'Старый', 'The old one'), P('Yangi', 'Новый', 'The new one'), P("Bo'sh", 'Пустой', 'Empty'), P('Qizil xabar', 'Красная ошибка', 'A red error')] },
      { init: W(() => pair('home', (H, Sc) => { const r = schoolPushed(H, Sc); const h = gkHist(FOOTER(r[0]), ['git add .', 'git commit -m "Add footer"']).S; return [h, r[1]]; })), cmd: 'git push', a: 2,
        q: P("Uyda pull qilmay commit qildik. git push-chi?", 'Дома сделали commit без pull. А git push?', 'At home we committed without pull. And git push?'),
        opts: [P('Yuboriladi', 'Отправится', 'It gets sent'), P("Maktabdagi ish o'chadi", 'Школьная работа удалится', 'The school work is deleted'), P('Git rad etadi: rejected', 'Git откажет: rejected', 'Git refuses: rejected'), P("Hech narsa bo'lmaydi", 'Ничего не будет', 'Nothing happens')] }
    ] },
  { id: 's4', code: 'LEVEL-1', kind: 'fill', log: 'clone-pull-fill',
    view: (term, f) => (term.S.pc === 'school' && !R_(term.S)
      ? <><GkInTerm term={term} f={f} /><div className="gk-col"><PcTabs S={term.S} /><GHub S={term.S} name="sayt" page="repo" v={{ open: true }} on={(id) => { if (id === 'copy') f.setVal((f.val ? f.val.replace(/\s*$/, ' ') : '') + URL0); }} /></div></>
      : <PcView term={term} f={f} />),
    rounds: [
      { init: W(() => { const H = homeBase(); const S = schoolOf(H.hub, false); S.other = { S: H, hist: [] }; return S; }), sample: 'git clone ' + URL0, goal: (res) => !!(res.r && res.r.cloned), why: (l, res) => whyClone(l, res, 0) },
      { keep: true, sample: 'cd sayt', goal: (res, l, S0, S) => S.cwd.join('/') === GK_PP.join('/'), why: (l, res) => whyClone(l, res, 1) },
      { init: W(() => pair('home', schoolPushed)), sample: 'git pull', goal: (res, l, S0, S) => R_(S) && locTip(S) === hubTip(S),
        why: (l, res) => (/^git\s+clone/.test(String(l).trim()) && res.r && res.r.exists ? 'cloneAgain' : whyClone(l, res, 2)) }
    ] },
  { id: 's5', code: 'SHOW', kind: 'show', init: W(() => pair('home', schoolPushed)),
    script: [{ say: 0 }, { act: (t) => t.set(FOOTER(t.get())), wait: 500 }, { cmd: 'git add .' }, { cmd: 'git commit -m "Add footer"' }, { cmd: 'git push' }, { say: 1, pose: 'reassure' },
      { say: 2, pose: 'explain' }, { cmd: 'git config --global pull.rebase false' }, { cmd: 'git pull --no-edit' }, { say: 3, pose: 'rule' }, { cmd: 'git push' }],
    view: (term) => <PcView term={term} /> },
  { id: 's6', code: 'ORDER', kind: 'order', log: 'order-day', init: W(() => pair('school', (H, Sc) => { const h = gkHist(FOOTER(H), ['git add .', 'git commit -m "Add footer"', 'git push']).S; Sc.hub = gkCopy(h.hub); return [h, Sc]; })),
    ev: { "# index.html o'zgardi": SCHOOL_NEWS },
    first: 'git pull',
    cards: ['git push', 'git add .', 'git pull', 'git commit -m "Add news"', "# index.html o'zgardi"],
    goal: (S, lines) => lines[0] === 'git pull' && lines[1][0] === '#' && lines[2] === 'git add .' && /commit/.test(lines[3]) && lines[4] === 'git push',
    why: (lines) => { const iP = lines.indexOf('git pull'), iC = lines.findIndex((l) => /commit/.test(l)), iU = lines.indexOf('git push');
      if (iU < iC) return 'pushBeforeCommit'; if (iP > 0) return 'pullLast'; return null; },
    side: (term) => <div className="gk-col"><PcTabs S={term.S} /><Graphs S={term.S} /></div> },
  { id: 's7', code: 'LEVEL-2', kind: 'fix', log: 'fix-pull', side: (term) => <div className="gk-col"><PcTabs S={term.S} /><Graphs S={term.S} /></div>,
    rounds: [
      { init: W(() => gkHist(pair('home', schoolPushed), ['cd ..']).S), lines: ['cd ~', 'git pull'], bad: 0, sample: 'cd sayt', fix: (res, l, S) => locTip(S) === hubTip(S), why: () => 'R1' },
      { init: W(() => { const H = homeBase(); const S = schoolOf(H.hub, false); S.other = { S: H, hist: [] }; return S; }), lines: ['git clone'], bad: 0, sample: 'git clone ' + URL0, fix: (res) => !!(res.r && res.r.cloned), why: () => 'R2' },
      { init: W(() => { const p = pair('home', (H, Sc) => { const r = schoolPushed(H, Sc); const h = gkHist(FOOTER(r[0]), ['git add .', 'git commit -m "Add footer"']).S; return [h, r[1]]; }); p.cfg = Object.assign({}, p.cfg, { pullRebase: 'false' }); return p; }),
        lines: ['git push', 'git push'], bad: 0, sample: 'git pull --no-edit', fix: (res, l, S) => locTip(S) === hubTip(S), why: (l, res) => (res.r && res.r.editor ? EDITOR : 'R3') }
    ] },
  { id: 's8', code: 'CHECK', kind: 'own', log: 'own-two-pcs', sample: 'git clone ' + URL0,
    init: () => { const H = homeBase(); const S = schoolOf(H.hub, false); S.other = { S: H, hist: [] }; S8_N = gkHubCount(S, 'sayt'); return { S: S, hist: [] }; },
    actions: CARDS8.map((c) => ({ label: c.label, act: (S) => (R_(S) ? c.act(S) : S) })),
    checks: [
      (S) => !!R_(pcOf(S, 'school')),
      (S) => gkHubCount(S, 'sayt') > S8_N,
      (S) => gkHubCount(S, 'sayt') > S8_N && locTip(pcOf(S, 'home')) === hubTip(S),
      (S) => gkHubCount(S, 'sayt') > S8_N && locTip(pcOf(S, 'home')) === hubTip(S) && locTip(pcOf(S, 'school')) === hubTip(S)
    ],
    why: (line, res) => {
      if (res.r && res.r.editor) return EDITOR;
      if (res.r && res.r.rejected) return TX.s7.why.R3;
      const k = whyClone(line, res, -1); return k ? (typeof k === 'string' ? C.s4.why[k] : k) : null;
    },
    store: { key: 'git12', val: () => ({ done: true }) }, artifact: { type: 'git-two-pcs' },
    view: (term, f) => <PcView term={term} f={f} tap /> },
  { id: 'e2', code: 'ACHIEVEMENT', kind: 'final', view: () => { const S = gkHist(pair('home', schoolPushed), ['git pull']).S; return <div className="gk-col gk-wide"><Graphs S={S} /></div>; } }
]);
