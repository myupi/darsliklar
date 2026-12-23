// =============================================================================
// ===== ПРАКТИКА 29 · «Sayt internetga chiqadi» · к теме 29 «Сайт в интернете: GitHub и Vercel» =====
// ЗАМЫСЕЛ (21.12.2026). Коди запускает npm run dev и хочет отправить другу ссылку localhost — у друга она не откроется.
// Ученик: npm run build (рамка в терминале) → строка node_modules в .gitignore (рамка; справа — что увидит git status) →
// почини команды отправки на GitHub: commit без -m и push без remote → свой vercel.json (окно проверяет адреса /shop,
// /hero/robo и /abc напрямую, как друг по ссылке). Терминал — учебный (rp-kit, режим term), .gitignore и vercel.json —
// свои прогоны (spec.run): вывод строками терминала.
// =============================================================================
const META = {
  lessonId: 'react-28p-sajt-v-internete',
  module: 'react-m6',
  lessonTitle: { uz: "29-amaliyot. Sayt internetga chiqadi", ru: 'Практика 29. Сайт выходит в интернет', en: 'Practice 29. The site goes online' }
};
const W29 = { cwd: ['Desktop', 'kodi-run'], proj: true, nm: true };
const ROOT29 = ['.gitignore', 'README.md', 'index.html', 'package-lock.json', 'package.json', 'public/', 'src/', 'vite.config.js'];
// .gitignore: строки-правила (без комментариев); node_modules и dist — есть ли правило на эту папку.
const ign29 = (code) => {
  const rules = String(code || '').split('\n').map((x) => x.trim()).filter((x) => x && x[0] !== '#');
  const hit = (name) => rules.some((r) => r.replace(/^\//, '').replace(/\/$/, '') === name);
  return { rules, nm: hit('node_modules'), dist: hit('dist') };
};
function rp29Ignore(code, spec) {
  const g = ign29(code);
  const files = ROOT29.concat(g.dist ? [] : ['dist/'], g.nm ? [] : ['node_modules/']);
  const n = 20 + (g.dist ? 0 : 3) + (g.nm ? 0 : 1155);
  const rows = [{ t: 'git status', c: 'cmd', p: '~/Desktop/kodi-run' }, { t: 'On branch main' }, { t: '' }, { t: 'Untracked files:' }, { t: '  (use "git add <file>..." to include in what will be committed)' }]
    .concat(files.map((f) => ({ t: '        ' + f, c: 'r' })), [{ t: '' }, { t: 'Source Control: ' + n.toLocaleString('ru-RU') + ' files', c: n > 100 ? 'r' : 'g' }]);
  return { term: true, code, spec, mode: 'text', rows, world: {}, err: null, ok: true, kind: 'term', src: code, logs: [], warns: [], errs: [], text: '', mark: null, ign: g, n,
    with: () => rp29Ignore(code, spec), on: () => rp29Ignore(code, spec) };
}
// vercel.json: rewrites → что получит друг, открыв адрес напрямую.
const VC_PATHS = ['/shop', '/hero/robo', '/abc'];
const vcSrcRe = (src) => {
  const s = String(src || '');
  if (s[0] !== '/') return null;
  const body = s.split(/(\(\.\*\)|:[A-Za-z]+\*|:[A-Za-z]+)/).map((p) => (p === '(.*)' || /^:[A-Za-z]+\*$/.test(p) ? '.*' : /^:[A-Za-z]+$/.test(p) ? '[^/]+' : p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))).join('');
  return new RegExp('^' + body + '$');
};
function rp29Vercel(code, spec) {
  let j = null, perr = null;
  try { j = JSON.parse(rpQuotes(code)); } catch (e) { perr = e; }
  const rw = j && Array.isArray(j.rewrites) ? j.rewrites : null;
  const serve = (path) => {
    if (!rw) return null;
    const r = rw.find((x) => x && typeof x === 'object' && vcSrcRe(x.source) && vcSrcRe(x.source).test(path));
    return r ? String(r.destination || '') : null;
  };
  const res = VC_PATHS.map((path) => { const d = serve(path); const ok = d === '/index.html' || d === '/'; return { path, d, ok }; });
  const rows = [{ t: 'git push', c: 'cmd', p: '~/Desktop/kodi-run' }, { t: 'To https://github.com/kodi/kodi-run.git' }, { t: '   0249351..5ac81e2  main -> main' }, { t: '' }];
  if (perr) rows.push({ t: 'Vercel: Build Failed', c: 'r' }, { t: 'Error: Could not parse File as JSON: vercel.json', c: 'r' });
  else {
    rows.push({ t: 'Vercel: Building…', c: 'd' }, { t: 'Vercel: Ready', c: 'g' }, { t: '' });
    res.forEach((x) => rows.push({ t: 'kodi-run.vercel.app' + x.path + '  →  ' + (x.ok ? '200 index.html' : '404: NOT_FOUND'), c: x.ok ? 'g' : 'r' }));
  }
  return { term: true, code, spec, mode: 'text', rows, world: {}, err: null, ok: !perr, kind: 'term', src: code, logs: [], warns: [], errs: [], text: '', mark: null, json: j, perr, rw, res,
    with: () => rp29Vercel(code, spec), on: () => rp29Vercel(code, spec) };
}
const IGN29 = (v, d) => ['# Logs', 'logs', '*.log', '', v, d == null ? 'dist' : d, '*.local'].join('\n');
const VJ29 = (src, dst) => ['{', '  "rewrites": [', '    { "source": "' + src + '", "destination": "' + dst + '" }', '  ]', '}'].join('\n');

const PR = {
  mode: 'term',
  file: 'Terminal',
  next: L3("Yakuniy loyiha", 'Финальный проект', 'Final project'),
  tabs: [
    { ico: 'star', c: '#7C5CFA', name: L3("build", 'build', 'build'), },
    { ico: 'doc', c: '#F59E0B', name: L3(".gitignore", '.gitignore', '.gitignore') },
    { ico: 'key', c: '#0FA38E', name: L3("Tuzatish", 'Починка', 'Fix') },
    { ico: 'globe', c: '#FA4F28', name: L3("vercel.json", 'vercel.json', 'vercel.json') }
  ],
  hook: { code: () => ['npm run dev'], world: W29, okHook: true },
  own: () => ({ mode: 'text', file: 'vercel.json', run: rp29Vercel }),
  ownDefault: () => VJ29('/(.*)', '/index.html'),
  tasks: [
    // З1 · npm run build.
    () => rpTask(1, {
      kind: 'slot-build', world: W29, code0: 'npm run ', answer: 'npm run build', ph: L3("buyruq", 'команда', 'command'),
      goal: (R) => (R.world.dist ? null : false),
      why: (R) => (R.world.dev ? C.t1.dev : null),
      probe: [['dev', 'dev'], ['preview', 'FB.termNoDist'], ['biuld', 'FB.termScript']],
      sample: ['npm run build'],
      drill: { world: W29, code0: 'npm run build\nnpm run ', answer: 'npm run build\nnpm run preview', goal: (R) => (R.world.preview ? null : C.t1.drillNo) }
    }),
    // З2 · node_modules в .gitignore.
    () => rpTask(2, {
      kind: 'slot-gitignore', mode: 'text', file: '.gitignore', run: rp29Ignore, code0: IGN29(''), answer: IGN29('node_modules'), ph: L3("papka", 'папка', 'folder'),
      goal: (R) => (R.ign.nm && R.ign.dist ? null : false),
      why: (R) => (!R.ign.nm ? (/node_?mod/i.test(R.code) ? C.t2.typo : C.t2.nm) : null),
      probe: [['node_module', 'typo'], ['/node_modules/', null], ['src', 'nm']],
      sample: ['node_modules'],
      drill: { mode: 'text', file: '.gitignore', run: rp29Ignore, code0: IGN29('node_modules', ''), answer: IGN29('node_modules', 'dist'), goal: (R) => (R.ign.nm && R.ign.dist ? null : C.t2.drillNo) }
    }),
    // З3 · почини отправку на GitHub.
    () => {
      const W3 = Object.assign({}, W29);
      return rpTask(3, {
        kind: 'fix-push', show0: true, world: W3, code0: ['git init', 'git add .', 'git commit', 'git push'].join('\n'),
        answer: ['git init', 'git add .', 'git commit -m "Kodi Run"', 'git remote add origin https://github.com/kodi/kodi-run.git', 'git push -u origin main'].join('\n'),
        goal: (R) => (R.world.pushed >= 1 ? null : false),
        probe: [[['git init', 'git add .', 'git commit -m "Kodi Run"', 'git push'].join('\n'), 'FB.termNoRemote'], [['git init', 'git commit -m "Kodi Run"', 'git remote add origin https://github.com/kodi/kodi-run.git', 'git push'].join('\n'), 'FB.termNoAdd']],
        sample: ['git commit -m "Kodi Run"', 'git remote add origin https://github.com/kodi/kodi-run.git', 'git push -u origin main'],
        drill: { show0: true, world: Object.assign({}, W29, { git: true, remote: true, commits: 1, pushed: 1 }), code0: ['git commit -m "Yangi menyu"', 'git push'].join('\n'), answer: ['git add .', 'git commit -m "Yangi menyu"', 'git push'].join('\n'),
          goal: (R) => (R.world.pushed >= 2 ? null : C.t3.drillNo) }
      });
    },
    // З4 · свой vercel.json.
    (pk, store) => {
      const own = PR.own(pk);
      return rpTask(4, {
        kind: 'own-vercel', big: true, mode: own.mode, file: own.file, run: own.run, code0: '', answer: PR.ownDefault(pk),
        list: [
          { t: L3("JSON to'g'ri yozilgan", 'JSON записан верно', 'the JSON is valid'), ok: (R) => !R.perr },
          { t: L3("rewrites bor", 'есть rewrites', 'rewrites is there'), ok: (R) => !!R.rw },
          { t: L3("/shop ochiladi", '/shop открывается', '/shop opens'), ok: (R) => !!(R.res && R.res[0].ok) },
          { t: L3("har qanday sahifa ochiladi", 'открывается любая страница', 'any page opens'), ok: (R) => !!(R.res && R.res.every((x) => x.ok)) }
        ],
        goal: (R) => {
          if (R.perr) return C.t4.json;
          if (!R.rw) return /rewrite/i.test(R.code) ? C.t4.name : C.t4.noRw;
          if (R.res.some((x) => x.d && !x.ok)) return C.t4.dest;
          if (!R.res.every((x) => x.ok)) return C.t4.source;
          return null;
        },
        probe: [[VJ29('/(.*)', '/index.html').replace('"rewrites"', '"rewrite"'), 'name'], [VJ29('/(.*)', '/index.htm'), 'dest'], [VJ29('/shop', '/index.html'), 'source'], [VJ29('/(.*)', '/index.html').replace('" }', '"'), 'json'], [VJ29('/:path*', '/'), null]],
        sample: ['{', '  "rewrites": [', '    { "source": "/(.*)", "destination": "/index.html" }', '  ]', '}'],
        onSolved: (st) => store.set('myCode', st.code.replace(/\s+$/, ''))
      });
    }
  ]
};

const C = {
  s1: {
    eyebrow: L3("Internetga", 'В интернет', 'Online'),
    say: L3("Salom! Saytim tayyor, do'stimga yuboraman: npm run dev, keyin localhost havolasini nusxalayman. Ishga tushiring!",
      'Привет! Сайт готов, отправлю другу: npm run dev, потом скопирую ссылку localhost. Запусти!',
      'Hi! My site is ready, I’ll send it to a friend: npm run dev, then I copy the localhost link. Run it!'),
    broke: L3("Do'stimning telefonida: Bu saytga ulanib bo'lmadi! localhost bu uning o'z telefoni.", 'На телефоне друга: «Не удаётся получить доступ к сайту»! localhost — это его собственный телефон.', 'On my friend’s phone: “This site can’t be reached”! localhost is his own phone.'),
    done: L3("Tushundim: sayt mening kompyuterimda yashaydi. Internetga chiqarish uchun: build qilamiz, keraksiz papkalarni .gitignore'ga yozamiz, GitHub'ga push qilamiz, Vercel esa uni hammaga ochadi. To'rtta topshiriq bor.",
      'Понял: сайт живёт на моём компьютере. Чтобы выложить в интернет: собираем build, лишние папки пишем в .gitignore, делаем push на GitHub, а Vercel открывает сайт всем. Впереди четыре задания.',
      'Got it: the site lives on my computer. To put it online: we build it, list unneeded folders in .gitignore, push to GitHub, and Vercel opens it to everyone. Four tasks ahead.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Saytni internetga chiqaramiz", 'Выкладываем сайт в интернет', 'Let’s put the site online')
  },
  t1: {
    eyebrow: L3("build", 'build', 'build'),
    say: L3("Ishga kirishdik! Brauzer uchun tayyor fayllar kerak. npm run'dan keyin saytni yig'adigan buyruqni yozing.",
      'За дело! Нужны готовые для браузера файлы. Впиши после npm run команду, которая собирает сайт.',
      'Let’s get to work! We need files ready for the browser. After npm run, type the command that builds the site.'),
    ask: L3("Yig'ish buyrug'ini yozing", 'Впиши команду сборки', 'Type the build command'),
    ok: L3("Zo'r chiqdi! dist papkasi tayyor!", 'Красота! Папка dist готова!', 'Looking good! The dist folder is ready!'),
    hints: [
      L3("Yig'ish inglizcha build.", 'Собрать по-английски build.', 'To assemble is build.'),
      L3("build.", 'build.', 'build.'),
      L3("Namunada buyruq to'liq yozilgan.", 'В образце команда целиком.', 'The example shows the whole command.')
    ],
    dev: L3("Bu ishlab chiqish serveri: u faqat sizning kompyuteringizda. Fayllarni yig'adigan buyruq kerak.", 'Это сервер разработки: он только на твоём компьютере. Нужна команда, которая собирает файлы.', 'That’s the development server: it’s only on your computer. You need the command that builds the files.'),
    drill: L3("yig'ilgan saytni ko'rish buyrug'ini yozing", 'впиши команду просмотра собранного сайта', 'type the command to view the built site'),
    drillNo: L3("Hali emas: ko'rish inglizcha preview.", 'Пока нет: просмотр по-английски preview.', 'Not yet: to view is preview.')
  },
  t2: {
    eyebrow: L3(".gitignore", '.gitignore', '.gitignore'),
    say: L3("Sayt yig'ildi! Endi GitHub'ga nima ketishini tanlaymiz. Bo'sh qatorga juda katta papka nomini yozing: uni npm install qaytadan tiklaydi. Yon tomonda Git nimani ko'rishi chiqadi.",
      'Сайт собран! Теперь выберем, что уйдёт на GitHub. Впиши в пустую строку имя очень большой папки: её заново восстанавливает npm install. Рядом видно, что увидит Git.',
      'The site is built! Now let’s choose what goes to GitHub. Type the name of a very large folder in the empty line: npm install rebuilds it anyway. Beside it you’ll see what Git sees.'),
    ask: L3("Katta papka nomini yozing", 'Впиши имя большой папки', 'Type the large folder’s name'),
    ok: L3("Mana bu ish! Mingdan ortiq fayl o'rniga yigirmata!", 'Вот это да! Вместо тысячи с лишним файлов — двадцать!', 'That’s it! Twenty files instead of over a thousand!'),
    hints: [
      L3("npm install paketlarni qaysi papkaga qo'yadi?", 'В какую папку npm install кладёт пакеты?', 'Which folder does npm install put packages into?'),
      L3("node_modules.", 'node_modules.', 'node_modules.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    nm: L3("Git hali node_modules'ni ko'ryapti: mingdan ortiq fayl. Shu papka nomini yozing.", 'Git всё ещё видит node_modules: больше тысячи файлов. Впиши имя этой папки.', 'Git still sees node_modules: over a thousand files. Type that folder’s name.'),
    typo: L3("Nom harfma-harf mos emas: Git papkani tanimadi. node_modules'ni tekshiring.", 'Имя не совпало буква в букву: Git не узнал папку. Проверь node_modules.', 'The name doesn’t match letter for letter: Git didn’t recognize the folder. Check node_modules.'),
    drill: L3("yig'ilgan sayt papkasi ham GitHub'ga kerak emas", 'папка собранного сайта тоже не нужна на GitHub', 'the built site folder isn’t needed on GitHub either'),
    drillNo: L3("Hali emas: yig'ilgan sayt dist papkasida.", 'Пока нет: собранный сайт лежит в папке dist.', 'Not yet: the built site is in the dist folder.')
  },
  t3: {
    eyebrow: L3("Tuzatish", 'Починка', 'Fix'),
    say: L3("Git endi ortiqchasini ko'rmaydi! Bu buyruqlar esa saytni GitHub'ga yubormayapti: ikki joy yetishmaydi. Tuzating.",
      'Git больше не видит лишнего! А эти команды не отправляют сайт на GitHub: не хватает двух мест. Почини.',
      'Git no longer sees the extra stuff! But these commands don’t send the site to GitHub: two things are missing. Fix them.'),
    ask: L3("Buyruqlarni tuzating", 'Почини команды', 'Fix the commands'),
    ok: L3("Ishladi! Sayt GitHub'da!", 'Получилось! Сайт на GitHub!', 'It worked! The site is on GitHub!'),
    hints: [
      L3("commit izohsiz qoldi. push qayerga yuborishni biladimi?", 'commit остался без подписи. А push знает, куда отправлять?', 'The commit has no message. And does push know where to send?'),
      L3("commit'ga minus m va izoh. push'dan oldin git remote add origin va manzil.", 'В commit — минус m и подпись. Перед push — git remote add origin и адрес.', 'Give commit minus m and a message. Before push, git remote add origin and the address.'),
      L3("Namunada uch qator.", 'В образце три строки.', 'The example shows three lines.')
    ],
    drill: L3("bu yerda bitta buyruq yetishmaydi", 'здесь не хватает одной команды', 'one command is missing here'),
    drillNo: L3("Hali emas: commit'dan oldin git add nuqta.", 'Пока нет: перед commit — git add точка.', 'Not yet: git add dot before the commit.')
  },
  t4: {
    eyebrow: L3("vercel.json", 'vercel.json', 'vercel.json'),
    say: L3("Sayt Vercel'da! Lekin do'st shop sahifasini to'g'ridan to'g'ri ochsa, 404 chiqadi: serverda bunday fayl yo'q. vercel.json yozing: rewrites har qanday manzilni index.html'ga yuborsin. Oyna uch manzilni sinaydi.",
      'Сайт на Vercel! Но если друг откроет страницу shop напрямую, будет 404: такого файла на сервере нет. Напиши vercel.json: пусть rewrites отправляет любой адрес на index.html. Окно проверит три адреса.',
      'The site is on Vercel! But if a friend opens the shop page directly, it’s a 404: there’s no such file on the server. Write vercel.json: let rewrites send any address to index.html. The window tests three addresses.'),
    ask: L3("vercel.json'ni yozing", 'Напиши vercel.json', 'Write vercel.json'),
    ok: L3("Tabriklayman! Saytingizning har bir sahifasi ochiladi!", 'Поздравляю! Открывается каждая страница твоего сайта!', 'Congratulations! Every page of your site opens!'),
    hints: [
      L3("Jingalak qavs ichida rewrites, uning ichida massiv, massivda bitta obyekt: source va destination.", 'В фигурных скобках rewrites, внутри массив, в массиве один объект: source и destination.', 'Inside curly braces, rewrites; inside it an array with one object: source and destination.'),
      L3("source har qanday manzil, destination esa index.html.", 'source — любой адрес, destination — index.html.', 'source is any address, destination is index.html.'),
      L3("Namunani to'ldiring.", 'Дополни образец.', 'Fill in the example.')
    ],
    json: L3("Vercel faylni o'qiy olmadi: JSON buzilgan. Qavslar, qo'shtirnoq va vergullarni tekshiring.", 'Vercel не смог прочитать файл: JSON сломан. Проверь скобки, кавычки и запятые.', 'Vercel couldn’t read the file: the JSON is broken. Check the braces, quotes and commas.'),
    noRw: L3("Faylda rewrites yo'q: Vercel manzillarni qayta yo'naltirmaydi.", 'В файле нет rewrites: Vercel не перенаправляет адреса.', 'The file has no rewrites: Vercel doesn’t redirect any addresses.'),
    name: L3("Kalit nomi harfma-harf rewrites bo'lsin, oxirida s.", 'Ключ должен быть буква в букву rewrites, с s на конце.', 'The key must be exactly rewrites, with an s at the end.'),
    dest: L3("Manzil yo'naltirildi, lekin bunday fayl yo'q: destination index.html bo'lsin.", 'Адрес перенаправлен, но такого файла нет: destination должен быть index.html.', 'The address was redirected, but there’s no such file: destination should be index.html.'),
    source: L3("Hamma sahifa ochilmadi: source har qanday manzilni ushlasin.", 'Открылись не все страницы: source должен ловить любой адрес.', 'Not every page opened: source should catch any address.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Saytingiz internetda!", 'Твой сайт в интернете!', 'Your site is online!') },
      { k: 'a', text: L3("build saytni dist papkasiga yig'adi.", 'build собирает сайт в папку dist.', 'build assembles the site into the dist folder.') },
      { k: 'b', text: L3(".gitignore katta papkalarni GitHub'dan saqlaydi.", '.gitignore не пускает большие папки на GitHub.', '.gitignore keeps large folders off GitHub.') },
      { k: 'c', text: L3("vercel.json har qanday sahifani ochib beradi.", 'vercel.json открывает любую страницу.', 'vercel.json opens any page.') },
      { k: null, text: L3("Keyingi darsda yakuniy loyiha: o'z saytingiz boshidan oxirigacha. Ko'rishguncha!", 'На следующем уроке финальный проект: свой сайт от начала до конца. До встречи!', 'Next lesson is the final project: your own site from start to finish. See you!') }
    ],
    roles: {
      a: L3("npm run build", 'npm run build', 'npm run build'),
      b: L3("node_modules · dist", 'node_modules · dist', 'node_modules · dist'),
      c: L3("rewrites → /index.html", 'rewrites → /index.html', 'rewrites → /index.html')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
