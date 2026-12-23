// =============================================================================
// ===== ПРАКТИКА 6 · «Fayllar papkasi» · к теме 6 «Import и export» =====
// ЗАМЫСЕЛ (21.12.2026). Коди перенёс HeroCard в components/HeroCard.jsx и забыл import — белая страница «HeroCard is not
// defined». Ученик: имя файла в пути import (рамка; регистр — своя причина) → export def\u0061ult в файле компонента (рамка) →
// почини импорт именованного Header и путь к Footer → свой файл Footer.jsx: функция и export def\u0061ult (App его уже ждёт).
// =============================================================================
const META = {
  lessonId: 'react-05p-import-export',
  module: 'react-m1',
  lessonTitle: { uz: "6-amaliyot. Fayllar papkasi", ru: 'Практика 6. Папка с файлами', en: 'Practice 6. The folder of files' }
};
const P6 = { foot: L3("Kodi Run, 2026", 'Kodi Run, 2026', 'Kodi Run, 2026') };
const HC6 = ['function HeroCard() {', '  return <h2>Kodi</h2>;', '}', '', RP_ED + 'HeroCard;'];
const HD6 = ['export function Header() {', '  return <header>Kodi Run</header>;', '}'];
const FT6 = (pk) => ['function Footer() {', '  return <footer>' + pk(P6.foot) + '</footer>;', '}', '', RP_ED + 'Footer;'];
const APP6 = (imps, body) => rpApp({ imports: imps, body }).join('\n');

const PR = {
  file: 'App.jsx',
  next: L3("Props: asoslari", 'Props: основы', 'Props: the basics'),
  tabs: [
    { ico: 'doc', c: '#7C5CFA', name: L3("Import", 'Import', 'Import') },
    { ico: 'box', c: '#F59E0B', name: L3("Export", 'Export', 'Export') },
    { ico: 'key', c: '#0FA38E', name: L3("Tuzatish", 'Починка', 'Fix') },
    { ico: 'heart', c: '#FA4F28', name: L3("Footer fayli", 'Файл Footer', 'Footer file') }
  ],
  hook: { code: () => rpApp({ body: ['<HeroCard />'] }), files: { 'components/HeroCard.jsx': HC6 }, show: ['components/HeroCard.jsx'] },
  own: (pk) => ({ file: 'components/Footer.jsx', pre: [], post: [], files: { 'App.jsx': APP6([rpImp('Footer', './components/Footer')], ['<h1>Kodi Run</h1>', '<Footer />']).split('\n') } }),
  ownDefault: (pk) => FT6(pk).join('\n'),
  tasks: [
    // З1 · имя файла в пути import.
    (pk) => {
      const code = (v) => APP6([rpImp('HeroCard', './components/' + v)], ['<HeroCard />']);
      return rpTask(1, {
        kind: 'slot-import-path', code0: code(''), answer: code('HeroCard'), ph: L3("fayl nomi", 'имя файла', 'file name'),
        files: { 'components/HeroCard.jsx': HC6 }, show: ['components/HeroCard.jsx'],
        goal: (R) => (R.clean && R.comps('HeroCard') === 1 && /\/components\/HeroCard(\.jsx)?"/.test(R.code) ? null : false),
        why: (R) => (R.ok && R.comps('HeroCard') === 1 ? C.t1.caseP : null),
        probe: [['herocard', 'caseP'], ['HeroCrad', 'FB.noFile'], ['HeroCard.jsx', null]],
        sample: [rpImp('HeroCard', './components/HeroCard')],
        drill: (() => {
          const dc = (v) => APP6([rpImp('Footer', './components/' + v)], ['<h1>Kodi Run</h1>', '<Footer />']);
          return { code0: dc(''), answer: dc('Footer'), files: { 'components/Footer.jsx': FT6(pk) }, show: ['components/Footer.jsx'],
            goal: (R) => (R.clean && R.comps('Footer') === 1 && /\/components\/Footer(\.jsx)?"/.test(R.code) ? null : C.t1.drillNo) };
        })()
      });
    },
    // З2 · export def\u0061ult в файле компонента.
    () => {
      const code = (v) => HC6.slice(0, 4).concat([v + ' HeroCard;']).join('\n');
      const app = APP6([rpImp('HeroCard', './components/HeroCard')], ['<HeroCard />']).split('\n');
      return rpTask(2, {
        kind: 'slot-export-default', file: 'components/HeroCard.jsx', code0: code(''), answer: code('export def' + 'ault'), ph: L3("ikki so'z", 'два слова', 'two words'),
        files: { 'App.jsx': app }, show: ['App.jsx'],
        goal: (R) => (R.clean && R.comps('HeroCard') === 1 ? null : false),
        why: (R) => (/export\s+HeroCard/.test(R.code) ? C.t2.one : null),
        probe: [['export', 'one'], ['Export default', 'FB.noExport']],
        sample: [RP_ED + 'HeroCard;'],
        drill: (() => {
          const dc = (v) => ['function Footer() {', '  return <footer>Kodi Run, 2026</footer>;', '}', '', v + ' Footer;'].join('\n');
          return { file: 'components/Footer.jsx', code0: dc(''), answer: dc('export def' + 'ault'),
            files: { 'App.jsx': APP6([rpImp('Footer', './components/Footer')], ['<Footer />']).split('\n') }, show: ['App.jsx'],
            goal: (R) => (R.clean && R.comps('Footer') === 1 ? null : C.t2.drillNo) };
        })()
      });
    },
    // З3 · почини: путь к Footer и импорт именованного Header.
    (pk) => {
      const files = { 'components/Header.jsx': HD6, 'components/Footer.jsx': FT6(pk) };
      const b = (h, f) => APP6([h, f], ['<Header />', '<Footer />']);
      const hBad = rpImp('Header', './components/Header'), hOk = rpImp('{ Header }', './components/Header');
      const fBad = rpImp('Footer', './component/Footer'), fOk = rpImp('Footer', './components/Footer');
      return rpTask(3, {
        kind: 'fix-imports', show0: true, code0: b(hBad, fBad), answer: b(hOk, fOk), files, show: ['components/Header.jsx', 'components/Footer.jsx'],
        goal: (R) => (R.clean && R.comps('Header') === 1 && R.comps('Footer') === 1 ? null : false),
        why: (R) => (R.kind === 'white' && /does not provide an export named 'default'/.test(R.errs.join(' ')) ? C.t3.named : null),
        probe: [[b(hBad, fOk), 'named'], [b(hOk, fBad), 'FB.noFile']],
        sample: [hOk, fOk],
        drill: (() => {
          const d = (x) => APP6([x], ['<Header />']);
          return { show0: true, code0: d(rpImp('Header', './Header')), answer: d(rpImp('{ Header }', './components/Header')), files: { 'components/Header.jsx': HD6 }, show: ['components/Header.jsx'],
            goal: (R) => (R.clean && R.comps('Header') === 1 ? null : C.t3.drillNo) };
        })()
      });
    },
    // З4 · свой файл Footer.jsx: функция и export def\u0061ult.
    (pk, store) => {
      const own = PR.own(pk);
      return rpTask(4, {
        kind: 'own-file', big: true, file: own.file, files: own.files, show: ['App.jsx'], code0: '', answer: PR.ownDefault(pk),
        list: [
          { t: L3("Footer funksiyasi", 'функция Footer', 'a Footer function'), ok: (R) => /function\s+Footer\s*\(/.test(R.code) },
          { t: L3("export def\u0061ult bor", 'есть export def\u0061ult', 'there is export def\u0061ult'), ok: (R) => R.ok },
          { t: L3("sahifada footer tegi", 'на странице тег footer', 'a footer tag on the page'), ok: (R) => R.ok && R.n('footer') >= 1 },
          { t: L3("konsol toza", 'консоль чистая', 'the console is clean'), ok: (R) => R.clean }
        ],
        goal: (R) => {
          if (!/function\s+Footer\s*\(/.test(R.code)) return C.t4.fn;
          if (!R.ok) return false;
          if (!R.n('footer')) return C.t4.tag;
          return R.clean ? null : false;
        },
        why: (R) => (R.kind === 'white' && /export named 'default'/.test(R.errs.join(' ')) ? C.t4.exp : null),
        probe: [['function Footer() {\n  return <footer>Hi</footer>;\n}', 'exp'], ['function Futer() {\n  return <footer>Hi</footer>;\n}\n\n' + RP_ED + 'Futer;', 'fn'], ['function Footer() {\n  return <p>Hi</p>;\n}\n\n' + RP_ED + 'Footer;', 'tag']],
        sample: ['function Footer() {', '  return <footer>…</footer>;', '}', '', RP_ED + 'Footer;'],
        onSolved: (st) => store.set('myCode', st.code.replace(/\s+$/, ''))
      });
    }
  ]
};

const C = {
  s1: {
    eyebrow: L3("Import va export", 'Import и export', 'Import and export'),
    say: L3("Salom! App.jsx juda uzun bo'lib ketdi, shuning uchun HeroCard'ni components papkasidagi alohida faylga ko'chirdim. Ishga tushiring, React faylni o'zi topadi!",
      'Привет! App.jsx стал слишком длинным, поэтому я перенёс HeroCard в отдельный файл в папке components. Запусти, React сам найдёт файл!',
      'Hi! App.jsx got too long, so I moved HeroCard into its own file in the components folder. Run it, React will find the file by itself!'),
    broke: L3("Voy, oppoq sahifa: HeroCard topilmadi!", 'Ой, белая страница: HeroCard не найден!', 'Oops, a white page: HeroCard wasn’t found!'),
    done: L3("Tushundim: har bir fayl alohida xona. Komponent boshqa faylda ishlashi uchun u export def\u0061ult bilan chiqariladi, App esa uni import bilan olib keladi. Fayl yo'li nuqta va qiya chiziqdan boshlanadi. To'rtta topshiriq bor.",
      'Понял: каждый файл — отдельная комната. Чтобы компонент работал в другом файле, его выпускают через export def\u0061ult, а App забирает через import. Путь к файлу начинается с точки и косой черты. Впереди четыре задания.',
      'Got it: every file is a separate room. For a component to work in another file, it’s sent out with export def\u0061ult, and App brings it in with import. The file path starts with a dot and a slash. Four tasks ahead.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Fayllarni import va export bilan bog'laymiz", 'Связываем файлы через import и export', 'Let’s connect files with import and export')
  },
  t1: {
    eyebrow: L3("Import", 'Import', 'Import'),
    say: L3("Ketdik! App tepasida import qatori bor, lekin fayl nomi yetishmayapti. Ramkaga components papkasidagi fayl nomini yozing.",
      'Поехали! Вверху App есть строка import, но в пути не хватает имени файла. Впиши в рамку имя файла из папки components.',
      'Off we go! There’s an import line at the top of App, but the path is missing the file name. Type the name of the file from the components folder.'),
    ask: L3("Yo'lga fayl nomini yozing", 'Впиши в путь имя файла', 'Type the file name into the path'),
    ok: L3("Gap yo'q! HeroCard o'z faylidan keldi!", 'Огонь! HeroCard пришёл из своего файла!', 'Brilliant! HeroCard came from its own file!'),
    hints: [
      L3("Yuqoridagi tabda fayl nomi yozilgan.", 'Имя файла написано на вкладке выше.', 'The file name is on the tab above.'),
      L3("HeroCard: katta H va katta C, oxiridagi jsx'ni yozmasa ham bo'ladi.", 'HeroCard: большие H и C, окончание .jsx можно не писать.', 'HeroCard: capital H and C; you can leave off the .jsx ending.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    caseP: L3("Kompyuterda ishladi, lekin harflar boshqacha. Internetdagi serverda bunday yo'l ishlamaydi: nomni harfma-harf, katta harflari bilan yozing.", 'На компьютере сработало, но буквы не те. На сервере в интернете такой путь не сработает: пиши имя буква в букву, с большими буквами.', 'It worked on this computer, but the letters differ. On a server online this path won’t work: write the name letter by letter, with the capitals.'),
    drill: L3("Footer komponentini o'z faylidan olib keling", 'подключи компонент Footer из его файла', 'bring in the Footer component from its file'),
    drillNo: L3("Hali emas: fayl nomi Footer.", 'Пока нет: имя файла Footer.', 'Not yet: the file name is Footer.')
  },
  t2: {
    eyebrow: L3("Export", 'Export', 'Export'),
    say: L3("Import tayyor! Endi HeroCard.jsx faylining o'zini ochdik. Oxirgi qatorda komponentni chiqaradigan ikki so'z yetishmayapti. Ramkaga yozing.",
      'Import готов! Теперь открыли сам файл HeroCard.jsx. В последней строке не хватает двух слов, которые выпускают компонент. Впиши их в рамку.',
      'The import is ready! Now we opened HeroCard.jsx itself. The last line is missing the two words that send the component out. Type them in the box.'),
    ask: L3("Komponentni fayldan chiqaring", 'Выпусти компонент из файла', 'Send the component out of the file'),
    ok: L3("Zo'r! Fayl komponentni chiqardi, App uni oldi!", 'Отлично! Файл выпустил компонент, и App его получил!', 'Great! The file sent the component out, and App got it!'),
    hints: [
      L3("App import qiladi, bu fayl esa nima qiladi?", 'App делает import, а что делает этот файл?', 'App does import; what does this file do?'),
      L3("export def\u0061ult: chiqarish va asosiy.", 'export def\u0061ult: выпустить, и это главное.', 'export def\u0061ult: send out, and it’s the main one.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    one: L3("Bitta export yetmaydi: import qavssiz olgani uchun bu yerda export def\u0061ult kerak.", 'Одного export мало: раз import берёт без скобок, здесь нужен export def\u0061ult.', 'export alone isn’t enough: since import takes it without braces, you need export def\u0061ult here.'),
    drill: L3("Footer faylidan ham komponentni chiqaring", 'выпусти компонент и из файла Footer', 'send the component out of the Footer file too'),
    drillNo: L3("Hali emas: oxirgi qatorda export def\u0061ult.", 'Пока нет: в последней строке export def\u0061ult.', 'Not yet: export def\u0061ult on the last line.')
  },
  t3: {
    eyebrow: L3("Tuzatish", 'Починка', 'Fix'),
    say: L3("Fayllar bog'landi! Bu yerda esa ikkita import qatorida adashibman. Tepada Header.jsx va Footer.jsx turibdi: ularga qarab tuzating.",
      'Файлы связаны! А здесь я ошибся в двух строках import. Вверху лежат Header.jsx и Footer.jsx: посмотри на них и почини.',
      'The files are connected! But here I made mistakes in two import lines. Header.jsx and Footer.jsx are at the top: look at them and fix it.'),
    ask: L3("Ikkala import qatorini tuzating", 'Почини обе строки import', 'Fix both import lines'),
    ok: L3("Qoyil! Shapka ham, pastki qism ham keldi!", 'Здорово! И шапка, и подвал пришли!', 'Nice! Both the header and the footer arrived!'),
    hints: [
      L3("Vite oynasi papka nomini aytyapti. Header.jsx ichida esa export def\u0061ult emas, oddiy export.", 'Окно Vite говорит про имя папки. А в Header.jsx стоит не export def\u0061ult, а просто export.', 'The Vite window talks about the folder name. And Header.jsx uses a plain export, not export def\u0061ult.'),
      L3("Papka nomi components. Oddiy export qilingan nom import'da jingalak qavsda olinadi.", 'Папка называется components. Имя из обычного export берут в import в фигурных скобках.', 'The folder is called components. A name from a plain export is imported in curly braces.'),
      L3("Namunada ikkala qator.", 'В образце обе строки.', 'The example shows both lines.')
    ],
    named: L3("Oppoq sahifa: Header.jsx export def\u0061ult qilmagan, u Header'ni nomi bilan chiqargan. Import'da nomni jingalak qavsga oling.", 'Белая страница: Header.jsx не делает export def\u0061ult, он выпускает Header по имени. Возьми имя в import в фигурные скобки.', 'A white page: Header.jsx has no export def\u0061ult; it sends Header out by name. Put the name in curly braces in the import.'),
    drill: L3("bu yerda yo'l ham, qavslar ham kerak", 'здесь нужны и путь, и скобки', 'here you need both the path and the braces'),
    drillNo: L3("Hali emas: papka components, nom jingalak qavsda.", 'Пока нет: папка components, имя в фигурных скобках.', 'Not yet: the folder is components, the name in curly braces.')
  },
  t4: {
    eyebrow: L3("Footer fayli", 'Файл Footer', 'Footer file'),
    say: L3("Eng qizig'i qoldi! App Footer'ni allaqachon kutyapti, Footer.jsx fayli esa bo'sh. Uni yozing: footer qaytaradigan funksiya va oxirida export def\u0061ult.",
      'Осталось самое интересное! App уже ждёт Footer, а файл Footer.jsx пустой. Напиши его: функция, которая возвращает footer, и в конце export def\u0061ult.',
      'The best part is left! App is already waiting for Footer, but Footer.jsx is empty. Write it: a function that returns a footer, and export def\u0061ult at the end.'),
    ask: L3("Footer.jsx faylini yozing", 'Напиши файл Footer.jsx', 'Write the Footer.jsx file'),
    ok: L3("Ofarin! Footer o'z faylidan sahifaga keldi!", 'Браво! Footer пришёл на страницу из своего файла!', 'Bravo! Footer came to the page from its own file!'),
    hints: [
      L3("Ikki qism: Footer funksiyasi va oxirgi qatorda export def\u0061ult.", 'Две части: функция Footer и export def\u0061ult в последней строке.', 'Two parts: the Footer function and export def\u0061ult on the last line.'),
      L3("function Footer, ichida return va footer tegi, keyin export def\u0061ult Footer.", 'function Footer, внутри return и тег footer, потом export def\u0061ult Footer.', 'function Footer with return and a footer tag inside, then export def\u0061ult Footer.'),
      L3("Namunani to'ldiring.", 'Дополни образец.', 'Fill in the example.')
    ],
    fn: L3("Footer nomli funksiya yo'q. App aynan Footer'ni kutyapti.", 'Нет функции Footer. App ждёт именно Footer.', 'There’s no function called Footer. App is waiting for exactly Footer.'),
    exp: L3("Oppoq sahifa: fayl komponentni chiqarmagan. Oxiriga export def\u0061ult Footer qatorini qo'shing.", 'Белая страница: файл не выпустил компонент. Добавь в конце строку export def\u0061ult Footer.', 'A white page: the file didn’t send the component out. Add the line export def\u0061ult Footer at the end.'),
    tag: L3("Komponent keldi, lekin footer tegi yo'q: funksiya footer qaytarsin.", 'Компонент пришёл, но тега footer нет: пусть функция возвращает footer.', 'The component arrived, but there’s no footer tag: let the function return a footer.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Loyihangiz fayllarga ajraldi!", 'Твой проект разложен по файлам!', 'Your project is split into files!') },
      { k: 'a', text: L3("Komponent export def\u0061ult bilan chiqariladi.", 'Компонент выпускают через export def\u0061ult.', 'A component is sent out with export def\u0061ult.') },
      { k: 'b', text: L3("import uni nuqta va qiya chiziqdan boshlanadigan yo'l bilan oladi.", 'import берёт его по пути с точкой и косой чертой.', 'import takes it by a path that starts with a dot and a slash.') },
      { k: 'c', text: L3("Oddiy export qilingan nom jingalak qavsda olinadi.", 'Имя из обычного export берут в фигурных скобках.', 'A name from a plain export is taken in curly braces.') },
      { k: null, text: L3("Keyingi darsda komponentga props orqali ma'lumot beramiz. Ko'rishguncha!", 'На следующем уроке будем передавать компоненту данные через props. До встречи!', 'Next lesson we’ll pass data to a component through props. See you!') }
    ],
    roles: {
      a: L3("export def\u0061ult", 'export def\u0061ult', 'export def\u0061ult'),
      b: L3("./components/Footer", './components/Footer', './components/Footer'),
      c: L3("{ Header }", '{ Header }', '{ Header }')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
