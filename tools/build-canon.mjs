// Сборка канона курса «HTML» v1 из эталонных уроков.
//
//   node tools/build-canon.mjs
//
// Канон собирается строками из эталона Курса 0 (lessons/_reference) плюс части
// из canon/html/*.part.jsx. Ни одна строка эталона не перепечатывается руками:
// так канон гарантированно совпадает с источником. Результат —
// canon/html/canon-v1.jsx; его дословно копирует каждый урок курса.

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const read = (p) => readFileSync(root + p, 'utf8').split('\n');

const K0 = read('lessons/_reference/02-kurs0-urok-01.jsx');            // Курс 0, урок 1
const part = (name) => readFileSync(root + 'canon/html/' + name, 'utf8').replace(/\n+$/, '\n').split('\n');

// Строки a..b включительно (нумерация с 1, как в редакторе).
const take = (src, a, b) => src.slice(a - 1, b);

// Контрольные строки: если эталон поменяли, границы разделов уехали —
// сборка останавливается, а не собирает канон из обрывков.
const expect = (src, n, start, label) => {
  const line = src[n - 1] || '';
  if (!line.startsWith(start)) {
    throw new Error(`Граница «${label}» уехала: строка ${n} = ${JSON.stringify(line.slice(0, 60))}`);
  }
};
expect(K0, 40, '// 1. ДИЗАЙН-ТОКЕНЫ', 'К0 токены');
expect(K0, 76, '};', 'К0 конец T');
expect(K0, 111, '// СИСТЕМА ДВИЖЕНИЯ', 'К0 система движения');
expect(K0, 300, '};', 'К0 конец POSES');
expect(K0, 302, '// Голос один', 'К0 голос');
expect(K0, 307, 'const VOICE = ', 'К0 конец голоса');
expect(K0, 489, '// 3. ЯЗЫК', 'К0 язык');
expect(K0, 522, '// 4. ВРЕМЯ И ТЕКСТ ДЛЯ ОЗВУЧКИ', 'К0 текст для озвучки');
expect(K0, 678, 'function useAudioEngine(ttsApiBase, lang) {', 'К0 озвучка');
expect(K0, 1152, '}', 'К0 конец spokenOf');
expect(K0, 1155, '// 6. SFX', 'К0 звуки');
expect(K0, 1210, '// 7. ЖУРНАЛ', 'К0 журнал');
expect(K0, 1240, 'const safeStorage = (() => {', 'К0 хранилище');
expect(K0, 1248, '})();', 'К0 конец хранилища');
expect(K0, 1339, '// 8. РЕЧЬ ПЕРСОНАЖА', 'К0 речь');
expect(K0, 3313, '}', 'К0 конец корня');
expect(K0, 3342, '// ========================  К А Н О Н  ·  М Е Х А Н И К И', 'К0 механики');
expect(K0, 5117, '}', 'К0 конец библиотеки');
expect(K0, 5818, '// ===============  К А Н О Н  ·  П Р А В К И', 'К0 правки вёрстки');
expect(K0, 5920, '`;', 'К0 конец CANON_UI_CSS');
expect(K0, 7361, '// Оформление экранов, которые есть в КАЖДОМ уроке', 'К0 CSS экранов');
expect(K0, 8115, 'const CANON_SCREEN_CSS =', 'К0 конец CSS экранов');

const sections8to17 = take(K0, 1338, 3313);
if (sections8to17.indexOf('  const audio = useAudioEngine(ttsApiBase, lang);') < 0) {
  throw new Error('Не найден вызов useAudioEngine(ttsApiBase, lang) в корне Курса 0');
}

const out = [
  ...part('header.part.jsx'),
  "import React, { useState, useEffect, useRef, useCallback, useMemo, useContext, createContext, useLayoutEffect } from 'react';",
  '',
  ...take(K0, 39, 76),            // 1. токены
  '',
  ...part('hero-head.part.jsx'),  // 2. герой: шапка раздела и цвета
  ...take(K0, 110, 300),          //    система движения Курса 0 — дословно
  '',
  ...take(K0, 302, 307),          //    голос героя (Курс 0)
  ...part('hero-tail.part.jsx'),  //    имя и рисунок Коди
  ...take(K0, 488, 520),          // 3. язык
  ...take(K0, 521, 1153),         // 4–5. текст для озвучки и движок озвучки
                                  //      с ttsApiBase (Курс 0) — дословно
  ...take(K0, 1154, 1207),        // 6. звуки (Курс 0)
  '',
  ...take(K0, 1209, 1239),        // 7. журнал и стор …
  '// СКЛЕЙКА: прогресс живёт в памяти до конца урока (бриф, «Контракт с',
  '// платформой»): localStorage уроку не нужен. Без хранилища все операции',
  '// useProgress становятся пустыми — так же, как в приватном режиме браузера.',
  'const safeStorage = null;',
  ...take(K0, 1249, 1336),        //    … остаток раздела 7
  ...sections8to17,               // 8–17: речь, рассказ, гейты, похвала, каркас, иконки,
                                  //       подсказки, лесенка, выбор, коуч-марк, CSS_BASE, корень
  '',
  ...take(K0, 3341, 5117),        // механики и библиотека заданий (обе части)
  '',
  ...take(K0, 5817, 5920),        // правки вёрстки — CANON_UI_CSS
  '',
  ...take(K0, 7361, 8115),        // оформление типовых экранов — CANON_SCREEN_CSS
  ''
];

// ЦВЕТ КУРСА (заказчик, 12.10.2026): интерфейс — #FF4F28 вместо голубого
// Курса 0. Меняются только токены ui / blue и голубые rgba в стилях канона.
let text = out.join('\n');
const swap = (from, to) => {
  if (text.indexOf(from) < 0) throw new Error('Не найдено для замены цвета: ' + from);
  text = text.split(from).join(to);
};

// ОЗВУЧКА ПО ПРАВИЛАМ СЕРВИСА (заказчик, 14.10.2026; TTS quality rules).
// 1) Маркер узбекского языка — ровно «[O'zbekcha tallaffuz]», как в правилах
//    сервиса и в эталоне 1-класса: по этой строке сервис выбирает язык.
// 2) В каждый запрос — lesson_id и lesson_name (на языке ученика): сервер
//    держит кэш озвучки и аналитику по урокам. student_uuid не шлём — LMS не
//    передаёт его уроку. Данные урока берутся из META урока.
swapTts();
swapAutoplay();
swapTtsDiag();
swapIdleCoach();
swapVoiceTop();
swapCelebrate();
swapKodiHead();
swapEmotion();
swapUzPace();
swapAnswerSafety();
swapCalmVoice();
swapNoBubble();
// swapTapWait() выключен (заказчик, 28.10.2026: «в других уроках не нужно нажимать, делай как
// раньше»): урок снова не ждёт касания — как в других уроках; функция оставлена ниже.
// swapTapWait();
// ПОДГОТОВЛЕННАЯ ОЗВУЧКА И КОНТРАКТ v1 (заказчик, 13.11.2026: «во всех уроках… на трёх языках… v1 да, вариант а;
// для нашего просмотрщика оставь голос браузера»). Урок говорит только через useAudio из '@lesson/runtime'
// записями LESSON_AUDIO (их пишет в урок tools/ovoz/ovoz.mjs); свой сервис ttsApiBase, <audio> и голос браузера
// убраны. В просмотрщике эмуляция useAudio играет те же записи голосом браузера.
// ОЗВУЧКА КАК В Dars001 (заказчик, 14.11.2026: «перенеси все наши уроки на такую tts как на примере… абсолютно
// все уроки»). Подготовленная озвучка LESSON_AUDIO (swapPreparedVoice, 13.11.2026) выключена: урок снова сам
// заказывает каждую реплику у сервиса платформы по пропсу ttsApiBase — свой движок канона, <audio>, без
// ожидания касания; нет сервиса или он не ответил — голос браузера. Адрес — как у Dars001 (5-sinf):
// /api/tts?text=…&g=m&lesson_id=…&lesson_name=…&student_uuid=…&voice_id=agoC45V78njTIxYzwmSb&k=<ttsKey>.
// Функция swapPreparedVoice оставлена ниже — история.
// swapPreparedVoice();
swapDarsTts();
// ТЕМП ГОЛОСА 0,9 (заказчик, 16.11.2026: «поставь 0,9 во всех уроках»): Коди говорит медленнее — как реплики
// Afandi в уроке финансов (playbackRate 0,9 с сохранением высоты). См. swapSlowVoice.
swapSlowVoice();
// УРОК ПОД ПЛАТФОРМУ (15.11.2026; пакет IT dars-mashina, валидатор jsx-tekshir): отметка первого экрана и шрифт
// Inter ресурсами WOFF2 — во всех уроках через канон (было только в уроке 1, tools/redaktor28/r28-lms.jsx).
swapLmsPlatform();
swapContractV1();
// СЛОВО УЧЕНИКА НЕ ОЗВУЧИВАЕТСЯ (заказчик, 24.11.2026: «Да, убери» — в разборе ошибки Коди читал то, что ввёл ученик,
// и каждая опечатка уходила в сервис новой фразой). См. swapSayHide.
swapSayHide();
// РЕЧЬ ОДНОРОДНАЯ, БЕЗ ПОМЕТОК ЯЗЫКА ВНУТРИ ФРАЗЫ (заказчик, 24.11.2026: «убираем это, и всё делаем однообразными,
// так как переходим на элевенлабс 4 турбо… tag берем как teg»). См. swapTtsPlain.
swapTtsPlain();
// ОЗВУЧКА ПОД ELEVENLABS v4 TURBO (заказчик, 25.11.2026: артефакт «Голос Коди» — «какой должен быть (v4 turbo) можем такой
// же сделать все уроки»). Пометка языка в начале реплики остаётся, язык ещё и параметром language_code; узбекское «HTML» — «eych-ti-em-el»;
// темп 1,0 (0,9 было поправкой на быстрый v3). См. swapTtsV4Turbo.
swapTtsV4Turbo();
// НОВЫЕ ЗАПИСИ ВСЕХ РЕПЛИК (заказчик, 26.11.2026: «во всех существующих уроках добавить невидимый знак, чтобы платформа
// не думала что такая реплика уже есть»; все три языка). См. swapTtsFresh.
swapTtsFresh();
// ЗНАЧКИ И ЭМОДЗИ НЕ УХОДЯТ В ГОЛОС (заказчик, 09.12.2026: «давай уберем в целом и это и эмодзи»). См. swapTtsSymbols.
swapTtsSymbols();
// ПОХВАЛА И РАЗБОР — ДВЕ ЗАПИСАННЫЕ РЕПЛИКИ (заказчик, 10.12.2026: разбор «Озвучка похвалы» команды платформы, «Да, переделай»).
// На платформе (контракт ZIP v2) звучит только фраза, записанная заранее целиком; склейка «похвала + разбор» молчала.
// Банки похвал — тройки { uz, ru, en }; joinL ставит между частями невидимый разделитель, speak() проигрывает части
// подряд, каждую своим запросом. См. swapSayParts.
swapSayParts();

swap("  ui: '#1E88E5',", "  // КУРС HTML: интерфейс — #FF4F28 (заказчик, 12.10.2026), а не голубой.\n  ui: '#FF4F28',");
swap("  uiSoft: '#E3F2FD',", "  uiSoft: '#FFE8E1',");
swap("  uiDk: '#1565C0',", "  uiDk: '#B94127',");
swap("  blue: '#2B7FD4',", "  blue: '#EF6A4A',");
swap("  blueSoft: '#E4F0FB',", "  blueSoft: '#FFEDE6',");
swap("  blueDk: '#1F63A8',", "  blueDk: '#B94127',");
// Свечения: голубые тени Курса 0 рассчитаны на холодный цвет. Тот же
// оранжевый при той же прозрачности светится вдвое ярче — поэтому прозрачность
// всех свечений интерфейса умножена на 0.65 (нормализация 12.10.2026).
if (!/rgba\(30,136,229,/.test(text)) throw new Error('Не найдены голубые свечения');
text = text.replace(/rgba\(30,136,229,\s*([0-9.]+)\)/g,
  (m, a) => 'rgba(255,79,40,' + String(+(parseFloat(a) * 0.65).toFixed(2)).replace(/^0\./, '.') + ')');
// Нормализация (12.10.2026): цвета текста выровнены по светлоте OKLCH (L≈0.52)
// и насыщенности — ни один не кричит и не проваливается в чёрный; контраст
// каждого на белом — от 5.2:1. Подсказка остаётся жёлтым каналом,
// но её подписи на светло-жёлтом фоне у Курса 0 читались с контрастом 2.8.
swap("  hint: '#C08A12',", "  hint: '#8D5E00',");
swap('#64B5F6', '#FF8A65');

// РУБАШКА ЗАКРЫТОЙ КАРТОЧКИ (дизайн-ревью 12.10.2026). У Курса 0 рубашка —
// полосы «цвет интерфейса + голубой #42A5F5»: на оранжевом курсе это шумная
// сине-оранжевая карамель. Новая рубашка — тихая: тёплая бумага в точку, белый
// значок «?» и метка </> в углу. Нейтральная намеренно: оранжевым светится
// только карточка, о которой герой говорит сейчас, — так видна иерархия
// «закрыта / читается / открыта».
swap(`.tour-back { position: absolute; inset: 0; display: grid; place-items: center; border-radius: 16px;
  background: repeating-linear-gradient(135deg, \${T.ui} 0 14px, #42A5F5 14px 28px); }
.tour-back i { display: grid; place-items: center; width: clamp(34px, 7dvh, 48px); aspect-ratio: 1;
  border-radius: 50%; background: rgba(255,255,255,.92); color: \${T.uiDk};
  font-size: clamp(20px, 4dvh, 28px); font-weight: 900; line-height: 1; font-style: normal; }`,
`/* Рубашка курса HTML: тёплая бумага в точку (как пиксели экрана Коди), белый
   значок «?» и метка </> в углу. Оранжевый здесь только в знаке вопроса: цветом
   светится карточка, которую читают сейчас. Значок дышит — карточка ждёт, а не
   выключена; у соседних карточек дыхание идёт со сдвигом. */
.tour-back { position: absolute; inset: 0; display: grid; place-items: center; border-radius: 16px; overflow: hidden;
  background:
    radial-gradient(rgba(\${T.shadowBase},.13) 1.3px, transparent 1.9px) 0 0 / 14px 14px,
    linear-gradient(160deg, #FDFCFA 0%, #F1EEE8 100%);
  box-shadow: inset 0 0 0 1.5px rgba(\${T.shadowBase},.08); }
.tour-back::after { content: '</>'; position: absolute; right: 10px; bottom: 8px;
  font: 800 12px/1 'JetBrains Mono', ui-monospace, monospace; color: \${T.ink3}; }
.tour-back i { display: grid; place-items: center; width: clamp(38px, 7.5dvh, 52px); aspect-ratio: 1;
  border-radius: 50%; background: \${T.paper}; color: \${T.uiDk};
  font-size: clamp(20px, 4dvh, 28px); font-weight: 900; line-height: 1; font-style: normal;
  box-shadow: 0 2px 0 rgba(\${T.shadowBase},0.06), 0 8px 18px -10px rgba(\${T.shadowBase},.45),
    inset 0 0 0 2px rgba(255,79,40,.14);
  animation: backBreath 2.8s ease-in-out infinite; }
.tour-card:nth-child(2) .tour-back i { animation-delay: .45s; }
.tour-card:nth-child(3) .tour-back i { animation-delay: .9s; }
.tour-card:nth-child(4) .tour-back i { animation-delay: 1.35s; }
@keyframes backBreath { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.07); } }
@media (prefers-reduced-motion: reduce) { .tour-back i { animation: none; } }`);

// ГОЛОС ПО ЯЗЫКУ УРОКА — свой голос на каждом языке (23.11.2026 — модуль Bootstrap, заказчик: «если узбекский то
// agoC45V78njTIxYzwmSb, если русский TQ8rsxkw0HvhV0iDpqG5, если английский то 8IbUB2LiiCZ85IJAHNnZ»; 24.11.2026 — так же
// HTML, CSS и «ИИ», заказчик: «да, сделай так же для html css и ии»). Голос уходит в обоих параметрах сервиса, voice_id и voice.
const bsSwap = swap;
bsSwap(`const TTS_VOICE_ID = 'agoC45V78njTIxYzwmSb';`, `const TTS_VOICE_ID = 'agoC45V78njTIxYzwmSb';
// Голос по языку урока (Bootstrap — 23.11.2026, HTML, CSS, «ИИ» — 24.11.2026): uz Davronbek, ru и en — свои; язык не распознан — узбекский.
const TTS_VOICE_BY_LANG = { uz: 'agoC45V78njTIxYzwmSb', ru: 'TQ8rsxkw0HvhV0iDpqG5', en: '8IbUB2LiiCZ85IJAHNnZ' };
const ttsVoiceFor = (lang) => TTS_VOICE_BY_LANG[lang] || TTS_VOICE_ID;`);
bsSwap(`url += '&voice_id=' + encodeURIComponent(TTS_VOICE_ID);`, `url += '&voice_id=' + encodeURIComponent(ttsVoiceFor(lang));`);
bsSwap(`url += '&voice=' + encodeURIComponent(TTS_VOICE_ID);`, `url += '&voice=' + encodeURIComponent(ttsVoiceFor(lang));`);
bsSwap(`//     voice_id и voice — голос курса TTS_VOICE_ID (Davronbek), оба параметра.`, `//     voice_id и voice — голос по языку урока (ttsVoiceFor: uz Davronbek, ru, en — свои), оба параметра.`);
writeFileSync(root + 'canon/html/canon-v1.jsx', text);
// Курс CSS строится на том же каноне, что HTML (заказчик, 05.11.2026: «как html редактор возьмём»):
// canon/css/canon-v1.jsx — дословная копия, чтобы sync-canon / check-canon работали и для уроков CSS.
writeFileSync(root + 'canon/css/canon-v1.jsx', text);
// Модуль «ИИ» — на каноне CSS (11.11.2026); своя папка нужна, чтобы sync-canon / check-canon работали и для него.
mkdirSync(root + 'canon/ai', { recursive: true });
writeFileSync(root + 'canon/ai/canon-v1.jsx', text);
// Модуль Bootstrap — на том же каноне (19.11.2026); своя папка — чтобы sync-canon / check-canon работали и для него.
mkdirSync(root + 'canon/bootstrap', { recursive: true });
writeFileSync(root + 'canon/bootstrap/canon-v1.jsx', text);
// Модуль Tilda — копия канона Bootstrap (24.11.2026: голос по языку урока; модуль идёт после Bootstrap).
mkdirSync(root + 'canon/tilda', { recursive: true });
writeFileSync(root + 'canon/tilda/canon-v1.jsx', text);
// Модуль JavaScript — тот же канон (26.11.2026: облик «Редактор», как HTML и CSS; голос по языку урока).
mkdirSync(root + 'canon/javascript', { recursive: true });
writeFileSync(root + 'canon/javascript/canon-v1.jsx', text);
// Курс «Git и GitHub» — тот же канон (11.12.2026: облик «Редактор», голос по языку урока; курс идёт после JavaScript).
mkdirSync(root + 'canon/git', { recursive: true });
writeFileSync(root + 'canon/git/canon-v1.jsx', text);
// Курс React — тот же канон (14.12.2026: облик «Редактор», голос по языку урока; курс идёт после Git).
mkdirSync(root + 'canon/react', { recursive: true });
writeFileSync(root + 'canon/react/canon-v1.jsx', text);
// Курс «Telegram-бот» — тот же канон (15.12.2026: облик «Редактор», голос по языку урока; курс идёт после Git, без кода).
mkdirSync(root + 'canon/telegram', { recursive: true });
writeFileSync(root + 'canon/telegram/canon-v1.jsx', text);
console.log('canon/html/canon-v1.jsx —', out.length, 'строк');

function swapTts() {
  // Голос героя — мужской (заказчик, 19.10.2026): и запрос к сервису, и запасной
  // голос браузера берут пол отсюда.
  swap(`const VOICE = { bot: 'f' };`, `const VOICE = { bot: 'm' };   // КУРС HTML: мужской голос (заказчик, 19.10.2026)`);
  swap(`  uz: "[O'zbekcha talaffuz] ",`, `  uz: "[O'zbekcha tallaffuz] ",   // КУРС HTML: так, как требует сервис озвучки`);
  // АДРЕС ЗАПРОСА — КАК У ЭТАЛОНА МАТЕМАТИКИ (Dars01), который озвучивается в LMS.
  // URLSearchParams кодировал пробелы знаком «+»: сервис, раскодирующий текст
  // как эталон, получал «[Русское+произношение]+Привет!» — маркер не узнавался.
  // Теперь пробел — %20, квадратные скобки маркера — как есть, затем g, затем
  // lesson_id и lesson_name (META урока, название на языке ученика).
  // Пол голоса: если LMS передала voiceGender, он главнее голоса реплики.
  swap(`const buildTtsUrl = (base, text, gender) => {
  if (!base) return '';
  const p = new URLSearchParams({ text: String(text).slice(0, 1000), g: gender === 'm' ? 'm' : 'f' });
  return base.replace(/\\/+$/, '') + '/api/tts?' + p.toString();
};`, `// КУРС HTML: голос от LMS (пропс voiceGender, как у эталона математики).
let LMS_VOICE = null;
const setLmsVoice = (g) => { LMS_VOICE = g === 'm' || g === 'f' ? g : null; };
// КУРС HTML: адрес — ровно как у эталона математики (пробел — %20, скобки
// маркера — как есть) + lesson_id и lesson_name из META урока.
const ttsEnc = (s) => encodeURIComponent(String(s)).replace(/%5B/g, '[').replace(/%5D/g, ']');
const buildTtsUrl = (base, text, gender, lang) => {
  if (!base) return '';
  // Мужской голос во всех уроках курса (заказчик, 19.10.2026: «голос пацана»);
  // voiceGender от LMS голос курса не меняет.
  const g = 'm';
  let url = base.replace(/\\/+$/, '') + '/api/tts?text=' + ttsEnc(String(text).slice(0, 1000)) + '&g=' + g;
  const meta = typeof META !== 'undefined' && META ? META : null;
  if (meta && meta.lessonId) {
    url += '&lesson_id=' + encodeURIComponent(meta.lessonId);
    const t = meta.lessonTitle || {};
    const name = t[lang] || t.ru || '';
    if (name) url += '&lesson_name=' + encodeURIComponent(name);
  }
  return url;
};`);
  swap(`buildTtsUrl(ttsApiBase, markLang(clean, lang), gender || 'f')`, `buildTtsUrl(ttsApiBase, markLang(clean, lang), gender || 'f', lang)`);
  swap(`buildTtsUrl(ttsApiBase, markLang(clean, lang), 'f')`, `buildTtsUrl(ttsApiBase, markLang(clean, lang), 'f', lang)`);
  // Аудиоэлемент — как у эталона: crossOrigin = 'anonymous'.
  swap(`    if (!elRef.current) { const a = new Audio(); a.preload = 'auto'; elRef.current = a; }`,
    `    if (!elRef.current) { const a = new Audio(); a.preload = 'auto'; a.crossOrigin = 'anonymous'; elRef.current = a; }`);
  // ПРОВЕРКА «ТИШИНЫ» НЕ ГЛУШИТ МЕДЛЕННЫЙ СЕРВИС. Раньше через 0,9 с после
  // старта звук, который сервис ещё не успел прислать, обрывался и заменялся
  // голосом браузера. Эталон математики так не делает. Теперь замена — только
  // при настоящей ошибке загрузки; от вечного ожидания страхует таймер ниже.
  swap(`                  const silent = !a.duration || Number.isNaN(a.duration) || a.currentTime < 0.05;`,
    `                  const silent = !!a.error || a.networkState === 3;   // КУРС HTML: только настоящая ошибка`);
}

// КАК ЭТАЛОН МАТЕМАТИКИ (Dars01): звук пробуется СРАЗУ, без ожидания касания.
// Урок открывают нажатием в LMS, iframe получает allow="autoplay", и браузер
// обычно разрешает звук с первой фразы. Канон Курса 0 до первого касания звук
// даже не пробовал — первые реплики шли текстом, и урок «молчал» на старте.
// Теперь: тихая проба на общей дорожке; разрешил — говорим сразу и считаем,
// что касание было; не разрешил — прежний путь (текст, касание, фраза заново).
function swapAutoplay() {
  swap(`      if (!gesturedRef.current) {
        setFailed(true);
        const guard = setTimeout(finish, est);
        timers.current.push(guard);
        gestureWait.current = () => {
          gestureWait.current = null;
          if (done) return;
          clearTimeout(guard);
          setFailed(false);
          play();
        };
        return;
      }
      play();`, `      const waitGesture = () => {
        setFailed(true);
        const guard = setTimeout(finish, est);
        timers.current.push(guard);
        gestureWait.current = () => {
          gestureWait.current = null;
          if (done) return;
          clearTimeout(guard);
          setFailed(false);
          play();
        };
      };
      if (!gesturedRef.current) {
        // КУРС HTML: сначала тихая проба автозапуска — как в эталоне математики.
        // Проба — на отдельном элементе: общую дорожку экран при открытии
        // останавливает (stop), и пауза оборвала бы пробу. Запретом считается
        // только отказ браузера (NotAllowedError), а не обрыв.
        const a0 = ttsApiBase && onRef.current && typeof Audio !== 'undefined' ? new Audio() : null;
        if (!a0) { waitGesture(); return; }
        let settled = false;
        const allowed = () => {
          if (settled) return;
          settled = true;
          gesturedRef.current = true;
          unlocked.current = true;
          setGestured(true);
          setFailed(false);
          if (!done) play();
        };
        const blocked = () => { if (settled) return; settled = true; if (!done) waitGesture(); };
        try {
          a0.src = SILENT_WAV;
          const pr = a0.play();
          if (pr && pr.then) {
            pr.then(allowed, (err) => (err && err.name === 'NotAllowedError' ? blocked() : allowed()));
            timers.current.push(setTimeout(blocked, 1500));
          } else allowed();
        } catch (e) { blocked(); }
        return;
      }
      play();`);
  // Голос не помечается «недоступным» заранее: с сервисом озвучки урок сначала
  // пробует звук и только при отказе показывает реплику текстом. Иначе первая
  // фраза печаталась в облаке, даже когда уже звучала.
  swap(`  const [failed, setFailed] = useState(true);   // до первого касания голоса нет`,
    `  const [failed, setFailed] = useState(!ttsApiBase);   // КУРС HTML: с сервисом — сначала проба звука`);
  swap(`  useEffect(() => { if (!gestured) setFailed(true); }, [ttsApiBase, gestured]);`,
    `  useEffect(() => { if (!gestured && !ttsApiBase) setFailed(true); }, [ttsApiBase, gestured]);`);
}

// ДИАГНОСТИКА ОЗВУЧКИ В КОНСОЛИ (14.10.2026). По внешнему виду урока не понять,
// почему звучит голос браузера: LMS не передала ttsApiBase или сервис не
// ответил звуком. Три строки в консоли с префиксом [TTS] отвечают на это сразу.
function swapTtsDiag() {
  swap(`  const warmed = useRef(new Set());   // адреса фраз, уже заказанных сервису (см. warm)
`, `  const warmed = useRef(new Set());   // адреса фраз, уже заказанных сервису (см. warm)
  // КУРС HTML: диагностика — пришёл ли адрес сервиса озвучки.
  useEffect(() => {
    try { console.info('[TTS] ttsApiBase: ' + (ttsApiBase ? ttsApiBase : '(не передан — урок говорит голосом браузера)')); } catch (e) { /* no-op */ }
  }, [ttsApiBase]);
`);
  swap(`          if (tryLocal()) return;
          setFailed(true);
          waitThen(est);
        };
        const tryPlay = () => {`, `          // КУРС HTML: диагностика — сервис не отдал звук, переходим на резерв.
          try {
            console.warn('[TTS] сервис не отдал звук (ошибка ' + (a.error ? a.error.code : '—') + '): ' + a.src
              + ' — ' + (localVoiceOk() ? 'включаю голос браузера' : 'показываю текст'));
          } catch (e) { /* no-op */ }
          if (tryLocal()) return;
          setFailed(true);
          waitThen(est);
        };
        const tryPlay = () => {`);
  swap(`            a.src = url + (attempt > 1 ? '&r=' + attempt : '');`, `            a.src = url + (attempt > 1 ? '&r=' + attempt : '');
            // КУРС HTML: диагностика — первый запрос к сервису виден в консоли.
            if (!_ttsFirstLogged) { _ttsFirstLogged = true; try { console.info('[TTS] запрос к сервису: ' + a.src); } catch (e) { /* no-op */ } }`);
  swap(`let LMS_VOICE = null;`, `let LMS_VOICE = null;
let _ttsFirstLogged = false;   // диагностика: первый запрос к сервису — в консоль`);
}

// ПОДСКАЗКА ПРИ БЕЗДЕЙСТВИИ (заказчик, 15.10.2026): «ученик не должен сидеть
// и не понимать, что делать». Каркас экрана сам замечает, что ребёнок ничего
// не делает, пока герой молчит, и показывает, куда нажать, — без голоса.
//   8 с  — если «Дальше» открыта, она подпрыгивает; иначе качается лампочка
//          подсказки в шапке и сразу загораются светодиоды на месте действия
//          (там, где экран их ставит, — useIdleLed);
//   20 с — к той же кнопке приходит рука-указатель.
// Любое касание, клавиша или ввод сбрасывают отсчёт; пока герой говорит,
// отсчёт стоит. Работает на каждом экране с навигацией — во всех уроках курса.
function swapIdleCoach() {
  swap(`const Led = ({ on }) => (on ? <span className="led" aria-hidden="true"><i /></span> : null);
`, `const Led = ({ on }) => (on ? <span className="led" aria-hidden="true"><i /></span> : null);

// КУРС HTML: ПОДСКАЗКА ПРИ БЕЗДЕЙСТВИИ (заказчик, 15.10.2026). Ребёнок молчит
// и ничего не трогает, пока герой не говорит, — экран показывает, куда нажать.
// Уровень 1 (8 с): подпрыгивает открытая «Дальше», а если она закрыта —
// качается лампочка подсказки и загораются светодиоды на месте действия.
// Уровень 2 (20 с): к той же кнопке приходит рука-указатель.
// Сброс — по любому касанию, клавише или вводу. Отсчёт идёт без перерисовок:
// состояние меняется только при смене уровня, иначе каждая буква в редакторе
// перерисовывала бы весь экран.
const IDLE_COACH_MS = [8000, 20000];
function useIdleCoach(active, speaking) {
  const [lv, setLv] = useState(0);
  const lvRef = useRef(0);
  useEffect(() => {
    const set = (v) => { if (lvRef.current !== v) { lvRef.current = v; setLv(v); } };
    if (!active || speaking || typeof window === 'undefined') { set(0); return undefined; }
    let t1 = null;
    let t2 = null;
    const arm = () => {
      clearTimeout(t1); clearTimeout(t2); set(0);
      t1 = setTimeout(() => {
        set(1);
        // «Дальше» закрыта — значит, дело на экране: светодиоды на месте действия.
        if (!document.querySelector('.stage-nav .btn-ready')) pulseHint();
      }, IDLE_COACH_MS[0]);
      t2 = setTimeout(() => set(2), IDLE_COACH_MS[1]);
    };
    arm();
    const evs = ['pointerdown', 'keydown', 'input', 'wheel'];
    evs.forEach((e) => window.addEventListener(e, arm, true));
    return () => { clearTimeout(t1); clearTimeout(t2); evs.forEach((e) => window.removeEventListener(e, arm, true)); };
  }, [active, speaking]);
  return lv;
}
`);
  swap(`  useEffect(() => { _hintText = hint || null; return () => { _hintText = null; }; }, [hint]);
  return (
    <div className={'stage' + (heroFixed ? ' stage-hero-fixed' : '') + (hideSpeaker ? ' stage-bare' : '')
      + (speaking ? ' is-speaking' : '')}>`, `  useEffect(() => { _hintText = hint || null; return () => { _hintText = null; }; }, [hint]);
  // КУРС HTML: подсказка при бездействии — см. useIdleCoach.
  const idle = useIdleCoach(!!nav, speaking);
  return (
    <div className={'stage' + (heroFixed ? ' stage-hero-fixed' : '') + (hideSpeaker ? ' stage-bare' : '')
      + (speaking ? ' is-speaking' : '') + (idle ? ' is-idle is-idle-' + idle : '')}>`);
  swap(`const CANON_UI_CSS = \`
`, `const CANON_UI_CSS = \`
/* КУРС HTML: ПОДСКАЗКА ПРИ БЕЗДЕЙСТВИИ (useIdleCoach). Зовёт ровно одна
   кнопка: открытая «Дальше», а если она закрыта — лампочка подсказки. */
.stage.is-idle:not(:has(.stage-nav .btn-ready)) .ctl-hint { position: relative;
  animation: idleHint 1.5s ease-in-out infinite; }
@keyframes idleHint {
  0%, 100% { transform: none; box-shadow: 0 0 0 0 rgba(192,138,18,.5); }
  20% { transform: scale(1.14) rotate(-10deg); }
  40% { transform: scale(1.14) rotate(8deg); }
  60% { transform: none; box-shadow: 0 0 0 12px rgba(192,138,18,0); } }
.stage.is-idle .stage-nav .btn-ready { animation: idleNext 1.3s ease-in-out infinite; }
@keyframes idleNext {
  0%, 100% { transform: none; box-shadow: 0 3px 0 \${T.uiDk}, 0 0 0 0 rgba(255,79,40,.45); }
  30% { transform: translateY(-6px); }
  55% { transform: none; box-shadow: 0 3px 0 \${T.uiDk}, 0 0 0 12px rgba(255,79,40,0); } }
/* Рука-указатель (уровень 2): под лампочкой пальцем вверх, над «Дальше» —
   пальцем вниз. Рисунок — иконка pointer (Lucide, ISC). */
.stage.is-idle-2:not(:has(.stage-nav .btn-ready)) .ctl-hint::after,
.stage.is-idle-2 .stage-nav .btn-ready::before {
  content: ''; position: absolute; z-index: 30; width: 38px; height: 38px; pointer-events: none;
  background: no-repeat center / contain url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23fff' stroke='%23292524' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15V4a2 2 0 0 1 4 0v5.5V9a2 2 0 0 1 4 0v1a2 2 0 0 1 4 0z'/%3E%3Cpath d='M11 9.5V13M15 10v3M19 11v2'/%3E%3C/svg%3E");
  filter: drop-shadow(0 4px 6px rgba(\${T.shadowBase},.35)); }
.stage.is-idle-2:not(:has(.stage-nav .btn-ready)) .ctl-hint::after {
  top: calc(100% + 2px); left: 50%; margin-left: -12px; animation: idleHandUp .9s ease-in-out infinite; }
.stage.is-idle-2 .stage-nav .btn-ready::before {
  bottom: calc(100% + 4px); left: 50%; margin-left: -14px; animation: idleHandDown .9s ease-in-out infinite; }
@keyframes idleHandUp { 0%, 100% { transform: translateY(6px); } 50% { transform: translateY(0); } }
@keyframes idleHandDown { 0%, 100% { transform: rotate(180deg) translateY(6px); } 50% { transform: rotate(180deg) translateY(0); } }
@media (prefers-reduced-motion: reduce) {
  .stage.is-idle .ctl-hint, .stage.is-idle .stage-nav .btn-ready,
  .stage.is-idle-2 .ctl-hint::after, .stage.is-idle-2 .stage-nav .btn-ready::before { animation: none; } }

`);
}

// ГОЛОС В ШАПКЕ ВМЕСТО ГЕРОЯ (заказчик, 15.10.2026): на экранах, где Коди
// отнимает место и контент не помещается, урок ставит Stage проп voiceTop.
// ТОЛЬКО НА ТЕЛЕФОНЕ (уточнение заказчика): на узком экране и на телефоне лёжа
// герой скрыт (как stage-bare: пузырь жив и ведёт озвучку), а в шапке, рядом
// с подсказкой, — кружок с головой Коди и волнами голоса (с v4, 17.10.2026;
// раньше — кружок с полосками, как в практике). На ноутбуке места хватает —
// строка героя на месте, в шапке Коди нет.
function swapVoiceTop() {
  swap(`const Stage = ({ children, eyebrow, screen, total, nav, speaker, overlay, heroFixed, done, hideSpeaker, hint }) => {`,
    `const Stage = ({ children, eyebrow, screen, total, nav, speaker, overlay, heroFixed, done, hideSpeaker, hint, voiceTop }) => {`);
  swap(`(hideSpeaker ? ' stage-bare' : '')`, `(hideSpeaker ? ' stage-bare' : '') + (voiceTop ? ' stage-voicetop' : '')`);
  swap(`              <ExitBtn />
`, `              <ExitBtn />
              {speaker && !hideSpeaker ? <VoiceDot pose={speaker.pose} /> : null}
`);
  // Коди v4 (17.10.2026): в шапке — тот же кружок с головой Коди и волнами
  // голоса, только размером со служебную кнопку.
  swap(`const PauseBtn = ({ done }) => {`, `// КУРС HTML: Коди в шапке, рядом с подсказкой. На телефоне он живёт здесь
// всегда (заказчик, 17.10.2026: «на телефоне — возле кнопки подсказки»), на
// ноутбуке спрятан — там Коди справа снизу. Тот же кружок с головой: лицо
// держит эмоцию реплики, вокруг бегут волны, пока звучит голос.
const VoiceDot = ({ pose }) => {
  const audio = useAudio();
  return (
    <span className="ctl-voice kodi-dot" aria-hidden="true">
      <RobotSVG pose={pose || 'explain'} talking={!!(audio && audio.playing)} waveAmp={1.6} />
    </span>
  );
};

const PauseBtn = ({ done }) => {`);
  swap(`/* UI-09: служебные кнопки`, `/* КУРС HTML: Коди в шапке вместо строки героя (Stage voiceTop) — только на
   телефоне: узкий экран или телефон лёжа. На ноутбуке строка героя на месте,
   в шапке его нет. Строка прячется, но не размонтируется: пузырь ведёт озвучку. */
.stage-voicetop .ctl-voice { display: none; }
.kodi-dot { width: var(--ctl); height: var(--ctl); flex: 0 0 auto; place-items: center; }
.kodi-dot .kodi-av { width: 100%; }
/* Волны у маленького кружка в шапке скромнее — не наезжают на полосу прогресса. */
.kodi-dot .kodi-waves { transform: scale(.8); }
@media (max-width: 719px), (orientation: landscape) and (max-height: 500px) {
  .stage-voicetop .ctl-voice { display: grid; }
  .stage-voicetop .speaker-wrap { position: absolute; width: 1px; height: 1px; padding: 0; margin: 0;
    overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
  .stage-voicetop .stage-content { grid-column: 1 / -1; }
}
/* КУРС HTML: невысокий ноутбук (окно 700–860 px) — кружок Коди чуть меньше
   крупного яруса: на окне 720 px ~72 px. На ноутбуке Коди всегда на месте. */
@media (min-width: 760px) and (min-height: 700px) and (max-height: 860px) {
  .lesson-root { --av: clamp(68px, min(9vw, 10dvh), 96px); }
}

/* UI-09: служебные кнопки`);
}

// ПРАЗДНИК ПОХВАЛЫ (заказчик, 16.10.2026): «вау, классно получилось» вместо
// сухого «ты сам сделал», и к похвале — хлопушки с конфетти и аплодисменты.
// 1) Похвала из общего набора — живая и неформальная, без форм рода на RU.
// 2) sfx('cheer') — аплодисменты: короткие всплески шума через полосовой
//    фильтр вразнобой, как у зала, и светлый аккорд поверх. Без файлов.
// 3) celebrate() — конфетти из нижних углов и аплодисменты. Сам срабатывает,
//    когда герой хвалит (sayNow с позой cheer или celebrate), не чаще раза
//    в 2,5 с. Слой рисуется в Shell, касаний не ловит; при «меньше движения»
//    конфетти нет, звук остаётся.
function swapCelebrate() {
  swap(`const PRAISE = {
  uz: ['To‘g‘ri!', 'Barakalla!', 'Ajoyib!', 'Ofarin!'],
  ru: ['Правильно!', 'Молодец!', 'Отлично!', 'Точно!'],
  en: ['Correct!', 'Well done!', 'Nice!', 'Exactly!']
};`, `const PRAISE = {
  uz: ['Voy, zo‘r!', 'Ana! Chiqdi!', 'Super!', 'Qoyil!', 'Ura!', 'Zo‘r-ku!'],
  ru: ['Вау, классно!', 'Есть! Получилось!', 'Супер!', 'Огонь!', 'Ура!', 'Вот это да!'],
  en: ['Wow, awesome!', 'Yes! You did it!', 'Super!', 'Brilliant!', 'Hooray!', 'Amazing!']
};`);
  swap(`function sfx(kind, enabled) {`, `let _clapBuf = null;
function sfx(kind, enabled) {`);
  swap(`    else if (kind === 'boot') { beep(330, 0.10, 0, 'sine', 0.05); beep(440, 0.12, 0.09, 'sine', 0.05); beep(587, 0.22, 0.19, 'sine', 0.05); }`,
`    else if (kind === 'boot') { beep(330, 0.10, 0, 'sine', 0.05); beep(440, 0.12, 0.09, 'sine', 0.05); beep(587, 0.22, 0.19, 'sine', 0.05); }
    // КУРС HTML: АПЛОДИСМЕНТЫ — хлопки зала вразнобой и аккорд «победы».
    else if (kind === 'cheer') {
      const sr = ctx.sampleRate;
      if (!_clapBuf || _clapBuf.sampleRate !== sr) {
        _clapBuf = ctx.createBuffer(1, Math.floor(sr * 0.05), sr);
        const d = _clapBuf.getChannelData(0);
        for (let k = 0; k < d.length; k += 1) d[k] = (Math.random() * 2 - 1) * Math.pow(1 - k / d.length, 3);
      }
      const N = 28;
      for (let k = 0; k < N; k += 1) {
        const when = (k / N) * 1.3 + Math.random() * 0.07;
        const env = Math.sin(Math.PI * Math.min(1, (when + 0.1) / 1.5));
        const src = ctx.createBufferSource(); src.buffer = _clapBuf;
        src.playbackRate.value = 0.8 + Math.random() * 0.45;
        const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1000 + Math.random() * 1000; bp.Q.value = 0.8;
        const g = ctx.createGain(); g.gain.value = 0.08 + 0.16 * env;
        src.connect(bp); bp.connect(g); g.connect(ctx.destination);
        src.start(t0 + when);
      }
      beep(784, 0.12, 0, 'triangle', 0.05); beep(988, 0.12, 0.1, 'triangle', 0.05); beep(1319, 0.3, 0.2, 'sine', 0.05);
    }`);
  swap(`// 7. ЖУРНАЛ ОТВЕТОВ, ПАМЯТЬ ЭКРАНОВ И СОХРАНЁННЫЙ ПРОГРЕСС`, `// КУРС HTML: ПРАЗДНИК ПОХВАЛЫ — хлопушки и аплодисменты (см. build-canon.mjs).
const _celebSubs = new Set();
let _celebLast = 0;
function celebrate() {
  const now = Date.now();
  if (now - _celebLast < 2500) return;
  _celebLast = now;
  sfx('cheer', true);
  _celebSubs.forEach((f) => { try { f(); } catch (e) { /* no-op */ } });
}
// КУРС HTML: КОНФЕТТИ (заказчик, 17.10.2026: «хлопушки очень некрасивые —
// переделай полностью»). Без нарисованных конусов: из нижних углов экрана
// вылетают конфетти — дугой вверх и к середине, тормозят в воздухе и плавно
// падают, кружась и переворачиваясь. Четыре вложенных слоя на кусочек: по X
// (полёт с торможением), по Y (вверх — потом падение с ускорением), лёгкое
// покачивание и сам кусочек, который вертится в 3D. Всё — CSS, кусочки
// посчитаны заранее (одинаковые при каждом показе), касаний слой не ловит.
const CELEB_COLORS = ['#FF4F28', '#FFB703', '#4CC9F0', '#7C5CFF', '#2EC4B6', '#FF7AA2', '#FFD166', '#06D6A0'];
const CELEB_SHAPES = [[8, 13, 2], [9, 9, 2], [8, 8, 50], [5, 18, 3], [10, 6, 2]];
const CELEB_BITS = (() => {
  const out = [];
  const r = (k, m) => { const x = Math.sin(k * 12.9898 + m * 78.233) * 43758.5453; return x - Math.floor(x); };
  for (let k = 0; k < 64; k += 1) {
    const side = k % 2;
    const sh = CELEB_SHAPES[Math.floor(r(k, 7) * CELEB_SHAPES.length)];
    out.push({ side, c: CELEB_COLORS[Math.floor(r(k, 6) * CELEB_COLORS.length)], w: sh[0], h: sh[1], br: sh[2],
      x: (side ? -1 : 1) * Math.round(14 + r(k, 1) * 62),          // vw: насколько залетит к середине
      up: -Math.round(46 + r(k, 2) * 38),                           // vh: высота дуги
      d: +(2.3 + r(k, 3) * 1.1).toFixed(2), delay: +(r(k, 4) * 0.28).toFixed(2),
      spin: +(0.7 + r(k, 5) * 0.9).toFixed(2), rz: Math.round(r(k, 8) * 360), sway: +(0.7 + r(k, 9) * 0.6).toFixed(2) });
  }
  return out;
})();
const CELEB_CSS = \`
.celeb { position: fixed; inset: 0; z-index: 70; pointer-events: none; overflow: hidden; perspective: 600px; }
.cf { position: absolute; bottom: 4vh; will-change: transform, opacity;
  animation: cfX var(--d) cubic-bezier(.1,.62,.28,1) var(--dl) both, cfFade var(--d) linear var(--dl) both; }
.cf.is-l { left: -10px; }
.cf.is-r { right: -10px; }
.cf-y { animation: cfY var(--d) linear var(--dl) both; }
.cf-s { animation: cfSway var(--sw) ease-in-out var(--dl) infinite alternate; }
.cf-p { display: block; width: var(--w); height: var(--h); border-radius: var(--br); background: var(--c);
  box-shadow: inset 0 -2px 0 rgba(0,0,0,.12); transform-style: preserve-3d;
  animation: cfFlip var(--sp) linear var(--dl) infinite; }
@keyframes cfX { from { transform: translateX(0); } to { transform: translateX(var(--x)); } }
@keyframes cfY {
  0% { transform: translateY(0); animation-timing-function: cubic-bezier(.18,.82,.4,1); }
  30% { transform: translateY(var(--up)); animation-timing-function: cubic-bezier(.55,0,.9,.55); }
  100% { transform: translateY(12vh); } }
@keyframes cfSway { from { transform: translateX(-7px) rotate(-8deg); } to { transform: translateX(7px) rotate(8deg); } }
@keyframes cfFlip { from { transform: rotateZ(var(--rz)) rotateX(0) rotateY(0); }
  to { transform: rotateZ(calc(var(--rz) + 360deg)) rotateX(720deg) rotateY(360deg); } }
@keyframes cfFade { 0%, 82% { opacity: 1; } 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .celeb { display: none; } }
\`;
function CelebrateLayer() {
  const [burst, setBurst] = useState(0);
  useEffect(() => {
    let t = null;
    const f = () => { setBurst((v) => v + 1); clearTimeout(t); t = setTimeout(() => setBurst(0), 3900); };
    _celebSubs.add(f);
    return () => { _celebSubs.delete(f); clearTimeout(t); };
  }, []);
  if (!burst) return null;
  return (
    <div className="celeb" key={burst} aria-hidden="true">
      <style>{CELEB_CSS}</style>
      {CELEB_BITS.map((b, k) => (
        <i key={k} className={'cf is-' + (b.side ? 'r' : 'l')}
          style={{ '--x': b.x + 'vw', '--up': b.up + 'vh', '--d': b.d + 's', '--dl': b.delay + 's' }}>
          <i className="cf-y" style={{ display: 'block' }}>
            <i className="cf-s" style={{ display: 'block', '--sw': b.sway + 's' }}>
              <i className="cf-p" style={{ '--w': b.w + 'px', '--h': b.h + 'px', '--br': b.br + (b.br === 50 ? '%' : 'px'), '--c': b.c, '--sp': b.spin + 's', '--rz': b.rz + 'deg' }} />
            </i>
          </i>
        </i>
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 7. ЖУРНАЛ ОТВЕТОВ, ПАМЯТЬ ЭКРАНОВ И СОХРАНЁННЫЙ ПРОГРЕСС`);
  swap(`    const item = { text, pose: pose || 'point', who: who || 'bot' };`, `    const item = { text, pose: pose || 'point', who: who || 'bot' };
    // КУРС HTML: похвала героя — с хлопушками и аплодисментами.
    if (pose === 'cheer' || pose === 'celebrate') celebrate();`);
  swap(`                  {children}
                </div>
              </PageProvider>`, `                  {children}
                  <CelebrateLayer />
                </div>
              </PageProvider>`);
}

// КОДИ v4 — ТОЛЬКО ГОЛОВА В КРУГЕ (заказчик, 17.10.2026): «пусть остаётся только
// голова, эмоции — лицом; голову — внутрь кружка, а вокруг кружка — волны, как
// у Алисы и Siri; больше места — контенту, а не роботу». Рисунок и волны — в
// canon/html/hero-tail.part.jsx. Здесь — строка героя:
// 1) пока звучит голос, рядом с героем больше нет кружка с полосками: кружок с
//    головой сам показывает речь волнами;
// 2) --av — теперь диаметр кружка, а не ширина рамки робота с телом: строка
//    героя стала ниже вдвое (телефон ~58 px вместо ~110 px);
// 3) постоянная высота строки героя (heroFixed) — по кружку.
function swapKodiHead() {
  swap(`          {/* Полоски — только индикатор «робот говорит». Кнопкой повтора они
              больше не являются: управление озвучкой одно, в шапке. */}
          <span className={'speaker-voice' + (speaking ? ' is-on' : '')} aria-hidden="true">
            <span className="sv-bars"><i /><i /><i /><i /><i /></span>
          </span>
`, `          {/* КУРС HTML: речь показывают волны вокруг кружка с головой Коди —
              отдельного кружка с полосками больше нет. */}
`);
  swap(`.stage-hero-fixed .speaker { min-height: calc(var(--av) * 1.368); }`,
    `.stage-hero-fixed .speaker { min-height: var(--av); }`);
  swap(`  --av: clamp(66px, min(22vw, 13dvh), 138px);`,
    `  /* КУРС HTML: Коди v4 — диаметр кружка с головой (волны выходят за него). */
  --av: clamp(54px, min(16vw, 9dvh), 70px);`);
  swap(`  .lesson-root { --gap-stack: clamp(7px, 1.3dvh, 12px); --av: clamp(74px, min(23.4vw, 14.5dvh), 126px); }`,
    `  .lesson-root { --gap-stack: clamp(7px, 1.3dvh, 12px); --av: clamp(48px, min(15vw, 9dvh), 60px); }`);
  swap(`    /* Те же 1.165 к рамке: сам робот прежнего размера, поле вокруг больше. */
    --av: clamp(124px, min(29vw, 19.9dvh), 275px);`,
    `    /* КУРС HTML: кружок Коди v4 на крупном ярусе. */
    --av: clamp(72px, min(9vw, 10.5dvh), 108px);`);
  swap(`  .lesson-root { --av: clamp(46px, 13dvh, 62px); --gap-stack: 8px; --bar-y: 5px; }`,
    `  .lesson-root { --av: clamp(40px, 11dvh, 52px); --gap-stack: 8px; --bar-y: 5px; }`);
  // 4) МЕСТО КОДИ (заказчик, 17.10.2026): «на компе голова Коди — справа снизу
  //    экрана, чуть крупнее (и на планшете); на телефоне — сверху, а кнопки
  //    сверху и сам Коди — с правой стороны».
  //    · Телефон (до 759 px): кнопки шапки прижаты вправо, Коди — в шапке
  //      рядом с подсказкой (заказчик: «на телефоне — возле кнопки
  //      подсказки»). Строки героя под шапкой нет; без звука там остаётся
  //      только облако реплики, хвостиком вверх-вправо — к Коди.
  //    · Планшет и компьютер (от 760 px, кроме телефона лёжа): строки героя
  //      сверху нет — кружок стоит в правом нижнем углу, чуть выше нижней
  //      панели и у самого правого края экрана (заказчик: «чуть выше нижней
  //      панели и ближе к правой части»). Облако реплики (без звука) —
  //      строкой над кнопками, слева от Коди: оно не ложится поверх задания.
  //      Со звуком строка пустая; на экране уже 1200 px у содержания снизу
  //      запас на высоту кружка, на широком Коди стоит в поле справа.
  swap(`/* UI-09: служебные кнопки`, `/* КУРС HTML: МЕСТО КОДИ (заказчик, 17.10.2026) — телефон: в шапке у подсказки;
   планшет и компьютер: справа снизу, крупнее. */
.chrome-side { margin-left: auto; }
.ctl-voice { display: none; }
@media (max-width: 759px) {
  .ctl-voice { display: grid; }
  /* Вокруг кружка — место для волн: они не прячутся под кнопку подсказки.
     Волны здесь крупнее (waveAmp у VoiceDot) и плотнее — кружок маленький. */
  .kodi-dot { position: relative; z-index: 1; width: clamp(46px, 13vw, 52px); height: clamp(46px, 13vw, 52px);
    margin-inline: 14px 18px; }
  .kodi-dot .kodi-waves { transform: none; }
  .kodi-dot .kodi-wave { opacity: .5; }
  .kodi-dot .kodi-wave-2 { opacity: .62; }
  .kodi-dot .kodi-wave-3 { opacity: .8; }
  .speaker-av { display: none; }
  .stage:not(:has(.speaker-bubble)) > .speaker-wrap { position: absolute; width: 1px; height: 1px; padding: 0; margin: 0;
    overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
  .speaker-bot .speaker-bubble { border-radius: 18px 6px 18px 18px;
    box-shadow: 0 2px 0 rgba(58,53,48,0.05), 0 12px 26px -16px rgba(58,53,48,0.5), inset -3px 0 0 #FF4F28; }
}
@media (min-width: 760px) and (min-height: 501px) {
  .lesson-root { --av: clamp(84px, min(10vw, 13dvh), 128px); }
  .stage-content { order: 2; }
  .speaker-wrap { order: 3; position: relative; padding-top: 0; padding-bottom: clamp(8px, 1.2dvh, 14px); background: transparent; }
  .stage-nav { order: 4; }
  .speaker, .stage-hero-fixed .speaker { flex-direction: row-reverse; min-height: 0; animation: none; }
  /* Без анимации влёта: строка героя пересоздаётся на каждой реплике, и
     кружок в углу «выпрыгивал» бы заново (а в части браузеров застревал
     полупрозрачным на первом кадре). Коди в углу просто стоит. */
  .speaker-av { position: absolute; z-index: 30; right: clamp(16px, 1.8vw, 32px); bottom: calc(var(--av) * .12 + 4px);
    animation: none; }
  .speaker-bot .speaker-bubble { flex: 0 1 auto; margin-right: calc(var(--av) + clamp(16px, 2vw, 30px));
    max-width: min(640px, 72%); max-height: min(20dvh, 180px); border-radius: 24px 24px 8px 24px;
    box-shadow: 0 2px 0 rgba(58,53,48,0.05), 0 16px 34px -16px rgba(58,53,48,0.55), inset 0 -3px 0 #FF4F28; }
  .stage:has(> .speaker-wrap):not(:has(.speaker-bubble)) .stage-content { padding-bottom: calc(var(--av) + 10px); }
  .stage-content.has-speaker::before { max-height: clamp(4px, 30dvh, 260px); }
}
/* Широкий экран: справа от колонки содержания хватает поля — Коди стоит в
   нём и ничего не закрывает, запас снизу не нужен; облако — к правому краю
   колонки, рядом с Коди. */
@media (min-width: 1200px) and (min-height: 501px) {
  .stage:has(> .speaker-wrap):not(:has(.speaker-bubble)) .stage-content { padding-bottom: 6px; }
  .speaker-bot .speaker-bubble { margin-right: 0; }
}

/* UI-09: служебные кнопки`);
}

// ЭМОЦИИ ГОЛОСА (заказчик, 17.10.2026): «все реплики — эмоциональными, ярко и
// живо, чтобы приятно было слушать». Сервис озвучки работает на ElevenLabs:
// модели v3 и v4 понимают теги подачи в квадратных скобках ([excited],
// [laughs], [reassuring] …). Тег ставит сам движок перед отправкой — по смыслу
// реплики, — в той же функции, что ставит маркер языка. Поэтому:
//   · тексты уроков не меняются, на экране тегов нет;
//   · прогрев и сама реплика уходят одной и той же строкой (кэш сервиса);
//   · голос браузера (запасной) тегов не получает.
// Выключатель — TTS_EMOTION (модели v2 и Flash тегов не знают и прочли бы их).
function swapEmotion() {
  swap(`const markLang = (text, lang) => {
  const s = String(text || '');
  if (!s) return s;
  return (LANG_MARK[lang] || LANG_MARK.ru) + s;
};`, `// КУРС HTML: ЭМОЦИИ ГОЛОСА — тег подачи ElevenLabs (v3/v4) по смыслу реплики.
// Решение детерминированное: одна и та же реплика всегда получает один и тот
// же тег — прогрев и озвучка совпадают. Правила — по началу фразы:
//   ошибся сам Коди → [embarrassed]; большая победа → [very excited] [laughs];
//   «ого» → [gasps] [amazed]; похвала → [excited] (+ [laughs] или [chuckles]
//   у двух похвал из трёх); «почти», подсказка → [reassuring]; привет →
//   [cheerful]; прощание → [warmly]; вопрос → [curious]; с «!» → [upbeat];
//   остальное (рассказ, объяснение) → [friendly].
// Узбекский (правка текстов урока 1, 17.10.2026): финал «Tabriklayman!» —
// большая победа; спокойные начала разбора ошибки «Yana bir qarang:» и
// «E’tibor bering:» — [reassuring], как «Qarang:» и «Hechqisi yo‘q».
const TTS_EMOTION = true;
const EMO_W = (words) => new RegExp('^(?:' + words.join('|') + ')(?=[\\\\s!,.?…:;]|$)', 'i');
const EMO = {
  oops: { ru: /^(?:ой|упс)(?=[\\s!,.]|$)|кажется, я /i, uz: /o‘xshayman|adashdim|chalkashtirdim/i, en: /^(?:oops|uh-oh)(?=[\\s!,.]|$)|i think i (?:put|mixed|made)/i },
  big: { ru: EMO_W(['ура', 'это было мощно', 'вот это да']), uz: EMO_W(['ura', 'bu kuchli', 'qoyil', 'tabriklayman']), en: EMO_W(['hooray', 'that was epic', 'look at that']) },
  wow: { ru: EMO_W(['ого', 'ух ты', 'вот оно']), uz: /^(?:voy,|ajab|mana u!)/i, en: EMO_W(['whoa', 'there it is']) },
  win: { ru: EMO_W(['есть', 'огонь', 'супер', 'вау', 'класс', 'бомба', 'чётко', 'четко', 'точно', 'в точку', 'получилось', 'отлично', 'круто', 'красота', 'идеально', 'готово', 'собрано', 'спасибо', 'дожали', 'верно', 'да', 'нашлось', 'сработало', 'правильно', 'вот так', 'работает']),
    uz: EMO_W(['ana', 'zo‘r', 'zo‘r-ku', 'super', 'voy', 'klass', 'bomba', 'aniq', 'aynan nishonga', 'aynan', 'chiqdi', 'mukammal', 'ajoyib', 'tayyor', 'yig‘ildi', 'rahmat', 'barakalla', 'ofarin', 'to‘g‘ri', 'ha', 'topildi', 'ishladi', 'ishlayapti']),
    en: EMO_W(['yes', 'awesome', 'super', 'wow', 'cool', 'boom', 'spot on', 'nailed it', 'perfect', 'great', 'built', 'thanks', 'got it', 'done', 'right', 'nice', 'found it', 'it works', 'correct']) },
  soft: { ru: EMO_W(['почти', 'ничего', 'смотри:', 'хорошая попытка', 'уже близко', 'не страшно']), uz: EMO_W(['deyarli', 'hechqisi', 'qarang:', 'yana bir qarang:', 'e’tibor bering:', 'yaxshi urinish', 'yaqin qoldi']),
    en: EMO_W(['almost', 'no worries', 'look:', 'good try', "you're close", 'so close']) },
  hello: { ru: EMO_W(['привет']), uz: EMO_W(['salom']), en: EMO_W(['hi', 'hello']) },
  bye: { ru: /до встречи|до скорого/i, uz: /ko‘rishguncha|xayr/i, en: /see you|goodbye/i }
};
const emoHash = (s) => { let h = 0; for (let i = 0; i < s.length; i += 1) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h); };
const emoTag = (text, lang) => {
  // 21.12.2026: в текстах апостроф ASCII (zo'r), в правилах — ‘ (zo‘r): сравниваем в одном виде.
  const s0 = String(text || '').trim();
  const s = lang === 'uz' ? s0.replace(/['ʻʼ’]/g, '‘') : s0;
  const L = EMO.win[lang] ? lang : 'ru';
  const is = (k) => EMO[k][L].test(s);
  if (is('oops')) return '[embarrassed] ';
  if (is('big')) return '[very excited] [laughs] ';
  if (is('wow')) return '[gasps] [amazed] ';
  if (is('win')) { const r = emoHash(s) % 3; return '[excited] ' + (r === 0 ? '[laughs] ' : r === 1 ? '[chuckles] ' : ''); }
  if (is('soft')) return '[reassuring] ';
  if (is('hello')) return '[cheerful] ';
  if (is('bye')) return '[warmly] ';
  if (/\\?$/.test(s)) return '[curious] ';
  if (/!$/.test(s)) return '[upbeat] ';
  return '[friendly] ';
};
// КУРС HTML: УЗБЕКСКИЙ ГОЛОС (заказчик, 19.10.2026: «с озвучкой проблемы»). Как в
// уроках с хорошей узбекской озвучкой (11-класс, 1-класс): обычный апостроф в oʻ, gʻ
// и tutuq belgisi — ‘ ’ ʻ ʼ уходят в сервис как '. Теги эмоций остаются (заказчик).
// Текст на экране не меняется; прогрев и реплика идут одной строкой.
const ttsApos = (s, lang) => (lang === 'uz' ? s.replace(/[‘’ʻʼ]/g, "'") : s);
const markLang = (text, lang) => {
  const s = ttsApos(String(text || ''), lang);
  if (!s) return s;
  return (LANG_MARK[lang] || LANG_MARK.ru) + (TTS_EMOTION ? emoTag(String(text || ''), lang) : '') + s;
};`);
}

// УЗБЕКСКИЙ ТЕМП (заказчик, 19.10.2026: «слишком быстро говорит, как будто без
// пауз»). Только для узбекского, текст на экране и эмоции не меняются:
//   А. тире в реплике уходит в сервис точкой, а не запятой — голос делает
//      остановку («html — butun sahifa» звучит как две фразы);
//   Б. после реплики пауза 800 мс вместо 400.
// Скорость самого голоса задаёт сервер платформы — её из урока не поставить.
function swapUzPace() {
  swap(`const sanitizeForTts = (text) =>
  String(text || '')
    .replace(/\\*\\*/g, '')
    .replace(/[«»"“”]/g, '')
    .replace(/\\s*→\\s*/g, ', ')
    .replace(/\\s*—\\s*/g, ', ')`, `const sanitizeForTts = (text, lang) =>
  String(text || '')
    .replace(/\\*\\*/g, '')
    .replace(/[«»"“”]/g, '')
    .replace(/\\s*→\\s*/g, ', ')
    // КУРС HTML: в узбекском тире — остановка (точка), иначе голос не делает паузы.
    .replace(/\\s*—\\s*/g, lang === 'uz' ? '. ' : ', ')`);
  swap(`    const clean = sanitizeForTts(text);`, `    const clean = sanitizeForTts(text, lang);`);
  swap(`      const clean = sanitizeForTts(t);`, `      const clean = sanitizeForTts(t, lang);`);
  swap(`      await sleep(400);`, `      // КУРС HTML: узбекскому — пауза после реплики длиннее (заказчик, 19.10.2026).
      await sleep(lang === 'uz' ? 800 : 400);`);
}

// СЛОВО УЧЕНИКА — ТОЛЬКО НА ЭКРАНЕ (24.11.2026). Разбор ошибки показывает введённое учеником («Браузер не знает
// такого свойства: backgroud»), но в озвучку оно не идёт: иначе каждая опечатка — новая фраза для сервиса, новая
// генерация на каждого ученика. Урок оборачивает вставку ученика невидимыми метками U+2063 … U+2064 (`sayHide(x)`
// или прямо в шаблоне: '…: \u2063{p}\u2064.'); перед озвучкой метка вырезается вместе с кавычками «» и стоящим перед
// ней «:» или тире. Шаблон пишется так, чтобы и без вставки вышло целое предложение. Реплики без метки не меняются
// ни на знак — их прежняя озвучка в кэше сервиса остаётся действительной.
function swapSayHide() {
  swap(`const sanitizeForTts = (text, lang) =>
  String(text || '')
`, `// Слово ученика (между U+2063 и U+2064) видно на экране, но не звучит — см. swapSayHide в tools/build-canon.mjs.
const SAY_HIDE_RE = /[ \\t]*[:—–]?[ \\t]*[«"“]?\\u2063[^\\u2064]*\\u2064[»"”]?/g;
const sayHideCut = (s) => (s.indexOf('\\u2063') < 0 ? s : s.replace(SAY_HIDE_RE, '').replace(/[ \\t]+([.,!?;:])/g, '$1').replace(/([.!?])[.,;:]+/g, '$1'));
const sayHide = (x) => '\\u2063' + String(x == null ? '' : x) + '\\u2064';
const sanitizeForTts = (text, lang) =>
  sayHideCut(String(text || ''))
`);
}

// РЕЧЬ БЕЗ ПОМЕТОК ЯЗЫКА ВНУТРИ ФРАЗЫ (24.11.2026, переход на ElevenLabs v4 Turbo). Наборы уроков (b16EnWords,
// kzTagWord, TAG_SAY) готовили английские слова так: «[English pronunciation] tag [O'zbekcha tallaffuz]-ini»,
// h1 — «H one», img — «I M G». Заказчик: «убираем это… не нужно показывать, что это слово читается на английском;
// tag берём как teg: tegi, tegini». Перед отправкой в сервис канон приводит речь к обычному тексту, как в образце
// заказчика («html tegidan boshlanadi… sarlavha uchun h1, matn uchun p, rasm uchun img… btn-solid va theme-primary»):
//   · пометки языка внутри фразы убираются, английское слово остаётся как написано;
//   · узбекский «tag» + окончание — снова «teg» слитно: tag-i → tegi, tag-ini → tegini, tag-larni → teglarni;
//     окончание у другого английского слова — через дефис (Copy-ni, Bootstrap-da);
//   · H one…H six → h1…h6, H T M L → HTML, I M G → img, S R C → src, U L / O L / L I → ul / ol / li.
// Пометка языка в начале реплики (markLang) и тег эмоции остаются — их ставит канон после этой обработки.
function swapTtsPlain() {
  swap(`const sanitizeForTts = (text, lang) =>
  sayHideCut(String(text || ''))
`, `// Речь без пометок языка внутри фразы и без чтения по буквам — см. swapTtsPlain в tools/build-canon.mjs.
const TTS_LANG_TAG = "\\\\[(?:English pronunciation|O['‘’ʻʼ]zbekcha tallaffuz|Русское произношение)\\\\]";
const TTS_EN_SEG = new RegExp("\\\\[English pronunciation\\\\]\\\\s*([^\\\\[]*?)\\\\s*" + TTS_LANG_TAG + "(?:(-[A-Za-z'‘’ʻʼ]+)|\\\\s+(ni|ga|da|dan|ning|dagi|lar|larni|larga|larda)(?![A-Za-z'‘’ʻʼ]))?", 'g');
const TTS_NUM = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6 };
const ttsPlain = (s, lang) => {
  let t = String(s || '');
  if (t.indexOf('[') >= 0) {
    t = t.replace(TTS_EN_SEG, (all, words, suf, suf2) => {
      let w = words;
      if (lang === 'uz') w = w.replace(/(^|[^A-Za-z])tag(?![A-Za-z])/g, '$1teg');
      const s2 = suf ? suf.slice(1) : suf2;
      if (!s2) return w;
      return /teg$/.test(w) && lang === 'uz' ? w + s2.toLowerCase() : w + '-' + s2;
    });
    t = t.replace(new RegExp('\\\\s*' + TTS_LANG_TAG + '\\\\s*', 'g'), ' ');
  }
  if (lang === 'uz') {
    t = t.replace(/(^|[^A-Za-z'‘’ʻʼ-])tag-([a-z'‘’ʻʼ]+)/g, '$1teg$2').replace(/(^|[^A-Za-z'‘’ʻʼ-])tag(?![A-Za-z'‘’ʻʼ-])/g, '$1teg');
    t = t.replace(/(^\\s*|[.!?]\\s+)teg/g, '$1Teg');   // в начале предложения — с большой буквы, как на экране
  }
  t = t.replace(/\\bH (one|two|three|four|five|six)\\b/g, (all, n) => 'h' + TTS_NUM[n])
    .replace(/\\bH T M L\\b/g, 'HTML').replace(/\\bI M G\\b/g, 'img').replace(/\\bS R C\\b/g, 'src')
    .replace(/\\bU L\\b/g, 'ul').replace(/\\bO L\\b/g, 'ol').replace(/\\bL I\\b/g, 'li');
  // 15.12.2026: квадратные скобки кода (inv[1], team[i].name, NodeList []) сервис озвучки принимает за теги эмоций
  // и не озвучивает реплику — в голос они уходят словами, на экране код прежний.
  if (/[\\[\\]]/.test(t)) {
    const QB = { uz: [' kvadrat qavsda ', "bo'sh kvadrat qavs", ' nuqta '], ru: [', в квадратных скобках ', 'пустые квадратные скобки', ' точка '], en: [', in square brackets ', 'empty square brackets', ' dot '] }[lang] || [' ', '', ' '];
    for (let k = 0; k < 3 && /\\[[^\\[\\]]*\\]/.test(t); k += 1) {
      t = t.replace(/\\[\\s*\\]/g, ' ' + QB[1] + ' ').replace(/\\[([^\\[\\]]+)\\](?=\\.[A-Za-z_])\\./g, (all, x) => QB[0] + x.trim() + QB[2])
        .replace(/\\[([^\\[\\]]+)\\]/g, (all, x) => QB[0] + x.trim() + ' ');
    }
    t = t.replace(/[\\[\\]]/g, ' ').replace(/ ,/g, ',');
  }
  return t.replace(/[ \\t]+([.,!?;:])/g, '$1').replace(/[ \\t]{2,}/g, ' ');
};
const sanitizeForTts = (text, lang) =>
  ttsPlain(sayHideCut(String(text || '')), lang)
`);
}

// ── ОЗВУЧКА ПОД ELEVENLABS v4 TURBO (25.11.2026) ──────────────────────────────────────────────────────────
// Разбор «Голос Коди» (сравнение v3 / v4 / v4 turbo на 11 репликах урока 1): turbo прочитал все реплики без ошибок.
// Как в записях turbo из разбора, в сервис уходит только тег эмоции и текст:
//   · пометка языка в начале реплики ОСТАЁТСЯ (заказчик, 25.11.2026: «[O'zbekcha tallaffuz] эта штука нам нужна»),
//     и язык дополнительно — параметром адреса language_code=uz|ru|en;
//   · model_id=eleven_v4_turbo — подсказка сервису (модель выбирает сервер платформы; лишний параметр он не читает);
//   · в узбекском «HTML» — «eych-ti-em-el» (как в разборе), «teg» — уже в swapTtsPlain;
//   · TTS_RATE 1,0 — браузер больше не растягивает запись (0,9 было поправкой на быстрый v3).
// 26.11.2026: в конец каждой реплики, которая уходит в сервис озвучки, — невидимый пробел нулевой ширины (U+200B).
// На экране ничего нет, а для сервиса это новый текст: старые записи (v3) не берутся из кэша, реплики записываются
// заново (v4 turbo). Если реплика уже кончается этим знаком (урок 36 ставит его сам), второй не добавляется.
// Знак не убирать: без него сервис снова отдаст старые записи.
function swapTtsFresh() {
  swap(`  let url = base.replace(/\\/+$/, '') + '/api/tts?text=' + ttsEnc(String(text).slice(0, 1000)) + '&g=' + g;`,
    `  // 26.11.2026: невидимый знак в конце — новая запись у сервиса (swapTtsFresh в tools/build-canon.mjs).
  const fresh = String(text).slice(0, 999);
  let url = base.replace(/\\/+$/, '') + '/api/tts?text=' + ttsEnc(fresh.slice(-1) === '\\u200B' ? fresh : fresh + '\\u200B') + '&g=' + g;`);
}

function swapTtsV4Turbo() {
  swap(`  if (TTS_AUTH.k) url += '&k=' + encodeURIComponent(TTS_AUTH.k);
  return url;`, `  // 25.11.2026 (v4 turbo): язык — параметром, модель — подсказкой сервису.
  url += '&language_code=' + (/^(uz|ru|en)$/.test(lang) ? lang : 'uz') + '&model_id=eleven_v4_turbo';
  if (TTS_AUTH.k) url += '&k=' + encodeURIComponent(TTS_AUTH.k);
  return url;`);
  swap(`const TTS_RATE = 0.9;   // КУРС HTML (16.11.2026): темп голоса Коди — 0,9 (swapSlowVoice в tools/build-canon.mjs)`,
    `const TTS_RATE = 1;   // 25.11.2026 (v4 turbo): обычный темп; 0,9 (16.11.2026) было поправкой на быстрый v3`);
  swap(`  return t.replace(/[ \\t]+([.,!?;:])/g, '$1').replace(/[ \\t]{2,}/g, ' ');
};
const sanitizeForTts`, `  // 25.11.2026 (v4 turbo): узбекское «HTML» — как в разборе «Голос Коди» (имя файла index.html не трогаем).
  if (lang === 'uz') t = t.replace(/(^|[^.\\w/<])HTML(?![\\w.])/gi, '$1eych-ti-em-el');
  return t.replace(/[ \\t]+([.,!?;:])/g, '$1').replace(/[ \\t]{2,}/g, ' ');
};
const sanitizeForTts`);
}

// ── ЗНАЧКИ И ЭМОДЗИ В РЕЧИ (09.12.2026) ─────────────────────────────────────────────────────────────────────
// В репликах Bootstrap (урок «Navbar») Коди говорил «☰ tugmasi» — значок уходил в сервис как есть: ElevenLabs его
// пропускал, фраза звучала с дырой, а студия подготовленной озвучки такие реплики не записывала. Теперь перед озвучкой
// ☰ — словами на языке урока, а эмодзи и прочие картинки-значки (и невидимые склейки эмодзи) вырезаются. На экране всё
// прежнее. Реплики без значков уходят в сервис тем же текстом, что и раньше (их записи не меняются).
function swapTtsSymbols() {
  swap(`  if (lang === 'uz') t = t.replace(/(^|[^.\\w/<])HTML(?![\\w.])/gi, '$1eych-ti-em-el');
  return t.replace(`, `  if (lang === 'uz') t = t.replace(/(^|[^.\\w/<])HTML(?![\\w.])/gi, '$1eych-ti-em-el');
  // 09.12.2026: ☰ — словами («кнопка ☰» → «кнопка меню»), эмодзи — прочь (swapTtsSymbols в tools/build-canon.mjs).
  if (t.indexOf('\\u2630') >= 0) {
    const menuW = lang === 'ru' ? 'меню' : lang === 'en' ? 'menu' : 'menyu';
    t = t.replace(/\\u2630(\\s+)(tugma|кнопк|button)/gi, menuW + '$1$2')
      .replace(/(tugma\\S*|кнопк\\S*|button)(\\s+)\\u2630/gi, '$1$2' + menuW)
      .replace(/(нажа\\S*|нажм\\S*|жм\\S*)(\\s+)\\u2630/gi, '$1$2кнопку меню')
      .replace(/\\u2630/g, lang === 'ru' ? 'кнопка меню' : lang === 'en' ? 'the menu button' : 'menyu tugmasi')
      .replace(/(^\\s*|[.!?]\\s+)(menyu|меню|кнопк|the menu)/g, (all, p, w) => p + w.charAt(0).toUpperCase() + w.slice(1));
  }
  t = t.replace(/[ \\t]*[\\u{1F000}-\\u{1FAFF}\\u{2600}-\\u{27BF}\\u{2B50}\\u{2B55}\\u{FE0F}\\u{200D}\\u{20E3}]+/gu, '');
  return t.replace(`);
}

// ── ПОХВАЛА И РАЗБОР — ДВЕ РЕПЛИКИ (10.12.2026) ─────────────────────────────────────────────────────────────────
// Разбор команды платформы «Озвучка похвалы»: по контракту ZIP v2 звучит только фраза, которая целиком записана в
// исходнике урока. Урок склеивал похвалу с разбором (joinL) в одну строку — такой строки в исходнике нет, и после
// ответа Коди молчал. Теперь:
//   · банки PRAISE и ENCOURAGE — массивы троек { uz, ru, en } (сборщик платформы находит каждую фразу), апостроф ASCII;
//   · joinL на экране даёт тот же текст, а между частями ставит невидимый U+2060 (SAY_PART);
//   · speak() режет реплику по SAY_PART и проигрывает части подряд, каждую отдельным запросом — каждая часть есть в
//     исходнике целиком; stop() и abort() обрывают и хвост частей;
//   · warm() греет части по отдельности; в сам сервис U+2060 не уходит.
function swapSayParts() {
  swap(`const PRAISE = {
  uz: ['Voy, zo‘r!', 'Ana! Chiqdi!', 'Super!', 'Qoyil!', 'Ura!', 'Zo‘r-ku!'],
  ru: ['Вау, классно!', 'Есть! Получилось!', 'Супер!', 'Огонь!', 'Ура!', 'Вот это да!'],
  en: ['Wow, awesome!', 'Yes! You did it!', 'Super!', 'Brilliant!', 'Hooray!', 'Amazing!']
};`, `// 10.12.2026 (контракт ZIP v2): каждая фраза — своя тройка { uz, ru, en }, чтобы сборщик платформы её записал.
const PRAISE = [
  { uz: "Voy, zo'r!", ru: 'Вау, классно!', en: 'Wow, awesome!' },
  { uz: 'Ana! Chiqdi!', ru: 'Есть! Получилось!', en: 'Yes! You did it!' },
  { uz: 'Super!', ru: 'Супер!', en: 'Super!' },
  { uz: 'Qoyil!', ru: 'Огонь!', en: 'Brilliant!' },
  { uz: 'Ura!', ru: 'Ура!', en: 'Hooray!' },
  { uz: "Zo'r-ku!", ru: 'Вот это да!', en: 'Amazing!' }
];`);
  swap(`const ENCOURAGE = {
  uz: ['Yana bir bor urinib ko‘ring.', 'Diqqat bilan qarang.', 'Yaqin qoldingiz. Shoshilmang.'],
  ru: ['Попробуй ещё раз.', 'Посмотри внимательно.', 'Уже близко. Не спеши.'],
  en: ['Try once more.', 'Take a closer look.', 'You are close. No rush.']
};`, `const ENCOURAGE = [
  { uz: "Yana bir bor urinib ko'ring.", ru: 'Попробуй ещё раз.', en: 'Try once more.' },
  { uz: 'Diqqat bilan qarang.', ru: 'Посмотри внимательно.', en: 'Take a closer look.' },
  { uz: 'Yaqin qoldingiz. Shoshilmang.', ru: 'Уже близко. Не спеши.', en: 'You are close. No rush.' }
];`);
  swap(`const pickAll = (bank, idx) => {
  const out = {};
  LANGS.forEach((l) => { const a = bank[l] || bank.ru; out[l] = a[idx % a.length]; });
  return out;
};`, `const pickAll = (bank, idx) => Object.assign({}, bank[idx % bank.length]);`);
  swap(`// Склеить две многоязычные реплики в одну, по языкам. Нужно, чтобы похвала и
// разбор звучали одной фразой, а не двумя запросами к сервису озвучки подряд.
const joinL = (a, b) => {`, `// Склеить две многоязычные реплики в одну, по языкам. На экране — одна строка; между частями невидимый SAY_PART
// (U+2060): голос проигрывает части подряд, каждую отдельной записью (10.12.2026, контракт ZIP v2 — swapSayParts).
const SAY_PART = '\\u2060';
const joinL = (a, b) => {`);
  swap(`  LANGS.forEach((l) => { out[l] = [one(a, l), one(b, l)].filter(Boolean).join(' '); });
  return out;
};`, `  LANGS.forEach((l) => { out[l] = [one(a, l), one(b, l)].filter(Boolean).join(' ' + SAY_PART); });
  return out;
};`);
  swap(`const sanitizeForTts = (text, lang) =>
  ttsPlain(sayHideCut(String(text || '')), lang)`, `const sanitizeForTts = (text, lang) =>
  ttsPlain(sayHideCut(String(text || '').replace(/\\u2060/g, '')), lang)`);
  swap(`  const stop = useCallback(() => {
    const a = elRef.current;`, `  // 10.12.2026: поколение реплики из частей (joinL) — stop() и abort() обрывают и её хвост (swapSayParts).
  const partGen = useRef(0);
  const speakSelf = useRef(null);
  const stop = useCallback(() => {
    partGen.current += 1;
    const a = elRef.current;`);
  swap(`  const abort = useCallback(() => {
    const a = elRef.current;`, `  const abort = useCallback(() => {
    partGen.current += 1;
    const a = elRef.current;`);
  swap(`  const speak = useCallback((text, gender) => {
    const clean = sanitizeForTts(text, lang);`, `  const speak = useCallback((text, gender) => {
    // 10.12.2026: реплика из частей (joinL) — части подряд, каждая своей записью (swapSayParts).
    const raw = String(text || '');
    if (raw.indexOf('\\u2060') >= 0 && speakSelf.current) {
      const parts = raw.split('\\u2060').map((x) => x.trim()).filter(Boolean);
      const gen = partGen.current;
      return parts.reduce((p, x) => p.then(() => (partGen.current === gen ? speakSelf.current(x, gender) : undefined)), Promise.resolve());
    }
    const clean = sanitizeForTts(text, lang);`);
  swap(`    (texts || []).forEach((t) => {
      const clean = sanitizeForTts(t, lang);`, `    [].concat(...(texts || []).map((t0) => String(t0 || '').split('\\u2060'))).forEach((t) => {
      const clean = sanitizeForTts(t, lang);`);
  // Очередь реплик: реплика из частей (joinL) — несколько записей подряд; слово ученика (sayHide) вырезано уже здесь —
  // в голос уходит та же фраза, что записана в исходнике (шаблон без вставки), где бы её ни озвучивали.
  swap(`function useVoice(initial) {`, `// 10.12.2026 (контракт ZIP v2, swapSayParts): реплика → записи очереди. Части joinL — отдельные реплики, слово ученика
// вырезано (sayHideCut): голос получает фразу ровно такой, какой она записана в исходнике. Реплики без частей и без
// скрытого слова проходят как были (тот же объект).
const voiceItems = (text) => {
  const has = (v) => typeof v === 'string' && (v.indexOf('\\u2060') >= 0 || v.indexOf('\\u2063') >= 0);
  if (text == null) return [text];
  if (typeof text === 'string') {
    if (!has(text)) return [text];
    const a = text.split('\\u2060').map((x) => sayHideCut(x).trim()).filter(Boolean);
    return a.length ? a : [''];
  }
  if (typeof text !== 'object' || !Object.keys(text).some((k) => has(text[k]))) return [text];
  const ks = Object.keys(text);
  let n = 1;
  ks.forEach((k) => { if (typeof text[k] === 'string') n = Math.max(n, text[k].split('\\u2060').length); });
  const out = [];
  for (let j = 0; j < n; j += 1) {
    const o = {};
    ks.forEach((k) => {
      const v = text[k];
      if (typeof v !== 'string') { o[k] = v; return; }
      const a = v.split('\\u2060');
      o[k] = sayHideCut(a[j] || '').trim();
    });
    out.push(o);
  }
  return out;
};

function useVoice(initial) {`);
  swap(`    setList((l) => l.concat([{ text, pose: pose || 'rule', who: who || 'bot' }]));`,
    `    setList((l) => l.concat(voiceItems(text).map((t) => ({ text: t, pose: pose || 'rule', who: who || 'bot' }))));`);
  swap(`    const item = { text, pose: pose || 'point', who: who || 'bot' };`,
    `    const items = voiceItems(text).map((t) => ({ text: t, pose: pose || 'point', who: who || 'bot' }));`);
  swap(`    setList((l) => l.slice(0, busy ? i0 + 1 : i0).concat([item]));`,
    `    setList((l) => l.slice(0, busy ? i0 + 1 : i0).concat(items));`);
  swap(`  }, [ttsApiBase, lang, el]);

  // ПРОГРЕВ РЕПЛИК.`, `  }, [ttsApiBase, lang, el]);
  speakSelf.current = speak;

  // ПРОГРЕВ РЕПЛИК.`);
}

// ПРЕДОХРАНИТЕЛЬ ОТВЕТОВ СЧИТАЕТ ТИШИНУ (заказчик, 19.10.2026) — см. комментарий в функции.
function swapAnswerSafety() {
  swap(`function useCanAnswer(ready) {
  const audio = useAudio();
  const busy = ready !== undefined ? !ready : !!(audio && audio.playing);
  const [safety, setSafety] = useState(false);
  useEffect(() => {
    if (!busy) { setSafety(false); return undefined; }
    const id = setTimeout(() => setSafety(true), ANSWER_SAFETY_MS);
    return () => clearTimeout(id);
  }, [busy]);
  return !busy || safety;
}`, `function useCanAnswer(ready) {
  const audio = useAudio();
  const busy = ready !== undefined ? !ready : !!(audio && audio.playing);
  // КУРС HTML (заказчик, 19.10.2026: «на узбекском кнопки включаются до того,
  // как Коди заговорит»). Предохранитель считает только ТИШИНУ: пока голос
  // звучит или урок на паузе, отсчёт стоит, каждая новая реплика начинает его
  // заново. Раньше 9 с шли на всю очередь реплик сразу, и длинные узбекские
  // фразы (плюс время, пока сервис их озвучивает) открывали кнопки посреди
  // рассказа. Если озвучка умерла молча, через 9 с тишины кнопки откроются.
  const playing = !!(audio && audio.playing);
  const paused = !!(audio && audio.paused);
  const [safety, setSafety] = useState(false);
  useEffect(() => {
    if (!busy) { setSafety(false); return undefined; }
    if (playing || paused) { setSafety(false); return undefined; }
    const id = setTimeout(() => setSafety(true), ANSWER_SAFETY_MS);
    return () => clearTimeout(id);
  }, [busy, playing, paused]);
  return !busy || safety;
}`);
}

// СПОКОЙНЕЕ И ТОЧНЕЕ ПО СМЫСЛУ (заказчик, 21.10.2026: правка текстов и озвучки урока 1
// для узбекоязычных детей). Эмоции остаются (заказчик, 19.10.2026), но:
//   · без автоматического смеха и вздохов: похвала — [happy], «ого» — [amazed],
//     большая победа (финал) — [excited], без [laughs] / [chuckles] / [gasps];
//   · по смыслу, а не только по первому слову: разбор ошибки ученика узнаётся и по
//     словам внутри фразы («yetishmayapti», «noto‘g‘ri joy», «не хватает», «is missing» …)
//     и звучит спокойно — [reassuring]; признание собственной ошибки Коди («adashdim»,
//     «adashibman», «перепутал», «I put … wrong») — [embarrassed], а не восторг;
//   · «!» в конце инструкции больше не делает её бодро-восторженной — [friendly].
// Кнопка помощи по-узбекски — «Yordam» (понятнее ребёнку, чем «Maslahat»).
function swapCalmVoice() {
  swap(`  oops: { ru: /^(?:ой|упс)(?=[\\s!,.]|$)|кажется, я /i, uz: /o‘xshayman|adashdim|chalkashtirdim/i, en: /^(?:oops|uh-oh)(?=[\\s!,.]|$)|i think i (?:put|mixed|made)/i },`,
    `  oops: { ru: /^(?:ой|упс)(?=[\\s!,.]|$)|кажется, я |перепутал/i, uz: /o‘xshayman|adashdim|adashibman|chalkashtirdim|xato qilibman/i, en: /^(?:oops|uh-oh)(?=[\\s!,.]|$)|i think i (?:put|mixed|made)/i },
  // Разбор ошибки ученика — по словам внутри фразы (не только по началу).
  fix: { ru: /не хватает|стоит не там|это другое|это открывающий тег|не страшно|кладут не/i, uz: /yetishmayapti|noto‘g‘ri joy|bu ochuvchi teg|boshqa\\. bu yerga|hechqisi|demak u body ichida emas/i, en: /is missing|wrong place|that’s an opening tag|different word|no worries|not straight into/i },`);
  swap(`  if (is('oops')) return '[embarrassed] ';
  if (is('big')) return '[very excited] [laughs] ';
  if (is('wow')) return '[gasps] [amazed] ';
  if (is('win')) { const r = emoHash(s) % 3; return '[excited] ' + (r === 0 ? '[laughs] ' : r === 1 ? '[chuckles] ' : ''); }
  if (is('soft')) return '[reassuring] ';
  if (is('hello')) return '[cheerful] ';
  if (is('bye')) return '[warmly] ';
  if (/\\?$/.test(s)) return '[curious] ';
  if (/!$/.test(s)) return '[upbeat] ';
  return '[friendly] ';`, `  if (is('oops')) return '[embarrassed] ';
  if (is('soft') || is('fix')) return '[reassuring] ';
  if (is('big')) return '[excited] ';
  if (is('wow')) return '[amazed] ';
  if (is('win')) return '[happy] ';
  if (is('hello')) return '[cheerful] ';
  if (is('bye')) return '[warmly] ';
  if (/\\?$/.test(s)) return '[curious] ';
  return '[friendly] ';`);
  swap(`const HINT_BTN = { uz: 'Maslahat', ru: 'Подсказка', en: 'Hint' };`, `const HINT_BTN = { uz: 'Yordam', ru: 'Подсказка', en: 'Hint' };`);
}

// БЕЗ ОБЛАКА С ТЕКСТОМ РЕПЛИКИ (заказчик, 26.10.2026: «давай уберём вот эти
// штуки» — облако «Salom! Men Kodi…» под листом). Облако появлялось, когда
// голоса нет: до первого касания и при сбое озвучки. Теперь реплику никогда
// не печатаем — Коди говорит голосом, волны у кружка показывают речь, задание
// написано строкой на листе; текст реплики остаётся только для экранного
// диктора (sv-sr). Вёрстка «без облака» в каноне уже есть (:not(:has(.speaker-bubble))).
// Кружок Коди по нажатию повторяет реплику всегда, а не только без голоса.
function swapNoBubble() {
  swap(`      <span className="speaker-av" onClick={silent && !quiet ? replay : undefined}>`,
    `      <span className="speaker-av" onClick={!quiet ? replay : undefined}>`);
  swap(`      {quiet ? null : silent ? (
        <>`, `      {quiet ? null : (
        <>`);
  swap(`          <span className="sv-sr">{line}</span>
        </>
      ) : (
        <div className="speaker-bubble">{line}</div>
      )}`, `          <span className="sv-sr">{line}</span>
        </>
      )}`);
}

// ПЕРВАЯ РЕПЛИКА ЖДЁТ КАСАНИЯ, А НЕ «ПРОЖИВАЕТСЯ» МОЛЧА (заказчик, 27.10.2026:
// «Коди не сразу говорит или вообще не говорит, пока не тыкну его»). Браузер не
// отдаёт звук до первого касания внутри урока. Раньше реплика до касания
// показывалась облаком и через время своей длины закрывалась сама — урок шёл
// дальше. Облака больше нет, и ученик видел тишину: первые фразы урока не
// звучали никогда, а голос появлялся, только если ткнуть в Коди. Теперь:
//   · до первого касания реплика ждёт его без страховочного таймера и после
//     касания звучит с начала (таймер остаётся, только если голоса нет вовсе:
//     звук выключен или ни сервиса, ни голоса браузера);
//   · пока ждёт, кружок Коди зовёт нажать — расходятся оранжевые кольца;
//     первое касание где угодно включает голос.
function swapTapWait() {
  swap(`  const [gestured, setGestured] = useState(false);
`, `  const [gestured, setGestured] = useState(false);
  // КУРС HTML: реплика ждёт первого касания — кружок Коди зовёт нажать.
  const [tapWait, setTapWait] = useState(false);
`);
  swap(`      setGestured(true);
      unlock();`, `      setGestured(true);
      setTapWait(false);
      unlock();`);
  swap(`      const waitGesture = () => {
        setFailed(true);
        const guard = setTimeout(finish, est);
        timers.current.push(guard);
        gestureWait.current = () => {
          gestureWait.current = null;
          if (done) return;
          clearTimeout(guard);
          setFailed(false);
          play();
        };
      };`, `      const waitGesture = () => {
        setFailed(true);
        // КУРС HTML: голос возможен — ждём касания без таймера, реплика не
        // пропадает молча. Голоса нет вовсе — урок не запирается.
        const canVoice = onRef.current && (!!ttsApiBase || localVoiceOk());
        const guard = canVoice ? null : setTimeout(finish, est);
        if (guard) timers.current.push(guard);
        else setTapWait(true);
        gestureWait.current = () => {
          gestureWait.current = null;
          setTapWait(false);
          if (done) return;
          if (guard) clearTimeout(guard);
          setFailed(false);
          play();
        };
      };`);
  swap(`  return { speak, stop, abort, unlock, toggle, toggleMute, replay, warm, paused, replayNonce, on, muted, gestured, playing, failed };`,
    `  return { speak, stop, abort, unlock, toggle, toggleMute, replay, warm, paused, replayNonce, on, muted, gestured, playing, failed, tapWait };`);
  // Метка — на корне документа: так зовёт и Коди в строке героя, и кружок в
  // шапке (VoiceDot практик и телефона), не трогая замороженные помощники.
  swap(`  useEffect(() => () => timers.current.forEach(clearTimeout), []);
`, `  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  useEffect(() => {
    try { document.documentElement.classList.toggle('kodi-tap-wait', tapWait); } catch (e) { /* no-op */ }
  }, [tapWait]);
`);
  swap(`.speaker-av:active .kodi-av { transform: scale(.93); }
`, `.speaker-av:active .kodi-av { transform: scale(.93); }
/* КУРС HTML: реплика ждёт первого касания — от кружка расходятся кольца. */
.kodi-tap-wait .speaker-av .kodi-av::before, .kodi-tap-wait .speaker-av .kodi-av::after,
.kodi-tap-wait .kodi-dot .kodi-av::before, .kodi-tap-wait .kodi-dot .kodi-av::after {
  content: ''; position: absolute; inset: 2%; border-radius: 50%; pointer-events: none;
  border: 3px solid #FF4F28; opacity: 0; animation: kodiTapRing 1.8s ease-out infinite; }
.kodi-tap-wait .speaker-av .kodi-av::after, .kodi-tap-wait .kodi-dot .kodi-av::after { animation-delay: .9s; }
.kodi-tap-wait .speaker-av .kodi-av, .kodi-tap-wait .kodi-dot .kodi-av { animation: kodiTapNudge 1.8s ease-in-out infinite; }
@keyframes kodiTapRing { 0% { opacity: .85; transform: scale(1); } 100% { opacity: 0; transform: scale(1.45); } }
@keyframes kodiTapNudge { 0%, 100% { transform: scale(1); } 12% { transform: scale(1.07); } 24% { transform: scale(1); } }
`);
  swap(`  .kodi .kodi-glare { display: none; }
}`, `  .kodi .kodi-glare { display: none; }
  .kodi-tap-wait .speaker-av .kodi-av, .kodi-tap-wait .kodi-dot .kodi-av { animation: none; }
  .kodi-tap-wait .speaker-av .kodi-av::before, .kodi-tap-wait .kodi-dot .kodi-av::before { animation: none; opacity: .9; transform: scale(1.12); }
  .kodi-tap-wait .speaker-av .kodi-av::after, .kodi-tap-wait .kodi-dot .kodi-av::after { display: none; }
}`);
}

// ── ПОДГОТОВЛЕННАЯ ОЗВУЧКА (13.11.2026) ──────────────────────────────────────────────────────────
function swapPreparedVoice() {
  const cutT = (from, to, repl, what) => {
    const a = text.indexOf(from); const b = text.indexOf(to, a + 1);
    if (a < 0 || b < 0) throw new Error('Не найден участок: ' + what);
    text = text.slice(0, a) + repl + text.slice(b);
  };
  swap("import React, { useState, useEffect, useRef, useCallback, useMemo, useContext, createContext, useLayoutEffect } from 'react';",
    "import React, { useState, useEffect, useRef, useCallback, useMemo, useContext, createContext, useLayoutEffect } from 'react';\n" +
    "import { useAudio as useLessonAudio } from '@lesson/runtime';");
  swap(`//   · ttsApiBase — база сервиса озвучки:
//     GET {ttsApiBase}/api/tts?text=…&g=f&lesson_id=…&lesson_name=… отдаёт
//     (кодирование — как у эталона математики: пробел %20, скобки маркера как есть)
//     звук, HEAD по тому же адресу заранее синтезирует фразу (прогрев).
//     lesson_id и lesson_name берутся из META урока (название — на языке
//     ученика); student_uuid LMS уроку не передаёт
`, `//   · озвучка — «Подготовленная озвучка JSX» платформы (13.11.2026): реплики объявлены в
//     export const LESSON_AUDIO в конце урока (пишет tools/ovoz/ovoz.mjs), звук даёт useAudio
//     из '@lesson/runtime'. ttsApiBase урок больше не использует.
`);
  swap("let _ttsFirstLogged = false;   // диагностика: первый запрос к сервису — в консоль\n", '');
  cutT('// КУРС HTML: адрес — ровно как у эталона математики', '// ── РЕЗЕРВНЫЙ ГОЛОС БРАУЗЕРА', '', 'адрес сервиса озвучки');
  cutT('// ── РЕЗЕРВНЫЙ ГОЛОС БРАУЗЕРА', '// Реплики экрана для прогрева', String.raw`// ── ОЗВУЧКА: ПОДГОТОВЛЕННЫЕ ЗАПИСИ ПЛАТФОРМЫ (13.11.2026) ─────────────────────────────────────
// Урок не обращается к сервису и не говорит голосом браузера: реплики объявлены в LESSON_AUDIO
// (в конце урока), звук даёт платформа через useAudio из '@lesson/runtime'. speak(text) находит запись
// по тексту реплики (SPEECH_INDEX[язык]: чистый текст → id; склейку похвалы и разбора — по кускам),
// ставит очередь [{ speechId }] и ждёт конца. Записи нет (подстановка слов ученика) — реплика
// «проживается» молча по времени. Движок отдаёт тот же набор, что прежний: экраны не меняются.
const AudioCtx = createContext(null);
const useAudio = () => useContext(AudioCtx);
const AudioProvider = AudioCtx.Provider;
function speechIndexOf(lang) {
  const all = typeof SPEECH_INDEX !== 'undefined' ? SPEECH_INDEX : null;
  return (all && (all[lang] || all.ru)) || {};
}
function speechIdsOf(clean, lang) {
  const idx = speechIndexOf(lang);
  if (idx[clean]) return [idx[clean]];
  const keys = Object.keys(idx);
  const ids = [];
  let rest = clean;
  while (rest) {
    let best = null;
    keys.forEach((c) => {
      if (rest.indexOf(c) === 0 && (rest.length === c.length || rest.charAt(c.length) === ' ') && (!best || c.length > best.length)) best = c;
    });
    if (!best) return null;
    ids.push(idx[best]);
    rest = rest.slice(best.length).trim();
  }
  return ids.length ? ids : null;
}
function useAudioEngine(ttsApiBase, lang) {
  const [muted, setMuted] = useState(false);
  const mutedRef = useRef(false);
  mutedRef.current = muted;
  const [playing, setPlaying] = useState(false);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  const [gestured, setGestured] = useState(false);
  const [replayNonce, setReplayNonce] = useState(0);
  const [queue, setQueue] = useState([]);
  const pending = useRef(null);
  const seq = useRef(0);   // номер очереди — свой у каждого открытия урока (валидатор IT, Y09: без состояния уровня модуля)
  const lessonAudio = useLessonAudio(queue);
  const audioRef = useRef(lessonAudio);
  audioRef.current = lessonAudio;

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const h = () => setGestured(true);
    window.addEventListener('pointerdown', h, { once: true, capture: true });
    window.addEventListener('keydown', h, { once: true, capture: true });
    return () => { window.removeEventListener('pointerdown', h, { capture: true }); window.removeEventListener('keydown', h, { capture: true }); };
  }, []);

  const settle = useCallback(() => {
    const p = pending.current;
    if (!p) return;
    if (pausedRef.current) { p.timer = setTimeout(settle, 300); return; }
    clearTimeout(p.timer);
    pending.current = null;
    setPlaying(false);
    p.resolve();
  }, []);

  // Конец реплики — когда платформа перестала играть (с запасом: между кусками очереди бывает пауза).
  const isPlaying = !!(lessonAudio && (lessonAudio.isPlaying || lessonAudio.playing));
  useEffect(() => {
    const p = pending.current;
    if (!p) return undefined;
    if (isPlaying) { p.started = true; setPlaying(true); return undefined; }
    if (!p.started) return undefined;
    const t = setTimeout(() => { if (pending.current === p && !(audioRef.current.isPlaying || audioRef.current.playing)) settle(); }, 350);
    return () => clearTimeout(t);
  }, [isPlaying, settle]);

  const speak = useCallback((text) => {
    const clean = sanitizeForTts(text, lang);
    if (!clean) return Promise.resolve();
    if (pending.current) settle();
    const ids = speechIdsOf(clean, lang);
    if (!ids) { try { console.warn('[ovoz] LESSON_AUDIO da yozuv yo\'q: ' + clean); } catch (e) { /* no-op */ } }
    const est = estimateMs(clean);
    return new Promise((resolve) => {
      const p = { resolve, started: false, timer: null, ids };
      pending.current = p;
      // Записи нет, звук выключен или платформа не начала играть — реплика «проживается» по времени.
      p.timer = setTimeout(() => { if (pending.current === p && !p.started) settle(); }, ids && !mutedRef.current ? est + 4000 : est);
      if (ids) { seq.current += 1; const n = seq.current; setQueue(ids.map((id) => ({ speechId: id, n }))); }
    });
  }, [lang, settle]);

  const stop = useCallback(() => {
    try { if (audioRef.current && audioRef.current.stop) audioRef.current.stop(); } catch (e) { /* no-op */ }
    setQueue([]);
    settle();
  }, [settle]);
  const abort = useCallback(() => {
    try { if (audioRef.current && audioRef.current.stop) audioRef.current.stop(); } catch (e) { /* no-op */ }
    const p = pending.current;
    if (p) clearTimeout(p.timer);
    pending.current = null;
    setQueue([]);
    pausedRef.current = false; setPaused(false); setPlaying(false);
  }, []);
  const toggle = useCallback(() => {
    const next = !pausedRef.current;
    pausedRef.current = next;
    setPaused(next);
    const p = pending.current;
    if (next) { try { if (audioRef.current && audioRef.current.stop) audioRef.current.stop(); } catch (e) { /* no-op */ } setPlaying(false); if (p) p.started = false; }
    else if (p && p.ids) { seq.current += 1; const n = seq.current; setQueue(p.ids.map((id) => ({ speechId: id, n }))); }
  }, []);
  const toggleMute = useCallback(() => {
    setMuted((m) => { setSoundOff(!m); return !m; });
    try { if (audioRef.current && audioRef.current.toggleMute) audioRef.current.toggleMute(); } catch (e) { /* no-op */ }
  }, []);
  const replay = useCallback(() => setReplayNonce((n) => n + 1), []);
  const unlock = useCallback(() => { resumeSfx(); }, []);
  const warm = useCallback(() => {}, []);   // записи заранее грузит платформа
  useEffect(() => () => stop(), [stop]);
  return { speak, stop, abort, unlock, toggle, toggleMute, replay, warm, paused, replayNonce, on: !muted, muted, gestured, playing, failed: false };
}

`, 'движок озвучки');
}

// ── ОЗВУЧКА КАК В Dars001 (14.11.2026) ───────────────────────────────────────────────────────────────────
// Движок канона по ttsApiBase (swapTts, swapAutoplay, swapUzPace, swapEmotion…) + параметры адреса Dars001:
// voice_id (голос курса), student_uuid и ключ k — из пропсов LMS ttsKey и studentUuid / student_uuid
// (корень урока передаёт их в useLessonRoot). Нет пропса — параметра в адресе нет.
function swapDarsTts() {
  swap(`//   · ttsApiBase — база сервиса озвучки:
//     GET {ttsApiBase}/api/tts?text=…&g=f&lesson_id=…&lesson_name=… отдаёт
//     (кодирование — как у эталона математики: пробел %20, скобки маркера как есть)
//     звук, HEAD по тому же адресу заранее синтезирует фразу (прогрев).
//     lesson_id и lesson_name берутся из META урока (название — на языке
//     ученика); student_uuid LMS уроку не передаёт
`, `//   · ttsApiBase — база сервиса озвучки (как в Dars001, 14.11.2026):
//     GET {ttsApiBase}/api/tts?text=…&g=m&lesson_id=…&lesson_name=…&student_uuid=…&voice_id=…&voice=…&k=… отдаёт
//     (кодирование — как у эталона математики: пробел %20, скобки маркера как есть)
//     звук, HEAD по тому же адресу заранее синтезирует фразу (прогрев).
//     lesson_id и lesson_name берутся из META урока (название — на языке ученика);
//     student_uuid и k — из пропсов LMS studentUuid (student_uuid) и ttsKey, если они есть;
//     voice_id и voice — голос курса TTS_VOICE_ID (Davronbek), оба параметра. Нет сервиса или он не ответил — голос браузера.
`);
  swap(`let LMS_VOICE = null;`, `let LMS_VOICE = null;
// КУРС HTML (14.11.2026, как Dars001): голос курса и данные LMS для адреса озвучки. TTS_AUTH ставит корень урока
// при каждом рендере (useLessonRoot → setTtsAuth) — значение не остаётся от прошлого открытия.
const TTS_VOICE_ID = 'agoC45V78njTIxYzwmSb';
let TTS_AUTH = { k: '', uuid: '' };   // jsx-tekshir: ataylab — har renderda yangilanadi (props'dan)
const setTtsAuth = (k, uuid) => { TTS_AUTH = { k: k ? String(k) : '', uuid: uuid ? String(uuid) : '' }; };`);
  swap(`    if (name) url += '&lesson_name=' + encodeURIComponent(name);
  }
  return url;`, `    if (name) url += '&lesson_name=' + encodeURIComponent(name);
  }
  // КУРС HTML (14.11.2026, как Dars001): ученик, голос курса и ключ сервиса.
  if (TTS_AUTH.uuid) url += '&student_uuid=' + encodeURIComponent(TTS_AUTH.uuid);
  url += '&voice_id=' + encodeURIComponent(TTS_VOICE_ID);
  // 16.11.2026 (заказчик: «добавь оба»): уроки финансов (Afandi, Pul tarixi) передают голос параметром voice —
  // «сервис берёт голос параметром voice»; Dars001 — voice_id. Шлём оба, лишний сервис не читает.
  url += '&voice=' + encodeURIComponent(TTS_VOICE_ID);
  if (TTS_AUTH.k) url += '&k=' + encodeURIComponent(TTS_AUTH.k);
  return url;`);
  // Валидатор IT (Y09): переменные модуля, безопасные при повторном открытии урока во вкладке, — помечены.
  swap(`let _ttsFirstLogged = false;   // диагностика: первый запрос к сервису — в консоль`,
    `let _ttsFirstLogged = false;   // jsx-tekshir: ataylab — faqat konsol diagnostikasi (диагностика: первый запрос к сервису — в консоль)`);
  swap(`\nlet _botUid = 0;`, `\nlet _botUid = 0;   // jsx-tekshir: ataylab — id hisoblagichi, eski qiymat zarar qilmaydi`);
  swap(`\nlet _hintText = null;`, `\nlet _hintText = null;   // jsx-tekshir: ataylab — unmount'da null bo'ladi`);
  swap(`function useLessonRoot({ meta, total, studentName, lang: rawLang, ttsApiBase, onFinished, extraPayload, startAt, onExit }) {`,
    `function useLessonRoot({ meta, total, studentName, lang: rawLang, ttsApiBase, ttsKey, studentUuid, onFinished, extraPayload, startAt, onExit }) {
  setTtsAuth(ttsKey, studentUuid);   // КУРС HTML (14.11.2026): ключ сервиса озвучки и ученик — в адрес реплик`);
}

// ── ТЕМП ГОЛОСА (заказчик, 16.11.2026: «можем ли то что читает Коди сделать медленнее… поставь 0,9 во всех уроках») ──
// Параметра скорости у сервиса озвучки нет (запрос — только текст, пол, голос), поэтому темп ставит сам урок, как
// в уроке Afandi: <audio> играет реплику сервиса с playbackRate 0,9 и сохранённой высотой (preservesPitch) — голос
// медленнее, но не ниже. Новый src сбрасывает playbackRate к defaultPlaybackRate — ставим оба после src.
// Страховочный таймер реплики растягивается на тот же темп. Запасной голос браузера — тоже на 0,9 медленнее прежнего.
function swapSlowVoice() {
  swap(`const TTS_VOICE_ID = 'agoC45V78njTIxYzwmSb';`, `const TTS_VOICE_ID = 'agoC45V78njTIxYzwmSb';
const TTS_RATE = 0.9;   // КУРС HTML (16.11.2026): темп голоса Коди — 0,9 (swapSlowVoice в tools/build-canon.mjs)`);
  swap(`    const est = estimateMs(clean);`, `    const est = estimateMs(clean) / TTS_RATE;   // КУРС HTML: реплика звучит медленнее — и страховка дольше`);
  swap(`            a.src = url + (attempt > 1 ? '&r=' + attempt : '');`, `            a.src = url + (attempt > 1 ? '&r=' + attempt : '');
            // КУРС HTML (16.11.2026): темп 0,9, высота голоса та же (как реплики Afandi в уроке финансов).
            try { a.preservesPitch = true; a.mozPreservesPitch = true; a.webkitPreservesPitch = true; a.defaultPlaybackRate = TTS_RATE; a.playbackRate = TTS_RATE; } catch (e) { /* no-op */ }`);
  swap(`    u.rate = 0.94;`, `    u.rate = 0.94 * TTS_RATE;   // КУРС HTML (16.11.2026): и запасной голос — в темпе 0,9`);
}

// ── УРОК ПОД ПЛАТФОРМУ (15.11.2026) ─────────────────────────────────────────────────────────────────────
// · markFirstScreenReady (useLessonPerf) — один раз за открытие, когда первый экран урока показан (Y01 / B03);
// · шрифт Inter — ресурсы WOFF2 по ключу (useResources().loadFont; R06, предел кода в gzip IT 400 КБ): файлы
//   lessons/<курс>/assets/<урок>/<ключ>.woff2 копирует sobrat.mjs, в CRM — блок WOFF2;
// · хуки берутся из модуля целиком и зовутся, только если они есть (go.junior-it.uz, 14.11.2026: старый runtime,
//   «useLessonPerf is not a function»). Нет loadFont — шрифт из useAssets().resolveUrl своим FontFace;
//   нет и файла — системный шрифт. Урок открывается в любом случае.
function swapLmsPlatform() {
  swap("import React, { useState, useEffect, useRef, useCallback, useMemo, useContext, createContext, useLayoutEffect } from 'react';",
    "import React, { useState, useEffect, useRef, useCallback, useMemo, useContext, createContext, useLayoutEffect } from 'react';\n" +
    "import * as LESSON_RT from '@lesson/runtime';   // КУРС HTML (15.11.2026): хуки платформы — только если они есть");
  swap(`function useLessonRoot({ meta, total, studentName, lang: rawLang, ttsApiBase, ttsKey, studentUuid, onFinished, extraPayload, startAt, onExit }) {`,
    `// КУРС HTML (15.11.2026): урок под платформу — см. swapLmsPlatform в tools/build-canon.mjs.
const LMS_FONTS_LAT = 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD';
const LMS_FONTS_CYR = 'U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116';
const LMS_FONTS = [
  ['inter_latin_400', '300 500', LMS_FONTS_LAT], ['inter_latin_600', '600 900', LMS_FONTS_LAT],
  ['inter_cyrillic_400', '300 500', LMS_FONTS_CYR], ['inter_cyrillic_600', '600 900', LMS_FONTS_CYR]
];
// Есть ли хук в runtime платформы — решается один раз при загрузке модуля: порядок хуков между рендерами не меняется.
const LMS_HAS = (name) => { try { return typeof LESSON_RT[name] === 'function'; } catch (e) { return false; } };
const LMS_PERF = LMS_HAS('useLessonPerf');
const LMS_RES = LMS_HAS('useResources');
const LMS_ASSETS = LMS_HAS('useAssets');
const lmsNone = () => null;
function useLmsPlatform() {
  const perf = (LMS_PERF ? LESSON_RT.useLessonPerf : lmsNone)();
  const res = (LMS_RES ? LESSON_RT.useResources : lmsNone)();
  const assets = (LMS_ASSETS ? LESSON_RT.useAssets : lmsNone)();
  const marked = useRef(false);   // в useRef, не в модуле: при повторном открытии во вкладке — заново
  useEffect(() => {
    LMS_FONTS.forEach(([key, weight, unicodeRange]) => {
      try {
        if (res && typeof res.loadFont === 'function') {
          Promise.resolve(res.loadFont(key, 'Inter', { weight, unicodeRange })).catch(() => {});
        } else if (assets && typeof assets.resolveUrl === 'function' && typeof FontFace === 'function') {
          const url = assets.resolveUrl(key);
          if (!url) return;
          const face = new FontFace('Inter', 'url(' + url + ')', { weight, unicodeRange, display: 'swap' });
          face.load().then((f) => document.fonts.add(f)).catch(() => {});
        }
      } catch (e) { /* нет ресурса — системный шрифт */ }
    });
    // Первый экран урока — учебный (крючок с заданием), картинок-файлов у уроков нет: отмечаем после показа.
    const t = requestAnimationFrame(() => {
      if (marked.current || !perf || typeof perf.markFirstScreenReady !== 'function') return;
      marked.current = true;
      try { perf.markFirstScreenReady(); } catch (e) { /* старый runtime */ }
    });
    return () => cancelAnimationFrame(t);
  }, []);
}
function useLessonRoot({ meta, total, studentName, lang: rawLang, ttsApiBase, ttsKey, studentUuid, onFinished, extraPayload, startAt, onExit }) {`);
  swap(`  setTtsAuth(ttsKey, studentUuid);   // КУРС HTML (14.11.2026): ключ сервиса озвучки и ученик — в адрес реплик`,
    `  setTtsAuth(ttsKey, studentUuid);   // КУРС HTML (14.11.2026): ключ сервиса озвучки и ученик — в адрес реплик
  useLmsPlatform();   // КУРС HTML (15.11.2026): отметка первого экрана, шрифт Inter ресурсами`);
}

// ── КОНТРАКТ ЗАВЕРШЕНИЯ v1 (13.11.2026) ──────────────────────────────────────────────────────────
// await onFinished({ contractVersion: 1, passed, results, analytics, meta }). Пока ответа нет —
// «saqlanmoqda», сбой — «Qayta yuborish» с тем же результатом; успех — только после ответа. Состояние отправки
// своё у каждого открытия урока (makeV1 в useLessonRoot). Экран отправки рисует оболочка урока (LessonShell).
function swapContractV1() {
  swap('// Реплики экрана для прогрева', String.raw`// ── ЗАВЕРШЕНИЕ: КОНТРАКТ v1 (13.11.2026) ──────────────────────────────────────────────────────
const V1_UI = {
  saving: { uz: 'Natija saqlanmoqda…', ru: 'Сохраняем результат…', en: 'Saving your result…' },
  saved: { uz: 'Natija saqlandi. Barakalla!', ru: 'Результат сохранён. Молодец!', en: 'Result saved. Well done!' },
  failed: { uz: "Natijani saqlab bo'lmadi. Internetni tekshirib, qayta yuboring.", ru: 'Не удалось сохранить результат. Проверь интернет и отправь ещё раз.', en: 'Couldn’t save your result. Check the internet and send it again.' },
  retry: { uz: 'Qayta yuborish', ru: 'Отправить ещё раз', en: 'Send again' }
};
const jsonSafe = (v) => JSON.parse(JSON.stringify(v, (k, x) => (typeof x === 'number' && !isFinite(x) ? null : x)));
function toContractV1(old) {
  const o = old || {};
  const answers = Array.isArray(o.answers) ? o.answers : [];
  const custom = {};
  Object.keys(o).forEach((k) => {
    if (['lessonId', 'lessonTitle', 'module', 'student', 'lang', 'durationSec', 'answers', 'totalQuestions', 'correctAnswers', 'scorePercent', 'finalScore', 'finalTotal', 'passed'].indexOf(k) < 0 && o[k] != null) custom[k] = o[k];
  });
  return jsonSafe({
    contractVersion: 1,
    passed: true,
    results: { custom: Object.assign({ screensDone: true }, custom) },
    analytics: { durationSec: Math.max(0, Math.round(o.durationSec || 0)), finishedAt: new Date().toISOString(), custom: { tasks: answers } },
    meta: { lessonId: o.lessonId || null, lang: o.lang || null }
  });
}
// Отправка одного открытия урока: один снимок результата; повтор шлёт его же; второй клик во время
// отправки и после успеха ничего не делает.
function makeV1() {
  let st = { phase: 'idle' };
  let payload = null, send = null;
  const subs = new Set();
  const set = (patch) => { st = Object.assign({}, st, patch); subs.forEach((f) => f(st)); };
  return {
    get: () => st,
    sub: (f) => { subs.add(f); return () => { subs.delete(f); }; },
    retry: () => { if (send) send(); },
    submit(onFinished, old) {
      if (payload) return;
      payload = toContractV1(old);
      send = () => {
        if (st.phase === 'saving' || st.phase === 'saved') return;
        set({ phase: 'saving' });
        let res;
        try { res = typeof onFinished === 'function' ? onFinished(payload) : null; } catch (e) { set({ phase: 'failed' }); return; }
        Promise.resolve(res).then(() => set({ phase: 'saved' }), () => set({ phase: 'failed' }));
      };
      send();
    }
  };
}
function V1Status({ v1, lang }) {
  const [s, setS] = useState(() => v1.get());
  useEffect(() => { const off = v1.sub(setS); setS(v1.get()); return off; }, [v1]);
  if (s.phase === 'idle') return null;
  const L = V1_UI.saving[lang] ? lang : 'ru';
  const box = { position: 'fixed', inset: 0, display: 'grid', placeItems: 'center', padding: 24, zIndex: 50, fontFamily: 'Inter, system-ui, sans-serif' };
  const card = { maxWidth: 420, padding: '22px 24px', borderRadius: 16, background: '#fff', boxShadow: '0 10px 30px rgba(15,23,42,.12)', textAlign: 'center', color: '#0F172A', fontSize: 17, lineHeight: 1.4 };
  const btn = { marginTop: 14, padding: '12px 20px', border: 0, borderRadius: 12, background: '#FA4F28', color: '#fff', fontSize: 16, fontWeight: 700, cursor: 'pointer', boxShadow: '0 4px 0 #C93A19' };
  return (
    <div style={box} role="status" aria-live="polite" className="v1-status">
      <div style={card}>
        <div>{V1_UI[s.phase][L]}</div>
        {s.phase === 'failed' ? <button type="button" style={btn} onClick={() => v1.retry()}>{V1_UI.retry[L]}</button> : null}
      </div>
    </div>
  );
}

// Реплики экрана для прогрева`);
  swap('  const finished = useRef(false);\n',
    '  const finished = useRef(false);\n  const v1 = useMemo(() => makeV1(), []);   // состояние отправки — своё у каждого открытия урока (контракт v1)\n');
  swap("\n    if (typeof onFinished === 'function') onFinished(payload);\n", '\n    v1.submit(onFinished, payload);\n');
  swap('  }, [audio, meta, studentName, lang, rows, store, onFinished, extraPayload, progress]);',
    '  }, [audio, meta, studentName, lang, rows, store, onFinished, extraPayload, progress, v1]);');
  swap('  liveRef.current = { lang, setLang, audio, log, store, page };', '  liveRef.current = { lang, setLang, audio, log, store, page, v1, done };');
  swap('                  <CelebrateLayer />\n', '                  <CelebrateLayer />\n                  {v.done ? <V1Status v1={v.v1} lang={v.lang} /> : null}\n');
  swap('  return { i, lang, setLang, audio, store, log, next, prev, go, finish, done, displayName, Shell, runN };',
    '  return { i, lang, setLang, audio, store, log, next, prev, go, finish, done, displayName, Shell, runN, v1 };');
}
