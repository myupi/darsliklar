// @rxp-icons
// =============================================================================
// ===== ПРАКТИКА 9 · «Ikonkalar do'koni» · к теме 9 «React Icons и npm» =====
// ЗАМЫСЕЛ (21.12.2026). Коди вставил в кнопку лавки звезду из react-icons, а пакет не поставил — плашка Vite «Failed to
// resolve import». Ученик: npm install react-icons в терминале (рамка) → путь набора react-icons/fa в import (рамка) →
// почини <faStar /> и size="big" → своя полка оружия: две иконки набора gi с size (App пишет сам, с import).
// =============================================================================
const META = {
  lessonId: 'react-08p-react-icons-npm',
  module: 'react-m2',
  lessonTitle: { uz: "9-amaliyot. Ikonkalar do'koni", ru: 'Практика 9. Лавка иконок', en: 'Practice 9. The icon shop' }
};
const P9 = {
  buy: L3("Sotib olish", 'Купить', 'Buy'),
  coins: L3("Tangalar", 'Монеты', 'Coins'),
  shelf: L3("Qurollar", 'Оружие', 'Weapons')
};
const A9 = (imps, tags) => rpApp({ imports: imps, body: tags }).join('\n');
const I9 = (what, src) => rpImp('{ ' + what + ' }', src);
// Иконки на странице: [{ name, size }].
const rp9Icons = (R) => {
  const out = [];
  const re = /<svg data-icon="(\w*)"(?: size="([^"]*)")?/g;
  let m;
  while ((m = re.exec(R.ok ? R.html : ''))) out.push({ name: m[1], size: m[2] });
  return out;
};
const W_P9 = { cwd: ['Desktop', 'kodi-run'], proj: true, nm: true };

const PR = {
  file: 'App.jsx',
  pkgs: ['react-icons'],
  devFiles: { 'App.jsx': ['function App() {', '  return <h1>Kodi Run</h1>;', '}', '', RP_ED + 'App;'] },
  next: L3("React'da CSS", 'CSS в React', 'CSS in React'),
  tabs: [
    { ico: 'term', c: '#7C5CFA', name: L3("Paket", 'Пакет', 'Package') },
    { ico: 'star', c: '#F59E0B', name: L3("Import", 'Import', 'Import') },
    { ico: 'key', c: '#0FA38E', name: L3("Tuzatish", 'Починка', 'Fix') },
    { ico: 'heart', c: '#FA4F28', name: L3("Qurollar", 'Оружие', 'Weapons') }
  ],
  hook: { code: (pk) => rpApp({ imports: [I9('FaStar', 'react-icons/fa')], body: ['<button><FaStar /> ' + pk(P9.buy) + '</button>'] }), pkgs: [] },
  own: () => ({ pre: [], post: ['', RP_ED + 'App;'] }),
  ownDefault: (pk) => [I9('GiBroadsword, GiCheckedShield', 'react-icons/gi'), '', 'function App() {', '  return (', '    <div>', '      <h2>' + pk(P9.shelf) + '</h2>', '      <GiBroadsword size={40} />', '      <GiCheckedShield size={40} />', '    </div>', '  );', '}'].join('\n'),
  tasks: [
    // З1 · npm install react-icons в терминале.
    () => rpTask(1, {
      kind: 'slot-npm-install-pkg', mode: 'term', world: W_P9, code0: 'npm install ', answer: 'npm install react-icons', ph: L3("paket nomi", 'имя пакета', 'package name'),
      goal: (R) => (R.world.pkgs.indexOf('react-icons') >= 0 ? null : false),
      probe: [['react-icon', 'FB.termE404'], ['react icons', 'FB.termE404'], ['React-Icons', 'FB.termE404']],
      sample: ['npm install react-icons'],
      drill: { world: { cwd: ['Desktop', 'kodi-run'], proj: true, nm: true }, code0: '\nnpm run dev', answer: 'npm install react-icons\nnpm run dev',
        goal: (R) => (R.world.pkgs.indexOf('react-icons') >= 0 && R.world.dev ? null : C.t1.drillNo) }
    }),
    // З2 · путь набора в import.
    (pk) => {
      const code = (v) => A9([I9('FaStar', v)], ['<button><FaStar /> ' + pk(P9.buy) + '</button>']);
      return rpTask(2, {
        kind: 'slot-icon-import', code0: code(''), answer: code('react-icons/fa'), ph: L3("react-icons/...", 'react-icons/...', 'react-icons/...'),
        goal: (R) => (R.clean && rp9Icons(R).length === 1 ? null : false),
        why: (R) => (R.kind === 'white' && /does not provide an export named 'FaStar'/.test(R.errs.join(' ')) ? C.t2.set : null),
        probe: [['react-icons', 'set'], ['react-icons/gi', 'set'], ['react-icon/fa', 'FB.noPkg']],
        sample: [I9('FaStar', 'react-icons/fa')],
        drill: (() => {
          const dc = (v) => A9([I9(v, 'react-icons/fa')], ['<p><FaCoins /> ' + pk(P9.coins) + ': 100</p>']);
          return { code0: dc(''), answer: dc('FaCoins'), goal: (R) => (R.clean && rp9Icons(R).length === 1 ? null : C.t2.drillNo) };
        })()
      });
    },
    // З3 · почини: <faStar /> и size="big".
    (pk) => {
      const b = (tag) => A9([I9('FaStar', 'react-icons/fa')], ['<button>' + tag + ' ' + pk(P9.buy) + '</button>']);
      return rpTask(3, {
        kind: 'fix-icon', show0: true, code0: b('<faStar size="big" />'), answer: b('<FaStar size={40} />'),
        goal: (R) => {
          if (!R.clean) return false;
          const I = rp9Icons(R);
          return I.length === 1 && +I[0].size > 0 ? null : false;
        },
        why: (R) => (R.ok && rp9Icons(R).length === 1 && !+rp9Icons(R)[0].size && !R.warns.length ? C.t3.noSize : null),
        probe: [[b('<FaStar size="big" />'), 'FB.warn'], [b('<faStar size={40} />'), 'FB.lowerTag'], [b('<FaStar />'), 'noSize']],
        sample: ['<button><FaStar size={40} /> …</button>'],
        drill: (() => {
          const d = (x) => A9([x], ['<p><FaCoins /> ' + pk(P9.coins) + ': 100</p>']);
          return { show0: true, code0: d(rpImp('FaCoins', 'react-icons/fa')), answer: d(I9('FaCoins', 'react-icons/fa')), goal: (R) => (R.clean && rp9Icons(R).length === 1 ? null : C.t3.drillNo) };
        })()
      });
    },
    // З4 · своя полка: две иконки gi с size.
    (pk, store) => {
      const own = PR.own(pk);
      const gi = (R) => rp9Icons(R).filter((x) => /^Gi/.test(x.name));
      return rpTask(4, {
        kind: 'own-icons', big: true, pre: own.pre, post: own.post, code0: '', answer: PR.ownDefault(pk),
        list: [
          { t: L3("import react-icons/gi'dan", 'import из react-icons/gi', 'import from react-icons/gi'), ok: (R) => /["']react-icons\/gi["']/.test(R.code) },
          { t: L3("ikki xil Gi ikonka", 'две разные иконки Gi', 'two different Gi icons'), ok: (R) => new Set(gi(R).map((x) => x.name)).size >= 2 },
          { t: L3("har biriga size", 'у каждой size', 'each has a size'), ok: (R) => gi(R).length >= 2 && gi(R).every((x) => +x.size > 0) },
          { t: L3("konsol toza", 'консоль чистая', 'the console is clean'), ok: (R) => R.clean }
        ],
        goal: (R) => {
          if (!R.ok) return false;
          const I = gi(R);
          if (new Set(I.map((x) => x.name)).size < 2) return I.length ? C.t4.one : C.t4.none;
          if (!I.every((x) => +x.size > 0)) return C.t4.size;
          return R.clean ? null : false;
        },
        why: (R) => (R.kind === 'white' && /is not defined/.test(R.errs.join(' ')) && /Gi\w+ is not defined/.test(R.errs.join(' ')) ? C.t4.imp : null),
        probe: [[I9('GiBroadsword', 'react-icons/gi') + '\n\nfunction App() {\n  return <GiBroadsword size={40} />;\n}', 'one'],
          [I9('GiBroadsword', 'react-icons/gi') + '\n\nfunction App() {\n  return (\n    <div>\n      <GiBroadsword size={40} />\n      <GiCheckedShield size={40} />\n    </div>\n  );\n}', 'imp'],
          [I9('GiBroadsword, GiCheckedShield', 'react-icons/gi') + '\n\nfunction App() {\n  return (\n    <div>\n      <GiBroadsword />\n      <GiCheckedShield />\n    </div>\n  );\n}', 'size']],
        sample: [I9('GiBroadsword, GiCheckedShield', 'react-icons/gi'), '', 'function App() {', '  return (', '    <div>', '      <GiBroadsword size={40} />', '      <GiCheckedShield size={40} />', '    </div>', '  );', '}'],
        onSolved: (st) => store.set('myCode', st.code.replace(/\s+$/, ''))
      });
    }
  ]
};

const C = {
  s1: {
    eyebrow: L3("React Icons", 'React Icons', 'React Icons'),
    say: L3("Salom! Do'kon tugmasiga react-icons'dan yulduzcha qo'ydim: import qatori, keyin FaStar tegi. Ishga tushiring, yulduzcha chiqadi!",
      'Привет! Я поставил в кнопку лавки звёздочку из react-icons: строка import, потом тег FaStar. Запусти, появится звёздочка!',
      'Hi! I put a star from react-icons into the shop button: an import line, then the FaStar tag. Run it, the star will appear!'),
    broke: L3("Voy, Vite oynasi: react-icons topilmadi!", 'Ой, окно Vite: react-icons не найден!', 'Oops, a Vite window: react-icons wasn’t found!'),
    done: L3("Tushundim: import paketdan oladi, lekin paket hali loyihada yo'q. Oldin terminalda npm install bilan o'rnatish kerak. Keyin to'g'ri to'plamdan import qilamiz. To'rtta topshiriq bor.",
      'Понял: import берёт из пакета, а пакета в проекте ещё нет. Сначала его надо поставить в терминале через npm install. Потом импортируем из нужного набора. Впереди четыре задания.',
      'Got it: import takes from a package, but the package isn’t in the project yet. First install it in the terminal with npm install. Then import from the right set. Four tasks ahead.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Paketni o'rnatamiz va ikonka qo'yamiz", 'Ставим пакет и добавляем иконку', 'Let’s install the package and add an icon')
  },
  t1: {
    eyebrow: L3("Paket", 'Пакет', 'Package'),
    say: L3("Ketdik! Terminal loyiha papkasida turibdi. Ramkaga ikonkalar paketining nomini yozing.",
      'Поехали! Терминал стоит в папке проекта. Впиши в рамку имя пакета с иконками.',
      'Off we go! The terminal is in the project folder. Type the name of the icon package in the box.'),
    ask: L3("Ikonkalar paketini o'rnating", 'Поставь пакет с иконками', 'Install the icon package'),
    ok: L3("Zo'r! Paket o'rnatildi!", 'Отлично! Пакет поставлен!', 'Great! The package is installed!'),
    hints: [
      L3("Paket nomi import qatoridagi yo'lning boshida.", 'Имя пакета — в начале пути в строке import.', 'The package name is at the start of the path in the import line.'),
      L3("react-icons: chiziqcha bilan, hammasi kichik harf.", 'react-icons: через дефис, всё маленькими буквами.', 'react-icons: with a hyphen, all lowercase.'),
      L3("Namunada buyruq to'liq yozilgan.", 'В образце команда целиком.', 'The example shows the whole command.')
    ],
    drill: L3("paketni o'rnatib, keyin saytni oching", 'поставь пакет, потом открой сайт', 'install the package, then open the site'),
    drillNo: L3("Hali emas: birinchi qatorda npm install react-icons.", 'Пока нет: в первой строке npm install react-icons.', 'Not yet: npm install react-icons on the first line.')
  },
  t2: {
    eyebrow: L3("Import", 'Import', 'Import'),
    say: L3("Paket bor! Endi import qatorida yo'l to'liq emas. FaStar Font Awesome to'plamida: qisqasi fa. Yo'lni ramkaga yozing.",
      'Пакет есть! Теперь в строке import путь неполный. FaStar лежит в наборе Font Awesome, коротко fa. Впиши путь в рамку.',
      'The package is there! Now the import path is incomplete. FaStar lives in the Font Awesome set, fa for short. Type the path in the box.'),
    ask: L3("import yo'lini yozing", 'Впиши путь в import', 'Type the import path'),
    ok: L3("Qoyil! Yulduzcha tugmada!", 'Здорово! Звёздочка в кнопке!', 'Nice! The star is in the button!'),
    hints: [
      L3("Yo'l paket nomidan boshlanadi, keyin qiya chiziq va to'plam.", 'Путь начинается с имени пакета, потом косая черта и набор.', 'The path starts with the package name, then a slash and the set.'),
      L3("react-icons, qiya chiziq, fa.", 'react-icons, косая черта, fa.', 'react-icons, a slash, fa.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    set: L3("Oppoq sahifa: bu yo'lda FaStar yo'q. Nomning boshidagi Fa to'plamni aytadi: yo'l fa bilan tugasin.", 'Белая страница: по этому пути FaStar нет. Начало имени Fa подсказывает набор: путь заканчивается на fa.', 'A white page: FaStar isn’t at this path. The Fa at the start of the name tells the set: the path ends with fa.'),
    drill: L3("tangalar ikonkasini import qiling", 'импортируй иконку монет', 'import the coins icon'),
    drillNo: L3("Hali emas: jingalak qavsda FaCoins.", 'Пока нет: в фигурных скобках FaCoins.', 'Not yet: FaCoins in curly braces.')
  },
  t3: {
    eyebrow: L3("Tuzatish", 'Починка', 'Fix'),
    say: L3("Yulduzcha ishlayapti! Endi uni kattaroq qilmoqchi edim, ammo konsol qizarib ketdi. Ikki joyda adashibman. Tuzating: yulduzcha 40 kattalikda bo'lsin.",
      'Звёздочка работает! Я хотел сделать её крупнее, но консоль покраснела. Ошибся в двух местах. Почини: пусть звёздочка будет размера 40.',
      'The star works! I wanted to make it bigger, but the console went red. I made two mistakes. Fix them: make the star size 40.'),
    ask: L3("Yulduzchani tuzating: size 40", 'Почини звёздочку: size 40', 'Fix the star: size 40'),
    ok: L3("Gap yo'q! Katta yulduzcha!", 'Огонь! Большая звёздочка!', 'Brilliant! A big star!'),
    hints: [
      L3("Komponent nomi qanday harfdan boshlanadi? size'ga esa so'z emas, son kerak.", 'С какой буквы начинается имя компонента? А size нужно число, не слово.', 'What letter does a component name start with? And size needs a number, not a word.'),
      L3("FaStar katta F bilan, size jingalak qavsda 40.", 'FaStar с большой F, size в фигурных скобках 40.', 'FaStar with a capital F, size 40 in curly braces.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    noSize: L3("Konsol toza, lekin yulduzcha kattalashmadi: size'ni ham bering.", 'Консоль чистая, но звёздочка не выросла: дай ещё size.', 'The console is clean, but the star didn’t grow: give it a size too.'),
    drill: L3("bu yerda import qatorida qavslar yo'q", 'здесь в строке import нет скобок', 'here the import line has no braces'),
    drillNo: L3("Hali emas: FaCoins jingalak qavsda.", 'Пока нет: FaCoins в фигурных скобках.', 'Not yet: FaCoins in curly braces.')
  },
  t4: {
    eyebrow: L3("Qurollar", 'Оружие', 'Weapons'),
    say: L3("Eng qizig'i qoldi! Endi qurollar javonini yasang: gi to'plamidan ikkita har xil ikonka, masalan qilich va qalqon. Import qatorini ham, App'ni ham o'zingiz yozasiz, har ikonkaga size bering.",
      'Осталось самое интересное! Теперь сделай полку с оружием: две разные иконки из набора gi, например меч и щит. Строку import и App пишешь сам, у каждой иконки — size.',
      'The best part is left! Now build a weapons shelf: two different icons from the gi set, like a sword and a shield. You write the import line and App yourself; give each icon a size.'),
    ask: L3("Ikkita gi ikonkali javon yasang", 'Сделай полку с двумя иконками gi', 'Build a shelf with two gi icons'),
    ok: L3("Tabriklayman! Qurollar javoni tayyor!", 'Поздравляю! Полка с оружием готова!', 'Congratulations! The weapons shelf is ready!'),
    hints: [
      L3("Qilich GiBroadsword, qalqon GiCheckedShield. Ikkalasi bitta import qatorida.", 'Меч — GiBroadsword, щит — GiCheckedShield. Оба в одной строке import.', 'The sword is GiBroadsword, the shield GiCheckedShield. Both go in one import line.'),
      L3("import qavsida ikki nom vergul bilan, yo'l react-icons/gi. App ichida ikki teg, har birida size.", 'В скобках import два имени через запятую, путь react-icons/gi. В App два тега, у каждого size.', 'Two names in the import braces with a comma, path react-icons/gi. Two tags in App, each with size.'),
      L3("Namunani to'ldiring.", 'Дополни образец.', 'Fill in the example.')
    ],
    none: L3("Gi ikonkasi yo'q: import react-icons/gi'dan bo'lsin.", 'Нет иконок Gi: import должен быть из react-icons/gi.', 'No Gi icons: the import should come from react-icons/gi.'),
    one: L3("Bitta ikonka bor, yana bitta boshqasini qo'shing.", 'Есть одна иконка, добавь ещё одну, другую.', 'There’s one icon; add another, different one.'),
    size: L3("Ikonkalar bor, lekin har biriga size berilmagan.", 'Иконки есть, но не у каждой есть size.', 'The icons are there, but not every one has a size.'),
    imp: L3("Oppoq sahifa: ikonkalardan biri import qilinmagan. Ikkala nomni import qavsiga yozing.", 'Белая страница: одна из иконок не импортирована. Впиши оба имени в скобки import.', 'A white page: one of the icons isn’t imported. Put both names in the import braces.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Javoningiz ikonkalar bilan!", 'Твоя полка с иконками!', 'Your shelf has icons!') },
      { k: 'a', text: L3("Paket npm install bilan o'rnatiladi.", 'Пакет ставят через npm install.', 'A package is installed with npm install.') },
      { k: 'b', text: L3("Ikonka o'z to'plamidan jingalak qavsda import qilinadi.", 'Иконку импортируют из её набора в фигурных скобках.', 'An icon is imported from its set in curly braces.') },
      { k: 'c', text: L3("Kattaligi size, rangi color bilan beriladi.", 'Размер задают через size, цвет — через color.', 'The size is set with size, the colour with color.') },
      { k: null, text: L3("Keyingi darsda React'da CSS bilan tugmalarni bo'yaymiz. Ko'rishguncha!", 'На следующем уроке раскрасим кнопки с CSS в React. До встречи!', 'Next lesson we’ll colour buttons with CSS in React. See you!') }
    ],
    roles: {
      a: L3("npm install react-icons", 'npm install react-icons', 'npm install react-icons'),
      b: L3("{ GiBroadsword }", '{ GiBroadsword }', '{ GiBroadsword }'),
      c: L3("size={40}", 'size={40}', 'size={40}')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
