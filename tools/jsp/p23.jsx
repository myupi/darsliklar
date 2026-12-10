// @jsp-dom
// =============================================================================
// ===== ПРАКТИКА 23 · «O'yin menyusi» · к теме 23 «DOM: querySelector» =====
// ЗАМЫСЕЛ (10.12.2026). Коди ищет кнопку «Boshlash» селектором "start" — консоль пишет null: без решётки это имя тега.
// Ученик: селектор тега h1 (рамка) → селектор class .hint (рамка; доп. — #score) → почини поиск "level" без точки
// (доп. — селектор без кавычек: красная ошибка) → свой поиск на странице профиля: по id, по class и по тегу, все найдены
// и выведены. Найденное на странице обведено синей рамкой (как в уроках 23–24).
// =============================================================================
const META = {
  lessonId: 'javascript-13p1-dom-1',
  module: 'javascript-m1-osnovy',
  lessonTitle: { uz: "23-amaliyot. O'yin menyusi", ru: 'Практика 23. Меню игры', en: 'Practice 23. The game menu' }
};
const P23 = {
  rec: L3("Rekord: 0", 'Рекорд: 0', 'Record: 0'),
  start: L3("Boshlash", 'Начать', 'Start'),
  level: L3("1-daraja", 'Уровень 1', 'Level 1'),
  hint: L3("Tanga yig'ing!", 'Собирай монеты!', 'Collect coins!'),
  menu: L3("Menyu", 'Меню', 'Menu'),
  prof: L3("Profil", 'Профиль', 'Profile'),
  lives: L3("Jon: 3", 'Жизни: 3', 'Lives: 3'),
  coins: L3("Tanga: 50", 'Монеты: 50', 'Coins: 50'),
  buy: L3("Sotib olish", 'Купить', 'Buy'),
  back: L3("Orqaga", 'Назад', 'Back')
};
const MENU = (pk) => ['<h1>Kodi Run</h1>', '<p id="score">' + pk(P23.rec) + '</p>', '<button id="start">' + pk(P23.start) + '</button>', '<button class="level">' + pk(P23.level) + '</button>', '<p class="hint">' + pk(P23.hint) + '</p>'];
const PROFILE = (pk) => ['<h1 id="nick">Kodi</h1>', '<p class="stat">' + pk(P23.lives) + '</p>', '<p class="stat">' + pk(P23.coins) + '</p>', '<button id="buy">' + pk(P23.buy) + '</button>', '<button class="back">' + pk(P23.back) + '</button>'];
// Строки консоли для найденных элементов.
const p23El = (pk, i) => MENU(pk)[i];
// Поиски прогона: [{ sel, found }] только querySelector.
const p23Q = (R) => ((R.tr && R.tr.dom) || []).filter((e) => e.m === 'querySelector');
const p23Sel = (R) => { const e = p23Q(R)[0]; return e ? String(e.sel) : ''; };

const PR = {
  file: 'script.js',
  run: jpDomRun,
  showFound: true,
  pages: {
    menu: { title: L3("Kodi Run", 'Kodi Run', 'Kodi Run'), html: MENU },
    profile: { title: L3("Profil", 'Профиль', 'Profile'), html: PROFILE }
  },
  page: 'menu',
  ownPage: 'profile',
  next: L3("DOM: querySelectorAll", 'DOM: querySelectorAll', 'DOM: querySelectorAll'),
  tabs: [
    { ico: 'book', c: '#7C5CFA', name: L3("Sarlavha", 'Заголовок', 'Heading') },
    { ico: 'star', c: '#0FA38E', name: L3("Maslahat", 'Подсказка', 'Hint') },
    { ico: 'game', c: '#F59E0B', name: L3("Daraja", 'Уровень', 'Level') },
    { ico: 'heart', c: '#FA4F28', name: L3("Profil", 'Профиль', 'Profile') }
  ],
  hook: { code: () => ['let btn = document.querySelector("start");', 'console.log(btn);'] },
  ownDefault: () => ['let nick = document.querySelector("#nick");', 'let stat = document.querySelector(".stat");', 'let btn = document.querySelector("button");', 'console.log(nick);', 'console.log(stat);', 'console.log(btn);'].join('\n'),
  tasks: [
    // З1 · селектор тега: h1.
    (pk) => {
      const code = (v) => ['let title = document.querySelector("' + v + '");', 'console.log(title);'].join('\n');
      const want = [p23El(pk, 0)];
      return jpTask(1, {
        kind: 'slot-qs-tag', code0: code(''), answer: code('h1'), ph: L3("selektor", 'селектор', 'selector'),
        want,
        goal: (R) => (jpSame(R, want) ? null : false),
        why: (R) => {
          if (R.err) return null;
          const s = p23Sel(R);
          if (R.out[0] === 'null') return /^[#.]/.test(s) ? C.t1.notTag : /^H1$/i.test(s) ? C.t1.caseN : C.t1.none;
          return C.t1.other;
        },
        sample: ['let title = document.querySelector("h1");'],
        drill: (() => {
          const dc = (v) => ['let btn = document.querySelector("' + v + '");', 'console.log(btn);'].join('\n');
          const w = [p23El(pk, 2)];
          return { code0: dc(''), answer: dc('button'), want: w, goal: (R) => (jpSame(R, w) ? null : C.t1.drillNo) };
        })()
      });
    },
    // З2 · селектор class: .hint (доп. — #score).
    (pk) => {
      const code = (v) => ['let hint = document.querySelector("' + v + '");', 'console.log(hint);'].join('\n');
      const want = [p23El(pk, 4)];
      return jpTask(2, {
        kind: 'slot-qs-class', code0: code(''), answer: code('.hint'), ph: L3("selektor", 'селектор', 'selector'),
        want,
        goal: (R) => (jpSame(R, want) ? null : false),
        why: (R) => {
          if (R.err) return null;
          const s = p23Sel(R);
          if (R.out[0] === 'null') return s === 'hint' ? C.t2.noDot : s === '#hint' ? C.t2.hash : /hint/i.test(s) ? C.t2.caseN : C.t2.none;
          if (R.out[0] === p23El(pk, 1)) return C.t2.first;
          return C.t2.other;
        },
        sample: ['let hint = document.querySelector(".hint");'],
        drill: (() => {
          const dc = (v) => ['let score = document.querySelector("' + v + '");', 'console.log(score);'].join('\n');
          const w = [p23El(pk, 1)];
          return { code0: dc(''), answer: dc('#score'), want: w, goal: (R) => (jpSame(R, w) ? null : C.t2.drillNo) };
        })()
      });
    },
    // З3 · почини поиск "level" без точки: null. Доп. — селектор без кавычек.
    (pk) => {
      const body = (s) => ['let start = document.querySelector("#start");', 'let level = document.querySelector("' + s + '");', 'console.log(start);', 'console.log(level);'].join('\n');
      const want = [p23El(pk, 2), p23El(pk, 3)];
      return jpTask(3, {
        kind: 'fix-qs-null', show0: true, code0: body('level'), answer: body('.level'), want,
        goal: (R) => (jpSame(R, want) ? null : false),
        why: (R) => {
          if (R.err) return null;
          if (R.out[0] === 'null') return C.t3.lost;
          if (R.out[1] === 'null') return C.t3.nul;
          return C.t3.other;
        },
        sample: ['let level = document.querySelector(".level");'],
        drill: (() => {
          const b = (s) => ['let score = document.querySelector(' + s + ');', 'console.log(score);'].join('\n');
          const w = [p23El(pk, 1)];
          return { show0: true, code0: b('#score'), answer: b('"#score"'), want: w, goal: (R) => (jpSame(R, w) ? null : C.t3.drillNo) };
        })()
      });
    },
    // З4 · свой поиск на странице профиля: по id, по class, по тегу; все найдены и выведены.
    (pk, store) => jpTask(4, {
      kind: 'own-qs', big: true, page: 'profile', code0: '', answer: PR.ownDefault(pk),
      list: [
        { t: L3("id bo'yicha topildi: panjara bilan", 'найден по id: с решёткой', 'found by id: with a hash'), ok: (R) => !R.err && p23Q(R).some((e) => /^#/.test(e.sel) && e.found != null) },
        { t: L3("class bo'yicha topildi: nuqta bilan", 'найден по class: с точкой', 'found by class: with a dot'), ok: (R) => !R.err && p23Q(R).some((e) => /^\./.test(e.sel) && e.found != null) },
        { t: L3("teg nomi bo'yicha topildi", 'найден по имени тега', 'found by tag name'), ok: (R) => !R.err && p23Q(R).some((e) => /^[a-z][\w-]*$/i.test(e.sel) && e.found != null) },
        { t: L3("uchalasi konsolda, null yo'q", 'все три в консоли, null нет', 'all three in the console, no null'), ok: (R) => !R.err && p23Own(R) }
      ],
      goal: (R) => {
        if (R.err) return false;
        const Q = p23Q(R);
        if (!Q.length) return C.t4.noQs;
        if (Q.some((e) => e.found == null) || R.out.some((x) => x === 'null')) return C.t4.nul;
        if (!Q.some((e) => /^#/.test(e.sel))) return C.t4.noId;
        if (!Q.some((e) => /^\./.test(e.sel))) return C.t4.noCls;
        if (!Q.some((e) => /^[a-z][\w-]*$/i.test(e.sel))) return C.t4.noTag;
        if (!p23Own(R)) return C.t4.noLog;
        return null;
      },
      sample: ['let a = document.querySelector("#...");', 'let b = document.querySelector("....");', 'let c = document.querySelector("...");', 'console.log(a);', 'console.log(b);', 'console.log(c);'],
      onSolved: (st) => store.set('myCode', st.code.trim())
    })
  ]
};
// Своя работа: найдено три разных элемента, и все три выведены в консоль (строками-элементами).
function p23Own(R) {
  const found = [];
  p23Q(R).forEach((e) => { if (e.found != null && found.indexOf(e.found) < 0) found.push(e.found); });
  const els = (R.out.join('\n').match(/<[a-z]/gi) || []).length;
  return found.length >= 3 && els >= 3 && !R.out.some((x) => /\bnull\b/.test(String(x)));
}

const C = {
  s1: {
    eyebrow: L3("Menyu", 'Меню', 'Menu'),
    say: L3("Salom! Endi JavaScript sahifaga chiqadi. O'yin menyusidan «Boshlash» tugmasini topaman. id si start, shuning uchun start deb qidiraman. Qani, ishga tushiring!",
      'Привет! Теперь JavaScript выходит на страницу. Найду в меню игры кнопку «Начать». Её id — start, поэтому ищу start. Запусти!',
      'Hi! Now JavaScript steps onto the page. I’ll find the “Start” button in the game menu. Its id is start, so I’m searching for start. Run it!'),
    broke: L3("null! Hech narsa topilmadi.", 'null! Ничего не нашлось.', 'null! Nothing was found.'),
    done: L3("Panjara belgisini unutibman. start deb yozsam, JavaScript start degan tegni qidiradi, bunday teg esa yo'q. Selektor xuddi CSS dagidek: teg nomi, panjara va id, nuqta va class. Topilgan element sahifada ko'k ramkada ko'rinadi. To'rtta topshiriqda qidiramiz.",
      'Я забыл решётку. Если написать start, JavaScript ищет тег с именем start, а такого тега нет. Селектор — как в CSS: имя тега, решётка и id, точка и class. Найденный элемент на странице в синей рамке. Поищем в четырёх заданиях.',
      'I forgot the hash. If I write start, JavaScript looks for a tag called start, and there’s no such tag. The selector is just like in CSS: a tag name, a hash and an id, a dot and a class. The found element gets a blue frame on the page. Let’s search in four tasks.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Elementlarni qidiramiz", 'Поищем элементы', 'Let’s search for elements')
  },
  t1: {
    eyebrow: L3("Sarlavha", 'Заголовок', 'Heading'),
    say: L3("Boshlaymiz! Sahifaning asosiy sarlavhasini toping. index.html fayliga qarang: u qaysi tegda? Qo'shtirnoq ichiga selektor yozing.",
      'Начнём! Найди главный заголовок страницы. Посмотри в index.html: в каком он теге? Впиши селектор в кавычки.',
      'Let’s start! Find the page’s main heading. Look at index.html: which tag is it in? Type the selector inside the quotes.'),
    ask: L3("Asosiy sarlavhani topadigan selektorni yozing", 'Впиши селектор главного заголовка', 'Type the selector for the main heading'),
    ok: L3("Zo'r! Sarlavha topildi va ko'k ramkada!", 'Отлично! Заголовок найден и в синей рамке!', 'Great! The heading is found and framed in blue!'),
    hints: [
      L3("index.html faylining birinchi qatoriga qarang: sarlavha qaysi tegda?", 'Посмотри на первую строку index.html: в каком теге заголовок?', 'Look at the first line of index.html: which tag holds the heading?'),
      L3("Teg bo'yicha qidirishda faqat teg nomi yoziladi, panjara ham, nuqta ham kerak emas.", 'При поиске по тегу пишут только имя тега, без решётки и точки.', 'To search by tag, write just the tag name, no hash and no dot.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    notTag: L3("null: bu sarlavhada id ham, class ham yo'q. Teg nomini o'zini yozing.", 'null: у этого заголовка нет ни id, ни class. Напиши просто имя тега.', 'null: this heading has no id and no class. Write just the tag name.'),
    caseN: L3("null: teg nomi kichik harflar bilan yoziladi.", 'null: имя тега пишут маленькими буквами.', 'null: tag names are written in small letters.'),
    none: L3("null: sahifada bunday teg yo'q. index.html faylidagi nomni yozing.", 'null: такого тега на странице нет. Напиши имя из index.html.', 'null: there’s no such tag on the page. Write the name from index.html.'),
    other: L3("Boshqa element topildi. Bizga asosiy sarlavha kerak.", 'Нашёлся другой элемент. Нам нужен главный заголовок.', 'A different element was found. We need the main heading.'),
    drill: L3("birinchi tugmani teg nomi bilan toping", 'найди первую кнопку по имени тега', 'find the first button by its tag name'),
    drillNo: L3("Hali emas: tugmaning teg nomi.", 'Пока нет: имя тега кнопки.', 'Not yet: the button’s tag name.')
  },
  t2: {
    eyebrow: L3("Maslahat", 'Подсказка', 'Hint'),
    say: L3("Sarlavha topildi! Endi pastdagi maslahat matnini toping. Uning class i bor: hint. class bo'yicha qidirishda nima kerak edi?",
      'Заголовок найден! Теперь найди текст подсказки внизу. У него есть class: hint. Что нужно при поиске по class?',
      'The heading is found! Now find the hint text at the bottom. It has a class: hint. What do you need to search by class?'),
    ask: L3("Maslahatni class bo'yicha toping", 'Найди подсказку по class', 'Find the hint by its class'),
    ok: L3("Ajoyib! Nuqta class ni topdi!", 'Класс! Точка нашла class!', 'Awesome! The dot found the class!'),
    hints: [
      L3("CSS da class qanday belgi bilan yoziladi?", 'Каким знаком пишут class в CSS?', 'Which sign marks a class in CSS?'),
      L3("Nuqta va class nomi, bo'sh joysiz.", 'Точка и имя class, без пробела.', 'A dot and the class name, no space.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    noDot: L3("null: nuqtasiz bu teg nomi bo'lib qoldi. class uchun oldiga nuqta qo'ying.", 'null: без точки это имя тега. Для class поставь впереди точку.', 'null: without a dot it’s a tag name. Put a dot in front for a class.'),
    hash: L3("null: panjara id ni qidiradi. hint esa class, unga nuqta kerak.", 'null: решётка ищет id. А hint — это class, ему нужна точка.', 'null: the hash looks for an id. hint is a class, it needs a dot.'),
    caseN: L3("null: harflar index.html dagidek bo'lsin, kichik harf bilan.", 'null: буквы — как в index.html, маленькие.', 'null: the letters must match index.html, small ones.'),
    none: L3("null: bunday element yo'q. class nomini index.html faylidan oling.", 'null: такого элемента нет. Возьми имя class из index.html.', 'null: there’s no such element. Take the class name from index.html.'),
    first: L3("Birinchi abzas topildi: querySelector yuqoridan pastga birinchisini oladi. Bizga class i hint bo'lgan abzas kerak.", 'Нашёлся первый абзац: querySelector берёт первый сверху. Нам нужен абзац с class hint.', 'The first paragraph was found: querySelector takes the first one from the top. We need the paragraph with the hint class.'),
    other: L3("Boshqa element topildi. Bizga maslahat kerak.", 'Нашёлся другой элемент. Нам нужна подсказка.', 'A different element was found. We need the hint.'),
    drill: L3("rekordni id bo'yicha toping", 'найди рекорд по id', 'find the record by its id'),
    drillNo: L3("Hali emas: panjara va score.", 'Пока нет: решётка и score.', 'Not yet: a hash and score.')
  },
  t3: {
    eyebrow: L3("Daraja", 'Уровень', 'Level'),
    say: L3("Ikkita sahifa tayyor! Bu kod ikkita tugmani qidiradi. Birinchisi topiladi, ikkinchisi esa null. Nega? index.html fayliga qarang va tuzating.",
      'Две страницы готовы! Этот код ищет две кнопки. Первая находится, а вторая — null. Почему? Посмотри в index.html и почини.',
      'Two pages done! This code looks for two buttons. The first one is found, but the second is null. Why? Look at index.html and fix it.'),
    ask: L3("Ikkinchi tugmani ham toping", 'Найди и вторую кнопку', 'Find the second button too'),
    ok: L3("Mana bu ish! Ikkala tugma ham topildi!", 'Вот это да! Обе кнопки нашлись!', 'That’s it! Both buttons are found!'),
    hints: [
      L3("index.html faylida ikkinchi tugmaning id si bormi yoki class i?", 'У второй кнопки в index.html id или class?', 'Does the second button in index.html have an id or a class?'),
      L3("level bu class. class oldiga nuqta qo'yiladi.", 'level — это class. Перед class ставят точку.', 'level is a class. A class gets a dot in front.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    nul: L3("Hali null: level bu class, unga nuqta kerak.", 'Всё ещё null: level — это class, ему нужна точка.', 'Still null: level is a class, it needs a dot.'),
    lost: L3("Endi birinchi tugma null bo'ldi. Birinchi qatorni oldingidek qoldiring.", 'Теперь первая кнопка стала null. Оставь первую строку как было.', 'Now the first button turned null. Keep the first line as it was.'),
    other: L3("Boshqa element topildi. Bizga 1-daraja tugmasi kerak.", 'Нашёлся другой элемент. Нам нужна кнопка уровня.', 'A different element was found. We need the level button.'),
    drill: L3("bu yerda konsol qizil yozuv beradi", 'здесь консоль даёт красную строку', 'here the console gives a red line'),
    drillNo: L3("Hali emas: selektor qo'shtirnoq ichida bo'lsin.", 'Пока нет: селектор должен быть в кавычках.', 'Not yet: the selector must be in quotes.')
  },
  t4: {
    eyebrow: L3("Profil", 'Профиль', 'Profile'),
    say: L3("Menyu tayyor! Endi profil sahifasi. Unda uchta elementni toping: birini id bo'yicha, birini class bo'yicha, birini teg nomi bo'yicha. Har birini qutiga soling va konsolga chiqaring.",
      'Меню готово! Теперь страница профиля. Найди на ней три элемента: один по id, один по class, один по имени тега. Каждый положи в коробку и выведи в консоль.',
      'The menu is done! Now the profile page. Find three elements on it: one by id, one by class, one by tag name. Put each into a box and print it.'),
    ask: L3("Profildan uchta elementni toping", 'Найди три элемента в профиле', 'Find three elements in the profile'),
    ok: L3("Ura! Uchta element topildi, hammasi ramkada!", 'Ура! Три элемента найдены, все в рамках!', 'Hooray! Three elements found, all framed!'),
    hints: [
      L3("index.html fayliga qarang: qaysi elementda id, qaysi birida class bor?", 'Посмотри в index.html: у какого элемента id, у какого class?', 'Look at index.html: which element has an id, which has a class?'),
      L3("Har qator: let, nom, teng, document nuqta querySelector, qavsda qo'shtirnoqli selektor. Keyin uchta console.log.", 'Каждая строка: let, имя, равно, document точка querySelector, в скобках селектор в кавычках. Потом три console.log.', 'Each line: let, a name, equals, document dot querySelector, the selector in quotes in brackets. Then three console.log lines.'),
      L3("Namunani o'zingizniki bilan yozing.", 'Напиши образец по-своему.', 'Write the example your own way.')
    ],
    noQs: L3("Hali qidiruv yo'q: document nuqta querySelector.", 'Поиска пока нет: document точка querySelector.', 'There’s no search yet: document dot querySelector.'),
    nul: L3("Bitta qidiruv null berdi. Selektorni index.html bilan solishtiring.", 'Один поиск дал null. Сравни селектор с index.html.', 'One search gave null. Compare the selector with index.html.'),
    noId: L3("id bo'yicha qidiruv yo'q: panjara va id.", 'Нет поиска по id: решётка и id.', 'There’s no search by id: a hash and an id.'),
    noCls: L3("class bo'yicha qidiruv yo'q: nuqta va class.", 'Нет поиска по class: точка и class.', 'There’s no search by class: a dot and a class.'),
    noTag: L3("Teg nomi bo'yicha qidiruv yo'q: faqat teg nomi.", 'Нет поиска по имени тега: только имя тега.', 'There’s no search by tag name: just the tag name.'),
    noLog: L3("Uchta turli element topilsin va uchalasi konsolga chiqsin.", 'Пусть найдутся три разных элемента и все три выйдут в консоль.', 'Find three different elements and print all three.'),
    no: L3("Qidiruv hali tayyor emas: ro'yxatga qarang.", 'Поиск пока не готов: посмотри на чек-лист.', 'The search isn’t ready yet: check the checklist.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Endi JavaScript sahifadagi istalgan elementni topadi!", 'Теперь JavaScript находит любой элемент на странице!', 'Now JavaScript can find any element on the page!') },
      { k: 'a', text: L3("Teg nomi teg bo'yicha qidiradi.", 'Имя тега ищет по тегу.', 'A tag name searches by tag.') },
      { k: 'b', text: L3("Panjara id ni, nuqta class ni qidiradi.", 'Решётка ищет id, точка — class.', 'A hash looks for an id, a dot for a class.') },
      { k: 'c', text: L3("Topilmasa, null keladi: selektorni index.html bilan solishtiring.", 'Не нашлось — придёт null: сверь селектор с index.html.', 'If nothing is found, you get null: check the selector against index.html.') },
      { k: null, text: L3("Keyingi darsda bir nechta elementni birdaniga topamiz: querySelectorAll. Ko'rishguncha!", 'На следующем уроке найдём сразу несколько элементов: querySelectorAll. До встречи!', 'Next lesson we’ll find several elements at once: querySelectorAll. See you!') }
    ],
    roles: {
      a: L3("\"h1\" — teg", '"h1" — тег', '"h1" — a tag'),
      b: L3("\"#start\", \".hint\"", '"#start", ".hint"', '"#start", ".hint"'),
      c: L3("null — topilmadi", 'null — не нашлось', 'null — not found')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
