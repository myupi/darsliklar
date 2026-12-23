// =============================================================================
// ===== ПРАКТИКА 5 · «Komponentlar ustaxonasi» · к теме 5 «Компоненты» =====
// ЗАМЫСЕЛ (21.12.2026). Коди назвал компонент heroCard с маленькой буквы — страница пустая, в консоли два предупреждения.
// Ученик: имя функции с большой буквы (рамка; App зовёт HeroCard дважды) → тег Header на пустой строке (рамка) → почини
// Footer без скобок и Header без return → свой компонент: функция с большой буквы, App зовёт её не меньше двух раз.
// =============================================================================
const META = {
  lessonId: 'react-04p-komponenty',
  module: 'react-m1',
  lessonTitle: { uz: "5-amaliyot. Komponentlar ustaxonasi", ru: 'Практика 5. Мастерская компонентов', en: 'Practice 5. The component workshop' }
};
const P5 = {
  foot: L3("Kodi Run, 2026", 'Kodi Run, 2026', 'Kodi Run, 2026'),
  my: L3("Mening sahifam", 'Моя страница', 'My page'),
  run: L3("Yugurish", 'Бег', 'Running')
};
const HC5 = (pk, nm) => ['function ' + (nm || 'HeroCard') + '() {', '  return (', '    <div className="card">', '      <h2>Kodi</h2>', '      <p>' + pk(P5.run) + '</p>', '    </div>', '  );', '}', ''];
const HD5 = ['function Header() {', '  return <header>Kodi Run</header>;', '}', ''];
const FT5 = (pk) => ['function Footer() {', '  return <footer>' + pk(P5.foot) + '</footer>;', '}', ''];
const A5 = (before, body) => rpApp({ before, body }).join('\n');
const ownComp = (R) => {
  const c = {};
  (R.ok ? (R.b.insts || []) : []).forEach((x) => { if (x.name !== 'App') c[x.name] = (c[x.name] || 0) + 1; });
  const k = Object.keys(c).sort((a, b) => c[b] - c[a])[0];
  return k ? { name: k, n: c[k] } : { name: null, n: 0 };
};

const PR = {
  file: 'App.jsx',
  next: L3("Import va export", 'Import и export', 'Import and export'),
  tabs: [
    { ico: 'doc', c: '#7C5CFA', name: L3("Nom", 'Имя', 'Name') },
    { ico: 'list', c: '#F59E0B', name: L3("Shapka", 'Шапка', 'Header') },
    { ico: 'key', c: '#0FA38E', name: L3("Tuzatish", 'Починка', 'Fix') },
    { ico: 'heart', c: '#FA4F28', name: L3("O'z komponentim", 'Свой компонент', 'My component') }
  ],
  hook: { code: (pk) => rpApp({ before: HC5(pk, 'heroCard'), body: ['<heroCard />', '<heroCard />'] }) },
  own: () => ({ pre: [], post: ['', RP_ED + 'App;'] }),
  ownDefault: (pk) => ['function Badge() {', '  return <p className="badge">Kodi Run</p>;', '}', '', 'function App() {', '  return (', '    <div>', '      <h1>' + pk(P5.my) + '</h1>', '      <Badge />', '      <Badge />', '    </div>', '  );', '}'].join('\n'),
  tasks: [
    // З1 · имя функции-компонента с большой буквы.
    (pk) => {
      const code = (v) => rpApp({ before: ['function ' + v + '() {'].concat(HC5(pk).slice(1)), body: ['<HeroCard />', '<HeroCard />'] }).join('\n');
      return rpTask(1, {
        kind: 'slot-component-name', code0: code(''), answer: code('HeroCard'), ph: L3("nom", 'имя', 'name'),
        goal: (R) => (R.clean && R.comps('HeroCard') === 2 ? null : false),
        why: (R) => (R.kind === 'white' && /HeroCard is not defined/.test(R.errs.join(' ')) ? C.t1.name : null),
        probe: [['heroCard', 'name'], ['Herocard', 'name']],
        sample: ['function HeroCard() {'],
        drill: (() => {
          const dc = (v) => rpApp({ before: ['function ' + v + '() {'].concat(FT5(pk).slice(1)), body: ['<h1>Kodi Run</h1>', '<Footer />'] }).join('\n');
          return { code0: dc(''), answer: dc('Footer'), goal: (R) => (R.clean && R.comps('Footer') === 1 ? null : C.t1.drillNo) };
        })()
      });
    },
    // З2 · тег Header на пустой строке.
    (pk) => {
      const code = (v) => A5(HD5.concat(HC5(pk)), [v, '<HeroCard />']);
      return rpTask(2, {
        kind: 'slot-component-call', code0: code(''), answer: code('<Header />'), ph: L3("teg", 'тег', 'tag'),
        goal: (R) => (R.clean && R.comps('Header') === 1 ? null : false),
        why: (R) => (R.ok && R.n('header') === 1 && !R.comps('Header') ? C.t2.html : R.ok && R.p('Header()') ? C.t2.call : null),
        probe: [['<header />', 'html'], ['<Header>', 'FB.closeTag'], ['Header()', 'call']],
        sample: ['<Header />'],
        drill: (() => {
          const dc = (v) => A5(HD5.concat(HC5(pk), FT5(pk)), ['<Header />', '<HeroCard />', v]);
          return { code0: dc(''), answer: dc('<Footer />'), goal: (R) => (R.clean && R.comps('Footer') === 1 ? null : C.t2.drillNo) };
        })()
      });
    },
    // З3 · почини: у Footer нет скобок, у Header нет return.
    (pk) => {
      const b = (hd, ft) => A5(hd.concat(ft), ['<Header />', '<Footer />']);
      const hdBad = ['function Header() {', '  <header>Kodi Run</header>;', '}', ''];
      const ftBad = ['function Footer {', '  return <footer>' + pk(P5.foot) + '</footer>;', '}', ''];
      return rpTask(3, {
        kind: 'fix-component', show0: true, code0: b(hdBad, ftBad), answer: b(HD5, FT5(pk)),
        goal: (R) => (R.clean && R.n('header') === 1 && R.n('footer') === 1 ? null : false),
        why: (R) => (R.ok && !R.n('header') ? C.t3.ret : null),
        probe: [[b(hdBad, FT5(pk)), 'ret'], [b(HD5, ftBad), 'FB.overlay']],
        sample: ['function Header() {', '  return <header>Kodi Run</header>;', '}', '', 'function Footer() {'],
        drill: (() => {
          const d = (w) => A5(['function Header() {', '  ' + w + ' <header>Kodi Run</header>;', '}', ''], ['<Header />']);
          return { show0: true, code0: d('retrun'), answer: d('return'), goal: (R) => (R.clean && R.p('Kodi Run') ? null : C.t3.drillNo) };
        })()
      });
    },
    // З4 · свой компонент, App зовёт его не меньше двух раз.
    (pk, store) => {
      const own = PR.own(pk);
      return rpTask(4, {
        kind: 'own-component', big: true, pre: own.pre, post: own.post, code0: '', answer: PR.ownDefault(pk),
        list: [
          { t: L3("o'z komponentingiz, nomi katta harf bilan", 'свой компонент, имя с большой буквы', 'your own component with a capital-letter name'), ok: (R) => R.ok && !!ownComp(R).name },
          { t: L3("u kamida ikki marta chaqirilgan", 'он вызван хотя бы два раза', 'it is called at least twice'), ok: (R) => R.ok && ownComp(R).n >= 2 },
          { t: L3("konsol toza", 'консоль чистая', 'the console is clean'), ok: (R) => R.clean }
        ],
        goal: (R) => {
          if (!R.ok) return false;
          if (R.w('incorrect casing') || R.w('is unrecognized')) return FB.lowerTag;
          const o = ownComp(R);
          if (!o.name) return C.t4.none;
          if (o.n < 2) return C.t4.once;
          return R.clean ? null : false;
        },
        probe: [['function App() {\n  return <h1>Salom</h1>;\n}', 'none'], ['function Badge() {\n  return <p>Hi</p>;\n}\n\nfunction App() {\n  return (\n    <div>\n      <Badge />\n    </div>\n  );\n}', 'once'],
          ['function badge() {\n  return <p>Hi</p>;\n}\n\nfunction App() {\n  return (\n    <div>\n      <badge />\n      <badge />\n    </div>\n  );\n}', 'FB.lowerTag']],
        sample: ['function Badge() {', '  return <p>…</p>;', '}', '', 'function App() {', '  return (', '    <div>', '      <Badge />', '      <Badge />', '    </div>', '  );', '}'],
        onSolved: (st) => store.set('myCode', st.code.replace(/\s+$/, ''))
      });
    }
  ]
};

const C = {
  s1: {
    eyebrow: L3("Komponentlar", 'Компоненты', 'Components'),
    say: L3("Salom! Kartochka uchun heroCard funksiyasini yozdim va App'da ikki marta chaqirdim. Ishga tushiring, ikkita kartochka chiqadi!",
      'Привет! Я написал для карточки функцию heroCard и позвал её в App два раза. Запусти, выйдут две карточки!',
      'Hi! I wrote a heroCard function for the card and called it twice in App. Run it, two cards will appear!'),
    broke: L3("Sahifa bo'sh, konsolda esa ogohlantirishlar!", 'Страница пустая, а в консоли предупреждения!', 'The page is empty, and the console has warnings!'),
    done: L3("Tushundim: kichik harfli tegni React oddiy HTML teg deb o'ylaydi, unaqa teg esa yo'q. Komponent nomi katta harf bilan boshlanadi. To'rtta topshiriqda komponentlarni yasab, chaqirib, tuzatamiz.",
      'Понял: тег с маленькой буквы React считает обычным тегом HTML, а такого тега нет. Имя компонента начинается с большой буквы. В четырёх заданиях будем делать, звать и чинить компоненты.',
      'Got it: React treats a lowercase tag as a plain HTML tag, and there’s no such tag. A component name starts with a capital letter. In four tasks we’ll make, call and fix components.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Komponent nomi katta harf bilan", 'Имя компонента — с большой буквы', 'A component name starts with a capital')
  },
  t1: {
    eyebrow: L3("Nom", 'Имя', 'Name'),
    say: L3("Ishga kirishdik! App bitta kartochkani ikki marta chaqiryapti, funksiyaning nomi esa yo'q. Nomni App'dagi tegdan toping va ramkaga yozing.",
      'За дело! App зовёт одну карточку два раза, а у функции нет имени. Найди имя по тегу в App и впиши его в рамку.',
      'Let’s get to work! App calls one card twice, but the function has no name. Find the name from the tag in App and type it in the box.'),
    ask: L3("Funksiyaga komponent nomini bering", 'Дай функции имя компонента', 'Give the function the component name'),
    ok: L3("Mana bu ish! Ikkita kartochka chiqdi!", 'Вот это да! Вышли две карточки!', 'That’s it! Two cards appeared!'),
    hints: [
      L3("App ichida qaysi teg chaqirilyapti?", 'Какой тег зовут в App?', 'Which tag is called in App?'),
      L3("HeroCard: katta H va katta C.", 'HeroCard: большая H и большая C.', 'HeroCard: a capital H and a capital C.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    name: L3("Sahifa oppoq: React HeroCard nomli funksiyani topmadi. Nom App'dagi teg bilan harfma-harf bir xil bo'lsin.", 'Страница белая: React не нашёл функцию HeroCard. Имя должно совпадать с тегом в App буква в букву.', 'The page is white: React didn’t find a function called HeroCard. The name must match the tag in App letter by letter.'),
    drill: L3("pastki qism funksiyasiga nom bering", 'дай имя функции подвала', 'name the footer function'),
    drillNo: L3("Hali emas: App'da Footer chaqirilyapti.", 'Пока нет: в App зовут Footer.', 'Not yet: App calls Footer.')
  },
  t2: {
    eyebrow: L3("Shapka", 'Шапка', 'Header'),
    say: L3("Kartochkalar chiqdi! Endi shapka komponenti ham tayyor, lekin uni hech kim chaqirmayapti. Nomini koddan toping va bo'sh qatorda chaqiring.",
      'Карточки есть! Теперь готов и компонент шапки, но его никто не зовёт. Найди его имя в коде и позови в пустой строке.',
      'The cards are there! Now the page header component is ready too, but nobody calls it. Find its name in the code and call it on the empty line.'),
    ask: L3("Shapka komponentini chaqiring", 'Позови компонент шапки', 'Call the page header component'),
    ok: L3("Ishladi! Shapka sahifada!", 'Получилось! Шапка на странице!', 'It worked! The header is on the page!'),
    hints: [
      L3("Komponent teg bo'lib chaqiriladi, xuddi HeroCard kabi.", 'Компонент зовут тегом, как HeroCard.', 'A component is called as a tag, like HeroCard.'),
      L3("Header, katta H bilan, oxirida qiya chiziq.", 'Header с большой H, в конце косая черта.', 'Header with a capital H and a slash at the end.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    html: L3("Bu HTML'ning header tegi, u bo'sh. Bizning komponent esa katta H bilan: Header.", 'Это тег header из HTML, он пустой. А наш компонент — с большой H: Header.', 'That’s HTML’s header tag, and it’s empty. Our component has a capital H: Header.'),
    call: L3("Funksiya chaqirildi, lekin JSX'da komponent teg bo'lib yoziladi.", 'Функция вызвана, но в JSX компонент пишут тегом.', 'The function was called, but in JSX a component is written as a tag.'),
    drill: L3("pastga Footer komponentini chaqiring", 'позови внизу компонент Footer', 'call the Footer component at the bottom'),
    drillNo: L3("Hali emas: Footer tegi, qiya chiziq bilan.", 'Пока нет: тег Footer с косой чертой.', 'Not yet: the Footer tag with a slash.')
  },
  t3: {
    eyebrow: L3("Tuzatish", 'Починка', 'Fix'),
    say: L3("Shapka joyida! Bu safar ikkita komponentni shoshib yozibman: sahifa ustida Vite oynasi. Ikki joyda adashganman. Tuzating.",
      'Шапка на месте! А тут я написал два компонента в спешке: поверх страницы окно Vite. Ошибся в двух местах. Почини.',
      'The header is in place! This time I wrote two components in a hurry: a Vite window is over the page. I made two mistakes. Fix them.'),
    ask: L3("Ikkala komponentni tuzating", 'Почини оба компонента', 'Fix both components'),
    ok: L3("Zo'r chiqdi! Shapka ham, pastki qism ham chiqdi!", 'Красота! И шапка, и подвал на месте!', 'Looking good! Both the header and the footer are there!'),
    hints: [
      L3("Vite oynasidagi qatorga qarang: funksiya nomidan keyin nima kerak? Shapkada esa bitta so'z yetishmayapti.", 'Посмотри на строку в окне Vite: что нужно после имени функции? А в шапке не хватает одного слова.', 'Look at the line in the Vite window: what goes after the function name? And the header is missing a word.'),
      L3("Footer'dan keyin oddiy qavslar, Header ichida teg oldidan return.", 'После Footer — круглые скобки, в Header перед тегом — return.', 'Round brackets after Footer, and return before the tag in Header.'),
      L3("Namunada ikkala funksiya boshi.", 'В образце начала обеих функций.', 'The example shows how both functions start.')
    ],
    ret: L3("Shapka hali chiqmadi: Header hech narsa qaytarmayapti. Teg oldidan return yozing.", 'Шапки всё ещё нет: Header ничего не возвращает. Напиши return перед тегом.', 'No header yet: Header returns nothing. Write return before the tag.'),
    drill: L3("bu yerda bitta so'zda harflar almashgan", 'здесь в одном слове перепутаны буквы', 'here the letters in one word are mixed up'),
    drillNo: L3("Hali emas: so'z return bo'lishi kerak.", 'Пока нет: слово должно быть return.', 'Not yet: the word must be return.')
  },
  t4: {
    eyebrow: L3("O'z komponentim", 'Свой компонент', 'My component'),
    say: L3("Uchala topshiriq tayyor! Endi o'z komponentingizni yozing: masalan nishon yoki shior. Nomi katta harf bilan. App uni kamida ikki marta chaqirsin.",
      'Три задания готовы! Теперь напиши свой компонент: например, значок или девиз. Имя с большой буквы. Пусть App зовёт его хотя бы два раза.',
      'Three tasks done! Now write your own component: for example a badge or a slogan. Its name starts with a capital. Let App call it at least twice.'),
    ask: L3("O'z komponentingizni yozing va chaqiring", 'Напиши свой компонент и позови его', 'Write your own component and call it'),
    ok: L3("Tabriklayman! Komponentingiz ikki joyda ishladi!", 'Поздравляю! Твой компонент работает в двух местах!', 'Congratulations! Your component works in two places!'),
    hints: [
      L3("Ikki funksiya kerak: o'z komponentingiz va App.", 'Нужны две функции: твой компонент и App.', 'You need two functions: your component and App.'),
      L3("Badge funksiyasi p qaytaradi, App esa div ichida Badge'ni ikki marta chaqiradi.", 'Функция Badge возвращает p, а App в div зовёт Badge два раза.', 'Badge returns a p, and App calls Badge twice inside a div.'),
      L3("Namunani to'ldiring.", 'Дополни образец.', 'Fill in the example.')
    ],
    none: L3("App'dan boshqa komponent yo'q. O'z funksiyangizni yozing va uni teg bo'lib chaqiring.", 'Кроме App компонентов нет. Напиши свою функцию и позови её тегом.', 'There’s no component besides App. Write your own function and call it as a tag.'),
    once: L3("Komponent bir marta chaqirildi. Yana bir marta chaqiring.", 'Компонент вызван один раз. Позови его ещё раз.', 'The component is called once. Call it once more.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Komponentingiz ishlayapti!", 'Твой компонент работает!', 'Your component works!') },
      { k: 'a', text: L3("Komponent bu teg qaytaradigan funksiya.", 'Компонент — это функция, которая возвращает теги.', 'A component is a function that returns tags.') },
      { k: 'b', text: L3("Nomi katta harf bilan boshlanadi.", 'Его имя начинается с большой буквы.', 'Its name starts with a capital letter.') },
      { k: 'c', text: L3("Uni teg bo'lib xohlagancha chaqiramiz.", 'Его зовут тегом сколько угодно раз.', 'You call it as a tag as many times as you like.') },
      { k: null, text: L3("Keyingi darsda komponentlarni alohida fayllarga ajratamiz. Ko'rishguncha!", 'На следующем уроке разложим компоненты по отдельным файлам. До встречи!', 'Next lesson we’ll move components into their own files. See you!') }
    ],
    roles: {
      a: L3("function Badge()", 'function Badge()', 'function Badge()'),
      b: L3("katta harf", 'большая буква', 'capital letter'),
      c: L3("<Badge />", '<Badge />', '<Badge />')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
