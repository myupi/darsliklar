// ТЕСТЫ К ТЕМЕ 24 «Сайт на нескольких языках» (урок 23 курса React, 19.12.2026) — 5 вопросов.
// Тема: словари i18n.js (одни ключи, слова своего языка), t("ключ") берёт слово текущего языка (lng); нет ключа — на
// странице сам ключ; нет слова в языке — запасной язык fallbackLng; i18n.changeLanguage("ru") меняет язык; без
// import "./i18n" в main.jsx — ключи и предупреждение. Сайт в картинке — на узбекском во всех языках теста (raw), как
// в Уроке 24. Верные ответы: A, C, D, B, A. Проверка — движок курса (reactcheck.mjs 24).
const SLUG = 'i18n';
const F = 'fr' + 'om';
const MAIN = (imp) => ['import { StrictMode } ' + F + " 'react'", 'import { createRoot } ' + F + " 'react-dom/client'"].concat(imp ? ['import "./i18n";'] : [], ['import App ' + F + " './App.jsx'", '', "createRoot(document.getElementById('root')).render(", '  <StrictMode>', '    <App />', '  </StrictMode>,', ')']).join('\n');
const I18N = (d, lng) => ['import i18n ' + F + ' "i18next";', 'import { initReactI18next } ' + F + ' "react-i18next";', '', 'const resources = {'].concat(['uz', 'ru', 'en'].map((l) => '  ' + l + ': { translation: { ' + Object.keys(d[l]).map((k) => k + ': ' + JSON.stringify(d[l][k])).join(', ') + ' } },'), ['};', '', 'i18n.use(initReactI18next).init({', '  resources,', '  lng: "' + (lng || 'uz') + '",', '  fallbackLng: "uz",', '  interpolation: { escapeValue: false },', '});', '', 'export default i18n;']).join('\n');
const D = { uz: { title: 'Kodi Run', buy: 'Sotib olish' }, ru: { title: 'Kodi Run', buy: 'Купить' }, en: { title: 'Kodi Run', buy: 'Buy' } };
const APP = (btn, lang) => 'import { useTranslation } ' + F + ' "react-i18next";\n\nfunction App() {\n  const { t, i18n } = useTranslation();\n  return (\n    <div>\n      <h1>{t("title")}</h1>\n      <button>' + (btn || '{t("buy")}') + '</button>\n      <button onClick={() => i18n.changeLanguage(' + (lang || '"ru"') + ')}>RU</button>\n    </div>\n  );\n}\n\nexport default App;';
const FS = (o) => ({ 'main.jsx': MAIN(o.imp !== false), 'App.jsx': o.app || APP(), 'i18n.js': o.i18n || I18N(D, o.lng) });
const PK = ['i18next', 'react-i18next'];
const QS = [
  { id: 'react-23t1', target: 'react-23', ptype: 'React', tag: 'lng', correct: 0, raw: true, pkgs: PK,
    files: FS({ lng: 'ru' }), show: 'i18n.js', hl: ['lng: "ru"'], page: 'hide',
    chk: { mode: 'map', map: ['p~Купить', 'p~Sotib olish', 'p~buy & p!~Купить', 'white'] },
    opts: ['Купить', 'Sotib olish', 'buy', 'Oq ekran'],
    uz: { ctx: "App'dagi tugma: {t(\"buy\")}. i18n.js'da lng: \"ru\".", q: "lng ru bo'lsa, tugmada qaysi so'z chiqadi?",
      ok: "To'g'ri! t(\"buy\") hozirgi til lug'atidan buy kalitini oladi. Til ru: demak, Купить.", hint: "Hozir qaysi til? O'sha tilning lug'atida buy kalitiga qaysi so'z yozilgan?", alt: "Uch tilli lug'at" },
    ru: { ctx: 'В App кнопка — {t("buy")}. В i18n.js lng: "ru".', q: 'Какое слово будет на кнопке при lng ru?', opts: ['Купить', 'Sotib olish', 'buy', 'Белый экран'],
      ok: 'Верно! t("buy") берёт ключ buy из словаря текущего языка. Язык ru — значит, «Купить».', hint: 'Какой язык сейчас? Какое слово записано у ключа buy в его словаре?', alt: 'Словарь на три языка' },
    en: { ctx: 'In App the button is {t("buy")}. i18n.js has lng: "ru".', q: 'Which word is on the button with lng ru?', opts: ['Купить', 'Sotib olish', 'buy', 'A white screen'],
      ok: 'Right! t("buy") takes the buy key from the current language’s dictionary. The language is ru, so it’s «Купить».', hint: 'Which language is on now? Which word is written for the buy key in its dictionary?', alt: 'A three-language dictionary' } },
  { id: 'react-23t2', target: 'react-23', ptype: 'React', tag: 'missing-key', correct: 2, raw: true, pkgs: PK,
    files: FS({ app: APP('{t("bye")}') }), show: 'App.jsx', hl: ['t("bye")'], page: 'hide',
    chk: { mode: 'map', map: ['p~Sotib olish', 'white', 'p~bye & noerr', 'p=Kodi Run RU'] },
    opts: ['Sotib olish', 'Oq ekran', 'bye', "Bo'sh tugma"],
    uz: { ctx: "Kodi kalitda adashdi: buy o'rniga bye yozdi.", q: "t(\"bye\") bo'lsa, tugmada nima chiqadi?",
      ok: "Ha! Lug'atda bye kaliti yo'q. i18next sahifani buzmaydi, kalitning o'zini yozadi. Shuning uchun kalit aniq yozilsin.", hint: "Lug'atlarda bye kaliti bormi? Kalit topilmasa, t() nimani qaytaradi?", alt: "Kalitida adashilgan t()" },
    ru: { ctx: 'Коди ошибся в ключе: написал bye вместо buy.', q: 'Если t("bye"), что выйдет на кнопке?', opts: ['Sotib olish', 'Белый экран', 'bye', 'Пустая кнопка'],
      ok: 'Да! Ключа bye в словаре нет. i18next не падает, а пишет сам ключ: на кнопке bye. Поэтому ключ пишут точно.', hint: 'Есть ли ключ bye в словарях? Что возвращает t(), если ключ не найден?', alt: 't() с неверным ключом' },
    en: { ctx: 'Kodi got the key wrong: wrote bye instead of buy.', q: 'With t("bye"), what shows on the button?', opts: ['Sotib olish', 'A white screen', 'bye', 'An empty button'],
      ok: 'Yes! The dictionary has no bye key. i18next doesn’t crash; it writes the key itself. So keys must be exact.', hint: 'Is there a bye key in the dictionaries? What does t() return if the key isn’t found?', alt: 't() with a wrong key' } },
  { id: 'react-23t3', target: 'react-23', ptype: 'React', tag: 'fallback', correct: 3, raw: true, pkgs: PK,
    files: FS({ lng: 'en', app: APP('{t("hello")}'), i18n: I18N({ uz: { title: 'Kodi Run', hello: 'Salom!' }, ru: { title: 'Kodi Run', hello: 'Привет!' }, en: { title: 'Kodi Run' } }, 'en') }), show: 'i18n.js', hl: ['en: {', 'fallbackLng'], page: 'hide',
    chk: { mode: 'map', map: ['p~hello', 'p~Привет!', 'p=Kodi Run RU', 'p~Salom!'] },
    opts: ['hello', 'Привет!', "Bo'sh tugma", 'Salom!'],
    uz: { ctx: "Til en, lekin inglizcha lug'atda hello kaliti yo'q.", q: "lng en bo'lsa, {t(\"hello\")} tugmasida nima chiqadi?",
      ok: "Topdingiz! Hozirgi tilda so'z bo'lmasa, i18next zaxira tilga, ya'ni fallbackLng'ga qaraydi: uz'da hello bu Salom!.", hint: "en'da so'z topilmasa, i18next qaysi tilga qaraydi? fallbackLng qatorini toping.", alt: "Bitta so'zi yo'q inglizcha lug'at" },
    ru: { ctx: 'Язык en, но в английском словаре нет ключа hello.', q: 'Что выйдет на кнопке {t("hello")} при lng en?', opts: ['hello', 'Привет!', 'Пустая кнопка', 'Salom!'],
      ok: 'Точно! Если в текущем языке слова нет, i18next смотрит запасной язык fallbackLng: в uz hello — Salom!.', hint: 'Куда смотрит i18next, если в en слова нет? Найди строку fallbackLng.', alt: 'Английский словарь без одного слова' },
    en: { ctx: 'The language is en, but the English dictionary has no hello key.', q: 'With lng en, what shows on the {t("hello")} button?', opts: ['hello', 'Привет!', 'An empty button', 'Salom!'],
      ok: 'Exactly! When the current language lacks the word, i18next checks the backup language, fallbackLng: in uz, hello is Salom!.', hint: 'Where does i18next look if en lacks the word? Find the fallbackLng line.', alt: 'An English dictionary missing one word' } },
  { id: 'react-23t4', target: 'react-23', ptype: 'React', tag: 'change', correct: 1, raw: true, mono: true, pkgs: PK,
    files: FS({ app: APP(null, '___') }), show: 'App.jsx', hl: ['changeLanguage(___)'], acts: ['B:RU'], page: 'none',
    chk: { mode: 'fill', want: 'p~Купить & noerr' },
    opts: ['ru', '"ru"', '"RU"', '"rus"'],
    uz: { ctx: "RU tugmasi saytni ruschaga o'tkazishi kerak.", q: "RU bosilganda tugmada Купить chiqishi uchun changeLanguage'ga nima beriladi?",
      ok: "Aynan! changeLanguage'ga til kodi matn bo'lib beriladi va u resources'dagi kalitga aynan teng bo'lishi kerak: \"ru\".", hint: "resources'da rus tili qaysi kalit bilan yozilgan? Matn qo'shtirnoqda bo'ladimi?", alt: "changeLanguage'i bo'sh tugma" },
    ru: { ctx: 'Кнопка RU должна переключить сайт на русский.', q: 'Что передать в changeLanguage, чтобы после RU на кнопке вышло «Купить»?',
      ok: 'Именно! В changeLanguage дают код языка текстом, и он должен точно совпасть с ключом в resources: "ru".', hint: 'Каким ключом русский записан в resources? Текст пишется в кавычках?', alt: 'Кнопка с пустым changeLanguage' },
    en: { ctx: 'The RU button should switch the site to Russian.', q: 'What goes into changeLanguage so that after RU the button says «Купить»?',
      ok: 'That’s it! changeLanguage gets the language code as text, and it must match the key in resources exactly: "ru".', hint: 'Which key is Russian written under in resources? Is text written in quotes?', alt: 'A button with an empty changeLanguage' } },
  { id: 'react-23t5', target: 'react-23', ptype: 'React', tag: 'no-import', correct: 0, raw: true, pkgs: PK,
    files: FS({ imp: false }), show: 'main.jsx', hl: ['import App'], page: 'hide', con: 'hide',
    chk: { mode: 'map', map: ['p~buy & w~i18next', 'p~Sotib olish', 'white', 'ov'] },
    opts: ['buy', 'Sotib olish', 'Oq ekran', 'Vite plashkasi'],
    uz: { ctx: "main.jsx'da import \"./i18n\" qatori yo'q. i18n.js esa tayyor.", q: "Shu holda tugmada nima chiqadi?",
      ok: "Qoyil! i18n.js hech qayerda ulanmagan: lug'atlar yuklanmadi. t() kalitning o'zini qaytaradi, konsol esa ogohlantiradi.", hint: "i18n.js fayli qaysi qator orqali ishga tushardi? U bo'lmasa, t() lug'atni qayerdan oladi?", alt: "i18n ulanmagan main.jsx" },
    ru: { ctx: 'В main.jsx нет строки import "./i18n". А i18n.js готов.', q: 'Что тогда выйдет на кнопке?', opts: ['buy', 'Sotib olish', 'Белый экран', 'Плашка Vite'],
      ok: 'Здорово! i18n.js нигде не подключён: словари не загрузились. t() возвращает сам ключ, а консоль предупреждает.', hint: 'Какая строка запускала файл i18n.js? Откуда t() возьмёт словарь без неё?', alt: 'main.jsx без подключения i18n' },
    en: { ctx: 'main.jsx has no import "./i18n" line. i18n.js is ready.', q: 'What shows on the button then?', opts: ['buy', 'Sotib olish', 'A white screen', 'The Vite box'],
      ok: 'Great! i18n.js isn’t connected anywhere: the dictionaries never loaded. t() returns the key itself, and the console warns.', hint: 'Which line started the i18n.js file? Where would t() get a dictionary without it?', alt: 'main.jsx without i18n connected' } }
];
