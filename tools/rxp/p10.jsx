// =============================================================================
// ===== ПРАКТИКА 10 · «Do'kon bezagi» · к теме 10 «CSS в React» =====
// ЗАМЫСЕЛ (21.12.2026). Коди красит кнопку лавки, как в HTML: style="background: gold" — белая страница. Ученик: строка
// import CSS-файла (рамка; ./ и регистр — свои причины) → имя свойства в объекте style (рамка; background-color — своя
// причина) → почини: нет import и class вместо className → своя полоска силы: className и ширина из power (скрытый
// прогон — другая сила).
// =============================================================================
const META = {
  lessonId: 'react-09p-css-v-react',
  module: 'react-m2',
  lessonTitle: { uz: "10-amaliyot. Do'kon bezagi", ru: 'Практика 10. Наряд лавки', en: 'Practice 10. Dressing up the shop' }
};
const P10 = {
  buy: L3("Sotib olish", 'Купить', 'Buy'),
  shop: L3("Do'kon", 'Лавка', 'Shop'),
  power: L3("Kuch", 'Сила', 'Power')
};
const CSS10 = ['.shop-btn {', '  background: gold;', '  padding: 8px 16px;', '  border-radius: 8px;', '}', '', '.title {', '  color: orange;', '}', '', '.bar {', '  height: 16px;', '  background: green;', '  border-radius: 8px;', '}'];
const F10 = { 'App.css': CSS10 };
const A10 = (imps, tags, decl) => rpApp({ imports: imps, decl, body: tags }).join('\n');
const IC10 = 'import "./App.css";';
const cls10 = (R, c) => R.ok && new RegExp('class="[^"]*\\b' + c + '\\b').test(R.html);

const PR = {
  file: 'App.jsx',
  next: L3("Styled Components", 'Styled Components', 'Styled Components'),
  tabs: [
    { ico: 'doc', c: '#7C5CFA', name: L3("CSS fayl", 'CSS-файл', 'CSS file') },
    { ico: 'star', c: '#F59E0B', name: L3("style", 'style', 'style') },
    { ico: 'key', c: '#0FA38E', name: L3("Tuzatish", 'Починка', 'Fix') },
    { ico: 'heart', c: '#FA4F28', name: L3("Kuch chizig'i", 'Полоска силы', 'Power bar') }
  ],
  hook: { code: (pk) => rpApp({ body: ['<h1>' + pk(P10.shop) + '</h1>', '<button style="background: gold">' + pk(P10.buy) + '</button>'] }) },
  own: () => ({ files: F10, show: ['App.css'], pre: [IC10, '', 'function App() {', '  const power = 60;', '  return (', '    <div>', '      <h2>Kodi</h2>'], post: ['    </div>', '  );', '}', '', RP_ED + 'App;'] }),
  ownDefault: () => '      <div className="bar" style={{ width: power + "%" }}></div>',
  tasks: [
    // З1 · строка import CSS-файла.
    (pk) => {
      const code = (v) => A10(['import "' + v + '";'], ['<h1>' + pk(P10.shop) + '</h1>', '<button className="shop-btn">' + pk(P10.buy) + '</button>']);
      return rpTask(1, {
        kind: 'slot-import-css', files: F10, show: ['App.css'], code0: code(''), answer: code('./App.css'), ph: L3("fayl yo'li", 'путь к файлу', 'file path'),
        goal: (R) => (R.clean && /\.shop-btn/.test(R.css) && /"\.\/App\.css"/.test(R.code) ? null : false),
        why: (R) => {
          if (R.ok && /\.shop-btn/.test(R.css)) return C.t1.caseP;
          if (R.ok && /^import "\.\/\w+";/.test(R.code)) return C.t1.ext;
          if (R.kind === 'ov' && !/"\.{1,2}\//.test(R.code.split('\n')[0])) return C.t1.dot;
          return null;
        },
        probe: [['App.css', 'dot'], ['./app.css', 'caseP'], ['./Shop.css', 'FB.noFile'], ['./App', 'ext']],
        sample: [IC10],
        drill: (() => {
          const dc = (v) => A10([IC10], ['<h1 className="' + v + '">' + pk(P10.shop) + '</h1>']);
          return { code0: dc(''), answer: dc('title'), goal: (R) => (R.clean && cls10(R, 'title') ? null : C.t1.drillNo) };
        })()
      });
    },
    // З2 · имя свойства в объекте style.
    (pk) => {
      const code = (v) => A10([], ['<button style={{ ' + v + ': "gold" }}>' + pk(P10.buy) + '</button>']);
      return rpTask(2, {
        kind: 'slot-style-key', code0: code(''), answer: code('backgroundColor'), ph: L3("xususiyat", 'свойство', 'property'),
        goal: (R) => (R.clean && /background(-color)?: gold/.test(R.html) ? null : false),
        why: (R) => (R.ok && !/gold/.test(R.html) && !R.warns.length ? C.t2.camel : null),
        probe: [['background-color', 'FB.overlay'], ['"background-color"', 'FB.styleDash'], ['backgroundcolor', 'camel'], ['background', null]],
        sample: ['<button style={{ backgroundColor: "gold" }}>…</button>'],
        drill: (() => {
          const dc = (v) => A10([], ['<p style={{ fontSize: ' + v + ' }}>' + pk(P10.shop) + '</p>']);
          return { code0: dc(''), answer: dc('24'), goal: (R) => (R.clean && /font-size: 24px/.test(R.html) ? null : C.t2.drillNo) };
        })()
      });
    },
    // З3 · почини: нет import и class вместо className.
    (pk) => {
      const b = (imps, attr) => A10(imps, ['<h1>' + pk(P10.shop) + '</h1>', '<button ' + attr + '="shop-btn">' + pk(P10.buy) + '</button>']);
      return rpTask(3, {
        kind: 'fix-css', show0: true, files: F10, show: ['App.css'], code0: b([], 'class'), answer: b([IC10], 'className'),
        goal: (R) => (R.clean && /\.shop-btn/.test(R.css) && cls10(R, 'shop-btn') ? null : false),
        why: (R) => (R.clean && cls10(R, 'shop-btn') && !/\.shop-btn/.test(R.css) ? C.t3.noImport : null),
        probe: [[b([IC10], 'class'), 'FB.className'], [b([], 'className'), 'noImport']],
        sample: [IC10, '…', '<button className="shop-btn">…</button>'],
        drill: (() => {
          const d = (x) => A10([], ['<p style={{ ' + x + ': 20 }}>' + pk(P10.shop) + '</p>']);
          return { show0: true, code0: d('font-size'), answer: d('fontSize'), goal: (R) => (R.clean && /font-size: 20px/.test(R.html) ? null : C.t3.drillNo) };
        })()
      });
    },
    // З4 · своя полоска силы: className и ширина из power.
    (pk, store) => {
      const own = PR.own(pk);
      const bar = (R) => { const m = /<div class="[^"]*\bbar\b[^"]*" style="[^"]*width: ([\d.]+)%/.exec(R.ok ? R.html : ''); return m ? +m[1] : null; };
      const other = [['const power = 60;', 'const power = 25;']];
      return rpTask(4, {
        kind: 'own-power-bar', big: true, files: own.files, show: own.show, pre: own.pre, post: own.post, code0: '', answer: PR.ownDefault(pk),
        list: [
          { t: L3("className bar", 'className bar', 'className bar'), ok: (R) => cls10(R, 'bar') },
          { t: L3("eni foizda", 'ширина в процентах', 'the width is in percent'), ok: (R) => bar(R) != null },
          { t: L3("eni power'dan", 'ширина из power', 'the width comes from power'), ok: (R) => bar(R) === 60 && bar(R.with(other)) === 25 },
          { t: L3("konsol toza", 'консоль чистая', 'the console is clean'), ok: (R) => R.clean }
        ],
        goal: (R) => {
          if (!R.ok) return false;
          if (!cls10(R, 'bar')) return C.t4.cls;
          const w = bar(R);
          if (w == null) return /width: \d+px/.test(R.html) ? C.t4.px : C.t4.width;
          if (bar(R.with(other)) !== 25) return C.t4.byHand;
          return R.clean ? null : false;
        },
        probe: [['      <div className="bar"></div>', 'width'], ['      <div className="bar" style={{ width: power }}></div>', 'px'], ['      <div className="bar" style={{ width: "60%" }}></div>', 'byHand'], ['      <div style={{ width: power + "%" }}></div>', 'cls']],
        sample: ['      <div className="bar" style={{ width: power + "%" }}></div>'],
        onSolved: (st) => store.set('myCode', st.code.replace(/\s+$/, ''))
      });
    }
  ]
};

const C = {
  s1: {
    eyebrow: L3("CSS", 'CSS', 'CSS'),
    say: L3("Salom! Do'kon tugmasini oltin rangga bo'yayapman. HTML'dagidek style atributiga yozdim. Ishga tushiring-chi!",
      'Привет! Крашу кнопку лавки в золотой. Написал в атрибут style, как в HTML. Запусти!',
      'Hi! I’m painting the shop button gold. I wrote it in the style attribute, just like in HTML. Run it!'),
    broke: L3("Voy, oppoq sahifa va qizil yozuv!", 'Ой, белая страница и красная строка!', 'Oops, a white page and a red line!'),
    done: L3("Tushundim: React'da style matn emas, ikki qavsli obyekt. Odatda esa ko'rinish CSS faylga yoziladi, import qilinadi va className bilan ulanadi. To'rtta topshiriqda bezaymiz.",
      'Понял: в React style — не текст, а объект в двойных скобках. А обычно вид пишут в CSS-файле, подключают через import и связывают через className. Украсим всё в четырёх заданиях.',
      'Got it: in React, style isn’t text but an object in double braces. Usually, though, the look goes in a CSS file, brought in with import and linked with className. Let’s decorate in four tasks.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("CSS fayl va style obyekti", 'CSS-файл и объект style', 'A CSS file and a style object')
  },
  t1: {
    eyebrow: L3("CSS fayl", 'CSS-файл', 'CSS file'),
    say: L3("Ishga kirishdik! Tepada App.css fayli: unda shop-btn klassi tayyor, tugmada className ham bor. Faqat fayl ulanmagan. import qatoriga fayl yo'lini yozing.",
      'За дело! Вверху файл App.css: в нём готов класс shop-btn, и у кнопки есть className. Только файл не подключён. Впиши путь к файлу в строку import.',
      'Let’s get to work! At the top is App.css: the shop-btn class is ready, and the button has a className. The file just isn’t connected. Type the file path in the import line.'),
    ask: L3("CSS faylni ulang", 'Подключи CSS-файл', 'Connect the CSS file'),
    ok: L3("A'lo! Tugma oltin rangda!", 'Супер! Кнопка золотая!', 'Super! The button is gold!'),
    hints: [
      L3("Fayl App.jsx bilan bir papkada. Yo'l qanday boshlanadi?", 'Файл лежит в одной папке с App.jsx. С чего начинается путь?', 'The file sits in the same folder as App.jsx. How does the path start?'),
      L3("Nuqta, qiya chiziq va fayl nomi: App.css.", 'Точка, косая черта и имя файла: App.css.', 'A dot, a slash and the file name: App.css.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    dot: L3("Vite bu yo'lni paket deb o'yladi. O'z faylimiz nuqta va qiya chiziqdan boshlanadi.", 'Vite принял этот путь за пакет. Свой файл начинается с точки и косой черты.', 'Vite took this path for a package. Your own file starts with a dot and a slash.'),
    caseP: L3("Kompyuterda ishladi, lekin harflar boshqacha. Serverda bu yo'l ishlamaydi: nomni harfma-harf yozing.", 'На компьютере сработало, но буквы не те. На сервере такой путь не сработает: пиши имя буква в букву.', 'It worked on this computer, but the letters differ. On a server this path won’t work: write the name letter by letter.'),
    ext: L3("Bu yo'l App.jsx'ning o'zini topdi. CSS faylda oxiri nuqta css bilan yoziladi.", 'Этот путь нашёл сам App.jsx. У CSS-файла в конце пишут точку и css.', 'This path found App.jsx itself. A CSS file ends with a dot and css.'),
    drill: L3("sarlavhaga title klassini bering", 'дай заголовку класс title', 'give the heading the title class'),
    drillNo: L3("Hali emas: className ichida title.", 'Пока нет: в className — title.', 'Not yet: title inside className.')
  },
  t2: {
    eyebrow: L3("style", 'style', 'style'),
    say: L3("Fayl ulandi! Endi style obyekti bilan ishlaymiz. Tugmaning fon rangini yozadigan xususiyat nomini ramkaga yozing.",
      'Файл подключён! Теперь поработаем с объектом style. Впиши в рамку имя свойства, которое задаёт цвет фона кнопки.',
      'The file is connected! Now let’s work with the style object. Type the name of the property that sets the button’s background colour.'),
    ask: L3("Fon rangi xususiyatini yozing", 'Впиши свойство цвета фона', 'Type the background colour property'),
    ok: L3("Mana shunday! style obyekti ishladi!", 'Именно так! Объект style сработал!', 'Just like that! The style object worked!'),
    hints: [
      L3("CSS'da bu background-color. React obyektida chiziqcha bo'lmaydi.", 'В CSS это background-color. В объекте React дефиса не бывает.', 'In CSS it’s background-color. A React object has no hyphen.'),
      L3("Chiziqcha o'rniga keyingi harf katta: backgroundColor.", 'Вместо дефиса следующая буква большая: backgroundColor.', 'Instead of the hyphen, the next letter is capital: backgroundColor.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    camel: L3("Tugma rangsiz: bunday xususiyat yo'q. Chiziqcha o'rniga keyingi so'z katta harfdan: backgroundColor.", 'Кнопка без цвета: такого свойства нет. Вместо дефиса следующее слово с большой буквы: backgroundColor.', 'The button has no colour: there’s no such property. Instead of the hyphen, the next word starts with a capital: backgroundColor.'),
    drill: L3("matn kattaligini 24 qiling", 'сделай размер текста 24', 'make the text size 24'),
    drillNo: L3("Hali emas: fontSize'ga son 24, qo'shtirnoqsiz.", 'Пока нет: fontSize — число 24 без кавычек.', 'Not yet: fontSize gets the number 24, no quotes.')
  },
  t3: {
    eyebrow: L3("Tuzatish", 'Починка', 'Fix'),
    say: L3("style ishladi! Bu sahifada esa tugma bezaksiz, konsolda ogohlantirish bor. Ikki joyda adashibman. Tuzating: tugma shop-btn bilan oltin bo'lsin.",
      'style работает! А на этой странице кнопка без наряда, и в консоли предупреждение. Я ошибся в двух местах. Почини: пусть кнопка станет золотой через shop-btn.',
      'style works! But on this page the button has no look, and there’s a console warning. I made two mistakes. Fix them so the button turns gold with shop-btn.'),
    ask: L3("Tugmani tuzating", 'Почини кнопку', 'Fix the button'),
    ok: L3("Ajoyib! Fayl ulandi, klass ishladi!", 'Класс! Файл подключён, класс работает!', 'Awesome! The file is connected and the class works!'),
    hints: [
      L3("Konsol atribut nomini aytyapti. CSS fayl esa umuman ulanmagan.", 'Консоль подсказывает имя атрибута. А CSS-файл вообще не подключён.', 'The console hints at the attribute name. And the CSS file isn’t connected at all.'),
      L3("class o'rniga className, tepaga import qatorini qo'shing.", 'Вместо class — className, а сверху добавь строку import.', 'className instead of class, and add the import line at the top.'),
      L3("Namunada ikkala joy.", 'В образце оба места.', 'The example shows both places.')
    ],
    noImport: L3("className to'g'ri, lekin tugma hali bezaksiz: CSS fayl ulanmagan. Tepaga import qatorini qo'shing.", 'className верный, но кнопка всё ещё без наряда: CSS-файл не подключён. Добавь сверху строку import.', 'className is right, but the button still has no look: the CSS file isn’t connected. Add the import line at the top.'),
    drill: L3("bu yerda xususiyat CSS'dagidek yozilgan", 'здесь свойство записано как в CSS', 'here the property is written like in CSS'),
    drillNo: L3("Hali emas: fontSize, chiziqchasiz.", 'Пока нет: fontSize, без дефиса.', 'Not yet: fontSize, without the hyphen.')
  },
  t4: {
    eyebrow: L3("Kuch chizig'i", 'Полоска силы', 'Power bar'),
    say: L3("Hammasi ishlayapti! Endi Kodining kuch chizig'ini yasang. Rangi va bo'yi App.css'dagi bar klassida tayyor. Eni esa power'dan, foizda bo'lsin. Keyin men kuchni o'zgartirib tekshiraman.",
      'Всё работает! Теперь сделай полоску силы Коди. Цвет и высота готовы в классе bar в App.css. А ширина — из power, в процентах. Потом я поменяю силу и проверю.',
      'Everything works! Now build Kodi’s power bar. The colour and height are ready in the bar class in App.css. The width comes from power, in percent. Then I’ll change the power and check.'),
    ask: L3("Kuch chizig'ini yasang", 'Сделай полоску силы', 'Build the power bar'),
    ok: L3("Ofarin! Chiziq kuchga qarab o'zgaradi!", 'Браво! Полоска меняется вместе с силой!', 'Bravo! The bar changes with the power!'),
    hints: [
      L3("Umumiy ko'rinish CSS faylda, ma'lumotdan keladigan qiymat esa style'da.", 'Общий вид — в CSS-файле, значение из данных — в style.', 'The general look goes in the CSS file; a value from data goes in style.'),
      L3("div'ga className bar va style'da width: power va foiz belgisi qo'shiladi.", 'div с className bar, а в style width: power плюс знак процента.', 'A div with className bar, and in style width: power plus the percent sign.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    cls: L3("Chiziq bezaksiz: div'ga bar klassini bering.", 'Полоска без наряда: дай div класс bar.', 'The bar has no look: give the div the bar class.'),
    width: L3("Klass bor, lekin eni yo'q: style'da width'ni power'dan bering.", 'Класс есть, а ширины нет: задай в style ширину из power.', 'The class is there, but no width: set width from power in style.'),
    px: L3("Eni piksellarda chiqdi: power'ga foiz belgisini qo'shing.", 'Ширина вышла в пикселях: добавь к power знак процента.', 'The width came out in pixels: add the percent sign to power.'),
    byHand: L3("Bu kuchda to'g'ri, lekin kuch o'zgarganda chiziq qolib ketdi: eni qo'lda yozilgan. power'dan oling.", 'При этой силе верно, но когда сила поменялась, полоска не изменилась: ширина вписана руками. Бери её из power.', 'Right for this power, but when the power changed the bar stayed: the width is typed by hand. Take it from power.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Do'koningiz bezandi!", 'Твоя лавка украшена!', 'Your shop is decorated!') },
      { k: 'a', text: L3("CSS fayl import bilan ulanadi.", 'CSS-файл подключают через import.', 'A CSS file is connected with import.') },
      { k: 'b', text: L3("Klass className bilan beriladi.", 'Класс задают через className.', 'A class is set with className.') },
      { k: 'c', text: L3("Ma'lumotdan keladigan qiymat style obyektida.", 'Значение из данных — в объекте style.', 'A value from data goes in the style object.') },
      { k: null, text: L3("Keyingi darsda Styled Components bilan tanishamiz. Ko'rishguncha!", 'На следующем уроке познакомимся со Styled Components. До встречи!', 'Next lesson we’ll meet Styled Components. See you!') }
    ],
    roles: {
      a: L3("import \"./App.css\"", 'import "./App.css"', 'import "./App.css"'),
      b: L3("className=\"bar\"", 'className="bar"', 'className="bar"'),
      c: L3("style={{ width }}", 'style={{ width }}', 'style={{ width }}')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
