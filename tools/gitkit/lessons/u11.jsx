// УРОК 11 «GitHub Pages: сайт по ссылке» (lessons/git/06q1-pages-i-pull.jsx). Решение — docs/resheniya-git/urok-11/03-reshenie.md.
// Pages — в симуляторе GitHub (gk-hub.jsx); сборка ускорена (~2,5 с вместо минуты). Регистр букв: компьютер прощает, сервер Pages — нет.
const META = {
  lessonId: 'git-06q1-pages-i-pull',
  module: 'git-m4',
  lessonTitle: TX.meta
};
const P = (uz, ru, en) => L3(uz, ru, en);
const C = gkC(TX, {
  s1: { steps: TX.s1.say, eyebrow: P('Havola', 'Ссылка', 'The link'), ask: P("Do'st havolani ochdi. Nimani ko'rdi?", 'Друг открыл ссылку. Что он увидел?', 'A friend opened the link. What did they see?') },
  s2: { eyebrow: P('GitHub Pages', 'GitHub Pages', 'GitHub Pages'), ask: P("Pages qanday yoqilishini kuzating", 'Смотри, как включают Pages', 'Watch how Pages is turned on'), askDone: P('Sayt havola orqali ochildi', 'Сайт открылся по ссылке', 'The site opened by its link') },
  s3: { eyebrow: P('Yoqing', 'Включи', 'Turn it on'), ask: P('Pages ni yoqing: Settings, keyin Pages', 'Включи Pages: Settings, потом Pages', 'Turn on Pages: Settings, then Pages'), askDone: P('Havola tayyor', 'Ссылка готова', 'The link is ready'),
    hints: [P("Ko'rsatkichga qarang: Settings, keyin chapda Pages.", 'Смотри на указатель: Settings, потом слева Pages.', 'Follow the pointer: Settings, then Pages on the left.'), P("Branch: main, papka: bosh papka. Keyin Save.", 'Ветка — main, папка — / (root), потом Save.', 'Branch main, folder / (root), then Save.')] },
  s4: { eyebrow: P('Yangilash', 'Обновление', 'Updating'), ask: P('Sayt qanday yangilanishini kuzating', 'Смотри, как обновляется сайт', 'Watch how the site updates'), askDone: P('Sayt push dan keyin yangilanadi', 'Сайт обновляется после push', 'The site updates after push') },
  s5: { eyebrow: P("Nima bo'ladi?", 'Что будет?', 'What happens?'), ask: P('Havola nima ko\'rsatadi?', 'Что покажет ссылка?', 'What will the link show?'), askDone: P('Pages qoidalari aniq', 'Правила Pages понятны', 'The Pages rules are clear'),
    right: [P("To'g'ri! Pages bosh papkadan index.html faylini qidiradi.", 'Верно! Pages ищет index.html в корне.', 'Right! Pages looks for index.html in the root folder.'), P("To'g'ri! Internetda Kodi.png va kodi.png boshqa-boshqa fayl.", 'Верно! В интернете Kodi.png и kodi.png — разные файлы.', 'Right! Online, Kodi.png and kodi.png are different files.'), P("To'g'ri! Sayt faqat push dan keyin yangilanadi.", 'Верно! Сайт обновляется только после push.', 'Right! The site updates only after push.')] },
  s6: { eyebrow: P('Detektiv', 'Детектив', 'Detective'), askDone: P('Rasm joyida', 'Картинка на месте', 'The picture is back') },
  s7: { eyebrow: P('Tuzatamiz', 'Чиним', 'Fixing'), ask: P("To'g'ri tuzatishni tanlang", 'Выбери верное исправление', 'Choose the right fix'), askDone: P('Uchala sayt ochildi', 'Все три сайта открылись', 'All three sites opened'),
    right: [P("To'g'ri! index.html kichik harflar bilan yoziladi.", 'Верно! index.html — маленькими буквами.', 'Right! index.html in small letters.'), P("To'g'ri! Bosh sahifa nomi index.html bo'ladi.", 'Верно! Главная — index.html.', 'Right! The home page is index.html.'), P("To'g'ri! Endi stil ham ulandi.", 'Верно! Теперь и оформление подключилось.', 'Right! Now the style is linked too.')] },
  s8: { eyebrow: P('Nashr', 'Публикация', 'Publishing'), ask: P("Yangilik qo'shing va uni internetda chiqaring", 'Добавь новинку и опубликуй её', 'Add something new and publish it'), askDone: P('Sayt internetda yangilandi', 'Сайт обновился в интернете', 'The site is updated online') },
  e1: { eyebrow: P('Xulosa', 'Итог', 'Summary'), eyebrowNext: TX.e1.eyebrow,
    roles: [P('Settings → Pages', 'Settings → Pages', 'Settings → Pages'), P('main va bosh papka', 'main и главная папка', 'main and the top folder'), P('index.html — bosh sahifa', 'index.html — главная страница', 'index.html: the home page'), P('yangilash — push', 'обновить — push', 'to update: push')] }
});
const URL0 = 'https://github.com/kodi/sayt.git';
const LAB = { live: TX.ui.live, building: TX.ui.building };
const R_ = (S) => gkSiteRp(S).R;
// дом: сайт на GitHub (как в конце Урока 10)
const pushedOf = (S) => gkHist(gkHubNew(S, 'sayt'), ['git remote add origin ' + URL0, 'git push -u origin main']).S;
const HOME = () => pushedOf(gkSiteHist(GK_H4));
const LIVE = () => gkPagesTick(gkPagesSet(HOME(), 'sayt', 'main', '/'), 'sayt');
const pub = (S) => gkPagesTick(S, 'sayt');
const W = (fn) => () => ({ S: fn(), hist: [] });
const NEWS = gkBody('<p>Yangilik: robot klubi ochildi!</p>');
const save = (S, ed, msg) => gkHist(ed(S), ['git add .', 'git commit -m "' + msg + '"', 'git push']).S;
// сайт с другим набором файлов (для «404» и регистра букв)
const siteWith = (fix) => { const o = {}; Object.keys(GK_SITE).forEach((k) => { o[k] = GK_SITE[k].slice(); }); fix(o); return o; };
const liveWith = (fix) => gkPagesTick(gkPagesSet(pushedOf(gkSiteHist([], { site: siteWith(fix) })), 'sayt', 'main', '/'), 'sayt');
const mv = (o, a, b) => { o[b] = o[a]; delete o[a]; };
const BIGK = () => liveWith((o) => { o['index.html'] = o['index.html'].map((t) => t.replace('rasmlar/kodi.png', 'rasmlar/Kodi.png')); });

const Term = ({ term, typed }) => (term.hist.length || term.typed || typed ? <GTerm hist={term.hist} prompt={gkPrompt(term.S)} typed={term.typed !== null && term.typed !== undefined ? term.typed : typed} /> : null);
const ShowH = ({ term, ctx, d }) => {
  const h = ghOf(ctx, d);
  const site = h.page === 'site';
  return (
    <>
      <Term term={term} />
      <div className={'gk-col' + (term.hist.length || term.typed ? '' : ' gk-wide')}>
        {site ? <><GPagesBadge term={term} lab={LAB} /><GPagesSite S={term.S} /></> : <GHub S={term.S} name="sayt" page={h.page} v={h.v} pt={h.pt} press={h.press} />}
      </div>
    </>
  );
};
// S6: строка кода и имя файла по буквам — найти, где не совпадает
const S6_CODE = ['<img src="rasmlar/', 'K', 'odi.png" alt="Kodi">'];
const S6_FILE = ['rasmlar/', 'k', 'odi.png'];
const S6_FIX = [
  P('Kodda kodi.png deb kichik harf bilan yozish', 'В коде написать kodi.png маленькой буквой', 'Write kodi.png in the code with a small letter'),
  P('rasmlar papkasini qayta nomlash', 'Переименовать папку rasmlar', 'Rename the rasmlar folder'),
  P("alt yozuvini o'chirish", 'Удалить alt', 'Delete the alt text')
];
const S6_NO = [null,
  P("Papka nomi to'g'ri: rasmlar ikkala joyda bir xil. Farq fayl nomining birinchi harfida.", 'Имя папки верное: rasmlar совпадает. Разница — в первой букве файла.', 'The folder name is fine: rasmlar matches. The difference is the first letter of the file.'),
  P("alt rasm chiqmasa yozuv ko'rsatadi, xolos. Rasm baribir topilmaydi.", 'alt только показывает подпись, если картинки нет. Картинка всё равно не найдётся.', 'alt only shows text when the picture is missing. The picture still won\'t be found.')];
function S6Detective({ p }) {
  const pick = usePick();
  const c = C.s6;
  const log = useLog();
  const [rec, put] = useRec('s6');
  const solved = !!(rec && rec.done);
  const term = useTerm(BIGK(), []);
  const [stage, setStage] = useState(solved ? 2 : 0); // 0 — найти, 1 — выбрать исправление, 2 — готово
  const [bad, setBad] = useState([]);
  const T = useGkTask([P("Harflarni birma-bir solishtiring: kodda va fayl nomida.", 'Сравни буквы по одной: в коде и в имени файла.', 'Compare the letters one by one: in the code and in the file name.'), P('Birinchi harfga qarang: katta yoki kichik?', 'Посмотри на первую букву: большая или маленькая?', 'Look at the first letter: capital or small?')], null);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.right : gkL(c.say), pose: solved ? 'cheer' : 'worried' }]);
  const canTap = useGkReady(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  useEffect(() => { if (solved) term.set(pub(save(BIGK(), gkSub('index.html', 'rasmlar/Kodi.png', 'rasmlar/kodi.png'), 'Fix photo name'))); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const tapPart = (which, i) => {
    if (!canTap || stage !== 0) return;
    if (i === 1) { T.hit(); sfx('ok', true); setStage(1); sayNow(c.fix, 'point'); return; }
    T.miss(c.no, sayNow);
  };
  const choose = (i) => {
    if (!canTap || stage !== 1 || bad.indexOf(i) >= 0) return;
    if (i !== 0) { setBad(bad.concat(i)); T.miss(S6_NO[i], sayNow); return; }
    T.hit(); sfx('ok', true); setStage(2);
    term.set(save(term.get(), gkSub('index.html', 'rasmlar/Kodi.png', 'rasmlar/kodi.png'), 'Fix photo name'));
    sayNow(c.right, 'cheer');
    tm.current = setTimeout(() => term.set(pub(term.get())), reduceMotion() ? 400 : 2200);
    put({ done: true }); log(gkRec(T, 's6', 'case-detective'));
  };
  const parts = (arr, which) => arr.map((t, i) => <button key={i} type="button" className={'g11-ch' + (i === 1 ? ' is-k' : '') + (stage > 0 && i === 1 ? ' is-ok' : '')} disabled={!canTap || stage !== 0} onClick={() => tapPart(which, i)}>{stage === 2 && i === 1 ? 'k' : t}</button>);
  const ask = stage === 2 ? c.askDone : stage === 1 ? c.fix : c.ask;
  return (
    <GkLayout p={p} c={c} speaker={speaker} canGo={canGo} ask={ask} hint={stage === 2 ? null : T.now()} err={!!T.msg} help={stage === 2 ? null : (T.next() || ask)} sceneCls={stage === 1 ? 'has-opts' : ''}>
      <div className="gk-col g11-det">
        <div className="g11-cmp">
          <span className="g11-lab">index.html</span><code className="g11-line">{parts(S6_CODE, 'code')}</code>
          <span className="g11-lab">{pick(P('Fayl', 'Файл', 'File'))}</span><code className="g11-line">{parts(S6_FILE, 'file')}</code>
        </div>
        <div className="g11-two">
          <div><span className="g11-lab">{pick(P('Kompyuterda', 'На компьютере', 'On the computer'))}</span><GPage files={gkSiteFiles(term.S)} url="sayt/index.html" h={150} /></div>
          <div><span className="g11-lab">{pick(P('Internetda', 'В интернете', 'Online'))}</span><GPagesSite S={term.S} h={150} /></div>
        </div>
      </div>
      {stage === 1 ? (
        <div className="gk-opts">{S6_FIX.map((o, i) => <button key={i} type="button" className={'kz-btn gk-opt' + (bad.indexOf(i) >= 0 ? ' is-bad' : '')} disabled={!canTap || bad.indexOf(i) >= 0} onClick={() => choose(i)}>{pick(o)}</button>)}</div>
      ) : null}
    </GkLayout>
  );
}
// 23.12.2026: подпись выводилась объектом трёх языков (gkL вместо pick) — урок падал на первом же раунде S5.
const PSite = ({ term, ph, comp }) => {
  const pick = usePick();
  return (
    <div className="gk-col">
      {comp && !ph.ran ? <><span className="g11-lab">{pick(P('Kompyuterda', 'На компьютере', 'On the computer'))}</span><GPage files={gkSiteFiles(term.S)} url="sayt/index.html" h={150} /></> : null}
      {ph.ran ? <><span className="g11-lab">{pick(P('Internetda', 'В интернете', 'Online'))}</span><GPagesSite S={term.S} h={150} /></> : null}
    </div>
  );
};
const S8_N = (S) => gkHubCount(S, 'sayt');
let S8_0 = 0;
let S8_IDX = '';
const CARDS8 = [
  { label: P("Yangilik qo'shish", 'Добавить новость', 'Add news'), act: NEWS },
  { label: P("Rang o'zgartirish", 'Сменить цвет', 'Change colour'), act: gkSub('style.css', '#2563EB', '#16A34A') },
  { label: P('Aloqa', 'Контакты', 'Contacts'), act: gkBody('<p>Telefon: +998 90 000 00 00</p>') }
];
const pagesIdx = (S) => { const f = gkPagesFiles(S, 'sayt'); return f ? JSON.stringify(f) : ''; };

const SCREENS = gkScreens([
  { id: 's1', code: 'HOOK', kind: 'show', log: 'hook-pages', init: W(HOME), script: [{ say: 0, pose: 'think' }, { say: 1, pose: 'wonder' }],
    view: (term) => <div className="gk-col gk-wide"><GHub S={term.S} name="sayt" page="repo" v={{}} /></div> },
  { id: 's2', code: 'SHOW', kind: 'show', init: W(HOME),
    script: [{ say: 0 }].concat(ghClick('tab-settings', { page: 'pages' }), ghClick('menu-pages', { page: 'pages', v: { inPages: true } }), [{ say: 1, pose: 'point' }],
      ghClick('br-main', { v: { br: 'main' } }), ghClick('dir-root', { v: { dir: '/' } }), ghClick('save', { S: (S) => gkPagesSet(S, 'sayt', 'main', '/') }), [{ say: 2, pose: 'explain' }],
      [ghSet({ S: pub }, 1800)], ghClick('visit', { page: 'site' }), [{ say: 3, pose: 'cheer' }]),
    view: (term, ctx) => <ShowH term={term} ctx={ctx} d={{ page: 'repo' }} /> },
  { id: 's3', code: 'ACTION', kind: 'hub', log: 'enable-pages', init: W(HOME), page: 'repo',
    steps: [
      { pt: 'tab-settings', do: (id) => (id === 'tab-settings' ? { page: 'pages', ok: true } : null) },
      { pt: 'menu-pages', do: (id) => (id === 'menu-pages' ? { v: { inPages: true }, ok: true } : null) },
      { pt: (X) => ((X.v.br || 'None') !== 'main' ? 'br-main' : (X.v.dir || '/') !== '/' ? 'dir-root' : 'save'),
        do: (id, val, X) => {
          if (/^br-/.test(id)) return { v: { br: val } };
          if (/^dir-/.test(id)) return { v: { dir: val } };
          if (id !== 'save') return null;
          if ((X.v.br || 'None') !== 'main') return { why: TX.s3.no.none[0] };
          if ((X.v.dir || '/') !== '/') return { why: TX.s3.no.none[1] };
          return { S: gkPagesSet(X.S, 'sayt', 'main', '/'), later: { S: pub, ms: 2500 }, ok: true };
        } }
    ],
    view: (term, x) => <div className="gk-col gk-wide">{x.hub}</div> },
  { id: 's4', code: 'SHOW', kind: 'show', init: W(LIVE),
    script: [{ say: 0 }, { act: (t) => t.set(NEWS(t.get())), wait: 600 }, { cmd: 'git add .' }, { cmd: 'git commit -m "Add news"' }, { cmd: 'git push' },
      ghSet({ page: 'site' }, 600), { say: 1, pose: 'think' }, ghSet({ page: 'site', S: pub }, 2200), { say: 2, pose: 'rule' }],
    view: (term, ctx) => <ShowH term={term} ctx={ctx} d={{ page: 'site' }} /> },
  { id: 's5', code: 'PREDICT', kind: 'predict', log: 'predict-pages',
    rounds: [
      { init: W(() => liveWith((o) => mv(o, 'index.html', 'src/index.html'))), a: 0,
        q: P("index.html src papkasida yotibdi. Havola nima ko'rsatadi?", 'index.html лежит в папке src. Что покажет ссылка?', 'index.html is in the src folder. What will the link show?'),
        opts: [P("404 — sahifa topilmadi", '404 — страница не найдена', '404: page not found'), P('Sayt ochiladi', 'Сайт откроется', 'The site opens'), P("Fayllar ro'yxati", 'Список файлов', 'A list of files'), P("Bo'sh, rangli sahifa", 'Пустая цветная страница', 'An empty coloured page')],
        view: (term, ph) => <><GHubFiles S={term.S} hl={['src/index.html']} /><PSite term={term} ph={ph} /></> },
      { init: W(BIGK), a: 1,
        q: P("Kodda Kodi.png, fayl esa kodi.png. Nima bo'ladi?", 'В коде Kodi.png, а файл — kodi.png. Что будет?', 'The code says Kodi.png, the file is kodi.png. What happens?'),
        opts: [P("Rasm hamma joyda ko'rinadi", 'Картинка видна везде', 'The picture shows everywhere'), P('Kompyuterda bor, internetda buziladi', 'На компьютере есть, в интернете сломана', 'It shows on the computer, breaks online'), P('Hamma joyda buziladi', 'Везде сломана', 'It breaks everywhere'), P("Pages o'zi nomini to'g'rilaydi", 'Pages сам исправит имя', 'Pages fixes the name itself')],
        view: (term, ph) => <><GFile name="index.html" lines={['<img src="rasmlar/Kodi.png" alt="Kodi">']} hl={[0]} /><PSite term={term} ph={ph} comp /></> },
      { init: () => ({ S: gkHist(NEWS(LIVE()), ['git add .']).S, hist: [] }), cmd: 'git commit -m "Add news"', a: 0,
        q: P("Commit qildik, push qilmadik. Havolada-chi?", 'Сделали commit, без push. А по ссылке?', 'We committed but did not push. And at the link?'),
        opts: [P('Sayt eski', 'Сайт старый', 'The site is old'), P('Yangilik chiqadi', 'Появится новость', 'The news appears'), P("Bo'sh sahifa", 'Пустая страница', 'An empty page'), P('404', '404', '404')],
        view: (term, ph) => <><GTerm hist={term.hist} prompt={gkPrompt(term.S)} typed={term.typed !== null ? term.typed : ph.typed} /><PSite term={term} ph={ph} /></> }
    ] },
  { id: 's6', code: 'DETECTIVE', Comp: S6Detective },
  { id: 's7', code: 'LEVEL-2', kind: 'predict', log: 'fix-pages',
    rounds: [
      { init: W(() => liveWith((o) => mv(o, 'index.html', 'Index.html'))), a: 2, no: TX.s7.why.R1,
        q: P('Havola 404 beryapti. Nima qilamiz?', 'Ссылка даёт 404. Что делаем?', 'The link gives 404. What do we do?'),
        opts: [P('Faylni o\'chirib tashlash', 'Удалить файл', 'Delete the file'), P('Index.HTML deb nomlash', 'Назвать Index.HTML', 'Name it Index.HTML'), P('index.html deb nomlash', 'Назвать index.html', 'Name it index.html'), P('Kutish', 'Подождать', 'Wait')],
        view: (term) => <><GHubFiles S={term.S} hl={['Index.html']} /><div className="gk-col"><GPagesSite S={term.S} h={140} /></div></> },
      { init: W(() => liveWith((o) => mv(o, 'index.html', 'bosh.html'))), a: 1, no: TX.s7.why.R2,
        q: P('Bosh sahifa bosh.html. Havola 404. Nima qilamiz?', 'Главная — bosh.html. Ссылка — 404. Что делаем?', 'The home page is bosh.html. The link is 404. What do we do?'),
        opts: [P('main.html deb nomlash', 'Назвать main.html', 'Name it main.html'), P('index.html deb nomlash', 'Назвать index.html', 'Name it index.html'), P('Papkaga solish', 'Положить в папку', 'Put it in a folder'), P("Pages ni o'chirib yoqish", 'Выключить и включить Pages', 'Turn Pages off and on')],
        view: (term) => <><GHubFiles S={term.S} hl={['bosh.html']} /><div className="gk-col"><GPagesSite S={term.S} h={140} /></div></> },
      { init: W(() => liveWith((o) => { o['index.html'] = o['index.html'].map((t) => t.replace('href="style.css"', 'href="Style.css"')); })), a: 0, no: TX.s7.why.R3,
        q: P("Kodda Style.css, fayl style.css. Sayt bezaksiz. Nima qilamiz?", 'В коде Style.css, файл — style.css. Сайт без оформления. Что делаем?', 'The code says Style.css, the file is style.css. No styling. What do we do?'),
        opts: [P('Kodda style.css deb yozish', 'Написать в коде style.css', 'Write style.css in the code'), P('Rangni o\'zgartirish', 'Поменять цвет', 'Change the colour'), P("link qatorini o'chirish", 'Удалить строку link', 'Delete the link line'), P('Yana push qilish', 'Ещё раз push', 'Push again')],
        view: (term) => <><GFile name="index.html" lines={['<link rel="stylesheet" href="Style.css">']} hl={[0]} /><div className="gk-col"><GPagesSite S={term.S} h={140} /></div></> }
    ] },
  { id: 's8', code: 'CHECK', kind: 'own', log: 'own-pages', sample: 'git push',
    init: () => { const S = LIVE(); S8_0 = S8_N(S); S8_IDX = pagesIdx(S); return { S: S, hist: [] }; },
    actions: CARDS8.map((c) => ({ label: c.label, act: c.act })),
    checks: [
      (S) => R_(S).order.length > S8_0,
      (S) => S8_N(S) > S8_0,
      (S) => { const h = gkHubRepo(S, 'sayt'); return S8_N(S) > S8_0 && h.pages.state === 'live' && h.pages.at === gkHubTip(S, 'sayt', 'main'); },
      (S) => S8_N(S) > S8_0 && pagesIdx(S) !== S8_IDX
    ],
    why: (line, res) => {
      if (res.r && res.r.upToDate) return P("Yuboradigan yangi commit yo'q. Oldin o'zgartiring, add va commit qiling.", 'Нечего отправлять: сначала измени, add и commit.', 'Nothing new to send: change, add and commit first.');
      return null;
    },
    store: { key: 'git11', val: (S) => ({ url: 'https://' + GH_PAGES(S, 'sayt') }) }, artifact: { type: 'git-pages', url: 'https://kodi.github.io/sayt/' },
    view: (term, f) => <><GkInTerm term={term} f={f} /><div className="gk-col"><GPagesBadge term={term} lab={LAB} auto /><GPagesSite S={term.S} h={150} /></div></> },
  { id: 'e1', code: 'ACHIEVEMENT', kind: 'final', view: () => { const S = LIVE(); return <div className="gk-col gk-wide"><GPagesBadge term={{ S: S, set: () => {}, get: () => S }} lab={LAB} /><GPagesSite S={S} /></div>; } }
]);
