// УРОК 4 «Сохраняем версию: add и commit» (lessons/git/02q2-pervyj-kommit.jsx). Решение — docs/resheniya-git/urok-04/03-reshenie.md.
// Терминал + три зоны «Papka → Tayyorlov → Tarix»: add — файл зеленеет в подготовке, commit — кружок в Tarix.
const META = {
  lessonId: 'git-02q2-pervyj-kommit',
  module: 'git-m1',
  lessonTitle: TX.meta
};
const P = (uz, ru, en) => L3(uz, ru, en);
const C = gkC(TX, {
  h2: { eyebrow: P('Saqlaymiz', 'Сохраняем', 'Saving'), ask: P('Git nima deydi? Tanlang', 'Что скажет Git? Выбери', 'What will Git say? Choose') },
  s1: { eyebrow: P('add va commit', 'add и commit', 'add and commit'), ask: P('add va commit ishini kuzating', 'Смотри, как работают add и commit', 'Watch add and commit at work'),
    askDone: P("add — qutiga, commit — versiya", 'add — в коробку, commit — версия', 'add: into the box, commit: a version') },
  s2: { eyebrow: P("Nima bo'ladi?", 'Что будет?', 'What happens?'), askDone: P("Git javoblarini to'g'ri topdingiz", 'Ответы Git угаданы верно', 'You guessed Git right'),
    right: [P("To'g'ri!", 'Верно!', 'Right!'), P('Barakalla!', 'Молодец!', 'Well done!'), P("Zo'r!", 'Здорово!', 'Great!')] },
  s3: { eyebrow: P('Versiyani saqlaymiz', 'Сохраняем версию', 'Saving a version'), askDone: P('Versiyalar Tarixda', 'Версии в «Tarix»', 'The versions are in Tarix'),
    right: [P("Barakalla! Hamma fayllar qutida.", 'Молодец! Все файлы в коробке.', 'Well done! All files are in the box.'), TX.s3.right, TX.s3.right] },
  s4: { eyebrow: P('Ritm', 'Ритм', 'The rhythm'), ask: P('Ish ritmini kuzating', 'Смотри на ритм работы', 'Watch the work rhythm'),
    askDone: P("O'zgartirdik → add → commit", 'Изменили → add → commit', 'Change → add → commit') },
  // 12.12.2026, заказчик: «добавь эту» — значки Git в VS Code: U, A, M у файлов и число на Source Control, связь с git status.
  sv: { eyebrow: P("VS Code'dagi harflar", 'Буквы в VS Code', 'Letters in VS Code'),
    ask: P("Fayllar yonidagi harflarni kuzating", 'Смотри на буквы рядом с файлами', 'Watch the letters next to the files'),
    askDone: P("U — yangi, A — tayyorlovda, M — o'zgargan", 'U — новый, A — в подготовке, M — изменён', 'U: new, A: staged, M: modified'),
    steps: [
      P("VS Code ham Git'ni ko'rib turadi. Fayllar yonida U harfi bor. U harfi: untracked, ya'ni Git hali kuzatmayotgan yangi fayl degani. Chapdagi Source Control belgisidagi raqam esa nechta fayl o'zgarganini ko'rsatadi.",
        'VS Code тоже видит Git. Рядом с файлами буква U. U — untracked, то есть новый файл, за которым Git ещё не следит. А число на значке Source Control слева показывает, сколько файлов изменилось.',
        "VS Code sees Git too. Next to the files there's the letter U. U stands for untracked: a new file Git isn't watching yet. The number on the Source Control icon on the left shows how many files changed."),
      P("git add qildik: U harfi A ga aylandi. A harfi: added, ya'ni tayyorlovga qo'shildi degani.",
        'Сделали git add: буква U стала A. A — added, то есть добавлен в подготовку.',
        'We ran git add: the U turned into an A. A stands for added: put into staging.'),
      P("commit'dan keyin harflar ham, raqam ham yo'qoldi. Demak, hammasi versiyada saqlangan.",
        'После commit пропали и буквы, и число. Значит, всё сохранено в версии.',
        'After the commit both the letters and the number are gone. So everything is saved in a version.'),
      P("Endi index.html'ga menyu qo'shdik. Yonida M paydo bo'ldi. M harfi: modified, ya'ni o'zgartirilgan degani. git status ham xuddi shuni aytyapti.",
        'Теперь добавили в index.html меню. Рядом появилась M. M — modified, то есть изменён. git status говорит то же самое.',
        'Now we added a menu to index.html. An M appeared next to it. M stands for modified: changed. git status says the same thing.'),
      P("Source Control belgisini bossak, o'sha ro'yxat chiqadi. Changes, ya'ni o'zgarishlar degani, bu bizning Papka. Staged Changes esa Tayyorlov.",
        'Если нажать значок Source Control, появится тот же список. Changes, то есть изменения, — это наша «Папка». А Staged Changes — «Подготовка».',
        'Press the Source Control icon and the same list appears. Changes is our Folder. Staged Changes is Staging.'),
      P("Yana add va commit, ro'yxat bo'shadi. Eslab qoling: harf bor bo'lsa, saqlanmagan o'zgarish bor. Harf yo'q bo'lsa, hammasi versiyada.",
        'Снова add и commit, и список опустел. Запомни: есть буква — есть несохранённое изменение. Нет буквы — всё в версии.',
        "add and commit again, and the list is empty. Remember: a letter means there's an unsaved change. No letter means everything is in a version.")
    ],
    help: [
      P("Fayl nomining o'ng tomonidagi harfga qarang.", 'Смотри на букву справа от имени файла.', 'Look at the letter to the right of the file name.'),
      P("U yangi fayl, A tayyorlovda, M o'zgargan. Harf yo'q bo'lsa, saqlangan.", 'U — новый, A — в подготовке, M — изменён. Нет буквы — сохранено.', 'U: new, A: staged, M: modified. No letter: saved.'),
      P("Telefondagi o'qilmagan xabarlar soniga o'xshaydi: raqam bor bo'lsa, hali ko'rilmagan narsa bor.", 'Как число непрочитанных сообщений в телефоне: есть число — есть что-то непросмотренное.', "Like the unread message count on a phone: a number means there's something you haven't looked at.")
    ] },
  // 12.12.2026, заказчик: «первые 3 добавь» — сообщения, которые пугают новичка: LF/CRLF и Author identity unknown.
  sw: { eyebrow: P('Warning va xato', 'Warning и ошибка', 'A warning and an error'),
    ask: P("Git xabarlarini qanday o'qishni kuzating", 'Смотри, как читать сообщения Git', 'Watch how to read Git messages'),
    askDone: P("warning ishni to'xtatmaydi, xato xabari yo'l ko'rsatadi", 'warning работе не мешает, сообщение об ошибке подсказывает путь', "A warning doesn't stop the work, an error message shows the way"),
    steps: [
      P("Kodi maktabdagi kompyuterda git add qildi. Sariq yozuv chiqdi: warning, ya'ni ogohlantirish degani. Bu xato emas! Windows qator oxirini o'zicha yozadi, Git shuni aytib qo'ydi. Fayl baribir qutiga tushdi.",
        'Коди сделал git add на школьном компьютере. Появилась жёлтая надпись: warning, то есть предупреждение. Это не ошибка! Windows по-своему пишет конец строки, и Git об этом сообщил. Файл всё равно попал в коробку.',
        "Kodi ran git add on the school computer. A yellow line appeared: a warning. It's not an error! Windows writes line endings its own way, and Git just mentioned it. The file still went into the box."),
      P("Endi commit. Bu safar Git to'xtadi: Author identity unknown, ya'ni muallif noma'lum degani. Bu kompyuterda Git hali kim saqlayotganini bilmaydi. Git o'zi yozib berdi: git config buyruqlari kerak. Ularni yozamiz.",
        'Теперь commit. На этот раз Git остановился: Author identity unknown, то есть автор неизвестен. На этом компьютере Git ещё не знает, кто сохраняет. Git сам написал: нужны команды git config. Пишем их.',
        "Now the commit. This time Git stopped: Author identity unknown. On this computer Git doesn't know yet who is saving. Git itself wrote that the git config commands are needed. We type them."),
      P("Versiya saqlandi! Eslab qoling: sariq warning ishni to'xtatmaydi. Git to'xtasa, xabarni oxirigacha o'qiymiz: ko'pincha nima qilishni o'zi yozib beradi.",
        'Версия сохранена! Запомни: жёлтый warning работе не мешает. А если Git остановился, читаем сообщение до конца: часто он сам пишет, что делать.',
        "The version is saved! Remember: a yellow warning doesn't stop the work. If Git stops, we read the message to the end: it often writes what to do itself.")
    ],
    help: [
      P("Sariq yozuv ogohlantirish degani. fatal so'zi esa Git to'xtaganini bildiradi.", 'Жёлтая надпись — предупреждение. Слово fatal — Git остановился.', 'A yellow line is a warning. The word fatal means Git stopped.'),
      P("Author identity unknown — git config user.name va user.email yozilmagan.", 'Author identity unknown — не заданы git config user.name и user.email.', 'Author identity unknown means git config user.name and user.email are not set.'),
      P("Yo'l belgisiga o'xshaydi: sariq — ehtiyot bo'l, STOP — to'xta va o'qi.", 'Как дорожные знаки: жёлтый — осторожно, STOP — остановись и прочитай.', 'Like road signs: yellow means careful, STOP means stop and read.')
    ] },
  s5: { eyebrow: P('Tartib', 'Порядок', 'Order'), ask: P('Qatorlarni bajarilish tartibida bosing', 'Нажми строки в порядке выполнения', 'Tap the lines in the order they run'),
    askDone: P("Tartib to'g'ri: Aloqa saqlandi", 'Порядок верный: Aloqa сохранена', 'The order is right: Aloqa is saved'),
    right: P("Zo'r! Aloqa bo'limi versiya bo'lib saqlandi.", 'Здорово! Раздел Aloqa сохранён версией.', 'Great! The Aloqa section is saved as a version.') },
  s6: { eyebrow: P('Tuzatamiz', 'Чиним', 'Fixing'), ask: P('Muammoli qatorni bosing', 'Нажми строку с проблемой', 'Tap the line with the problem'), askDone: P('Hamma qator ishladi', 'Все строки сработали', 'Every line worked') },
  s7: { eyebrow: P("O'z versiyangiz", 'Своя версия', 'Your own version'), ask: P("O'zgartirish tugmasini bosing va versiyani saqlang", 'Нажми «Изменить» и сохрани версию', 'Press Change and save the version'),
    askDone: P('Versiya saqlandi', 'Версия сохранена', 'The version is saved') },
  e2: { eyebrow: P('Xulosa', 'Итог', 'Summary'), eyebrowNext: TX.e2.eyebrow,
    roles: [P('add — tayyorlov qutisiga', 'add — в подготовку', 'add: into staging'), P('commit -m — versiya va nom', 'commit -m — версия и подпись', 'commit -m: a version and a message'),
      P("status — nima o'zgardi", 'status — что изменилось', 'status: what changed'), P("o'zgartir → add → commit", 'изменил → add → commit', 'change → add → commit')] }
});
// Правки сайта (кнопка «O'zgartirish» и события «# …»)
const IDX = (S) => (gkNode(S.fs, GK_PP.concat('index.html')) || { c: [] }).c.slice();
const editIdx = (S, line) => { const x = gkCopy(S); const L = IDX(x); const at = L.findIndex((t) => /<\/body>/.test(t)); L.splice(at < 0 ? L.length : at, 0, '  ' + line); gkPut(x.fs, GK_PP.concat('index.html'), gkFile(L)); return x; };
const editCss = (S, from, to) => { const x = gkCopy(S); const L = (gkNode(x.fs, GK_PP.concat('style.css')) || { c: [] }).c.map((t) => t.split(from).join(to)); gkPut(x.fs, GK_PP.concat('style.css'), gkFile(L)); return x; };
const MENU = (S) => editIdx(S, '<nav>Bosh sahifa | Robotlar | Aloqa</nav>');
const COLOR = (S) => editCss(S, '#FA4F28', '#2563EB');
const ALOQA = (S) => editIdx(S, '<p>Aloqa: kodi@example.com</p>');
const RASM = (S) => editIdx(S, '<img src="rasmlar/fon.jpg" alt="Fon">');
const W0 = () => gkHist(gkWorld({ cwd: GK_PP }), ['git init']);
const W1 = () => { const x = gkHist(gkWorld({ cwd: GK_PP }), ['git init', 'git add .', 'git commit -m "Add first version"']); return { S: x.S, hist: [] }; };
// Свой мир экрана sw: школьный компьютер — Git без имени автора, Windows с LF/CRLF.
const WSCH = () => { const x = W1(); const S = gkCopy(x.S); S.cfg = Object.assign({}, S.cfg, { name: null, email: null }); S.crlf = true; return { S, hist: [] }; };
// Окно VS Code с буквами Git (экран sv): буквы и число считаются из настоящего состояния учебного Git.
function VsGitIco({ n }) {
  const d = {
    files: <><path d="M8 3.5h5.2l3.3 3.3V15a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1z" /><path d="M13 3.5V7h3.5" /><path d="M4.5 6.5V17a1 1 0 0 0 1 1H13" /></>,
    search: <><circle cx="11.5" cy="8.5" r="5" /><path d="M8 12l-4.5 4.5" /></>,
    git: <><circle cx="6" cy="4.5" r="1.8" /><circle cx="6" cy="15.5" r="1.8" /><circle cx="14" cy="6.5" r="1.8" /><path d="M6 6.3v7.4" /><path d="M14 8.3c0 3.5-8 2.5-8 5.4" /></>,
    run: <><path d="M8.5 3.5l8 5.5-8 5.5z" /><circle cx="5.5" cy="14.5" r="2.4" /></>,
    ext: <><rect x="3" y="7.5" width="5" height="5" /><rect x="3" y="12.5" width="5" height="5" /><rect x="8" y="12.5" width="5" height="5" /><rect x="11.5" y="3" width="5" height="5" /></>,
    check: <path d="M4.5 10.5l3.5 3.5 7.5-8" />
  }[n];
  return <svg className="v4-ico" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">{d}</svg>;
}
const V4_FI = ({ p }) => (/\.html$/.test(p) ? <b className="v4-fi is-html">&lt;&gt;</b> : /\.css$/.test(p) ? <b className="v4-fi is-css">#</b> : <b className="v4-fi is-img" />);
// буква VS Code: U — новый вне подготовки, A — новый в подготовке, M — изменён, D — удалён
function vsLetters(S) {
  const rp = rpOf(S); const files = Object.keys(gkSiteFiles(S)).filter((p) => p.split('/')[0] !== '.git').sort();
  const L = {}; const stage = []; const changes = [];
  if (!rp) { files.forEach((p) => { L[p] = 'U'; changes.push({ p, l: 'U' }); }); return { L, stage, changes, files }; }
  const st = gkStatus(S, rp);
  st.untracked.forEach((p) => { L[p] = 'U'; changes.push({ p, l: 'U' }); });
  st.unstaged.forEach((x) => { L[x.p] = x.k === 'deleted' ? 'D' : 'M'; changes.push({ p: x.p, l: L[x.p] }); });
  st.staged.forEach((x) => { const l = x.k === 'new file' ? 'A' : x.k === 'deleted' ? 'D' : 'M'; if (!L[x.p]) L[x.p] = l; stage.push({ p: x.p, l }); });
  return { L, stage, changes, files };
}
function VsGit({ term, x }) {
  const v = vsLetters(term.S);
  const n = Object.keys(v.L).length;
  const top = v.files.filter((p) => p.indexOf('/') < 0); const dirs = {};
  v.files.filter((p) => p.indexOf('/') >= 0).forEach((p) => { const d = p.split('/')[0]; (dirs[d] = dirs[d] || []).push(p); });
  const row = (p, name, deep) => <div key={p} className={'v4-f' + (v.L[p] ? ' is-' + v.L[p] : '') + (deep ? ' is-deep' : '')}><V4_FI p={p} /><span>{name}</span>{v.L[p] ? <i className="v4-l">{v.L[p]}</i> : null}</div>;
  const scmRow = (y) => <div key={y.p + y.l} className={'v4-f is-' + y.l}><V4_FI p={y.p} /><span>{y.p.split('/').pop()}</span>{y.p.indexOf('/') >= 0 ? <small>{y.p.split('/')[0]}</small> : null}<i className="v4-l">{y.l}</i></div>;
  return (
    <div className="v4-win" translate="no">
      <div className="v4-top"><span className="v4-logo" /><span>File</span><span>Edit</span><span>View</span><span>Terminal</span><span className="v4-cc">sayt</span></div>
      <div className="v4-main">
        <div className="v4-act">
          <i className={x.scm ? '' : 'is-on'}><VsGitIco n="files" /></i><i><VsGitIco n="search" /></i>
          <i className={'v4-scm' + (x.scm ? ' is-on' : '') + (x.aim ? ' is-aim' : '')}><VsGitIco n="git" />{n ? <b key={n} className="v4-badge">{n}</b> : null}</i>
          <i><VsGitIco n="run" /></i><i><VsGitIco n="ext" /></i>
        </div>
        <div className="v4-side">
          {x.scm ? <>
            <div className="v4-sh">SOURCE CONTROL</div>
            <div className="v4-msg">Message (Ctrl+Enter to commit on 'main')</div>
            <div className="v4-cbtn"><VsGitIco n="check" />Commit</div>
            {v.stage.length ? <><div className="v4-sec">&#8964; Staged Changes <b>{v.stage.length}</b></div>{v.stage.map(scmRow)}</> : null}
            {v.changes.length ? <><div className="v4-sec">&#8964; Changes <b>{v.changes.length}</b></div>{v.changes.map(scmRow)}</> : null}
          </> : <>
            <div className="v4-sh">EXPLORER</div>
            <div className="v4-sec">&#8964; SAYT</div>
            {Object.keys(dirs).map((d) => <React.Fragment key={d}><div className={'v4-f is-dir' + (dirs[d].some((p) => v.L[p]) ? ' is-' + v.L[dirs[d].find((p) => v.L[p])] : '')}><i className="v4-chev">&#8964;</i><span>{d}</span>{dirs[d].some((p) => v.L[p]) ? <i className="v4-dot" /> : null}</div>{dirs[d].map((p) => row(p, p.split('/').pop(), true))}</React.Fragment>)}
            {top.map((p) => row(p, p, false))}
          </>}
        </div>
        <div className="v4-panel"><GTerm hist={term.hist} prompt={gkPrompt(term.S)} typed={term.typed} cls="v4-term" /></div>
      </div>
    </div>
  );
}
const Z = ({ term, f, typed }) => (
  <>
    {f ? <GkInTerm term={term} f={f} /> : <GTerm hist={term.hist} prompt={gkPrompt(term.S)} typed={term.typed !== null ? term.typed : typed} />}
    <GZones S={term.S} />
  </>
);
const isGit = (res, sub) => !res.code && res.argv && res.argv[0] === 'git' && res.argv[1] === sub;
const rpOf = (S) => gkRepoOf(S, GK_PP);
const nCommits = (S) => { const x = rpOf(S); return x ? x.R.order.length : 0; };
const stOf = (S) => { const x = rpOf(S); return x ? gkStatus(S, x) : null; };
const clean = (S) => { const st = stOf(S); return !!st && !st.staged.length && !st.unstaged.length && !st.untracked.length; };
// причины ввода S3 (порядок — решение, раздел 3)
function whyAdd(line, res) {
  const t = String(line || '').trim();
  if (!t) return 'empty';
  if (GK_CYR.test(t.replace(/"[^"]*"/g, ''))) return 'cyr';
  if (/^git\s+add\S/i.test(t) || /^gitadd/i.test(t)) return 'glued';
  if (/^git\s+add\s*$/i.test(t)) return 'addNothing';
  if (/^git\s+commit\s+"/i.test(t) || (res.r && res.r.noM && !/\s-m\s/.test(' ' + t + ' '))) return 'noM';
  if (/^git\s+commit\s+-m\s+[^"\s]+\s+\S/i.test(t)) return 'noQuotes';
  if (/-m\s+""/.test(t) || (res.r && res.r.noMsg)) return 'emptyMsg';
  if (res.r && res.r.nothing) return 'noAdd';
  if (res.r && res.r.near) return 'typo';
  return null;
}
const WEAK = /^(o'zgarish|ozgarish|yangi|asdf|update|изменение|новое|change|new|fix|qwerty|123+)$/i;
const msgOf = (S) => { const x = rpOf(S); if (!x || !x.R.order.length) return ''; return x.R.commits[x.R.order[x.R.order.length - 1]].msg; };
const goodMsg = (m) => !!m && m.trim().length >= 5 && !WEAK.test(m.trim());
const CARDS = [
  { k: 'menu', label: P("Menyu qo'shish", 'Добавить меню', 'Add a menu'), act: MENU },
  { k: 'rasm', label: P("Rasm qo'shish", 'Добавить картинку', 'Add a picture'), act: RASM },
  { k: 'aloqa', label: P("Aloqa qo'shish", 'Добавить контакты', 'Add contacts'), act: ALOQA }
];

const SCREENS = gkScreens([
  { id: 'h2', code: 'HOOK', kind: 'guess', init: W0, cmd: 'git commit -m "Sayt ochildi"', a: 1, view: (term, ph) => <Z term={term} typed={ph.typed} /> },
  { id: 's1', code: 'SHOW', kind: 'show', init: W0,
    script: [{ cmd: 'git add index.html' }, { say: 0 }, { cmd: 'git add .' }, { say: 1, pose: 'point' }, { cmd: 'git commit -m "Add first version"' }, { say: 2, pose: 'cheer' }, { cmd: 'git status' }, { say: 3, pose: 'smile' }],
    view: (term) => <Z term={term} /> },
  { id: 's2', code: 'PREDICT', kind: 'predict', log: 'predict-add-commit', view: (term, ph) => <Z term={term} typed={ph.typed} />,
    rounds: [
      { init: W0, cmd: 'git add index.html', a: 2, q: P("git add index.html'dan keyin nima bo'ladi?", 'Что будет после git add index.html?', 'What happens after git add index.html?'),
        opts: [P('Hamma fayllar yashil', 'Все файлы зелёные', 'All files are green'), P('Hamma fayllar qizil', 'Все файлы красные', 'All files are red'), P('index.html yashil, qolganlari qizil', 'index.html зелёный, остальные красные', 'index.html is green, the rest are red'), P("Hech narsa o'zgarmaydi", 'Ничего не изменится', 'Nothing changes')] },
      { init: () => gkHist(gkWorld({ cwd: GK_PP }), ['git init', 'git add index.html']), cmd: 'git commit -m "Add page"', a: 0, q: P('Versiyaga qaysi fayllar kiradi?', 'Какие файлы попадут в версию?', 'Which files go into the version?'),
        opts: [P('Faqat index.html', 'Только index.html', 'Only index.html'), P('Hamma fayllar', 'Все файлы', 'All the files'), P('Bitta ham kirmaydi', 'Ни одного', 'Not a single one'), P('Qizil xabar chiqadi', 'Будет красная ошибка', 'There will be a red error')],
        twin: { init: () => gkHist(gkWorld({ cwd: GK_PP }), ['git init', 'git add index.html']), cmd: 'git commit', a: 3, q: P('-m yozilmasa-chi?', 'А если не написать -m?', 'And if -m is left out?'),
          opts: [P('Versiya nomsiz saqlanadi', 'Версия сохранится без подписи', 'The version is saved without a message'), P('Fayllar o\'chadi', 'Файлы удалятся', 'The files are deleted'), P('Hech narsa bo\'lmaydi', 'Ничего не будет', 'Nothing happens'), P('Git nom uchun muharrir ochadi', 'Git откроет редактор для подписи', 'Git opens an editor for the message')] } },
      { init: () => { const x = W1(); return { S: COLOR(x.S), hist: [{ k: 'out', t: "# style.css o'zgardi", c: 'd' }] }; }, cmd: 'git status', a: 1, q: P("style.css o'zgardi. git status nima deydi?", 'style.css изменился. Что скажет git status?', 'style.css changed. What will git status say?'),
        opts: [P('nothing to commit, working tree clean', 'nothing to commit, working tree clean', 'nothing to commit, working tree clean'), P('modified: style.css — qizil', 'modified: style.css — красным', 'modified: style.css in red'), P('new file: style.css — yashil', 'new file: style.css — зелёным', 'new file: style.css in green'), P("Tarixdagi doiracha o'chadi", 'Кружок в «Tarix» исчезнет', 'The circle in Tarix disappears')] }
    ] },
  { id: 's3', code: 'LEVEL-1', kind: 'fill', log: 'add-commit-fill', view: (term, f) => <Z term={term} f={f} />,
    rounds: [
      { init: W0, sample: 'git add .', undoMiss: true, goal: (res, l, S0, S) => { const st = stOf(S); return !!st && !st.untracked.length && !st.unstaged.length && st.staged.length > 0; },
        wait: (res, l, S0, S) => (isGit(res, 'add') && stOf(S).untracked.length ? true : null), why: whyAdd },
      { keep: true, pre: 'git commit -m ""', back: 1, sample: 'git commit -m "Add first version"', undoMiss: true, goal: (res, l, S0, S) => isGit(res, 'commit') && nCommits(S) === 1, why: whyAdd },
      { init: () => { const x = W1(); return { S: COLOR(x.S), hist: [{ k: 'out', t: "# style.css o'zgardi", c: 'd' }] }; }, sample: 'git add style.css', undoMiss: true,
        goal: (res, l, S0, S) => isGit(res, 'commit') && nCommits(S) === 2,
        wait: (res, l, S0, S) => (isGit(res, 'add') && stOf(S).staged.length ? true : null), why: whyAdd }
    ] },
  { id: 's4', code: 'SHOW', kind: 'show', init: W1,
    script: [{ act: (t) => { t.set(MENU(t.get())); t.setHist((h) => h.concat([{ k: 'out', t: "# index.html o'zgardi", c: 'd' }])); }, wait: 700 }, { cmd: 'git status' }, { say: 0, pose: 'point' },
      { cmd: 'git add index.html' }, { cmd: 'git commit -m "Add menu"' }, { say: 1, pose: 'cheer' },
      { act: (t) => { t.set(COLOR(t.get())); t.setHist((h) => h.concat([{ k: 'out', t: "# style.css o'zgardi", c: 'd' }])); }, wait: 700 }, { cmd: 'git add style.css' }, { cmd: 'git commit -m "Change colour"' }, { say: 2, pose: 'smile' }, { say: 3, pose: 'rule' }],
    view: (term) => <Z term={term} /> },
  { id: 'sw', code: 'SHOW', kind: 'show', init: WSCH,
    script: [{ act: (t) => { t.set(MENU(t.get())); t.setHist((h) => h.concat([{ k: 'out', t: "# index.html o'zgardi", c: 'd' }])); }, wait: 600 }, { cmd: 'git add .' }, { say: 0, pose: 'point' },
      { cmd: 'git commit -m "Add menu"' }, { say: 1, pose: 'explain' },
      { cmd: 'git config --global user.name "Kodi"' }, { cmd: 'git config --global user.email kodi@example.com' }, { cmd: 'git commit -m "Add menu"' }, { say: 2, pose: 'cheer' }],
    view: (term) => <Z term={term} /> },
  { id: 's5', code: 'ORDER', kind: 'order', log: 'order-save', init: W1, ev: { "# index.html o'zgardi": ALOQA },
    cards: ['git add index.html', 'git status', 'git commit -m "Add contacts"', "# index.html o'zgardi", 'git status'],
    goal: (S, lines) => lines[0][0] === '#' && /add/.test(lines[2]) && /commit/.test(lines[3]) && lines[1] === 'git status' && nCommits(S) === 2 && clean(S),
    why: (lines) => { const iC = lines.findIndex((l) => /commit/.test(l)), iA = lines.findIndex((l) => /git add/.test(l)), iE = lines.findIndex((l) => l[0] === '#');
      if (iC < iA) return 'commitFirst'; if (iA < iE) return 'addFirst'; return 'statusEnd'; },
    side: (term) => <GZones S={term.S} /> },
  { id: 'sv', code: 'SHOW', kind: 'show', init: W0, final: () => ({ S: gkHist(MENU(gkHist(W0().S, ['git add .', 'git commit -m "Add first version"']).S), ['git add .', 'git commit -m "Add menu"']).S, hist: [] }),
    script: [{ say: 0, pose: 'point' }, { cmd: 'git add .' }, { say: 1, pose: 'point' }, { cmd: 'git commit -m "Add first version"' }, { say: 2, pose: 'smile' },
      { act: (t) => { t.set(MENU(t.get())); t.setHist((h) => h.concat([{ k: 'out', t: "# index.html o'zgardi", c: 'd' }])); }, wait: 700 }, { cmd: 'git status' }, { say: 3, pose: 'point' },
      { act: (t, x) => { x.aim = true; }, wait: 700 }, { act: (t, x) => { x.aim = false; x.scm = true; }, wait: 900 }, { say: 4, pose: 'explain' },
      { cmd: 'git add .' }, { cmd: 'git commit -m "Add menu"' }, { say: 5, pose: 'cheer' }],
    view: (term, x) => <VsGit term={term} x={x || {}} /> },
  { id: 's6', code: 'LEVEL-2', kind: 'fix', log: 'fix-commit', side: (term) => <GZones S={term.S} cls="gk-ph-low" />,
    rounds: [
      { init: () => { const x = gkHist(gkWorld({ cwd: GK_PP }), ['git init', 'git add .']); return { S: x.S, hist: [] }; }, lines: ['git commit "Add menu"', 'git status'], bad: 0, sample: 'git commit -m "Add menu"', fix: (res, l, S) => nCommits(S) === 1 },
      { init: () => { const x = W1(); return { S: MENU(x.S), hist: [] }; }, lines: ['git add', 'git commit -m "Add menu"'], bad: 0, sample: 'git add .', fix: (res, l, S) => nCommits(S) === 2 },
      { init: () => { const x = gkHist(W1().S, ['git add .']); return { S: RASM(x.S), hist: [] }; }, lines: ['git add .', 'git comit -m "Add photo"'], bad: 1, sample: 'git commit -m "Add photo"', fix: (res, l, S) => nCommits(S) === 2 }
    ] },
  { id: 's7', code: 'CHECK', kind: 'own', log: 'own-commit', init: W1, sample: 'git add .',
    actions: CARDS.map((c) => ({ label: c.label, act: c.act })),
    checks: [
      (S, x) => x.ran.some((q) => q.argv && q.argv[0] === 'git' && q.argv[1] === 'add' && !q.code) || nCommits(S) > 1,
      (S) => nCommits(S) > 1,
      (S) => nCommits(S) > 1 && goodMsg(msgOf(S)),
      (S) => nCommits(S) > 1 && clean(S) && Object.keys(gkSiteFiles(S)).length > 0
    ],
    why: (line, res, S0, S, x) => {
      if (!Object.keys(x.acts || {}).length && /^git\s+(add|commit)/i.test(line)) return P("Avval O'zgartirish tugmalaridan birini bosing: saqlaydigan yangilik bo'lsin.", 'Сначала нажми одну из кнопок «Изменить»: пусть будет что сохранять.', 'First press one of the Change buttons so there is something to save.');
      if (isGit(res, 'commit') && !goodMsg(msgOf(S))) return 'weakMsg';
      const k = whyAdd(line, res); return k ? (C.s3.why[k] || null) : null;
    },
    store: { key: 'git04', val: (S) => ({ message: msgOf(S) }) }, artifact: { type: 'git-commit' },
    view: (term, f) => <Z term={term} f={f} /> },
  { id: 'e2', code: 'ACHIEVEMENT', kind: 'final', view: () => { const x = gkHist(W1().S, []); const y = gkHist(MENU(x.S), ['git add .', 'git commit -m "Add menu"']); return <Z term={{ hist: y.hist, S: y.S, typed: null }} />; } }
]);
