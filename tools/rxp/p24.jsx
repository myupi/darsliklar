// =============================================================================
// ===== ПРАКТИКА 24 · «Uch tilli sayt» · к теме 24 «Сайт на нескольких языках» =====
// ЗАМЫСЕЛ (21.12.2026). Коди написал словари в i18n.js, но main.jsx их не подключает — на странице ключи title и buy, в
// консоли предупреждение react-i18next. Ученик: t("title") в заголовке (рамка) → слово русского словаря (рамка в i18n.js;
// окно жмёт RU) → почини: ключ с опечаткой и changeLanguage при отрисовке → свои три словаря профиля (name, coins, lives).
// Языки сайта — сама тема: словари одни во всех языках урока, сайт открывается на узбекском (как Урок 24).
// =============================================================================
const META = {
  lessonId: 'react-23p-i18n',
  module: 'react-m5',
  lessonTitle: { uz: "24-amaliyot. Uch tilli sayt", ru: 'Практика 24. Сайт на трёх языках', en: 'Practice 24. A three-language site' }
};
const F24 = ' fr' + 'om ';
const PKGS24 = ['i18next', 'react-i18next'];
const MAIN24 = (imp) => ["import { StrictMode }" + F24 + "'react'", "import { createRoot }" + F24 + "'react-dom/client'"].concat(imp === false ? [] : ['import "./i18n";'], ["import App" + F24 + "'./App.jsx'", '', "createRoot(document.getElementById('root')).render(", '  <StrictMode>', '    <App />', '  </StrictMode>,', ')']);
const I18N_HEAD = ['import i18n' + F24 + '"i18next";', 'import { initReactI18next }' + F24 + '"react-i18next";', '', 'const resources = {'];
const I18N_TAIL = ['};', '', 'i18n.use(initReactI18next).init({', '  resources,', '  lng: "uz",', '  fallbackLng: "uz",', '  interpolation: { escapeValue: false },', '});', '', RP_ED + 'i18n;'];
const DICT24 = (ru) => ['  uz: { translation: { title: "Kodi Run", buy: "Sotib olish", home: "Bosh sahifa" } },', '  ru: { translation: { title: "Kodi Run", buy: ' + ru + ', home: "Главная" } },', '  en: { translation: { title: "Kodi Run", buy: "Buy", home: "Home" } },'];
const I18N24 = (ru) => I18N_HEAD.concat(DICT24(ru == null ? '"Купить"' : ru), I18N_TAIL);
const LB24 = (l, on) => '<button onClick=' + (on || '{() => i18n.changeLanguage("' + l + '")}') + '>' + l.toUpperCase() + '</button>';
const APP24 = (h1, btn, langs) => ['import { useTranslation }' + F24 + '"react-i18next";', '', 'function App() {', '  const { t, i18n } = useTranslation();', '  return (', '    <div className="app">', '      <h1>' + h1 + '</h1>', '      <button>' + btn + '</button>'].concat((langs || [LB24('uz'), LB24('ru'), LB24('en')]).map((x) => '      ' + x), ['    </div>', '  );', '}', '', RP_ED + 'App;']);
const FILES24 = (o) => Object.assign({ 'main.jsx': MAIN24(o && o.noImp ? false : true), 'i18n.js': I18N24() }, o && o.app ? { 'App.jsx': o.app } : null);
const btn24 = (R) => R.texts('button')[0] || '';
const OWN_APP = ['import { useTranslation }' + F24 + '"react-i18next";', '', 'function App() {', '  const { t, i18n } = useTranslation();', '  return (', '    <div className="card">', '      <h2>{t("name")}</h2>', '      <p>{t("coins")}</p>', '      <p>{t("lives")}</p>', '      ' + LB24('uz'), '      ' + LB24('ru'), '      ' + LB24('en'), '    </div>', '  );', '}', '', RP_ED + 'App;'];

const PR = {
  file: 'App.jsx',
  pkgs: PKGS24,
  next: L3("useEffect: asoslar", 'useEffect: основы', 'useEffect: the basics'),
  tabs: [
    { ico: 'doc', c: '#7C5CFA', name: L3("t(\"kalit\")", 't("ключ")', 't("key")') },
    { ico: 'globe', c: '#F59E0B', name: L3("Lug'at", 'Словарь', 'Dictionary') },
    { ico: 'key', c: '#0FA38E', name: L3("Tuzatish", 'Починка', 'Fix') },
    { ico: 'heart', c: '#FA4F28', name: L3("Profil", 'Профиль', 'Profile') }
  ],
  hook: { code: () => APP24('{t("title")}', '{t("buy")}'), files: () => FILES24({ noImp: true }), show: ['main.jsx'] },
  own: () => ({ file: 'i18n.js', files: { 'main.jsx': MAIN24(true), 'App.jsx': OWN_APP }, show: ['App.jsx'], pre: I18N_HEAD, post: I18N_TAIL, acts: ['B:RU'] }),
  ownDefault: () => ['  uz: { translation: { name: "Kodi", coins: "Tangalar: 100", lives: "Jonlar: 3" } },', '  ru: { translation: { name: "Коди", coins: "Монеты: 100", lives: "Жизни: 3" } },', '  en: { translation: { name: "Kodi", coins: "Coins: 100", lives: "Lives: 3" } },'].join('\n'),
  tasks: [
    // З1 · t("title") в заголовке.
    () => {
      const code = (v) => APP24('{' + v + '}', '{t("buy")}').join('\n');
      return rpTask(1, {
        kind: 'slot-t', files: FILES24(), show: ['i18n.js'], code0: code(''), answer: code('t("title")'), ph: L3("t(...)", 't(...)', 't(...)'), acts: [],
        goal: (R) => (R.clean && R.texts('h1')[0] === 'Kodi Run' ? null : false),
        why: (R) => (R.ok && /^title$/i.test(R.texts('h1')[0] || '') ? C.t1.str : R.ok && R.texts('h1')[0] && R.texts('h1')[0] !== 'Kodi Run' ? C.t1.typo : null),
        probe: [['"title"', 'str'], ['t(title)', 'FB.notDefined'], ['t("titel")', 'typo']],
        sample: ['<h1>{t("title")}</h1>'],
        drill: (() => {
          const dc = (v) => APP24('{t("title")}', '{' + v + '}').join('\n');
          return { code0: dc(''), answer: dc('t("buy")'), acts: ['B:EN'], goal: (R) => (R.clean && btn24(R) === 'Buy' ? null : C.t1.drillNo) };
        })()
      });
    },
    // З2 · слово русского словаря.
    () => {
      const code = (v) => I18N24(v).join('\n');
      return rpTask(2, {
        kind: 'slot-dict-word', file: 'i18n.js', files: { 'main.jsx': MAIN24(true), 'App.jsx': APP24('{t("title")}', '{t("buy")}') }, show: ['App.jsx'], code0: code(''), answer: code('"Купить"'), ph: L3("so'z", 'слово', 'word'), acts: ['B:RU'], words: ['Главная', 'Купить', 'Монеты'],
        goal: (R) => (R.clean && /^купить$/i.test(btn24(R)) ? null : false),
        why: (R) => {
          if (/buy:\s*[А-Яа-яЁё]/.test(R.code)) return C.t2.quotes;
          if (!R.ok) return null;
          const b = btn24(R);
          if (b === 'buy') return C.t2.key;
          if (b === 'Sotib olish') return C.t2.uzWord;
          if (b === 'Buy') return C.t2.enWord;
          return null;
        },
        probe: [['Купить', 'quotes'], ['"buy"', 'key'], ['"Sotib olish"', 'uzWord'], ['"Buy"', 'enWord'], ['"купить"', null]],
        sample: ['  ru: { translation: { title: "Kodi Run", buy: "Купить", home: "Главная" } },'],
        drill: (() => {
          const dc = (v) => I18N24().map((x) => (/^  en:/.test(x) ? '  en: { translation: { title: "Kodi Run", buy: "Buy", home: ' + v + ' } },' : x)).join('\n');
          return { words: null, code0: dc(''), answer: dc('"Home"'), acts: ['B:EN'], files: { 'main.jsx': MAIN24(true), 'App.jsx': APP24('{t("title")}', '{t("home")}') },
            goal: (R) => (R.clean && btn24(R) === 'Home' ? null : C.t2.drillNo) };
        })()
      });
    },
    // З3 · почини: ключ с опечаткой и changeLanguage при отрисовке.
    () => {
      const b = (key, en) => APP24('{t("title")}', '{t("' + key + '")}', [LB24('uz'), LB24('ru'), LB24('en', en)]).join('\n');
      return rpTask(3, {
        kind: 'fix-i18n', show0: true, files: FILES24(), show: ['i18n.js'], acts: ['B:EN'], code0: b('byu', '{i18n.changeLanguage("en")}'), answer: b('buy'),
        goal: (R) => (R.clean && btn24(R) === 'Buy' ? null : false),
        why: (R) => (R.ok && btn24(R) === 'byu' ? C.t3.typo : null),
        probe: [[b('byu'), 'typo'], [b('buy', '{i18n.changeLanguage("en")}'), 'FB.hang']],
        sample: ['<button>{t("buy")}</button>', LB24('en')],
        drill: (() => {
          const d = (ru) => APP24('{t("title")}', '{t("buy")}', [LB24('uz'), LB24('ru', ru), LB24('en')]).join('\n');
          return { show0: true, acts: ['B:RU'], code0: d('{() => i18n.changeLanguage("RU")}'), answer: d('{() => i18n.changeLanguage("ru")}'), goal: (R) => (R.clean && /купить/i.test(btn24(R)) ? null : C.t3.drillNo) };
        })()
      });
    },
    // З4 · свои три словаря профиля.
    (pk, store) => {
      const own = PR.own(pk);
      const at = (R, l) => R.act(['B:' + l.toUpperCase()]);
      const vals = (R) => [R.texts('h2')[0] || ''].concat(R.texts('p'));
      const keysShown = (v) => v.some((x) => /^(name|coins|lives)$/.test(x));
      return rpTask(4, {
        kind: 'own-dicts', big: true, file: own.file, files: own.files, show: own.show, pre: own.pre, post: own.post, code0: '', answer: PR.ownDefault(pk), acts: own.acts, words: ['Имя', 'Монеты', 'Жизни'],
        list: [
          { t: L3("uch til", 'три языка', 'three languages'), ok: (R) => R.ok && ['uz', 'ru', 'en'].every((l) => !keysShown(vals(at(R, l)))) },
          { t: L3("kalit ko'rinmaydi", 'ключи не видны', 'no keys show'), ok: (R) => R.ok && !keysShown(vals(at(R, 'ru'))) },
          { t: L3("tillar har xil", 'языки разные', 'the languages differ'), ok: (R) => R.ok && vals(at(R, 'ru')).join() !== vals(at(R, 'uz')).join() && vals(at(R, 'en')).join() !== vals(at(R, 'ru')).join() },
          { t: L3("konsol toza", 'консоль чистая', 'the console is clean'), ok: (R) => R.clean }
        ],
        why: (R) => (/:\s*[А-Яа-яЁё]/.test(R.code) ? C.t4.quotes : null),
        goal: (R) => {
          for (const l of ['uz', 'ru', 'en']) {
            const m = new RegExp('\\b' + l + '\\s*:\\s*\\{\\s*translation\\s*:\\s*\\{([^}]*)\\}').exec(R.code);
            if (!m) return fillL(C.t4.noLang, { l: l.toUpperCase() });
            if (!['name', 'coins', 'lives'].every((k) => new RegExp('\\b' + k + '\\s*:').test(m[1]))) return fillL(C.t4.keys, { l: l.toUpperCase() });
          }
          if (!R.ok) return false;
          for (const l of ['uz', 'ru', 'en']) if (keysShown(vals(at(R, l)))) return fillL(C.t4.keys, { l: l.toUpperCase() });
          if (vals(at(R, 'ru')).join() === vals(at(R, 'uz')).join()) return C.t4.same;
          if (vals(at(R, 'en')).join() === vals(at(R, 'ru')).join()) return C.t4.same;
          return R.clean ? null : false;
        },
        probe: [[PR.ownDefault(pk).split('\n').slice(0, 2).join('\n'), 'noLang'], [PR.ownDefault(pk).replace('lives: "Жизни: 3"', 'live: "Жизни: 3"'), 'keys'],
          [PR.ownDefault(pk).replace(/ru: \{ translation: \{[^}]*\} \}/, 'ru: { translation: { name: "Kodi", coins: "Tangalar: 100", lives: "Jonlar: 3" } }'), 'same'], [PR.ownDefault(pk).replace('"Коди"', 'Коди'), 'quotes']],
        sample: ['  uz: { translation: { name: "…", coins: "…", lives: "…" } },', '  ru: { translation: { name: "…", coins: "…", lives: "…" } },', '  en: { translation: { name: "…", coins: "…", lives: "…" } },'],
        onSolved: (st) => store.set('myCode', st.code.replace(/\s+$/, ''))
      });
    }
  ]
};

const C = {
  s1: {
    eyebrow: L3("i18n", 'i18n', 'i18n'),
    say: L3("Salom! Saytni uch tilga o'giryapman: i18n.js'da uch lug'at, App'da t funksiyasi. Ishga tushiring, sahifada Kodi Run va Sotib olish chiqadi!",
      'Привет! Перевожу сайт на три языка: в i18n.js три словаря, в App функция t. Запусти, на странице будут Kodi Run и «Sotib olish»!',
      'Hi! I’m translating the site into three languages: three dictionaries in i18n.js and the t function in App. Run it, the page will show Kodi Run and Sotib olish!'),
    broke: L3("Sahifada title va buy kalitlari, konsolda ogohlantirish!", 'На странице ключи title и buy, в консоли предупреждение!', 'The page shows the keys title and buy, with a console warning!'),
    done: L3("Tushundim: main.jsx i18n faylini ulamagan, shuning uchun t lug'atni topmayapti va kalitni qaytaryapti. Tepada main.jsx'da import i18n qatori kerak. Bu yerda u allaqachon qo'shildi, to'rtta topshiriq bor.",
      'Понял: main.jsx не подключил файл i18n, поэтому t не находит словарь и возвращает ключ. Вверху main.jsx нужна строка import i18n. Дальше она уже добавлена, впереди четыре задания.',
      'Got it: main.jsx didn’t connect the i18n file, so t can’t find the dictionary and returns the key. main.jsx needs the import i18n line at the top. From here it’s already added; four tasks ahead.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Lug'atlar bilan ishlaymiz", 'Работаем со словарями', 'Let’s work with dictionaries')
  },
  t1: {
    eyebrow: L3("t(\"kalit\")", 't("ключ")', 't("key")'),
    say: L3("Boshladik! i18n endi ulangan. Sarlavhaning kaliti title. So'zni t funksiyasi lug'atdan olib kelsin.",
      'Начнём! i18n теперь подключён. Ключ заголовка — title. Пусть слово принесёт из словаря функция t.',
      'Let’s start! i18n is connected now. The heading’s key is title. Let the t function bring the word from the dictionary.'),
    ask: L3("Sarlavha so'zini lug'atdan oling", 'Возьми слово заголовка из словаря', 'Get the heading word from the dictionary'),
    ok: L3("Gap yo'q! Sarlavha lug'atdan keldi!", 'Огонь! Заголовок пришёл из словаря!', 'Brilliant! The heading came from the dictionary!'),
    hints: [
      L3("t'ga kalitni qo'shtirnoqda beramiz.", 'В t передаём ключ в кавычках.', 'We pass the key to t in quotes.'),
      L3("t, qavsda qo'shtirnoqli title.", 't, в скобках title в кавычках.', 't with title in quotes in brackets.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    str: L3("Sarlavhada title so'zi: t chaqirilmadi. Kalitni t ichiga bering.", 'В заголовке слово title: t не вызвана. Передай ключ внутрь t.', 'The heading shows the word title: t wasn’t called. Pass the key inside t.'),
    typo: L3("Sahifada kalitning o'zi chiqdi: lug'atda bunday kalit yo'q. Harflarni tekshiring.", 'На странице вышел сам ключ: такого ключа в словаре нет. Проверь буквы.', 'The key itself shows: the dictionary has no such key. Check the letters.'),
    drill: L3("tugmaga buy kalitini bering, oyna EN'ni bosadi", 'дай кнопке ключ buy, окно нажмёт EN', 'give the button the buy key; the window clicks EN'),
    drillNo: L3("Hali emas: t, qavsda qo'shtirnoqli buy.", 'Пока нет: t, в скобках buy в кавычках.', 'Not yet: t with buy in quotes.')
  },
  t2: {
    eyebrow: L3("Lug'at", 'Словарь', 'Dictionary'),
    say: L3("Endi i18n.js'ni ochdik. Rus lug'atida buy so'zi yo'q. Uni ruscha yozing. Oyna RU tugmasini bosadi.",
      'Теперь открыли i18n.js. В русском словаре нет слова для buy. Впиши его по-русски. Окно нажмёт кнопку RU.',
      'Now we opened i18n.js. The Russian dictionary has no word for buy. Type it in Russian. The window clicks the RU button.'),
    ask: L3("Rus lug'atiga so'zni yozing", 'Впиши слово в русский словарь', 'Type the word in the Russian dictionary'),
    ok: L3("Zo'r! RU'da Купить!", 'Отлично! На RU — «Купить»!', 'Great! RU shows Купить!'),
    hints: [
      L3("Lug'atda kalitlar bir xil, so'zlar o'z tilida.", 'В словарях ключи одинаковые, слова — на своём языке.', 'The keys are the same in every dictionary; the words are in their own language.'),
      L3("Qo'shtirnoqda Купить.", '«Купить» в кавычках.', 'Купить in quotes.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    quotes: L3("So'z qo'shtirnoqsiz: JavaScript uni quti nomi deb o'ylaydi. Qo'shtirnoqqa oling.", 'Слово без кавычек: JavaScript думает, что это имя коробки. Возьми его в кавычки.', 'The word has no quotes: JavaScript thinks it’s a box name. Put it in quotes.'),
    key: L3("RU'da buy chiqdi: lug'atga so'z emas, kalit yozildi. Ruscha so'zni yozing.", 'На RU вышло buy: в словарь записан ключ, а не слово. Впиши русское слово.', 'RU shows buy: the dictionary got the key, not a word. Type the Russian word.'),
    uzWord: L3("RU'da o'zbekcha so'z: rus lug'atiga ruscha so'z kerak.", 'На RU узбекское слово: в русский словарь нужно русское.', 'RU shows the Uzbek word: the Russian dictionary needs a Russian word.'),
    enWord: L3("RU'da inglizcha so'z: rus lug'atiga ruscha so'z kerak.", 'На RU английское слово: в русский словарь нужно русское.', 'RU shows the English word: the Russian dictionary needs a Russian word.'),
    drill: L3("ingliz lug'atiga home so'zini yozing", 'впиши слово для home в английский словарь', 'type the word for home in the English dictionary'),
    drillNo: L3("Hali emas: qo'shtirnoqda Home.", 'Пока нет: Home в кавычках.', 'Not yet: Home in quotes.')
  },
  t3: {
    eyebrow: L3("Tuzatish", 'Починка', 'Fix'),
    say: L3("Lug'atlar to'ldi! Bu sahifada esa ikki muammo: tugmada g'alati so'z va EN tugmasi oynani qotirib qo'yadi. Tuzating.",
      'Словари заполнены! А на этой странице две беды: на кнопке странное слово, а кнопка EN вешает окно. Почини.',
      'The dictionaries are filled! But this page has two problems: the button shows a strange word, and the EN button freezes the window. Fix them.'),
    ask: L3("Ikki joyni tuzating", 'Почини два места', 'Fix two places'),
    ok: L3("Qoyil! EN'da Buy!", 'Здорово! На EN — Buy!', 'Nice! EN shows Buy!'),
    hints: [
      L3("Tugmadagi kalitni lug'at bilan solishtiring. EN tugmasida changeLanguage chizishda chaqirilyapti.", 'Сравни ключ на кнопке со словарём. У кнопки EN changeLanguage вызывается при отрисовке.', 'Compare the button key with the dictionary. The EN button calls changeLanguage during rendering.'),
      L3("Kalit buy. EN tugmasiga strelka: changeLanguage strelka ichida.", 'Ключ — buy. Кнопке EN — стрелку: changeLanguage внутри стрелки.', 'The key is buy. Give the EN button an arrow with changeLanguage inside.'),
      L3("Namunada ikkala qator.", 'В образце обе строки.', 'The example shows both lines.')
    ],
    typo: L3("Tugmada byu: lug'atda bunday kalit yo'q. buy deb yozing.", 'На кнопке byu: такого ключа в словаре нет. Напиши buy.', 'The button shows byu: there’s no such key. Write buy.'),
    drill: L3("bu yerda til nomi boshqacha yozilgan", 'здесь имя языка записано по-другому', 'here the language name is written differently'),
    drillNo: L3("Hali emas: til nomi kichik harflar bilan, ru.", 'Пока нет: имя языка маленькими буквами, ru.', 'Not yet: the language name in lowercase, ru.')
  },
  t4: {
    eyebrow: L3("Profil", 'Профиль', 'Profile'),
    say: L3("Uchala topshiriq tayyor! App profilni t(\"name\"), t(\"coins\"), t(\"lives\") bilan chizadi. resources ichiga uch lug'atni yozing: uz, ru, en, har birida shu uch kalit o'z tilida. Oyna til tugmalarini bosadi.",
      'Три задания готовы! App рисует профиль через t("name"), t("coins"), t("lives"). Напиши в resources три словаря: uz, ru, en, в каждом эти три ключа на своём языке. Окно нажмёт кнопки языков.',
      'Three tasks done! App draws the profile with t("name"), t("coins"), t("lives"). Write three dictionaries in resources: uz, ru, en, each with those three keys in its own language. The window clicks the language buttons.'),
    ask: L3("Uch lug'atni yozing", 'Напиши три словаря', 'Write three dictionaries'),
    ok: L3("Ura! Profilingiz uch tilda!", 'Ура! Твой профиль на трёх языках!', 'Hooray! Your profile speaks three languages!'),
    hints: [
      L3("Har qator: til, ikki nuqta, jingalak qavsda translation va kalitlar.", 'Каждая строка: язык, двоеточие, в фигурных скобках translation и ключи.', 'Each line: the language, a colon, translation and the keys in curly braces.'),
      L3("Kalitlar name, coins, lives; so'zlar qo'shtirnoqda, o'z tilida.", 'Ключи name, coins, lives; слова в кавычках, на своём языке.', 'Keys name, coins, lives; the words in quotes, in their own language.'),
      L3("Namunani to'ldiring.", 'Дополни образец.', 'Fill in the example.')
    ],
    noLang: L3("{l} lug'ati yo'q: resources ichida uchala til bo'lsin.", 'Нет словаря {l}: в resources должны быть все три языка.', 'There’s no {l} dictionary: resources needs all three languages.'),
    keys: L3("{l} da kalit ko'rindi: shu lug'atda kalit yetishmayapti yoki harfi boshqa.", 'На {l} виден ключ: в этом словаре не хватает ключа или в нём не та буква.', '{l} shows a key: that dictionary is missing a key or has a typo.'),
    same: L3("Ikki til bir xil chiqdi: har lug'atga o'z tilidagi so'zlar.", 'Два языка вышли одинаковыми: в каждый словарь — слова на его языке.', 'Two languages came out the same: each dictionary needs words in its own language.'),
    quotes: L3("Ruscha so'z qo'shtirnoqsiz: hamma so'zlarni qo'shtirnoqqa oling.", 'Русское слово без кавычек: возьми все слова в кавычки.', 'A Russian word has no quotes: put every word in quotes.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Saytingiz uch tilda gapiradi!", 'Твой сайт говорит на трёх языках!', 'Your site speaks three languages!') },
      { k: 'a', text: L3("Lug'atlarda kalitlar bir xil, so'zlar har xil.", 'В словарях ключи одни, слова разные.', 'The keys are the same in the dictionaries; the words differ.') },
      { k: 'b', text: L3("t kalitni joriy til so'ziga aylantiradi.", 't превращает ключ в слово текущего языка.', 't turns a key into the current language’s word.') },
      { k: 'c', text: L3("changeLanguage strelka ichida tilni almashtiradi.", 'changeLanguage внутри стрелки меняет язык.', 'changeLanguage inside an arrow switches the language.') },
      { k: null, text: L3("Keyingi darsda useEffect bilan tanishamiz. Ko'rishguncha!", 'На следующем уроке познакомимся с useEffect. До встречи!', 'Next lesson we’ll meet useEffect. See you!') }
    ],
    roles: {
      a: L3("resources", 'resources', 'resources'),
      b: L3("t(\"name\")", 't("name")', 't("name")'),
      c: L3("changeLanguage(\"ru\")", 'changeLanguage("ru")', 'changeLanguage("ru")')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
