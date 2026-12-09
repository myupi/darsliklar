// =============================================================================
// ===== ПРАКТИКА 1 · «Kodi saytini jonlantiramiz» · к теме 1 «Что такое JavaScript: подключаем к сайту» =====
//
// ЗАМЫСЕЛ (09.12.2026). Сайт Коди готов, JavaScript-файлы лежат в папке, но страницы молчат: файлы не подключены.
// Ученик правит index.html (не JS): вписать имя файла в src → написать строку script в конце body → починить
// опечатку в имени и перенести script из head в конец body → своя страница со своим файлом men.js.
// Консоль Chrome показывает, подключился ли файл: его console.log или красное «файл не найден».
// 6 слайдов: крючок · четыре задания · вывод. Сценарий — docs/scenarij-js-praktiki-01-10.md.
// =============================================================================
const META = {
  lessonId: 'javascript-01p1-chto-takoe-js',
  module: 'javascript-m1-osnovy',
  lessonTitle: { uz: "1-amaliyot. Kodi saytini jonlantiramiz", ru: 'Практика 1. Оживляем сайт Коди', en: 'Practice 1. Bringing Kodi’s site to life' }
};

// Слова страниц (на языке урока).
const P1 = {
  run: L3("Kodi Run", 'Kodi Run', 'Kodi Run'),
  play: L3("O'ynash", 'Играть', 'Play'),
  games: L3("O'yinlar", 'Игры', 'Games'),
  start: L3("Boshlash", 'Начать', 'Start'),
  shop: L3("Do'kon", 'Магазин', 'Shop'),
  buy: L3("Sotib olish", 'Купить', 'Buy'),
  gift: L3("Sovg'alar", 'Подарки', 'Gifts'),
  take: L3("Olish", 'Забрать', 'Take'),
  mine: L3("Mening sahifam", 'Моя страница', 'My page'),
  myH1: L3("Salom, men Kodi!", 'Привет, я Коди!', 'Hi, I’m Kodi!')
};
// Файлы JavaScript в папке и что они пишут в консоль (на языке урока).
const P1_JS = {
  'kodi.js': [L3("kodi.js ulandi!", 'kodi.js подключён!', 'kodi.js is connected!'), L3("O'ynash tugmasi ishlaydi", 'Кнопка «Играть» работает', 'The Play button works')],
  'oyin.js': [L3("oyin.js ulandi!", 'oyin.js подключён!', 'oyin.js is connected!')],
  'oyinlar.js': [L3("oyinlar.js ulandi!", 'oyinlar.js подключён!', 'oyinlar.js is connected!'), L3("Boshlash tugmasi tayyor", 'Кнопка «Начать» готова', 'The Start button is ready')],
  'sovga.js': [L3("sovga.js ulandi!", 'sovga.js подключён!', 'sovga.js is connected!')],
  'dokon.js': [L3("dokon.js ulandi!", 'dokon.js подключён!', 'dokon.js is connected!'), L3("Savat tayyor", 'Корзина готова', 'The cart is ready')],
  'men.js': [L3("men.js ulandi!", 'men.js подключён!', 'men.js is connected!'), L3("Sahifam jonlandi", 'Моя страница ожила', 'My page came to life')]
};
const p1Lines = (name) => (P1_JS[name] || []).map((t) => 'console.log("' + jpL(t) + '");');

// Запуск index.html: какие строки script есть, где стоят, нашёлся ли файл; консоль — вывод подключённых файлов
// или красная строка, как в Chrome. Страница — то, что написано в body (без скриптов).
function p1Run(code, subs, spec) {
  const pre = spec.pre || [], post = spec.post || [];
  const full = pre.concat(String(code || '').split('\n'), post).join('\n');
  const files = spec.files || [];
  const items = [], scripts = [];
  const bo = full.search(/<body\b/i), bc = full.search(/<\/body>/i);
  const re = /<script\b([^>]*)>([\s\S]*?)(<\/script>|$)/gi;
  let m, cut = null;
  while ((m = re.exec(full))) {
    if (!m[0]) { re.lastIndex += 1; continue; }
    const line = full.slice(0, m.index).split('\n').length;
    const sm = /\bsrc\s*=\s*["']?([^"'\s>]*)/i.exec(m[1]);
    const src = sm ? sm[1].trim() : null;
    const other = /\b(scr|sorce|source|href|sr|rsc)\s*=/i.exec(m[1]);
    const inBody = bo >= 0 && m.index > bo && (bc < 0 || m.index < bc);
    const tail = full.slice(m.index + m[0].length, bc < 0 ? undefined : bc);
    const s = { src, line, inBody, atEnd: inBody && !/<[a-z]/i.test(tail), closed: !!m[3], attr: other ? other[1] : null, st: 'noSrc', at: line - 1 - pre.length };
    if (!s.closed && cut == null) cut = m.index;
    if (src == null || src === '') s.st = src === '' ? 'empty' : 'noSrc';
    else if (P1_JS[src] && files.indexOf(src) >= 0) {
      s.st = 'ok';
      const tr = jsTrace(p1Lines(src), src);
      (tr.items || []).forEach((x) => items.push(Object.assign({}, x, { file: src })));
    } else if (files.indexOf(src) >= 0) {
      s.st = 'notJs';
      items.push({ type: 'err', text: 'Uncaught SyntaxError: ' + (/\.css$/.test(src) ? "Unexpected token '{'" : /\.html$/.test(src) ? "Unexpected token '<'" : 'Invalid or unexpected token'), file: src, line: 1 });
    } else {
      s.st = 'missing';
      items.push({ type: 'err', text: 'GET ' + src + ' net::ERR_FILE_NOT_FOUND', file: 'index.html', line });
    }
    scripts.push(s);
  }
  const body = /<body\b[^>]*>([\s\S]*?)(<\/body>|$)/i.exec(cut == null ? full : full.slice(0, cut));
  const h1 = /<h1\b[^>]*>([\s\S]*?)<\/h1>/i.exec(full);
  const nCode = String(code || '').split('\n').length;
  const s0 = scripts.find((x) => x.st !== 'ok') || null;
  return { items, html: body ? body[1] : (cut == null ? full : full.slice(0, cut)), scripts, h1: h1 ? h1[1].replace(/<[^>]*>/g, '').trim() : null,
    loaded: scripts.filter((x) => x.st === 'ok').map((x) => x.src),
    mark: s0 && s0.at >= 0 && s0.at < nCode ? s0.at : null };
}
// Почему файл не подключился — по первой строке script (своя причина) или по тому, где она стоит.
function p1Why(R, want) {
  const S = R.scripts || [];
  if (!S.length) return C.w.noScript;
  const s = S.find((x) => x.src === want) || S[0];
  if (!s.closed) return C.w.unclosed;
  if (s.st === 'noSrc') return s.attr ? fillL(C.w.attr, { w: jpHide(s.attr) }) : C.w.noSrc;
  if (s.st === 'empty') return C.w.empty;
  if (s.st === 'notJs') return fillL(C.w.notJs, { w: jpHide(s.src) });
  if (s.st === 'missing') {
    if (!/\.js$/i.test(s.src)) return fillL(C.w.noExt, { w: jpHide(s.src) });
    if (P1_JS[s.src.toLowerCase()]) return fillL(C.w.caseName, { w: jpHide(s.src) });
    return fillL(C.w.missing, { w: jpHide(s.src) });
  }
  if (s.st === 'ok' && s.src !== want) return fillL(C.w.other, { w: jpHide(s.src) });
  if (!s.inBody) return C.w.head;
  if (!s.atEnd) return C.w.notEnd;
  return null;
}
const p1Goal = (want) => (R) => {
  const S = R.scripts || [];
  const s = S.find((x) => x.src === want && x.st === 'ok');
  return s && s.closed && s.inBody && s.atEnd ? null : false;
};
const P1_SYMS = ['<', '>', '/', '"', '=', '.'];
const P1_FILES = (n) => ['index.html', n + '.css', n + '.js', n + '.png'];

const PR = {
  mode: 'html',
  file: 'index.html',
  run: p1Run,
  next: L3("console.log va xatolar", 'console.log и ошибки', 'console.log and errors'),
  tabs: [
    { ico: 'game', c: '#FA4F28', name: P1.run, page: 'index.html' },
    { ico: 'star', c: '#7C5CFA', name: P1.games, page: 'index.html' },
    { ico: 'cart', c: '#0FA38E', name: P1.shop, page: 'index.html' },
    { ico: 'heart', c: '#F59E0B', name: P1.mine, page: 'index.html' }
  ],
  hook: {
    file: 'index.html',
    code: (pk) => ['<body>', '  <h1>' + pk(P1.run) + '</h1>', '  <button>' + pk(P1.play) + '</button>', '</body>']
  },
  ownDefault: (pk) => '<body>\n  <h1>' + pk(P1.myH1) + '</h1>\n  <script src="men.js"></script>\n</body>',
  ownFile: 'index.html',
  ownFiles: ['index.html', 'men.js'],
  tasks: [
    // З1 · имя файла в src: строка script уже стоит в конце body, пусто только имя.
    (pk) => jpTask(1, {
      kind: 'slot-src', files: P1_FILES('kodi'), syms: P1_SYMS,
      pre: ['<body>', '  <h1>' + pk(P1.run) + '</h1>', '  <button>' + pk(P1.play) + '</button>'], post: ['</body>'],
      code0: '  <script src=""></script>', answer: '  <script src="kodi.js"></script>', ph: L3("fayl", 'файл', 'file'),
      goal: p1Goal('kodi.js'), why: (R) => p1Why(R, 'kodi.js'),
      sample: ['<script src="oyin.js"></script>'],
      drill: { files: P1_FILES('oyin'), pre: ['<body>', '  <h1>' + pk(P1.games) + '</h1>'], post: ['</body>'],
        code0: '  <script src=""></script>', answer: '  <script src="oyin.js"></script>', goal: p1Goal('oyin.js'), why: (R) => p1Why(R, 'oyin.js') }
    }),
    // З2 · строка script целиком — в конце body, после кнопки.
    (pk) => jpTask(2, {
      kind: 'write-script', files: P1_FILES('oyinlar'), syms: P1_SYMS,
      code0: '<body>\n  <h1>' + pk(P1.games) + '</h1>\n  <button>' + pk(P1.start) + '</button>\n  \n</body>',
      answer: '<body>\n  <h1>' + pk(P1.games) + '</h1>\n  <button>' + pk(P1.start) + '</button>\n  <script src="oyinlar.js"></script>\n</body>',
      goal: p1Goal('oyinlar.js'), why: (R) => p1Why(R, 'oyinlar.js'),
      sample: ['<body>', '  <h1>...</h1>', '  <script src="kodi.js"></script>', '</body>'],
      drill: { files: P1_FILES('sovga'),
        code0: '<body>\n  <h1>' + pk(P1.gift) + '</h1>\n  <button>' + pk(P1.take) + '</button>\n  \n</body>',
        answer: '<body>\n  <h1>' + pk(P1.gift) + '</h1>\n  <button>' + pk(P1.take) + '</button>\n  <script src="sovga.js"></script>\n</body>',
        goal: p1Goal('sovga.js'), why: (R) => p1Why(R, 'sovga.js') }
    }),
    // З3 · почини: опечатка в имени файла и script в head.
    (pk) => jpTask(3, {
      kind: 'fix-script', files: P1_FILES('dokon'), syms: P1_SYMS, show0: true,
      code0: '<head>\n  <script src="dokn.js"></script>\n</head>\n<body>\n  <h1>' + pk(P1.shop) + '</h1>\n  <button>' + pk(P1.buy) + '</button>\n</body>',
      answer: '<head>\n</head>\n<body>\n  <h1>' + pk(P1.shop) + '</h1>\n  <button>' + pk(P1.buy) + '</button>\n  <script src="dokon.js"></script>\n</body>',
      goal: p1Goal('dokon.js'), why: (R) => p1Why(R, 'dokon.js'),
      sample: ['<head>', '</head>', '<body>', '  <h1>...</h1>', '  <button>...</button>', '  <script src="dokon.js"></script>', '</body>'],
      drill: { files: P1_FILES('kodi'), show0: true,
        code0: '<body>\n  <h1>' + pk(P1.run) + '</h1>\n  <script scr="kodi.js"></script>\n</body>',
        answer: '<body>\n  <h1>' + pk(P1.run) + '</h1>\n  <script src="kodi.js"></script>\n</body>',
        goal: p1Goal('kodi.js'), why: (R) => p1Why(R, 'kodi.js') }
    }),
    // З4 · своя страница: свой заголовок и свой файл men.js в конце body; условия «готово» видны.
    (pk, store) => jpTask(4, {
      kind: 'own-page', big: true, files: ['index.html', 'men.js'], syms: P1_SYMS,
      code0: '<body>\n  \n</body>',
      answer: '<body>\n  <h1>' + pk(P1.myH1) + '</h1>\n  <script src="men.js"></script>\n</body>',
      list: [
        { t: L3("h1 — o'z sarlavhangiz", 'h1 — свой заголовок', 'h1 — your own heading'), ok: (R) => !!R.h1 },
        { t: L3("script tegi src bilan", 'тег script с src', 'a script tag with src'), ok: (R) => (R.scripts || []).some((x) => x.src) },
        { t: L3("men.js ulangan", 'men.js подключён', 'men.js is connected'), ok: (R) => (R.loaded || []).indexOf('men.js') >= 0 },
        { t: L3("script — body oxirida", 'script — в конце body', 'script — at the end of body'), ok: (R) => (R.scripts || []).some((x) => x.st === 'ok' && x.atEnd) }
      ],
      goal: (R) => {
        if (!R.h1) return C.t4.needH1;
        if (!(R.scripts || []).length) return C.t4.needScript;
        return p1Goal('men.js')(R);
      },
      why: (R) => p1Why(R, 'men.js'),
      sample: ['<body>', '  <h1>Salom, men Kodi!</h1>', '  <script src="men.js"></script>', '</body>'],
      onSolved: (st, R) => { store.set('myCode', st.code.trim()); if (R && R.h1) store.set('myName', R.h1.slice(0, 24)); }
    })
  ]
};

// ─────────────────────────────────────────────────────────────────────────────
// ТЕКСТЫ. Звучат: say, broke, done, ok, hints, no, drillNo, причины w.*; печатаются: eyebrow, ask, roles, list.
// ─────────────────────────────────────────────────────────────────────────────
const C = {
  s1: {
    eyebrow: L3("Kodining sayti", 'Сайт Коди', 'Kodi’s site'),
    say: L3("Salom! Mana mening o'yin saytim: sarlavha bor, «O'ynash» tugmasi ham bor. Papkada esa kodi.js degan JavaScript fayli ham tayyor turibdi. Qani, sahifani ishga tushiring-chi, tugma jonlanarmikan?",
      'Привет! Вот мой игровой сайт: есть заголовок и кнопка «Играть». А в папке уже лежит файл JavaScript, kodi.js. Запусти страницу: оживёт ли кнопка?',
      'Hi! Here’s my game site: there’s a heading and a Play button. And the folder already has a JavaScript file, kodi.js. Run the page: will the button come to life?'),
    broke: L3("Hmm, sahifa chiqdi, lekin konsol jim-jit. kodi.js bir og'iz ham gapirmadi.", 'Хм, страница есть, а консоль молчит. kodi.js не сказал ни слова.', 'Hmm, the page is there, but the console is silent. kodi.js didn’t say a word.'),
    done: L3("Sababi oddiy: fayl papkada yotibdi, lekin sahifa u haqida bilmaydi. Darsda ko'rgandik: JavaScript faylini sahifaga script tegi ulaydi, fayl nomi esa src ichiga yoziladi. Endi to'rtta sahifani bittalab ulaymiz, oxirgisi o'zingizniki bo'ladi.",
      'Всё просто: файл лежит в папке, но страница о нём не знает. На уроке мы видели: файл JavaScript подключает тег script, а имя файла пишут в src. Подключим четыре страницы по одной, последняя будет твоей.',
      'It’s simple: the file is in the folder, but the page doesn’t know about it. In the lesson we saw that the script tag connects a JavaScript file, and the file name goes in src. Let’s connect four pages one by one, and the last one will be yours.'),
    silent: L3("Konsol jim: hech qaysi JavaScript fayli ulanmagan", 'Консоль молчит: ни один файл JavaScript не подключён', 'The console is silent: no JavaScript file is connected'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("To'rtta sahifaga JavaScript ulaymiz", 'Подключим JavaScript к четырём страницам', 'Let’s connect JavaScript to four pages')
  },
  t1: {
    eyebrow: L3("Kodi Run", 'Kodi Run', 'Kodi Run'),
    say: L3("Birinchi sahifadan boshlaymiz. Qarang, body oxirida script tegi turibdi, faqat src bo'm-bo'sh. Papkadagi fayllarga bir qarang-chi: qaysi biri JavaScript fayli? Uning nomini src ichiga yozing-da, ishga tushiring.",
      'Начнём с первой страницы. В конце body уже стоит тег script, только src пустой. Посмотри на файлы в папке: какой из них — JavaScript? Впиши его имя в src и запусти.',
      'Let’s start with the first page. There’s already a script tag at the end of body, only src is empty. Look at the files in the folder: which one is JavaScript? Type its name into src and run it.'),
    ask: L3("src ichiga JavaScript faylining nomini yozing", 'Впиши в src имя файла JavaScript', 'Type the JavaScript file name into src'),
    ok: L3("Zo'r! Konsolda kodi.js gapirdi, demak fayl ulandi va tugma jonlandi!", 'Отлично! В консоли заговорил kodi.js: файл подключён, кнопка ожила!', 'Great! kodi.js spoke in the console: the file is connected and the button is alive!'),
    hints: [
      L3("Fayllar ro'yxatiga qarang: JavaScript fayllari qanday harflar bilan tugaydi?", 'Посмотри на список файлов: чем заканчиваются файлы JavaScript?', 'Look at the file list: how do JavaScript files end?'),
      L3("JavaScript fayli js bilan tugaydi. Ro'yxatda bunday fayl bitta: kodi.js. Uni nuqtasi bilan to'liq yozing.", 'Файл JavaScript заканчивается на js. Такой файл один: kodi.js. Напиши его целиком, с точкой.', 'A JavaScript file ends in js. There’s only one: kodi.js. Write it in full, with the dot.'),
      L3("Kod ostida namuna paydo bo'ldi: u boshqa faylni ulayapti. Siz ham shunday yozing, faqat src ichida kodi.js tursin.", 'Под кодом появился образец: он подключает другой файл. Напиши так же, только в src — kodi.js.', 'An example appeared under the code: it connects another file. Write the same, only with kodi.js in src.')
    ],
    no: L3("Konsolda hali kodi.js faylining ovozi yo'q. src ichida aynan shu fayl nomi turishi kerak.", 'В консоли пока нет kodi.js. В src должно стоять именно его имя.', 'kodi.js isn’t in the console yet. Its exact name must be in src.'),
    drill: L3("endi o'yinlar sahifasiga oyin.js faylini ulang", 'теперь подключи oyin.js к странице игр', 'now connect oyin.js to the games page'),
    drillNo: L3("Konsolda hali oyin.js gapirmadi. src ichiga aynan shu nomni yozing.", 'В консоли пока нет oyin.js. Впиши в src именно это имя.', 'oyin.js hasn’t spoken in the console yet. Put exactly that name in src.')
  },
  t2: {
    eyebrow: L3("O'yinlar", 'Игры', 'Games'),
    say: L3("Bitta sahifa jonlandi! Endi o'yinlar sahifasi: bu yerda script tegining o'zi ham yo'q. Uni o'zingiz yozasiz. Esingizdami, script tegi body ichida, eng oxirida turadi: tugmadan keyin, yopuvchi body tegidan oldin. Fayl nomi papkada turibdi.",
      'Одна страница ожила! Теперь страница игр: здесь нет даже тега script. Напиши его сам. Помнишь, script стоит в конце body: после кнопки, перед закрывающим тегом body. Имя файла — в папке.',
      'One page is alive! Now the games page: there’s no script tag here at all. Write it yourself. Remember, script goes at the end of body: after the button, before the closing body tag. The file name is in the folder.'),
    ask: L3("body oxiriga script tegini yozing", 'Напиши тег script в конце body', 'Write a script tag at the end of body'),
    ok: L3("Ajoyib! O'zingiz yozgan teg ishladi: oyinlar.js konsolda salom berdi!", 'Класс! Тег, который ты написал сам, работает: oyinlar.js поздоровался в консоли!', 'Awesome! The tag you wrote works: oyinlar.js said hello in the console!'),
    hints: [
      L3("Birinchi sahifadagi qatorni eslang: unda qaysi teg bor edi, fayl nomi qaysi atributda turgan edi?", 'Вспомни строку с первой страницы: какой там был тег и в каком атрибуте стояло имя файла?', 'Remember the line on the first page: which tag was it, and which attribute held the file name?'),
      L3("Kerakli qator: script tegi, src ichida oyinlar.js va yopuvchi script tegi. Uni tugmadan keyingi bo'sh qatorga yozing.", 'Нужна строка: тег script, в src — oyinlar.js, и закрывающий тег script. Пиши в пустую строку после кнопки.', 'You need a line: a script tag with oyinlar.js in src, and a closing script tag. Write it on the empty line after the button.'),
      L3("Namunaga qarang: u boshqa sahifada xuddi shu joyda turibdi. Shunday qator yozing, faqat src ichida oyinlar.js bo'lsin.", 'Посмотри на образец: такая же строка на том же месте. Напиши так же, только с oyinlar.js.', 'Look at the example: the same line in the same place. Write it the same way, only with oyinlar.js.')
    ],
    no: L3("Konsolda oyinlar.js hali gapirmadi. Qatorni tekshiring: script tegi, src va fayl nomi.", 'oyinlar.js пока молчит. Проверь строку: тег script, src и имя файла.', 'oyinlar.js is still silent. Check the line: the script tag, src and the file name.'),
    drill: L3("sovg'alar sahifasiga sovga.js faylini ulang", 'подключи sovga.js к странице подарков', 'connect sovga.js to the gifts page'),
    drillNo: L3("sovga.js hali jim turibdi. Uni body oxiriga, script tegi bilan ulang.", 'sovga.js пока молчит. Подключи его тегом script в конце body.', 'sovga.js is still silent. Connect it with a script tag at the end of body.')
  },
  t3: {
    eyebrow: L3("Do'kon", 'Магазин', 'Shop'),
    say: L3("Ikkita sahifa ishlayapti! Do'kon sahifasini esa men shoshib ulagandim, konsolda qizil yozuv chiqibdi. Bu kodda ikkita muammo bor: fayl nomida bitta harf tushib qolgan, script tegi esa noto'g'ri joyda turibdi. Ikkalasini topib, tuzating.",
      'Две страницы работают! Магазин я подключал в спешке, и в консоли красная строка. Здесь две поломки: в имени файла пропала буква, а тег script стоит не на месте. Найди и почини обе.',
      'Two pages work! I connected the shop in a hurry, and there’s a red line in the console. There are two problems: a letter is missing from the file name, and the script tag is in the wrong place. Find and fix both.'),
    ask: L3("Ikkita muammoni toping va tuzating", 'Найди и почини две поломки', 'Find and fix the two problems'),
    ok: L3("Mana bu ish! Fayl topildi, teg ham o'z joyida: do'kon ochildi!", 'Вот это да! Файл найден, тег на месте: магазин открыт!', 'That’s it! The file is found and the tag is in place: the shop is open!'),
    hints: [
      L3("Qizil yozuvni o'qing: brauzer qaysi faylni topa olmadi? Papkadagi nomlar bilan solishtiring.", 'Прочитай красную строку: какой файл браузер не нашёл? Сравни с именами в папке.', 'Read the red line: which file couldn’t the browser find? Compare it with the names in the folder.'),
      L3("Papkada dokon.js bor, kodda esa o kam. Nomni tuzating, keyin butun script qatorini head ichidan olib, body oxiriga, tugmadan keyin qo'ying.", 'В папке dokon.js, а в коде не хватает буквы o. Исправь имя и перенеси всю строку script из head в конец body, после кнопки.', 'The folder has dokon.js, but the code is missing an o. Fix the name, then move the whole script line from head to the end of body, after the button.'),
      L3("Namunada script qatori allaqachon o'z joyida. Kodni xuddi shunday tartibga keltiring-da, ishga tushiring.", 'В образце строка script уже на своём месте. Сделай так же и запусти.', 'In the example, the script line is already in place. Arrange your code the same way and run it.')
    ],
    no: L3("Do'kon hali jonlanmadi. Fayl nomi dokon.js bo'lishi, script tegi esa body oxirida turishi kerak.", 'Магазин пока не ожил. Имя файла — dokon.js, а script должен стоять в конце body.', 'The shop isn’t alive yet. The file name is dokon.js, and script must be at the end of body.'),
    drill: L3("bu sahifada ham bitta harf adashibdi, tuzating", 'и здесь перепутана одна буква, почини', 'one letter is mixed up here too, fix it'),
    drillNo: L3("Konsol hali ham jim. script tegidagi atributning nomiga harfma-harf qarang.", 'Консоль всё ещё молчит. Посмотри на имя атрибута в теге script, буква за буквой.', 'The console is still silent. Look at the attribute name in the script tag, letter by letter.')
  },
  t4: {
    eyebrow: L3("Mening sahifam", 'Моя страница', 'My page'),
    say: L3("Uchta sahifa jonlandi! To'rtinchisi esa sizniki. Papkada men.js degan fayl bor, u konsolga salom yozadi. Sahifangizga o'z sarlavhangizni yozing va men.js faylini ulang. Nimasi tayyor bo'lganini oyna ostidagi ro'yxat ko'rsatib turadi.",
      'Три страницы ожили! Четвёртая — твоя. В папке есть файл men.js, он пишет привет в консоль. Напиши на странице свой заголовок и подключи men.js. Что готово, видно под окном.',
      'Three pages are alive! The fourth is yours. The folder has a file called men.js that says hello in the console. Write your own heading on the page and connect men.js. The list under the window shows what’s done.'),
    ask: L3("O'z sarlavhangizni yozing va men.js faylini ulang", 'Напиши свой заголовок и подключи men.js', 'Write your own heading and connect men.js'),
    ok: L3("Ura! Sahifangiz tayyor, men.js ham konsolda salom berdi!", 'Ура! Твоя страница готова, и men.js поздоровался в консоли!', 'Hooray! Your page is ready, and men.js said hello in the console!'),
    hints: [
      L3("Ikki qadamda qiling: oldin body ichiga h1 sarlavha yozing, keyin uning tagiga script qatorini qo'shing.", 'Сделай в два шага: сначала заголовок h1 в body, потом под ним строку script.', 'Do it in two steps: first an h1 heading in body, then a script line under it.'),
      L3("Sarlavha h1 tegi ichida turadi, matnini o'zingiz tanlaysiz. Undan keyin script tegi, src ichida men.js va yopuvchi script tegi keladi.", 'Заголовок — в теге h1, текст любой. После него тег script, в src — men.js, и закрывающий script.', 'The heading goes in an h1 tag, any text you like. After it comes a script tag with men.js in src, and a closing script tag.'),
      L3("Namunada sahifa butunlay yozilgan. Xuddi shunday yozing, faqat sarlavhaga o'zingizning so'zlaringizni qo'ying.", 'В образце страница целиком. Напиши так же, только заголовок — своими словами.', 'The example shows the whole page. Write it the same way, only with your own words in the heading.')
    ],
    needH1: L3("Sahifada hali sarlavha yo'q: body ichiga h1 tegini yozing.", 'На странице нет заголовка: напиши тег h1 в body.', 'There’s no heading on the page: write an h1 tag in body.'),
    needScript: L3("Sarlavha bor, endi men.js faylini ulash qoldi: body oxiriga script tegini yozing.", 'Заголовок есть, осталось подключить men.js: тег script в конце body.', 'The heading is there, now connect men.js: a script tag at the end of body.'),
    no: L3("men.js hali ulanmadi. script tegi body oxirida, src ichida esa men.js turishi kerak.", 'men.js пока не подключён: script в конце body, в src — men.js.', 'men.js isn’t connected yet: script at the end of body, with men.js in src.')
  },
  // Причины, общие для заданий (слово ученика — в метках, в голос не идёт).
  w: {
    noScript: L3("Sahifada script tegi hali yo'q. JavaScript faylini aynan shu teg ulaydi.", 'На странице пока нет тега script. Файл JavaScript подключает именно он.', 'There’s no script tag on the page yet. That’s the tag that connects a JavaScript file.'),
    unclosed: L3("script tegi yopilmay qolibdi. Uning oxirida yopuvchi script tegi turishi shart, aks holda sahifaning qolgani ham yo'qoladi.", 'Тег script не закрыт. В конце нужен закрывающий тег script, иначе пропадёт и остаток страницы.', 'The script tag isn’t closed. It needs a closing script tag, or the rest of the page disappears too.'),
    noSrc: L3("script tegida src atributi yo'q. Fayl nomi aynan src ichiga, qo'shtirnoqlar orasiga yoziladi.", 'У тега script нет атрибута src. Имя файла пишут именно в src, в кавычках.', 'The script tag has no src attribute. The file name goes exactly in src, in quotes.'),
    attr: L3("Atributning nomi boshqacha yozilibdi. Fayl nomini src atributi oladi: s, r, c harflari. Sizda esa: ⁣{w}⁤.", 'Атрибут назван иначе. Имя файла принимает src: буквы s, r, c. У тебя: ⁣{w}⁤.', 'The attribute is spelled differently. The file name goes in src: the letters s, r, c. Yours is: ⁣{w}⁤.'),
    empty: L3("src ichi hali bo'm-bo'sh. Qo'shtirnoqlar orasiga JavaScript faylining nomini yozing.", 'src пока пустой. Впиши между кавычками имя файла JavaScript.', 'src is still empty. Type the JavaScript file name between the quotes.'),
    notJs: L3("Bu fayl JavaScript emas, shuning uchun brauzer uni o'qiy olmadi. JavaScript fayli js bilan tugaydi. Siz yozgan fayl: ⁣{w}⁤.", 'Это не файл JavaScript, браузер не смог его прочитать. Файл JavaScript заканчивается на js. Ты написал: ⁣{w}⁤.', 'That’s not a JavaScript file, so the browser couldn’t read it. A JavaScript file ends in js. You wrote: ⁣{w}⁤.'),
    noExt: L3("Fayl nomi oxirigacha yozilmabdi. Nomning oxirida nuqta va js turishi kerak. Sizda: ⁣{w}⁤.", 'Имя файла не дописано: в конце нужны точка и js. У тебя: ⁣{w}⁤.', 'The file name isn’t complete: it needs a dot and js at the end. Yours is: ⁣{w}⁤.'),
    caseName: L3("Harflar katta-kichikligi boshqacha. Fayl nomi papkadagidek, kichik harflar bilan yoziladi. Sizda: ⁣{w}⁤.", 'Другой регистр букв. Имя файла пишут как в папке, маленькими буквами. У тебя: ⁣{w}⁤.', 'The letter case is different. Write the file name as it is in the folder, in lowercase. Yours is: ⁣{w}⁤.'),
    missing: L3("Brauzer bunday faylni papkadan topa olmadi. Nomni papkadagi fayl bilan harfma-harf solishtiring. Siz yozgan nom: ⁣{w}⁤.", 'Браузер не нашёл такой файл в папке. Сравни имя с файлом в папке буква за буквой. Ты написал: ⁣{w}⁤.', 'The browser couldn’t find that file in the folder. Compare the name with the file in the folder letter by letter. You wrote: ⁣{w}⁤.'),
    other: L3("Bu fayl ulandi, lekin bu sahifaniki emas. Topshiriqdagi faylni ulang. Siz ulagan fayl: ⁣{w}⁤.", 'Этот файл подключился, но он не от этой страницы. Подключи файл из задания. Ты подключил: ⁣{w}⁤.', 'That file connected, but it isn’t this page’s file. Connect the file from the task. You connected: ⁣{w}⁤.'),
    head: L3("Fayl ulandi, lekin script tegi body tashqarisida turibdi. Darsdagidek uni body ichiga, eng oxiriga ko'chiring: shunda kod butun sahifa tayyor bo'lgandan keyin ishlaydi.", 'Файл подключён, но script стоит вне body. Перенеси его в конец body, как на уроке: тогда код сработает, когда вся страница уже готова.', 'The file is connected, but script is outside body. Move it to the end of body, like in the lesson: then the code runs once the whole page is ready.'),
    notEnd: L3("Fayl ulandi, lekin script tegidan keyin yana sahifa qismlari turibdi. U body tegining eng oxirida, hamma narsadan keyin turishi kerak.", 'Файл подключён, но после script ещё есть части страницы. Он должен стоять в самом конце body, после всего.', 'The file is connected, but there are still page parts after script. It must be at the very end of body, after everything.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("To'rtta sahifa ham jonlandi, konsolda esa har bir fayl o'z ovozini berdi! Bularning hammasini o'zingiz uladingiz.", 'Все четыре страницы ожили, и каждый файл подал голос в консоли! Всё это подключил ты сам.', 'All four pages are alive, and every file spoke up in the console! You connected all of it yourself.') },
      { k: 'a', text: L3("JavaScript faylini sahifaga script tegi ulaydi, fayl nomi esa src ichiga yoziladi.", 'Файл JavaScript подключает тег script, а имя файла пишут в src.', 'The script tag connects a JavaScript file, and the file name goes in src.') },
      { k: 'b', text: L3("Bu teg body oxirida, hamma narsadan keyin turadi: kod tayyor sahifa bilan ishlaydi.", 'Этот тег стоит в конце body, после всего: код работает с готовой страницей.', 'This tag goes at the end of body, after everything: the code works with a ready page.') },
      { k: 'c', text: L3("Fayl ulanganini konsol aytadi, nom adashsa esa qizil yozuv chiqadi.", 'Что файл подключён, скажет консоль, а если имя перепутано — будет красная строка.', 'The console tells you the file is connected, and if the name is wrong there’s a red line.') },
      { k: null, text: L3("Keyingi darsda konsolga o'zimiz yozamiz: console.log bilan tanishamiz va qizil xatolarni o'qishni o'rganamiz. Ko'rishguncha!", 'На следующем уроке будем писать в консоль сами: console.log и красные ошибки. До встречи!', 'Next lesson we’ll write to the console ourselves: console.log and red errors. See you!') }
    ],
    roles: {
      a: L3("script va src", 'script и src', 'script and src'),
      b: L3("body oxirida", 'в конце body', 'at the end of body'),
      c: L3("konsol: ulandi yoki qizil xato", 'консоль: подключён или красная ошибка', 'console: connected or a red error')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
