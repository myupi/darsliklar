// =============================================================================
// ===== ПРАКТИКА 3 · «Kodi Run sahifasi» · к теме 3 «JSX» =====
// ЗАМЫСЕЛ (21.12.2026). Коди собирает страницу Kodi Run: заголовок и девиз стоят рядом без родителя — плашка Vite
// «Adjacent JSX elements». Ученик: className вместо class (рамка; App.css красит заголовок) → строка картинки с косой
// чертой (рамка на месте пустой строки) → почини карточку (class и незакрытый input) → своя карточка профиля: один
// родитель, закрытые img или input, className, консоль чистая.
// =============================================================================
const META = {
  lessonId: 'react-02p-jsx',
  module: 'react-m1',
  lessonTitle: { uz: "3-amaliyot. Kodi Run sahifasi", ru: 'Практика 3. Страница Kodi Run', en: 'Practice 3. The Kodi Run page' }
};
const P3 = {
  slogan: L3("Yugur, sakra, tanga yig'!", 'Беги, прыгай, собирай монеты!', 'Run, jump, collect coins!'),
  power: L3("Kuch: 90", 'Сила: 90', 'Power: 90'),
  name: L3("Ismingiz", 'Твоё имя', 'Your name'),
  love: L3("Yugurishni yaxshi ko'raman", 'Люблю бегать', 'I love running')
};
const CSSIMP = 'import "./App.css";';
const CSS3 = ['.title {', '  color: #FA4F28;', '}', '.slogan {', '  font-style: italic;', '}', '.card {', '  border: 2px solid #FA4F28;', '  border-radius: 10px;', '  padding: 6px 12px;', '}', '.info {', '  color: #555;', '}'];
const F3 = { 'App.css': CSS3 };
const A3 = (body) => rpApp({ imports: [CSSIMP], body }).join('\n');

const PR = {
  file: 'App.jsx',
  next: L3("JSX ichida ma'lumotlar", 'Данные в JSX', 'Data in JSX'),
  tabs: [
    { ico: 'doc', c: '#7C5CFA', name: L3("Klass", 'Класс', 'Class') },
    { ico: 'star', c: '#F59E0B', name: L3("Rasm", 'Картинка', 'Picture') },
    { ico: 'key', c: '#0FA38E', name: L3("Tuzatish", 'Починка', 'Fix') },
    { ico: 'heart', c: '#FA4F28', name: L3("Profil", 'Профиль', 'Profile') }
  ],
  hook: {
    code: (pk) => rpApp({ wrap: false, body: ['<h1>Kodi Run</h1>', '<p>' + pk(P3.slogan) + '</p>'] }),
    files: {}
  },
  own: () => ({ pre: [CSSIMP, '', 'function App() {', '  return ('], post: ['  );', '}', '', RP_ED + 'App;'], files: F3 }),
  ownDefault: (pk) => ['    <div className="card">', '      <h2>Kodi</h2>', '      <img src="kodi.png" alt="Kodi" />', '      <p className="info">' + pk(P3.love) + '</p>', '    </div>'].join('\n'),
  tasks: [
    // З1 · className: заголовок становится оранжевым (правило .title в App.css).
    (pk) => {
      const code = (v) => A3(['<h1 ' + v + '="title">Kodi Run</h1>', '<p>' + pk(P3.slogan) + '</p>']);
      return rpTask(1, {
        kind: 'slot-classname', code0: code(''), answer: code('className'), ph: L3("atribut", 'атрибут', 'attribute'),
        files: F3, show: ['App.css'],
        goal: (R) => (R.ok && R.h('<h1 class="title">') && !R.w('Invalid DOM property') ? null : false),
        why: (R) => {
          if (R.w('`class`')) return C.t1.cls;
          if (R.w('Invalid DOM property')) return C.t1.caseC;
          if (R.ok && !R.h('class="title"')) return C.t1.no;
          return null;
        },
        sample: ['<h1 className="title">Kodi Run</h1>'],
        probe: [['class', 'cls'], ['classname', 'caseC'], ['ClassName', 'caseC']],
        drill: (() => {
          const dc = (v) => A3(['<h1 className="title">Kodi Run</h1>', '<p ' + v + '="slogan">' + pk(P3.slogan) + '</p>']);
          return { code0: dc(''), answer: dc('className'), goal: (R) => (R.ok && R.h('<p class="slogan">') && !R.w('Invalid DOM property') ? null : C.t1.drillNo) };
        })()
      });
    },
    // З2 · строка картинки на пустом месте: тег закрыт косой чертой.
    (pk) => {
      const code = (v) => A3(['<h1 className="title">Kodi Run</h1>', v, '<p>' + pk(P3.slogan) + '</p>']);
      return rpTask(2, {
        kind: 'slot-img-close', code0: code(''), answer: code('<img src="kodi.png" alt="Kodi" />'), ph: L3("rasm qatori", 'строка картинки', 'picture line'),
        files: F3, show: ['App.css'],
        goal: (R) => (R.ok && R.n('img') === 1 && R.h('src="kodi.png"') ? null : false),
        why: (R) => {
          if (R.kind === 'ov' && /<img/.test(R.code)) return C.t2.close;
          if (R.ok && R.n('img') === 0) return C.t2.noImg;
          if (R.ok && !R.h('src="kodi.png"')) return C.t2.src;
          return null;
        },
        sample: ['<img src="kodi.png" alt="Kodi" />'],
        probe: [['<img src="kodi.png" alt="Kodi">', 'close'], ['<img src="kod.png" alt="Kodi" />', 'src'], ['<p>Kodi</p>', 'noImg']],
        drill: (() => {
          const dc = (v) => A3(['<h1 className="title">Kodi Run</h1>', v, '<button>Start</button>']);
          return { code0: dc(''), answer: dc('<input placeholder="' + pk(P3.name) + '" />'),
            goal: (R) => (R.ok && R.n('input') === 1 && R.h('placeholder="') ? null : C.t2.drillNo) };
        })()
      });
    },
    // З3 · почини карточку: class → className, input без косой черты.
    (pk) => {
      const fix = (s) => s.replace('class="card"', 'className="card"').replace('<input type="text">', '<input type="text" />');
      const b3 = rpApp({ imports: [CSSIMP], wrap: false, body: ['<div class="card">', '  <h2>Kodi</h2>', '  <input type="text">', '</div>'] }).join('\n');
      return rpTask(3, {
        kind: 'fix-jsx', show0: true, code0: b3, answer: fix(b3), files: F3, show: ['App.css'],
        goal: (R) => (R.clean && R.n('input') === 1 && R.h('class="card"') && R.n('h2') === 1 ? null : false),
        why: (R) => (R.ok && R.w('`class`') ? C.t3.cls : null),
        probe: [[rpApp({ imports: [CSSIMP], wrap: false, body: ['<div className="card">', '  <h2>Kodi</h2>', '  <input type="text">', '</div>'] }).join('\n'), 'FB.closeTag'],
          [rpApp({ imports: [CSSIMP], wrap: false, body: ['<div class="card">', '  <h2>Kodi</h2>', '  <input type="text" />', '</div>'] }).join('\n'), 'cls']],
        sample: ['<div className="card">', '  <h2>Kodi</h2>', '  <input type="text" />', '</div>'],
        drill: (() => {
          const d = rpApp({ imports: [CSSIMP], wrap: false, body: ['<h2>Kodi</h2>', '<p className="info">' + pk(P3.power) + '</p>'] }).join('\n');
          const ans = rpApp({ imports: [CSSIMP], body: ['<h2>Kodi</h2>', '<p className="info">' + pk(P3.power) + '</p>'] }).join('\n');
          return { show0: true, code0: d, answer: ans, goal: (R) => (R.clean && R.n('h2') === 1 && R.n('p') === 1 ? null : C.t3.drillNo) };
        })()
      });
    },
    // З4 · своя карточка профиля.
    (pk, store) => {
      const own = PR.own();
      const okHead = (R) => R.n('h1') + R.n('h2') + R.n('h3') >= 1;
      const okClose = (R) => R.n('img') + R.n('input') >= 1;
      const okCls = (R) => /class="[^"]+"/.test(R.html) && !R.w('Invalid DOM property');
      return rpTask(4, {
        kind: 'own-card', big: true, pre: own.pre, post: own.post, files: F3, show: ['App.css'], code0: '', answer: PR.ownDefault(pk),
        list: [
          { t: L3("bitta ota teg, sarlavha bor", 'один родитель и заголовок', 'one parent and a heading'), ok: (R) => R.ok && okHead(R) },
          { t: L3("img yoki input yopilgan", 'img или input закрыт', 'an img or input is closed'), ok: (R) => R.ok && okClose(R) },
          { t: L3("className bilan bezak", 'оформление через className', 'styling with className'), ok: (R) => R.ok && okCls(R) },
          { t: L3("konsol toza", 'консоль чистая', 'the console is clean'), ok: (R) => R.clean }
        ],
        goal: (R) => {
          if (!R.ok) return false;
          if (!okHead(R)) return C.t4.head;
          if (!okClose(R)) return C.t4.close;
          if (!okCls(R)) return R.w('`class`') ? FB.className : C.t4.cls;
          if (!R.clean) return false;
          return null;
        },
        probe: [['    <div>\n      <h2>Kodi</h2>\n      <img src="kodi.png" alt="Kodi" />\n    </div>', 'cls'], ['    <div className="card">\n      <h2>Kodi</h2>\n    </div>', 'close'], ['    <h2>Kodi</h2>\n    <p>Salom</p>', 'FB.adjacent']],
        sample: ['    <div className="card">', '      <h2>Kodi</h2>', '      <img src="kodi.png" alt="Kodi" />', '      <p className="info">…</p>', '    </div>'],
        onSolved: (st) => store.set('myCode', st.code.replace(/\s+$/, ''))
      });
    }
  ]
};

const C = {
  s1: {
    eyebrow: L3("JSX", 'JSX', 'JSX'),
    say: L3("Salom! Kodi Run saytiga bosh sahifa yozdim: sarlavha va shior. return ichida ikkalasi ham bor. Ishga tushiring-chi, qanday chiqarkin?",
      'Привет! Я написал главную страницу Kodi Run: заголовок и девиз. Оба стоят в return. Запусти, посмотрим, что выйдет!',
      'Hi! I wrote the Kodi Run home page: a heading and a slogan. Both are in return. Run it, let’s see what happens!'),
    broke: L3("Voy, sahifa o'rniga Vite oynasi chiqdi!", 'Ой, вместо страницы — окно Vite!', 'Oops, a Vite window instead of the page!'),
    done: L3("Tushundim: return faqat bitta ota tegni qaytaradi. Sarlavha bilan shior yonma-yon turibdi, ularni div ichiga o'rash kerak edi. Bugun JSX qoidalarini mashq qilamiz: className, yopilgan teglar va bitta ota teg. To'rtta topshiriq bor.",
      'Понял: return отдаёт только одного родителя. Заголовок и девиз стоят рядом, их надо было обернуть в div. Сегодня потренируем правила JSX: className, закрытые теги и один родитель. Впереди четыре задания.',
      'Got it: return gives back only one parent. The heading and the slogan stand side by side; they needed a div around them. Today we practise the JSX rules: className, closed tags and one parent. Four tasks ahead.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("JSX qoidalarini mashq qilamiz", 'Тренируем правила JSX', 'Let’s practise the JSX rules')
  },
  t1: {
    eyebrow: L3("Klass", 'Класс', 'Class'),
    say: L3("Boshladik! App.css faylida title klassi bor: u sarlavhani to'q sariq qiladi. Sarlavhaga shu klassni bering. Ramkaga atribut nomini yozing.",
      'Начнём! В App.css есть класс title: он красит заголовок в оранжевый. Дай этот класс заголовку. Впиши в рамку имя атрибута.',
      'Let’s start! App.css has a title class: it makes the heading orange. Give the heading this class. Type the attribute name in the box.'),
    ask: L3("Sarlavhaga title klassini bering", 'Дай заголовку класс title', 'Give the heading the title class'),
    ok: L3("Qoyil! Sarlavha to'q sariq bo'ldi!", 'Здорово! Заголовок стал оранжевым!', 'Nice! The heading turned orange!'),
    hints: [
      L3("HTML'da bu class edi. JSX'da u boshqacha nomlanadi.", 'В HTML это был class. В JSX он называется иначе.', 'In HTML it was class. In JSX it has another name.'),
      L3("className: class so'zi va katta N harfi bilan name.", 'className: слово class и name с большой N.', 'className: the word class and name with a capital N.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    cls: L3("Konsolda ogohlantirish: class JavaScript'da band so'z. JSX'da className yoziladi.", 'В консоли предупреждение: class в JavaScript — занятое слово. В JSX пишут className.', 'The console warns: class is a reserved word in JavaScript. In JSX you write className.'),
    caseC: L3("Konsolda ogohlantirish: harflar boshqacha. className: kichik c, katta N.", 'В консоли предупреждение: буквы не те. className: маленькая c, большая N.', 'The console warns: the letters are off. className: small c, capital N.'),
    no: L3("Sarlavhada hali title klassi yo'q.", 'У заголовка пока нет класса title.', 'The heading doesn’t have the title class yet.'),
    drill: L3("shiorga slogan klassini bering", 'дай девизу класс slogan', 'give the slogan the slogan class'),
    drillNo: L3("Hali emas: atribut nomi xuddi sarlavhadagidek.", 'Пока нет: имя атрибута — как у заголовка.', 'Not yet: the attribute name is the same as on the heading.')
  },
  t2: {
    eyebrow: L3("Rasm", 'Картинка', 'Picture'),
    say: L3("Sarlavha tayyor! Endi uning ostiga Kodi rasmi kerak: kodi.png fayli. Ramkaga img qatorini to'liq yozing. Esingizdami, JSX'da img ham yopiladi.",
      'Заголовок готов! Теперь под ним нужна картинка Коди: файл kodi.png. Напиши в рамку строку img целиком. Помнишь, в JSX img тоже закрывают.',
      'The heading is ready! Now Kodi’s picture goes under it: the file kodi.png. Write the whole img line in the box. Remember, in JSX img is closed too.'),
    ask: L3("Sarlavha ostiga kodi.png rasmini qo'ying", 'Поставь под заголовок картинку kodi.png', 'Put the kodi.png picture under the heading'),
    ok: L3("Gap yo'q! Kodi sahifada paydo bo'ldi!", 'Огонь! Коди появился на странице!', 'Brilliant! Kodi is on the page!'),
    hints: [
      L3("Rasm tegi img, unga src va alt kerak.", 'Тег картинки — img, ему нужны src и alt.', 'The picture tag is img; it needs src and alt.'),
      L3("src ichida kodi.png, oxirida bo'sh joy va qiya chiziq bilan yopish.", 'В src — kodi.png, в конце пробел и закрывающая косая черта.', 'kodi.png in src, and at the end a space and a closing slash.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    close: L3("Vite oynasi: img yopilmagan. JSX'da img oxirida qiya chiziq bo'ladi.", 'Окно Vite: img не закрыт. В JSX у img в конце косая черта.', 'A Vite window: the img isn’t closed. In JSX img ends with a slash.'),
    noImg: L3("Sahifada hali rasm yo'q: img tegi kerak.", 'На странице пока нет картинки: нужен тег img.', 'There’s no picture on the page yet: you need an img tag.'),
    src: L3("Rasm buzilgan chiqdi: src ichida fayl nomi aynan kodi.png bo'lsin.", 'Картинка сломана: в src имя файла — ровно kodi.png.', 'The picture is broken: the file name in src must be exactly kodi.png.'),
    drill: L3("tugma ustiga ism uchun maydon qo'ying", 'поставь над кнопкой поле для имени', 'put a name field above the button'),
    drillNo: L3("Hali emas: maydon tegi input, unda placeholder va oxirida qiya chiziq.", 'Пока нет: тег поля — input, в нём placeholder и косая черта в конце.', 'Not yet: the field tag is input, with a placeholder and a slash at the end.')
  },
  t3: {
    eyebrow: L3("Tuzatish", 'Починка', 'Fix'),
    say: L3("Rasm joyida! Bu kartochkani esa HTML'dan ko'chirib qo'ydim, React uni yoqtirmadi. Ikki joyini tuzatish kerak. Qaysilar ekan?",
      'Картинка на месте! А эту карточку я скопировал из HTML, и React она не понравилась. Нужно починить два места. Какие?',
      'The picture is in place! I copied this card from HTML, and React didn’t like it. Two spots need fixing. Which ones?'),
    ask: L3("Kartochkani JSX qoidalari bo'yicha tuzating", 'Почини карточку по правилам JSX', 'Fix the card by the JSX rules'),
    ok: L3("Zo'r! Kartochka chiqdi, konsol toza!", 'Отлично! Карточка есть, консоль чистая!', 'Great! The card is there and the console is clean!'),
    hints: [
      L3("Vite oynasidagi qatorga qarang: qaysi teg yopilmagan?", 'Посмотри на строку в окне Vite: какой тег не закрыт?', 'Look at the line in the Vite window: which tag isn’t closed?'),
      L3("input oxiriga qiya chiziq qo'ying, keyin div'dagi class'ni className qiling.", 'Добавь косую черту в конец input, потом поменяй class у div на className.', 'Add a slash at the end of input, then change class on the div to className.'),
      L3("Namunada kartochka to'liq yozilgan.", 'В образце карточка целиком.', 'The example shows the whole card.')
    ],
    cls: L3("Deyarli tayyor: konsolda ogohlantirish qoldi. div'da class emas, className bo'lsin.", 'Почти готово: в консоли осталось предупреждение. У div — не class, а className.', 'Nearly done: a warning is left in the console. The div needs className, not class.'),
    drill: L3("bu yerda ikki teg yonma-yon turibdi", 'здесь два тега стоят рядом', 'here two tags stand side by side'),
    drillNo: L3("Hali emas: ikkalasini bitta ota tegga o'rang.", 'Пока нет: оберни оба в одного родителя.', 'Not yet: wrap both in one parent.')
  },
  t4: {
    eyebrow: L3("Profil", 'Профиль', 'Profile'),
    say: L3("Eng qizig'i qoldi! Endi o'zingizning profil kartochkangizni yozing: sarlavha, rasm yoki maydon, className bilan bezak. Hammasi bitta ota teg ichida. Ro'yxat pastda turibdi.",
      'Осталось самое интересное! Теперь напиши свою карточку профиля: заголовок, картинка или поле, оформление через className. Всё — в одном родителе. Список условий внизу.',
      'The best part is left! Now write your own profile card: a heading, a picture or a field, styling with className. All inside one parent. The checklist is below.'),
    ask: L3("O'z profil kartochkangizni yozing", 'Напиши свою карточку профиля', 'Write your own profile card'),
    ok: L3("Qoyil qoldim! Kartochkangiz tayyor!", 'Вот это работа! Твоя карточка готова!', 'Wow, great work! Your card is ready!'),
    hints: [
      L3("Kerak: bitta div, ichida sarlavha, img yoki input va className bilan yana bir teg.", 'Нужно: один div, в нём заголовок, img или input и ещё тег с className.', 'You need: one div with a heading, an img or input, and another tag with className.'),
      L3("div'ga className card bering, ichida h2, img va p qatorlari.", 'Дай div className card, внутри строки h2, img и p.', 'Give the div className card, with h2, img and p lines inside.'),
      L3("Namunani to'ldiring.", 'Дополни образец.', 'Fill in the example.')
    ],
    head: L3("Kartochkada sarlavha yo'q: h2 qatorini qo'shing.", 'В карточке нет заголовка: добавь строку h2.', 'The card has no heading: add an h2 line.'),
    close: L3("Rasm yoki maydon kerak: img yoki input, oxirida qiya chiziq bilan.", 'Нужна картинка или поле: img или input с косой чертой в конце.', 'You need a picture or a field: img or input with a slash at the end.'),
    cls: L3("Bezak yo'q: biror tegga className bering, masalan card.", 'Нет оформления: дай какому-нибудь тегу className, например card.', 'No styling yet: give some tag a className, for example card.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Kartochkangiz React'da tayyor!", 'Твоя карточка на React готова!', 'Your React card is ready!') },
      { k: 'a', text: L3("JSX'da klass className bilan beriladi.", 'Класс в JSX задают через className.', 'In JSX a class is set with className.') },
      { k: 'b', text: L3("Har bir teg yopiladi, img va input ham.", 'Каждый тег закрыт, и img, и input тоже.', 'Every tag is closed, img and input too.') },
      { k: 'c', text: L3("return bitta ota tegni qaytaradi.", 'return отдаёт одного родителя.', 'return gives back one parent.') },
      { k: null, text: L3("Keyingi darsda JSX ichiga ma'lumot qo'yamiz: ism va son o'zgaruvchidan chiqadi. Ko'rishguncha!", 'На следующем уроке поставим в JSX данные: имя и число возьмутся из переменной. До встречи!', 'Next lesson we’ll put data into JSX: a name and a number will come from variables. See you!') }
    ],
    roles: {
      a: L3("className", 'className', 'className'),
      b: L3("<img />", '<img />', '<img />'),
      c: L3("bitta ota teg", 'один родитель', 'one parent')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
