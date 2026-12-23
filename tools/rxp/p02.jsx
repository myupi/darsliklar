// =============================================================================
// ===== ПРАКТИКА 2 · «Birinchi loyiha» · к теме 2 «Первый проект React» =====
// ЗАМЫСЕЛ (21.12.2026). Коди на рабочем столе пишет npm run dev — терминал: нет package.json (не та папка). Ученик в
// терминале: имя скрипта dev (рамка) → пропущенный npm install (рамка на пустой строке) → почини порядок: cd kodi-run после
// npm create vite → своя первая правка: свой заголовок и строка в App.jsx шаблона Vite (страница — настоящий React).
// =============================================================================
const META = {
  lessonId: 'react-01p2-chto-takoe-react',
  module: 'react-m1',
  lessonTitle: { uz: "2-amaliyot. Birinchi loyiha", ru: 'Практика 2. Первый проект', en: 'Practice 2. The first project' }
};
const P2 = {
  my: L3("Mening birinchi saytim", 'Мой первый сайт', 'My first site'),
  line: L3("Men React o'rganyapman!", 'Я изучаю React!', 'I am learning React!')
};
const VITE_APP = ['function App() {', '  return (', '    <div>', '      <h1>Vite + React</h1>', '      <p>Edit src/App.jsx and save to test HMR</p>', '    </div>', '  );', '}', '', RP_ED + 'App;'];
const W_DESK = { cwd: ['Desktop'], proj: true, nm: true };
const W_PROJ = { cwd: ['Desktop', 'kodi-run'], proj: true, nm: true };

const PR = {
  file: 'App.jsx',
  mode: 'term',
  devFiles: { 'App.jsx': VITE_APP },
  next: L3("JSX", 'JSX', 'JSX'),
  tabs: [
    { ico: 'rocket', c: '#F59E0B', name: L3("Ishga tushirish", 'Запуск', 'Start') },
    { ico: 'box', c: '#7C5CFA', name: L3("Paketlar", 'Пакеты', 'Packages') },
    { ico: 'key', c: '#0FA38E', name: L3("Tuzatish", 'Починка', 'Fix') },
    { ico: 'heart', c: '#FA4F28', name: L3("Birinchi sahifa", 'Первая страница', 'First page') }
  ],
  hook: { code: () => ['npm run dev'], mode: 'term', world: W_DESK },
  own: () => ({ mode: 'jsx', pre: [], post: [] }),
  ownDefault: (pk) => rpApp({ body: ['<h1>' + pk(P2.my) + '</h1>', '<p>' + pk(P2.line) + '</p>'] }).join('\n'),
  tasks: [
    // З1 · npm run dev в папке проекта (рамка — имя скрипта).
    () => rpTask(1, {
      kind: 'slot-npm-dev', mode: 'term', world: W_PROJ, code0: 'npm run ', answer: 'npm run dev', ph: L3("skript", 'скрипт', 'script'),
      goal: (R) => (R.world.dev ? null : false),
      why: (R) => (R.err && R.err.k === 'script' ? C.t1.script : null),
      probe: [['start', 'script'], ['Dev', 'script']],
      sample: ['npm run dev'],
      drill: { world: W_PROJ, code0: 'node ', answer: 'node -v', goal: (R) => (R.ok && R.rows.some((x) => x.t === RP_V.node) ? null : C.t1.drillNo) }
    }),
    // З2 · пропущенный npm install между cd и npm run dev.
    () => rpTask(2, {
      kind: 'slot-npm-install', mode: 'term', world: { cwd: ['Desktop'], proj: true, nm: false }, code0: 'cd kodi-run\n\nnpm run dev', answer: 'cd kodi-run\nnpm install\nnpm run dev', ph: L3("buyruq", 'команда', 'command'),
      goal: (R) => (R.world.dev ? null : false),
      probe: [['npm run dev', 'FB.termNoVite'], ['npm instal', 'FB.termUnknown']],
      sample: ['cd kodi-run', 'npm install', 'npm run dev'],
      drill: { world: { cwd: ['Desktop'], proj: false, nm: false }, code0: '\ncd kodi-run\nnpm install\nnpm run dev', answer: 'npm create vite@latest\ncd kodi-run\nnpm install\nnpm run dev',
        goal: (R) => (R.world.dev ? null : C.t2.drillNo) }
    }),
    // З3 · почини: после npm create vite забыли зайти в папку проекта.
    () => rpTask(3, {
      kind: 'fix-terminal', mode: 'term', show0: true, world: { cwd: ['Desktop'], proj: false, nm: false },
      code0: 'npm create vite@latest\nnpm install\nnpm run dev', answer: 'npm create vite@latest\ncd kodi-run\nnpm install\nnpm run dev',
      goal: (R) => (R.world.dev ? null : false),
      why: (R) => (R.err && R.err.k === 'noPkg' ? C.t3.cd : null),
      probe: [['npm create vite@latest\ncd kodi-run\nnpm run dev', 'FB.termNoVite'], ['npm create vite@latest\ncd kodi_run\nnpm install\nnpm run dev', 'FB.termNoDir']],
      sample: ['npm create vite@latest', 'cd kodi-run', 'npm install', 'npm run dev'],
      drill: { show0: true, world: { cwd: ['Desktop'], proj: true, nm: false }, code0: 'cd kodi-run\nnpm run dev\nnpm install', answer: 'cd kodi-run\nnpm install\nnpm run dev',
        goal: (R) => (R.world.dev && !R.err ? null : C.t3.drillNo) }
    }),
    // З4 · первая правка App.jsx: свой заголовок и строка.
    (pk, store) => {
      const isNew = (t, old) => t && t.trim() && t.trim() !== old;
      return rpTask(4, {
        kind: 'own-first-edit', big: true, mode: 'jsx', code0: VITE_APP.join('\n'), answer: PR.ownDefault(pk),
        list: [
          { t: L3("h1'da o'z sarlavhangiz", 'в h1 свой заголовок', 'your own heading in h1'), ok: (R) => R.ok && isNew(R.texts('h1')[0], 'Vite + React') },
          { t: L3("p'da o'z gapingiz", 'в p своя фраза', 'your own sentence in p'), ok: (R) => R.ok && isNew(R.texts('p')[0], 'Edit src/App.jsx and save to test HMR') },
          { t: L3("konsol toza", 'консоль чистая', 'the console is clean'), ok: (R) => R.clean }
        ],
        goal: (R) => {
          if (!R.ok) return false;
          if (!isNew(R.texts('h1')[0], 'Vite + React')) return C.t4.head;
          if (!isNew(R.texts('p')[0], 'Edit src/App.jsx and save to test HMR')) return C.t4.line;
          return R.clean ? null : false;
        },
        probe: [[VITE_APP.join('\n').replace('Vite + React', 'Salom'), 'line']],
        sample: ['      <h1>…</h1>', '      <p>…</p>'],
        onSolved: (st) => store.set('myCode', st.code.replace(/\s+$/, ''))
      });
    }
  ]
};

const C = {
  s1: {
    eyebrow: L3("Birinchi loyiha", 'Первый проект', 'First project'),
    say: L3("Salom! Kecha kodi-run loyihasini yaratdim. Endi saytni ochmoqchiman: terminalga npm run dev yozdim. Ishga tushiring-chi!",
      'Привет! Вчера я создал проект kodi-run. Теперь хочу открыть сайт: написал в терминале npm run dev. Запусти!',
      'Hi! Yesterday I created the kodi-run project. Now I want to open the site: I typed npm run dev in the terminal. Run it!'),
    broke: L3("Voy, qizil yozuvlar! package.json topilmadi.", 'Ой, красные строки! package.json не найден.', 'Oops, red lines! package.json wasn’t found.'),
    done: L3("Tushundim: men Desktop papkasida turibman, loyiha esa kodi-run papkasida. npm buyruqlari loyiha papkasi ichida ishlaydi, ya'ni oldin cd bilan unga kirish kerak. Terminalda uchta topshiriq, oxirida birinchi sahifangiz.",
      'Понял: я стою в папке Desktop, а проект — в папке kodi-run. Команды npm работают внутри папки проекта, то есть сначала надо зайти в неё через cd. Три задания в терминале, а в конце — твоя первая страница.',
      'Got it: I’m in the Desktop folder, but the project is in the kodi-run folder. npm commands work inside the project folder, that is, you first go into it with cd. Three terminal tasks, and then your first page.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Loyihani terminalda ishga tushiramiz", 'Запускаем проект в терминале', 'Let’s start the project in the terminal')
  },
  t1: {
    eyebrow: L3("Ishga tushirish", 'Запуск', 'Start'),
    say: L3("Endi biz kodi-run papkasidamiz, paketlar ham o'rnatilgan. Saytni ochadigan skript nomini ramkaga yozing.",
      'Теперь мы в папке kodi-run, и пакеты уже поставлены. Впиши в рамку имя скрипта, который открывает сайт.',
      'Now we’re in the kodi-run folder, and the packages are installed. Type the name of the script that opens the site in the box.'),
    ask: L3("Saytni ochadigan skriptni yozing", 'Впиши скрипт, который открывает сайт', 'Type the script that opens the site'),
    ok: L3("Zo'r chiqdi! Vite ishga tushdi, sayt localhost 5173 da!", 'Красота! Vite запустился, сайт на localhost 5173!', 'Looking good! Vite is running, the site is on localhost 5173!'),
    hints: [
      L3("Bu skript dasturchilar uchun: ingliz tilida developer, qisqasi.", 'Это скрипт для разработки: по-английски developer, коротко.', 'It’s the script for development: developer, in short.'),
      L3("Uch harf: dev.", 'Три буквы: dev.', 'Three letters: dev.'),
      L3("Namunada buyruq to'liq yozilgan.", 'В образце команда целиком.', 'The example shows the whole command.')
    ],
    script: L3("npm bunday skriptni topmadi. Loyihada dev skripti bor.", 'npm не нашёл такой скрипт. В проекте есть скрипт dev.', 'npm didn’t find that script. The project has a dev script.'),
    drill: L3("Node.js versiyasini so'rang", 'спроси версию Node.js', 'ask for the Node.js version'),
    drillNo: L3("Hali emas: node so'zidan keyin minus va v harfi.", 'Пока нет: после node — минус и буква v.', 'Not yet: after node comes a minus and the letter v.')
  },
  t2: {
    eyebrow: L3("Paketlar", 'Пакеты', 'Packages'),
    say: L3("Bu safar loyiha yangi yaratilgan: node_modules papkasi hali yo'q. cd bilan papkaga kirdik, oxirida npm run dev turibdi. O'rtadagi bo'sh qatorga qaysi buyruq kerak?",
      'На этот раз проект только создан: папки node_modules ещё нет. Мы зашли в папку через cd, в конце стоит npm run dev. Какая команда нужна в пустой строке посередине?',
      'This time the project was just created: there’s no node_modules folder yet. We went into the folder with cd, and npm run dev is at the end. Which command goes on the empty line in the middle?'),
    ask: L3("O'rtadagi bo'sh qatorga buyruq yozing", 'Впиши команду в пустую строку посередине', 'Type a command on the empty middle line'),
    ok: L3("Mana bu ish! Paketlar o'rnatildi, sayt ochildi!", 'Вот это да! Пакеты поставлены, сайт открылся!', 'That’s it! The packages are installed and the site opened!'),
    hints: [
      L3("Vite ham paket. Paketlarni qaysi buyruq o'rnatadi?", 'Vite — тоже пакет. Какая команда ставит пакеты?', 'Vite is a package too. Which command installs packages?'),
      L3("npm install: npm, bo'sh joy, install.", 'npm install: npm, пробел, install.', 'npm install: npm, a space, install.'),
      L3("Namunada uchala buyruq turibdi.", 'В образце все три команды.', 'The example shows all three commands.')
    ],
    drill: L3("loyiha hali yo'q: birinchi qatorda uni yarating", 'проекта ещё нет: создай его в первой строке', 'there’s no project yet: create it on the first line'),
    drillNo: L3("Hali emas: npm create vite@latest buyrug'i.", 'Пока нет: команда npm create vite@latest.', 'Not yet: the npm create vite@latest command.')
  },
  t3: {
    eyebrow: L3("Tuzatish", 'Починка', 'Fix'),
    say: L3("Do'stimga shu buyruqlarni yubordim, unda qizil yozuv chiqibdi. Bitta qator tushib qolgan. Qaysi? Tuzating.",
      'Я отправил другу эти команды, а у него красные строки. Одна строка пропала. Какая? Почини.',
      'I sent these commands to a friend, and he got red lines. One line is missing. Which one? Fix it.'),
    ask: L3("Buyruqlarni tuzating: sayt ochilsin", 'Почини команды: пусть сайт откроется', 'Fix the commands so the site opens'),
    ok: L3("Ishladi! Buyruqlar to'g'ri tartibda!", 'Получилось! Команды в нужном порядке!', 'It worked! The commands are in the right order!'),
    hints: [
      L3("Qizil yozuv qaysi buyruqdan keyin chiqdi? O'sha paytda biz qaysi papkadamiz?", 'После какой команды красные строки? В какой папке мы в этот момент?', 'After which command do the red lines appear? Which folder are we in at that moment?'),
      L3("Loyiha yaratilgach, unga cd bilan kiring: cd kodi-run.", 'После создания проекта зайди в него: cd kodi-run.', 'After creating the project, go into it: cd kodi-run.'),
      L3("Namunada to'rtta buyruq tartib bilan.", 'В образце четыре команды по порядку.', 'The example shows four commands in order.')
    ],
    cd: L3("Hali Desktop papkasidamiz, u yerda package.json yo'q. Loyiha papkasiga kirish qatorini qo'shing.", 'Мы всё ещё в папке Desktop, там нет package.json. Добавь строку, которая заходит в папку проекта.', 'We’re still in the Desktop folder, there’s no package.json there. Add the line that goes into the project folder.'),
    drill: L3("bu yerda buyruqlar tartibi aralashgan", 'здесь перепутан порядок команд', 'here the order of commands is mixed up'),
    drillNo: L3("Hali emas: oldin paketlarni o'rnatamiz, keyin saytni ochamiz.", 'Пока нет: сначала ставим пакеты, потом открываем сайт.', 'Not yet: first install the packages, then open the site.')
  },
  t4: {
    eyebrow: L3("Birinchi sahifa", 'Первая страница', 'First page'),
    say: L3("Sayt ishlayapti! Endi src papkasidagi App.jsx faylini ochdik. Birinchi o'zgartirishni qiling: h1'ga o'z sarlavhangiz, p'ga o'zingiz haqingizda bitta gap.",
      'Сайт работает! Теперь открыли файл App.jsx в папке src. Сделай первую правку: в h1 свой заголовок, в p — одна фраза о себе.',
      'The site works! Now we opened App.jsx in the src folder. Make your first edit: your own heading in h1 and one sentence about you in p.'),
    ask: L3("App.jsx'da sarlavha va gapni o'zgartiring", 'Поменяй в App.jsx заголовок и фразу', 'Change the heading and the sentence in App.jsx'),
    ok: L3("Ofarin! Bu sizning birinchi React sahifangiz!", 'Браво! Это твоя первая страница на React!', 'Bravo! It’s your first React page!'),
    hints: [
      L3("Faqat teglar orasidagi matnni o'zgartiring, teglarning o'zi qolsin.", 'Меняй только текст между тегами, сами теги оставь.', 'Change only the text between the tags; keep the tags.'),
      L3("h1 ichida Vite + React o'rniga o'z sarlavhangiz, p ichida o'z gapingiz.", 'В h1 вместо Vite + React свой заголовок, в p — своя фраза.', 'Your own heading instead of Vite + React in h1, your own sentence in p.'),
      L3("Namunada ikkala qator.", 'В образце обе строки.', 'The example shows both lines.')
    ],
    head: L3("Sarlavha hali eski: h1 ichiga o'z sarlavhangizni yozing.", 'Заголовок пока старый: напиши в h1 свой.', 'The heading is still the old one: write your own in h1.'),
    line: L3("Sarlavha yangi, endi p ichidagi gapni ham o'zgartiring.", 'Заголовок новый, теперь поменяй и фразу в p.', 'The heading is new; now change the sentence in p too.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Birinchi loyihangiz ishlayapti!", 'Твой первый проект работает!', 'Your first project works!') },
      { k: 'a', text: L3("Loyiha npm create vite bilan yaratiladi.", 'Проект создают командой npm create vite.', 'A project is created with npm create vite.') },
      { k: 'b', text: L3("Oldin cd bilan papkaga kiramiz, keyin npm install.", 'Сначала заходим в папку через cd, потом npm install.', 'First go into the folder with cd, then npm install.') },
      { k: 'c', text: L3("npm run dev saytni ochadi, App.jsx esa uning sahifasi.", 'npm run dev открывает сайт, а App.jsx — его страница.', 'npm run dev opens the site, and App.jsx is its page.') },
      { k: null, text: L3("Keyingi darsda JSX bilan tanishamiz: JavaScript ichidagi HTML. Ko'rishguncha!", 'На следующем уроке познакомимся с JSX: HTML внутри JavaScript. До встречи!', 'Next lesson we’ll meet JSX: HTML inside JavaScript. See you!') }
    ],
    roles: {
      a: L3("npm create vite@latest", 'npm create vite@latest', 'npm create vite@latest'),
      b: L3("cd kodi-run · npm install", 'cd kodi-run · npm install', 'cd kodi-run · npm install'),
      c: L3("npm run dev", 'npm run dev', 'npm run dev')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
