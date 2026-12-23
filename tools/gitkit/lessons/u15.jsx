// УРОК 15 «Финальный проект: портфолио на GitHub Pages» (lessons/git/08-final-proekt.jsx; до 13.12.2026 — урок 14, 07q2). Решение — docs/resheniya-git/urok-15/03-reshenie.md.
// 12 экранов: крючок, карта, семь станций (по теме курса в новой ситуации), «что за команда?», весь путь сам, итог курса.
// Проект — папка ~/portfolio (S.proj), на GitHub — репозиторий portfolio, ссылка — https://kodi.github.io/portfolio/.
const META = {
  lessonId: 'git-08-final-proekt',
  module: 'git-m5',
  lessonTitle: TX.meta
};
const P = (uz, ru, en) => L3(uz, ru, en);
const ST = [P('Papka', 'Папка', 'Folder'), P('Saqlash', 'Сохранение', 'Saving'), P('Qutqarish', 'Спасение', 'Rescue'), P('Tajriba', 'Эксперимент', 'Experiment'), P('Konflikt', 'Конфликт', 'Conflict'), P('Internet', 'Интернет', 'Online'), P('Jamoa', 'Команда', 'Team')];
const stEye = (i) => L3(...['uz', 'ru', 'en'].map((l) => (TX.ui.station[l] || TX.ui.station.uz) + ' ' + (i + 1) + ' · ' + ST[i][l]));
const C = gkC(TX, {
  h2: { eyebrow: P('Portfolio', 'Портфолио', 'Portfolio'), ask: P('Nimadan boshlaymiz? Tanlang', 'С чего начать? Выбери', 'Where do we start? Choose') },
  s1: { steps: [TX.s1.say], eyebrow: TX.ui.map, ask: P("Yo'l xaritasini kuzating", 'Смотри на карту пути', 'Look at the route map'), askDone: P('Yetti bekat — oldinda', 'Впереди семь станций', 'Seven stations ahead') },
  s2: { eyebrow: stEye(0), askDone: P('Git papkani kuzatyapti', 'Git следит за папкой', 'Git is watching the folder'),
    why: { noDir: P("Bunday papka yo'q. ls bilan nomini tekshiring.", 'Такой папки нет. Проверь имя через ls.', 'No such folder. Check the name with ls.'),
      wrongPlace: P("Siz hali ish stolidasiz. Oldin portfolio ichiga kiring.", 'Ты ещё на рабочем столе. Сначала зайди в portfolio.', "You're still on the desktop. Go into portfolio first.") },
    right: [P("To'g'ri! Endi portfolio ichidasiz.", 'Верно! Ты в portfolio.', "Right! You're in portfolio."), P("Zo'r! Git papkani kuzatyapti.", 'Здорово! Git следит за папкой.', 'Great! Git is watching the folder.')] },
  s3: { eyebrow: stEye(1), askDone: P("Birinchi versiya Tarixda", 'Первая версия в истории', 'The first version is in the history'),
    why: { noAdd: P("Tayyorlov qutisi bo'sh: oldin git add.", 'Подготовка пуста: сначала git add.', 'Staging is empty: git add first.'), noM: P("Git nom uchun muharrir ochardi. -m va qo'shtirnoq ichida nom qo'shing.", 'Git открыл бы редактор. Добавь -m и подпись в кавычках.', 'Git would open an editor. Add -m and a message in quotes.'),
      noQuotes: P("Nomni qo'shtirnoq ichiga oling.", 'Возьми подпись в кавычки.', 'Put the message in quotes.') },
    right: [P("To'g'ri! Fayllar qutida.", 'Верно! Файлы в подготовке.', 'Right! The files are staged.'), P("Zo'r! Birinchi doiracha.", 'Здорово! Первый кружок.', 'Great! The first circle.')] },
  s4: { eyebrow: stEye(2), askDone: P('Fayl qutqarildi', 'Файл спасён', 'The file is rescued'), ask: { R1: P("O'zgarishni ko'rsatadigan buyruqni yozing", 'Напиши команду, которая покажет изменения', 'Type the command that shows the change'), R2: TX.s4.ask.R2 },
    right: [P("To'g'ri! Mana mushukning izi.", 'Верно! Вот следы кота.', "Right! There are the cat's tracks."), TX.s4.right] },
  s5: { eyebrow: stEye(3), ask: P('Qatorlarni bajarilish tartibida bosing', 'Нажми строки в порядке выполнения', 'Tap the lines in the order they run'), askDone: P('Qora mavzu main da', 'Тёмная тема в main', 'The dark theme is on main'),
    right: P("Zo'r! Tajriba branchda o'tdi va main ga qo'shildi.", 'Здорово! Эксперимент прошёл в ветке и попал в main.', 'Great! The experiment went well on a branch and joined main.') },
  s6: { eyebrow: stEye(4), askDone: P('Konflikt hal bo\'ldi', 'Конфликт решён', 'The conflict is solved'),
    right: P("Zo'r! Birlashtirish tugadi.", 'Здорово! Слияние закончено.', 'Great! The merge is finished.') },
  s7: { eyebrow: stEye(5), ask: P("Portfolio ni internetga chiqaring", 'Опубликуй портфолио', 'Publish the portfolio'), askDone: P('Portfolio internetda', 'Портфолио в интернете', 'The portfolio is online'),
    hints: [P("Ko'rsatkichga qarang: har qadam bittadan.", 'Смотри на указатель: по одному шагу.', 'Follow the pointer: one step at a time.'), P("Manzilni nusxalash tugmasi beradi.", 'Адрес даст кнопка копирования.', 'The copy button gives the address.')] },
  s8: { eyebrow: stEye(6), askDone: P("Jamoa bilan ishlay olasiz", 'Ты умеешь работать в команде', 'You can work as a team'),
    right: [P("To'g'ri! Qatorlar Files changed bo'limida.", 'Верно! Строки — в Files changed.', 'Right! The lines are in Files changed.'), P("To'g'ri! Uning commiti o'sha so'rovda.", 'Верно! Его commit в том же запросе.', 'Right! Their commit is in the same request.'), P("To'g'ri! Uyga pull olib keladi.", 'Верно! Домой приносит pull.', 'Right! pull brings it home.')] },
  s9: { eyebrow: P('Katta sinov', 'Большая проверка', 'The big test'), askDone: P('Hamma buyruq joyida', 'Все команды на месте', 'Every command is right'),
    right: [P("To'g'ri: clone!", 'Верно: clone!', 'Right: clone!'), P("To'g'ri: push!", 'Верно: push!', 'Right: push!'), P("To'g'ri: pull!", 'Верно: pull!', 'Right: pull!'), P("To'g'ri: switch -c!", 'Верно: switch -c!', 'Right: switch -c!'), P("To'g'ri: log!", 'Верно: log!', 'Right: log!')] },
  s10: { eyebrow: P("Butun yo'l", 'Весь путь', 'The whole path'), ask: P("To'rtinchi kartochkani qo'shing va saytda chiqaring", 'Добавь четвёртую карточку и опубликуй её', 'Add a fourth card and publish it'), askDone: P('Kartochka internetda', 'Карточка в интернете', 'The card is online') },
  e2: { eyebrow: P('Kurs tugadi', 'Курс пройден', 'Course complete'), eyebrowNext: TX.e2.eyebrow,
    roles: [P('papka va init', 'папка и init', 'a folder and init'), P('add va commit', 'add и commit', 'add and commit'), P('diff va restore', 'diff и restore', 'diff and restore'), P('branch va merge', 'ветка и merge', 'a branch and merge'), P('konflikt', 'конфликт', 'a conflict'), P('push va Pages', 'push и Pages', 'push and Pages'), P("so'rov va pull", 'запрос и pull', 'a request and pull')] }
});
const PRJ = 'portfolio';
const URLP = 'https://github.com/kodi/portfolio.git';
const AT = ['Desktop', PRJ];
const PF = {
  'index.html': ['<!DOCTYPE html>', '<html>', '<head>', '  <title>Portfolio</title>', '  <link rel="stylesheet" href="style.css">', '</head>', '<body>',
    '  <h1>Portfolio</h1>', "  <p>Salom! Men kod yozishni o'rganyapman.</p>", '  <div class="card">HTML sahifa</div>', '  <div class="card">CSS dizayn</div>', "  <div class=\"card\">JavaScript o'yin</div>", '</body>', '</html>'],
  'style.css': ['body { background: #FFF7F2; font-family: sans-serif; }', 'h1 { color: #FA4F28; }', '.card { display: inline-block; padding: 10px 14px; margin: 4px; border-radius: 10px; background: #fff; box-shadow: 0 2px 6px rgba(0,0,0,.12); }']
};
const R_ = (S) => { const x = gkRepoOf(S, AT); return x ? x.R : null; };
const world = () => gkWorld({ proj: PRJ, site: PF, cwd: ['Desktop'] });
const W = (fn) => () => { const x = fn(); return x && x.S ? x : { S: x, hist: [] }; };
const inited = () => gkHist(world(), ['cd portfolio', 'git init']).S;
const first = () => gkHist(inited(), ['git add .', 'git commit -m "First page"']).S;
const CAT = (S) => gkSet(S, 'index.html', (L) => { L.splice(8, 1, '  <p>jjjjkk;;;;llll  kkkk</p>'); return L; });
const DARK = gkSub('style.css', '#FFF7F2', '#1F2937');
const TITLE = (t) => gkSub('index.html', '<h1>Portfolio</h1>', '<h1>' + t + '</h1>');
const dark = () => gkHist(DARK(first()), ['git switch -c qora-tema', 'git add .', 'git commit -m "Dark theme"', 'git switch main', 'git merge qora-tema']).S;
// конфликт: в main — «Mening loyihalarim», в ветке sarlavha — «Mening ishlarim»
const CONF = () => {
  let S = gkHist(TITLE('Mening ishlarim')(gkHist(dark(), ['git switch -c sarlavha']).S), ['git add .', 'git commit -m "Title works"', 'git switch main']).S;
  S = gkHist(TITLE('Mening loyihalarim')(S), ['git add .', 'git commit -m "Title projects"']).S;
  return gkHist(S, ['git merge sarlavha']);
};
const resolved = () => { const x = CONF().S; const L = gkAccept(gkSiteFiles(x)['index.html'], 'cur'); return gkHist(gkEdit(x, 'index.html', L), ['git add .', 'git commit -m "Merge"']).S; };
const pushedP = () => gkHist(gkHubNew(resolved(), PRJ), ['git remote add origin ' + URLP, 'git push -u origin main']).S;
const liveP = () => gkPagesTick(gkPagesSet(pushedP(), PRJ, 'main', '/'), PRJ);
const ALOQA = gkBody('<p>Aloqa: kodi@example.com</p>');
const friendPr = () => {
  const S = gkHist(ALOQA(gkHist(liveP(), ['git switch -c aloqa']).S), ['git add .', 'git commit -m "Add contacts"', 'git push -u origin aloqa', 'git switch main']).S;
  return gkPrOpen(S, PRJ, { head: 'aloqa', base: 'main', title: "Aloqa bo'limi", body: "Aloqa bo'limini qo'shdim" });
};
const hubTip = (S) => gkHubTip(S, PRJ, 'main');
const locTip = (S) => { const R = R_(S); return R ? R.br.main : null; };
const LAB = { live: P('Sayt ishlayapti', 'Сайт работает', 'The site is live'), building: P("Yig'ilmoqda", 'Собирается', 'Building') };

// карта пути: семь станций змейкой, пройденные горят
function Stations({ at, big }) {
  const pick = usePick();
  return (
    <div className={'g14-map' + (big ? ' is-big' : '')} aria-hidden={!big}>
      {ST.map((s, i) => (
        <div key={i} className={'g14-st' + (i < at ? ' is-done' : i === at ? ' is-now' : '')}>
          <i>{i < at ? <svg viewBox="0 0 16 16"><path d="M3 8.5 6.5 12 13 4.5" /></svg> : i + 1}</i>
          <span>{pick(s)}</span>
        </div>
      ))}
    </div>
  );
}
const Side = (k) => (term) => <div className="gk-col"><Stations at={k} /><GGraph R={R_(term.S)} small /></div>;
const TermV = (k, extra) => (term, f) => <><GkInTerm term={term} f={f} /><div className="gk-col"><Stations at={k} />{extra ? extra(term) : <GTree S={term.S} />}</div></>;
const SitePrev = (term) => <GPage files={gkSiteFiles(term.S)} url="portfolio/index.html" h={150} />;
const isCyr = (t) => GK_CYR.test(t);
const glued = (t) => /^git(init|add|commit|diff|restore|push|remote)/i.test(t) || /^cd\S/.test(t);
const COMMON = (t) => (isCyr(t) ? P('Klaviatura ruschada qolibdi: lotin harflari bilan yozing.', 'Раскладка русская: пиши латиницей.', 'The keyboard is in Russian: type in Latin letters.')
  : glued(t) ? P("So'zlar o'rtasida bo'sh joy kerak.", 'Между словами нужен пробел.', 'Words need a space between them.') : null);
const typo = (res) => (res.r && res.r.near ? P("Git bu so'zni tanimadi. Uning javobini o'qing.", 'Git не узнал слово. Прочитай его ответ.', "Git didn't know the word. Read its answer.") : null);
// верные ответы ситуаций (clone, push, pull, switch, log) стоят на разных местах, а не по порядку кнопок (23.12.2026)
const CMDS = ['git pull', 'git log --oneline', 'git clone', 'git restore', 'git switch -c', 'git push'];
const CMD_K = ['pull', 'log', 'clone', 'restore', 'switch', 'push'];
const CASE_K = ['clone', 'push', 'pull', 'switch', 'log'];
const CARDS10 = [
  { label: P("O'yin", 'Игра', 'Game'), act: gkBody('<div class="card">Mening o\'yinim</div>') },
  { label: P('Sayt', 'Сайт', 'Site'), act: gkBody('<div class="card">Mening saytim</div>') },
  { label: P('Animatsiya', 'Анимация', 'Animation'), act: gkBody('<div class="card">Animatsiya</div>') }
];
let S10_N = 0;
const cardOn = (S) => { const f = gkPagesFiles(S, PRJ); return !!f && (f['index.html'] || []).filter((t) => /class="card"/.test(t)).length >= 4; };

const SCREENS = gkScreens([
  { id: 'h2', code: 'HOOK', kind: 'guess', init: () => ({ S: gkHist(world(), ['cd portfolio']).S, hist: [] }), cmd: 'git init', a: 0,
    view: (term, ph) => <><GTerm hist={term.hist} prompt={gkPrompt(term.S)} typed={term.typed !== null ? term.typed : ph.typed} /><div className="gk-col"><GTree S={term.S} /></div></> },
  { id: 's1', code: 'SHOW', kind: 'show', init: W(world), script: [{ say: 0, pose: 'explain' }],
    view: () => <div className="gk-col gk-wide"><Stations at={0} big /></div> },
  { id: 's2', code: 'LEVEL-1', kind: 'fill', log: 'st-folder', view: TermV(0),
    rounds: [
      { init: W(world), sample: 'cd portfolio', goal: (res, l, S0, S) => S.cwd.join('/') === AT.join('/'), why: (l, res) => COMMON(l) || ((res.out || []).some((o) => /No such file/.test(o.t || '')) ? 'noDir' : null) || typo(res) },
      { keep: true, sample: 'git init', goal: (res, l, S0, S) => !!R_(S), why: (l, res, S0) => COMMON(l) || (/^git\s+init/.test(l) && S0.cwd.join('/') !== AT.join('/') ? 'wrongPlace' : null) || typo(res) }
    ] },
  { id: 's3', code: 'LEVEL-1', kind: 'fill', log: 'st-save', view: TermV(1, (term) => <GGraph R={R_(term.S)} small />),
    rounds: [
      { init: W(inited), sample: 'git add .', goal: (res, l, S0, S) => !!(R_(S).idx['index.html']), why: (l, res) => COMMON(l) || typo(res) },
      { keep: true, sample: 'git commit -m "First page"', goal: (res, l, S0, S) => R_(S).order.length === 1,
        why: (l, res) => COMMON(l) || (res.r && res.r.editor ? 'noM' : null) || (/-m\s+[^"'\s]/.test(l) ? 'noQuotes' : null) || (/nothing (added|to commit)/.test((res.out || []).map((o) => o.t).join(' ')) ? 'noAdd' : null) || typo(res) }
    ] },
  { id: 's4', code: 'LEVEL-1', kind: 'fill', log: 'st-rescue', view: TermV(2, SitePrev),
    rounds: [
      { init: () => ({ S: CAT(first()), hist: [{ k: 'out', t: "# index.html o'zgardi", c: 'd' }] }), sample: 'git diff', goal: (res, l) => /^git\s+diff\s*$/.test(String(l).trim()) && res.code === 0, why: (l, res) => COMMON(l) || typo(res) },
      { keep: true, sample: 'git restore index.html', goal: (res, l, S0, S) => JSON.stringify(gkSiteFiles(S)['index.html']) === JSON.stringify(R_(S).commits[R_(S).br.main].snap['index.html']), why: (l, res) => COMMON(l) || typo(res) }
    ] },
  { id: 's5', code: 'ORDER', kind: 'order', log: 'st-branch', init: () => ({ S: DARK(first()), hist: [{ k: 'out', t: "# style.css o'zgardi", c: 'd' }] }),
    first: 'git switch -c qora-tema',
    cards: ['git merge qora-tema', 'git switch main', 'git add .', 'git switch -c qora-tema', 'git commit -m "Dark theme"'],
    goal: (S) => { const R = R_(S); return R.head === 'main' && !!R.br['qora-tema'] && R.order.some((id) => R.commits[id].msg === 'Dark theme') && gkAnc(R.commits, R.br.main)[R.br['qora-tema']]; },
    why: (lines) => { const iM = lines.indexOf('git merge qora-tema'), iS = lines.indexOf('git switch main'), iA = lines.indexOf('git add .'), iC = lines.findIndex((l) => /commit/.test(l));
      if (iC < iA) return 'noAdd'; if (iM < iS) return 'mergeHere'; return null; },
    side: Side(3) },
  { id: 's6', code: 'ACTION', kind: 'hub', log: 'st-conflict', init: CONF, sceneCls: 'g14-conf',
    steps: [
      { ask: TX.s6.ask.R1, do: (id, k, X) => {
        if (id !== 'accept') return null;
        const L = gkAccept(gkSiteFiles(X.S)['index.html'], k);
        if (k !== 'cur') return { why: k === 'inc' ? P("Bu tugma Mening ishlarim degan nomni qoldiradi. Bizga Mening loyihalarim kerak.", 'Эта кнопка оставит «Мои работы». Нам нужно «Мои проекты».', 'This button keeps “My works”. We need “My projects”.') : P("Ikkala sarlavha qoladi. Bitta, Mening loyihalarim, kerak.", 'Останутся оба заголовка. Нужен один: «Мои проекты».', 'Both titles would stay. We need one: “My projects”.') };
        return { S: gkEdit(X.S, 'index.html', L), ok: true };
      } },
      { cmd: true, ask: TX.s6.ask.R2, sample: 'git add .', goal: (res, l) => /^git\s+add\b/.test(String(l).trim()) && res.code === 0, why: (l, res) => COMMON(l) || typo(res) },
      { cmd: true, ask: TX.s6.ask.R3, sample: 'git commit -m "Merge"', goal: (res, l, S0, S) => !R_(S).merging, why: (l, res) => COMMON(l) || (res.r && res.r.editor ? C.s3.why.noM : null) || typo(res) }
    ],
    view: (term, x) => <><div className="gk-cfw"><GConflict name="index.html" lines={gkSiteFiles(term.S)['index.html'] || []} mode="buttons" from={7} to={(gkSiteFiles(term.S)['index.html'] || []).length - 4} onAccept={(k) => x.on('accept', k)} dis={x.done || x.cmd} /></div>
      <GkInTerm term={term} f={x.f} /><div className="gk-col"><Stations at={4} /><GGraph R={R_(term.S)} small /></div></> },
  { id: 's7', code: 'ACTION', kind: 'hub', log: 'st-online', init: () => ({ S: resolved(), hist: [] }), page: 'home', repo: PRJ, sceneCls: 'g14-s7',
    steps: [
      { pt: 'new', ask: P('GitHub saytida yangi repozitoriy oching', 'Создай новый репозиторий на GitHub', 'Create a new repository on GitHub'), do: (id) => (id === 'new' ? { page: 'new', ok: true } : null) },
      { pt: (X) => ((X.v.name || '').trim() === PRJ ? 'create' : 'name'), ask: P('Nomi: portfolio', 'Имя: portfolio', 'Name: portfolio'),
        do: (id, val, X) => {
          if (id === 'name') return { v: { name: val } };
          if (id !== 'create') return null;
          const n = (X.v.name || '').trim();
          if (n !== PRJ) return { why: P('Nomi portfolio bo\'lsin, havolada shu nom chiqadi.', 'Пусть имя будет portfolio: оно будет в ссылке.', 'Make the name portfolio: it will be in the link.') };
          return { S: gkHubNew(X.S, PRJ), page: 'repo', ok: true };
        } },
      { cmd: true, ask: P("Kompyuterni GitHub bilan ulang", 'Свяжи компьютер с GitHub', 'Connect the computer to GitHub'), sample: 'git remote add origin ' + URLP, goal: (res, l, S0, S) => /^https:\/\/github\.com\/kodi\/portfolio(\.git)?\/?$/.test(R_(S).remote.origin || ''),
        why: (l, res) => COMMON(l) || (res.r && res.r.added ? (res.r.added !== 'origin' ? P("Nom origin bo'lishi kerak. Bu qatorni bekor qildim, yana yozing.", 'Имя должно быть origin. Эта строка отменена, напиши ещё раз.', 'The name must be origin. This line is undone, type it again.') : P("Manzil GitHub sahifasidagidan farq qilyapti. Bu qatorni bekor qildim: manzilni nusxalash tugmasidan oling.", 'Адрес отличается от адреса на странице GitHub. Эта строка отменена: возьми адрес кнопкой копирования.', 'The address differs from the one on the GitHub page. This line is undone: copy the address with the button.')) : null) || (res.r && res.r.exists ? P('origin allaqachon bor.', 'origin уже есть.', 'origin already exists.') : null) || typo(res) },
      { cmd: true, ask: P('Saytni GitHub saytiga yuboring', 'Отправь сайт на GitHub', 'Send the site to GitHub'), sample: 'git push -u origin main', goal: (res, l, S0, S) => hubTip(S) === locTip(S),
        why: (l, res) => COMMON(l) || (res.r && res.r.notFound ? P("Manzilda bir harf adashibdi. Nusxalash tugmasidan oling.", 'В адресе ошибка. Возьми его кнопкой копирования.', 'The address has a typo. Use the copy button.') : null) || typo(res), then: () => ({ page: 'repo' }) },
      { pt: 'tab-settings', ask: P('Pages ni yoqing: Settings', 'Включи Pages: Settings', 'Turn on Pages: Settings'), do: (id) => (id === 'tab-settings' ? { page: 'pages', ok: true } : null) },
      { pt: 'menu-pages', ask: P('Chapda Pages', 'Слева Pages', 'Pages on the left'), do: (id) => (id === 'menu-pages' ? { v: { inPages: true }, ok: true } : null) },
      { pt: (X) => ((X.v.br || 'None') !== 'main' ? 'br-main' : (X.v.dir || '/') !== '/' ? 'dir-root' : 'save'), ask: P("main va bosh papka, keyin Save", 'main и корневая папка, потом Save', 'main and the root folder, then Save'),
        do: (id, val, X) => {
          if (/^br-/.test(id)) return { v: { br: val } };
          if (/^dir-/.test(id)) return { v: { dir: val } };
          if (id !== 'save') return null;
          if ((X.v.br || 'None') !== 'main') return { why: P('None — Pages o\'chiq. main ni tanlang.', 'None — Pages выключен. Выбери main.', 'None means Pages is off. Choose main.') };
          if ((X.v.dir || '/') !== '/') return { why: P("Bizda docs papkasi yo'q. Bosh papkani tanlang.", 'У нас нет папки docs. Выбери корень.', "We don't have a docs folder. Choose the root.") };
          return { S: gkPagesSet(X.S, PRJ, 'main', '/'), later: { S: (S) => gkPagesTick(S, PRJ), ms: 2500 }, ok: true };
        } }
    ],
    view: (term, x) => <>{x.cmd ? <GkInTerm term={term} f={x.f} /> : null}<div className={'gk-col' + (x.cmd ? '' : ' gk-wide')}>
      <GHub S={term.S} name={PRJ} page={x.X.page} v={Object.assign({ open: x.cmd && !gkHubTip(term.S, PRJ, 'main') }, x.X.v)} pt={x.pt} dis={x.done}
        on={(id, val) => { if (id === 'copy' && x.cmd) { x.f.setVal((x.f.val ? x.f.val.replace(/\s*$/, ' ') : 'git remote add origin ') + URLP); return; } x.on(id, val); }} />
      {x.done ? <GPagesBadge term={term} name={PRJ} lab={LAB} /> : null}</div></> },
  { id: 's8', code: 'PREDICT', kind: 'predict', log: 'st-team',
    rounds: [
      { init: W(friendPr), a: 0, no: TX.s8.no.R1[0], q: P("Do'st so'rov yubordi. Uning qatorlari qayerda?", 'Друг прислал запрос. Где его строки?', 'A friend sent a request. Where are their lines?'),
        opts: [P('Files changed', 'Files changed', 'Files changed'), P('Settings', 'Settings', 'Settings'), P('Pages', 'Pages', 'Pages'), P('Code', 'Code', 'Code')] },
      { init: W(() => gkPrComment(friendPr(), PRJ, 1, 'Kodi', P('Email ni yangilang', 'Обнови email', 'Update the email'))), a: 2, no: TX.s8.no.R1[1], q: P("Do'st izohga ko'ra tuzatdi. Biz nima qilamiz?", 'Друг поправил по комментарию. Что делаем мы?', 'The friend fixed it after the comment. What do we do?'),
        opts: [P("Yangi so'rov ochamiz", 'Открываем новый запрос', 'Open a new request'), P("So'rovni o'chiramiz", 'Удаляем запрос', 'Delete the request'), P("Hech narsa: commit o'sha so'rovda", 'Ничего: commit уже в этом запросе', 'Nothing: the commit is already in this request'), P('Branchni o\'chiramiz', 'Удаляем ветку', 'Delete the branch')] },
      { init: W(() => gkPrMerge(friendPr(), PRJ, 1)), a: 1, no: TX.s8.no.R1[2], q: P("So'rov GitHub saytida birlashtirildi. Uyda eski sayt. Qaysi buyruq?", 'Запрос слит на GitHub. Дома старый сайт. Какая команда?', 'The request was merged on GitHub. Home has the old site. Which command?'),
        opts: [P('git clone', 'git clone', 'git clone'), P('git pull', 'git pull', 'git pull'), P('git init', 'git init', 'git init'), P('git push', 'git push', 'git push')], code: true }
    ],
    view: (term, ph, R) => <div className="gk-col gk-wide"><Stations at={6} /><GHub S={term.S} name={PRJ} page="pr" v={{ pr: 1, tab: R.key === 'R1' && ph.ok ? 'files' : 'conv' }} /></div> },
  { id: 's9', code: 'QUIZ', kind: 'predict', log: 'situations',
    rounds: TX.s9.cases.map((q, i) => ({ init: W(liveP), q: q, a: CMD_K.indexOf(CASE_K[i]), code: true, opts: CMDS.map((t) => P(t, t, t)), noOf: (j) => TX.s9.no[CMD_K[j]] })),
    view: () => <div className="gk-col gk-wide"><Stations at={7} /></div> },
  { id: 's10', code: 'CHECK', kind: 'own', log: 'own-final', sample: 'git push',
    init: () => { const S = liveP(); S10_N = gkHubCount(S, PRJ); return { S: S, hist: [] }; },
    actions: CARDS10.map((c) => ({ label: c.label, act: c.act })),
    checks: [
      (S) => R_(S).order.length > S10_N,
      (S) => gkHubCount(S, PRJ) > S10_N,
      (S) => gkHubCount(S, PRJ) > S10_N && cardOn(S)
    ],
    why: (line, res) => {
      if (res.r && res.r.upToDate) return P("Yuboradigan yangi commit yo'q. Oldin saqlang.", 'Нечего отправлять: сначала сохрани.', 'Nothing new to send: save first.');
      if (res.r && res.r.editor) return C.s3.why.noM;
      return COMMON(line) || typo(res);
    },
    store: { key: 'git14', val: (S) => ({ url: 'https://' + GH_PAGES(S, PRJ), commits: gkHubCount(S, PRJ) }) }, artifact: { type: 'git-portfolio', url: 'https://kodi.github.io/portfolio/' },
    view: (term, f) => <><GkInTerm term={term} f={f} /><div className="gk-col"><GPagesBadge term={term} name={PRJ} lab={LAB} auto /><GPagesSite S={term.S} name={PRJ} h={150} /></div></> },
  { id: 'e2', code: 'ACHIEVEMENT', kind: 'final', view: () => { const S = liveP(); return <div className="gk-col gk-wide"><Stations at={7} /><GPagesSite S={S} name={PRJ} h={170} /></div>; } }
]);
