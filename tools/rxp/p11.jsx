// =============================================================================
// ===== ПРАКТИКА 11 · «Uslublar ustaxonasi» · к теме 11 «Styled Components» =====
// ЗАМЫСЕЛ (21.12.2026). Коди объявил styled-заголовок, а строку import забыл — белая страница «styled is not defined».
// Ученик: тег после styled. (рамка; H2 — TypeError) → свойство CSS в шаблоне (рамка; backgroundColor — тихо без цвета) →
// почини: нет import и backgroundColor → свой styled-компонент: два свойства и &:hover, используется на странице.
// =============================================================================
const META = {
  lessonId: 'react-10p-styled-components',
  module: 'react-m2',
  lessonTitle: { uz: "11-amaliyot. Uslublar ustaxonasi", ru: 'Практика 11. Мастерская стилей', en: 'Practice 11. The style workshop' }
};
const P11 = {
  buy: L3("Sotib olish", 'Купить', 'Buy'),
  shop: L3("Do'kon", 'Лавка', 'Shop')
};
const IS11 = rpImp('styled', 'styled-components');
const A11 = (imps, defs, tags) => rpApp({ imports: imps, before: defs.concat(['']), body: tags }).join('\n');
const TPL = (head, rows) => [head + '`'].concat(rows.map((x) => '  ' + x), ['`;']);
// Правила CSS страницы без :hover и с ним.
const rp11Rules = (R) => {
  const out = [];
  const re = /([^{}]+)\{([^}]*)\}/g;
  let m;
  while ((m = re.exec(R.ok ? R.css || '' : ''))) out.push({ sel: m[1].trim(), body: m[2] });
  return out;
};
const rp11Has = (R, re) => rp11Rules(R).some((r) => !/:hover/.test(r.sel) && re.test(r.body));

const PR = {
  file: 'App.jsx',
  pkgs: ['styled-components'],
  next: L3("Hodisalar", 'События', 'Events'),
  tabs: [
    { ico: 'doc', c: '#7C5CFA', name: L3("Teg", 'Тег', 'Tag') },
    { ico: 'star', c: '#F59E0B', name: L3("Xususiyat", 'Свойство', 'Property') },
    { ico: 'key', c: '#0FA38E', name: L3("Tuzatish", 'Починка', 'Fix') },
    { ico: 'heart', c: '#FA4F28', name: L3("O'z uslubim", 'Свой стиль', 'My style') }
  ],
  hook: { code: (pk) => rpApp({ before: TPL('const Title = styled.h2', ['color: orange;']).concat(['']), body: ['<Title>' + pk(P11.shop) + '</Title>'] }) },
  own: () => ({ pre: [IS11, ''], post: ['', RP_ED + 'App;'] }),
  ownDefault: (pk) => TPL('const Badge = styled.span', ['background: orange;', 'padding: 4px 12px;', '&:hover {', '  transform: scale(1.1);', '}']).concat(['', 'function App() {', '  return <Badge>' + pk(P11.shop) + '</Badge>;', '}']).join('\n'),
  tasks: [
    // З1 · тег после styled.
    (pk) => {
      const code = (v) => A11([IS11], TPL('const Title = styled.' + v, ['color: orange;']), ['<Title>' + pk(P11.shop) + '</Title>']);
      return rpTask(1, {
        kind: 'slot-styled-tag', code0: code(''), answer: code('h2'), ph: L3("teg", 'тег', 'tag'),
        goal: (R) => (R.clean && /<h2 class="sc-/.test(R.html) && rp11Has(R, /color:orange/) ? null : false),
        why: (R) => (R.ok && /class="sc-/.test(R.html) && !/<h2 /.test(R.html) ? C.t1.tag : null),
        probe: [['H2', 'FB.notFn'], ['p', 'tag'], ['<h2>', 'FB.overlay']],
        sample: ['const Title = styled.h2`'],
        drill: (() => {
          const dc = (v) => A11([IS11], TPL('const Btn = styled.' + v, ['background: gold;']), ['<Btn>' + pk(P11.buy) + '</Btn>']);
          return { code0: dc(''), answer: dc('button'), goal: (R) => (R.clean && /<button class="sc-/.test(R.html) ? null : C.t1.drillNo) };
        })()
      });
    },
    // З2 · свойство CSS в шаблоне.
    (pk) => {
      const code = (v) => A11([IS11], TPL('const Btn = styled.button', [v + ': gold;', 'padding: 8px 16px;']), ['<Btn>' + pk(P11.buy) + '</Btn>']);
      return rpTask(2, {
        kind: 'slot-styled-prop', code0: code(''), answer: code('background'), ph: L3("xususiyat", 'свойство', 'property'),
        goal: (R) => (R.clean && rp11Has(R, /background(-color)?:gold/) ? null : false),
        why: (R) => (R.ok && /backgroundColor/i.test(R.code) ? C.t2.camel : R.ok ? C.t2.none : null),
        probe: [['backgroundColor', 'camel'], ['background-color', null], ['color', 'none']],
        sample: ['  background: gold;'],
        drill: (() => {
          const dc = (v) => A11([IS11], TPL('const Title = styled.h2', ['font-size: ' + v + ';']), ['<Title>' + pk(P11.shop) + '</Title>']);
          return { code0: dc(''), answer: dc('32px'), goal: (R) => (R.clean && rp11Has(R, /font-size:\d+px/) ? null : C.t2.drillNo) };
        })()
      });
    },
    // З3 · почини: нет import и backgroundColor в шаблоне.
    (pk) => {
      const b = (imps, prop) => A11(imps, TPL('const Btn = styled.button', [prop + ': gold;', 'padding: 8px 16px;']), ['<Btn>' + pk(P11.buy) + '</Btn>']);
      return rpTask(3, {
        kind: 'fix-styled', show0: true, code0: b([], 'backgroundColor'), answer: b([IS11], 'background-color'),
        goal: (R) => (R.clean && rp11Has(R, /background(-color)?:gold/) ? null : false),
        why: (R) => (R.ok && !rp11Has(R, /gold/) ? C.t3.camel : null),
        probe: [[b([IS11], 'backgroundColor'), 'camel'], [b([], 'background-color'), 'FB.notDefined']],
        sample: [IS11, '…', '  background-color: gold;'],
        drill: (() => {
          const d = (nm) => A11([IS11], TPL('const ' + nm + ' = styled.h2', ['color: orange;']), ['<' + nm + '>' + pk(P11.shop) + '</' + nm + '>']);
          return { show0: true, code0: d('title'), answer: d('Title'), goal: (R) => (R.clean && /<h2 class="sc-/.test(R.html) ? null : C.t3.drillNo) };
        })()
      });
    },
    // З4 · свой styled-компонент: два свойства и &:hover.
    (pk, store) => {
      const own = PR.own(pk);
      const hov = (R) => rp11Rules(R).some((r) => /:hover/.test(r.sel) && /\w/.test(r.body));
      const props = (R) => { const r = rp11Rules(R).find((x) => !/:hover/.test(x.sel)); return r ? r.body.split(';').filter((x) => /\w+:\S/.test(x)).length : 0; };
      return rpTask(4, {
        kind: 'own-styled', big: true, pre: own.pre, post: own.post, code0: '', answer: PR.ownDefault(pk),
        list: [
          { t: L3("styled bilan komponent sahifada", 'компонент со styled на странице', 'a styled component on the page'), ok: (R) => R.ok && /class="sc-/.test(R.html) },
          { t: L3("kamida ikki xususiyat", 'хотя бы два свойства', 'at least two properties'), ok: (R) => props(R) >= 2 },
          { t: L3("&:hover qoidasi", 'правило &:hover', 'an &:hover rule'), ok: (R) => hov(R) },
          { t: L3("konsol toza", 'консоль чистая', 'the console is clean'), ok: (R) => R.clean }
        ],
        goal: (R) => {
          if (!R.ok) return false;
          if (!/class="sc-/.test(R.html)) return /styled\.\w/.test(R.code) ? C.t4.unused : C.t4.none;
          if (props(R) < 2) return C.t4.few;
          if (!hov(R)) return /:hover/.test(R.code) ? C.t4.amp : C.t4.hover;
          return R.clean ? null : false;
        },
        probe: [[TPL('const Badge = styled.span', ['color: red;', '&:hover {', '  color: blue;', '}']).concat(['', 'function App() {', '  return <Badge>Hi</Badge>;', '}']).join('\n'), 'few'],
          [TPL('const Badge = styled.span', ['color: red;', 'padding: 4px;']).concat(['', 'function App() {', '  return <Badge>Hi</Badge>;', '}']).join('\n'), 'hover'],
          [TPL('const Badge = styled.span', ['color: red;', 'padding: 4px;']).concat(['', 'function App() {', '  return <p>Hi</p>;', '}']).join('\n'), 'unused']],
        sample: ['const Badge = styled.span`', '  background: orange;', '  padding: 4px 12px;', '  &:hover {', '    transform: scale(1.1);', '  }', '`;', '', 'function App() {', '  return <Badge>…</Badge>;', '}'],
        onSolved: (st) => store.set('myCode', st.code.replace(/\s+$/, ''))
      });
    }
  ]
};

const C = {
  s1: {
    eyebrow: L3("Styled Components", 'Styled Components', 'Styled Components'),
    say: L3("Salom! styled-components o'rnatildi. Men styled bilan to'q sariq Title sarlavhasini yasadim. Ishga tushiring!",
      'Привет! styled-components уже поставлен. Я сделал через styled оранжевый заголовок Title. Запусти!',
      'Hi! styled-components is installed. I made an orange Title heading with styled. Run it!'),
    broke: L3("Voy, oppoq sahifa: styled topilmadi!", 'Ой, белая страница: styled не найден!', 'Oops, a white page: styled wasn’t found!'),
    done: L3("Tushundim: paket o'rnatilgan, lekin bu faylga olib kelinmagan. Tepada import styled qatori kerak. Keyin styled nuqta teg va teskari qo'shtirnoqda CSS. To'rtta topshiriq bor.",
      'Понял: пакет поставлен, но в этот файл не подключён. Вверху нужна строка import styled. Дальше styled точка тег и CSS в обратных кавычках. Впереди четыре задания.',
      'Got it: the package is installed, but not brought into this file. You need an import styled line at the top. Then styled dot tag and CSS in backticks. Four tasks ahead.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("styled bilan komponent yasaymiz", 'Делаем компоненты через styled', 'Let’s make components with styled')
  },
  t1: {
    eyebrow: L3("Teg", 'Тег', 'Tag'),
    say: L3("Boshladik! import joyida. Title qaysi HTML teg bo'lishini styled nuqtadan keyin yozing: bu ikkinchi darajali sarlavha.",
      'Начнём! import на месте. Впиши после styled с точкой, каким тегом HTML будет Title: это заголовок второго уровня.',
      'Let’s start! The import is in place. After styled and a dot, type which HTML tag Title will be: a second-level heading.'),
    ask: L3("styled nuqtadan keyin tegni yozing", 'Впиши тег после styled с точкой', 'Type the tag after styled and a dot'),
    ok: L3("Zo'r chiqdi! Sarlavha to'q sariq!", 'Красота! Заголовок оранжевый!', 'Looking good! The heading is orange!'),
    hints: [
      L3("Ikkinchi darajali sarlavha tegi qanday?", 'Как называется тег заголовка второго уровня?', 'What is the tag for a second-level heading?'),
      L3("h2: kichik h va ikki.", 'h2: маленькая h и два.', 'h2: a lowercase h and two.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    tag: L3("Uslub ishladi, lekin teg boshqa. Bu yerga ikkinchi darajali sarlavha kerak.", 'Стиль сработал, но тег другой. Здесь нужен заголовок второго уровня.', 'The style worked, but the tag is different. A second-level heading is needed here.'),
    drill: L3("Btn tugma bo'lsin", 'пусть Btn будет кнопкой', 'let Btn be a button'),
    drillNo: L3("Hali emas: styled nuqta button.", 'Пока нет: styled точка button.', 'Not yet: styled dot button.')
  },
  t2: {
    eyebrow: L3("Xususiyat", 'Свойство', 'Property'),
    say: L3("Teg tanlandi! Teskari qo'shtirnoq ichida oddiy CSS yoziladi. Tugmaga oltin fon beradigan xususiyat nomini ramkaga yozing.",
      'Тег выбран! В обратных кавычках пишут обычный CSS. Впиши в рамку имя свойства, которое даст кнопке золотой фон.',
      'The tag is chosen! Plain CSS goes inside the backticks. Type the name of the property that gives the button a gold background.'),
    ask: L3("Fon xususiyatini yozing", 'Впиши свойство фона', 'Type the background property'),
    ok: L3("Mana bu ish! Tugma oltin!", 'Вот это да! Кнопка золотая!', 'That’s it! The button is gold!'),
    hints: [
      L3("Bu CSS, React obyekti emas: CSS'dagidek yoziladi.", 'Это CSS, а не объект React: пишут как в CSS.', 'This is CSS, not a React object: write it as in CSS.'),
      L3("background yoki background-color.", 'background или background-color.', 'background or background-color.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    camel: L3("Tugma rangsiz: shablonda oddiy CSS, unda backgroundColor yo'q. CSS'dagidek chiziqcha bilan yozing.", 'Кнопка без цвета: в шаблоне обычный CSS, а в нём нет backgroundColor. Пиши как в CSS, через дефис.', 'The button has no colour: the template holds plain CSS, which has no backgroundColor. Write it as in CSS, with a hyphen.'),
    none: L3("Tugmada oltin fon yo'q: fon xususiyati kerak.", 'У кнопки нет золотого фона: нужно свойство фона.', 'The button has no gold background: you need a background property.'),
    drill: L3("sarlavha kattaligini piksel bilan bering", 'задай размер заголовка в пикселях', 'set the heading size in pixels'),
    drillNo: L3("Hali emas: son va px, masalan 32px.", 'Пока нет: число и px, например 32px.', 'Not yet: a number and px, like 32px.')
  },
  t3: {
    eyebrow: L3("Tuzatish", 'Починка', 'Fix'),
    say: L3("Fon ishladi! Bu faylda esa ikki joyda adashibman: sahifa oppoq. Tuzating, tugma oltin bo'lsin.",
      'Фон работает! А в этом файле я ошибся в двух местах: страница белая. Почини, пусть кнопка будет золотой.',
      'The background works! But in this file I made two mistakes: the page is white. Fix them so the button is gold.'),
    ask: L3("Ikki joyni tuzating: tugma oltin", 'Почини два места: кнопка золотая', 'Fix two places: a gold button'),
    ok: L3("Ishladi! Oltin tugma joyida!", 'Получилось! Золотая кнопка на месте!', 'It worked! The gold button is in place!'),
    hints: [
      L3("Konsol styled'ni topmayapti. Shablondagi xususiyat esa CSS'ga o'xshamaydi.", 'Консоль не находит styled. А свойство в шаблоне не похоже на CSS.', 'The console can’t find styled. And the property in the template doesn’t look like CSS.'),
      L3("Tepaga import styled qatori, shablonda background-color.", 'Сверху строка import styled, в шаблоне background-color.', 'An import styled line at the top, background-color in the template.'),
      L3("Namunada ikkala joy.", 'В образце оба места.', 'The example shows both places.')
    ],
    camel: L3("Sahifa ochildi, lekin tugma rangsiz: shablonda backgroundColor CSS emas. Chiziqcha bilan yozing.", 'Страница открылась, но кнопка без цвета: backgroundColor в шаблоне — не CSS. Пиши через дефис.', 'The page opened, but the button has no colour: backgroundColor in the template isn’t CSS. Write it with a hyphen.'),
    drill: L3("bu yerda komponent nomi kichik harf bilan", 'здесь имя компонента с маленькой буквы', 'here the component name starts with a lowercase letter'),
    drillNo: L3("Hali emas: ikkala joyda Title katta harf bilan.", 'Пока нет: в обоих местах Title с большой буквы.', 'Not yet: Title with a capital in both places.')
  },
  t4: {
    eyebrow: L3("O'z uslubim", 'Свой стиль', 'My style'),
    say: L3("Oxirgi topshiriq! Endi o'z styled komponentingizni yasang: nishon, tugma yoki kartochka. Kamida ikki xususiyat va sichqoncha ustiga kelganda o'zgaradigan &:hover qoidasi bo'lsin. Uni App'da ko'rsating.",
      'Последнее задание! Теперь сделай свой styled-компонент: значок, кнопку или карточку. Хотя бы два свойства и правило &:hover, которое срабатывает при наведении мыши. Покажи его в App.',
      'The last task! Now make your own styled component: a badge, button or card. At least two properties and an &:hover rule that kicks in when the mouse hovers. Show it in App.'),
    ask: L3("O'z styled komponentingizni yasang", 'Сделай свой styled-компонент', 'Make your own styled component'),
    ok: L3("Qoyil qoldim! Uslubingiz tayyor!", 'Вот это работа! Твой стиль готов!', 'Wow, great work! Your style is ready!'),
    hints: [
      L3("Uch qism: const nom teng styled nuqta teg, shablonda CSS, App'da teg.", 'Три части: const имя равно styled точка тег, CSS в шаблоне, тег в App.', 'Three parts: const name equals styled dot tag, CSS in the template, the tag in App.'),
      L3("Shablonda ikki xususiyat, keyin &:hover va jingalak qavsda o'zgarish.", 'В шаблоне два свойства, потом &:hover и в фигурных скобках изменение.', 'Two properties in the template, then &:hover with the change in curly braces.'),
      L3("Namunani to'ldiring.", 'Дополни образец.', 'Fill in the example.')
    ],
    none: L3("styled komponent yo'q: const nom teng styled nuqta teg yozing.", 'Нет styled-компонента: напиши const имя равно styled точка тег.', 'There’s no styled component: write const name equals styled dot tag.'),
    unused: L3("Komponent yasaldi, lekin sahifada yo'q: App uni teg bilan chaqirsin.", 'Компонент сделан, но его нет на странице: пусть App позовёт его тегом.', 'The component exists, but it’s not on the page: let App call it as a tag.'),
    few: L3("Bitta xususiyat bor, yana bittasini qo'shing.", 'Свойство одно, добавь ещё одно.', 'There’s one property; add another.'),
    hover: L3("Xususiyatlar bor, endi &:hover qoidasini qo'shing.", 'Свойства есть, теперь добавь правило &:hover.', 'The properties are there; now add the &:hover rule.'),
    amp: L3(":hover bor, lekin u o'z komponentiga tegishli emas: oldiga & belgisini qo'ying.", ':hover есть, но он не относится к самому компоненту: поставь перед ним знак &.', ':hover is there, but it doesn’t apply to the component itself: put the & sign before it.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Uslubingiz ishlayapti!", 'Твой стиль работает!', 'Your style works!') },
      { k: 'a', text: L3("styled o'z faylida import qilinadi.", 'styled подключают в своём файле через import.', 'styled is imported in its own file.') },
      { k: 'b', text: L3("styled nuqta teg, teskari qo'shtirnoqda oddiy CSS.", 'styled точка тег, а в обратных кавычках обычный CSS.', 'styled dot tag, with plain CSS in backticks.') },
      { k: 'c', text: L3("& belgisi komponentning o'zi, &:hover uning ustiga kelganda.", 'Знак & — сам компонент, &:hover — когда на него навели.', 'The & sign is the component itself; &:hover is when it’s hovered.') },
      { k: null, text: L3("Keyingi darsda tugmalarni bosilganda ishlatamiz. Ko'rishguncha!", 'На следующем уроке заставим кнопки реагировать на нажатия. До встречи!', 'Next lesson we’ll make buttons react to clicks. See you!') }
    ],
    roles: {
      a: L3("import styled", 'import styled', 'import styled'),
      b: L3("styled.button`…`", 'styled.button`…`', 'styled.button`…`'),
      c: L3("&:hover", '&:hover', '&:hover')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
