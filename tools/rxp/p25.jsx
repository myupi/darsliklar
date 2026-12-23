// =============================================================================
// ===== ПРАКТИКА 25 · «Effektlar» · к теме 25 «useEffect: основы» =====
// ЗАМЫСЕЛ (21.12.2026). Коди пишет document.title и console.log прямо в теле App — окно трижды жмёт «Sotib olish»: в
// консоли восемь строк. Ученик (на собранном сайте, порт 4173): [] в эффекте «открылся» (рамка) → [coins] у заголовка
// вкладки (рамка) → почини секундомер: старое значение в set и нет очистки (dev) → свои два эффекта профиля: «ochildi»
// один раз и вкладка из [name, coins] (скрыто — другие имя и монеты).
// =============================================================================
const META = {
  lessonId: 'react-24p-useeffect',
  module: 'react-m6',
  lessonTitle: { uz: "25-amaliyot. Effektlar", ru: 'Практика 25. Эффекты', en: 'Practice 25. Effects' }
};
const P25 = {
  buy: L3("Sotib olish", 'Купить', 'Buy'),
  rename: L3("Ism o'zgarsin", 'Сменить имя', 'Change name'),
  opened: L3("Profil ochildi", 'Профиль открыт', 'Profile opened'),
  coins: L3("Tanga", 'Монеты', 'Coins')
};
const F25 = ' fr' + 'om ';
const IU25 = 'import { useState, useEffect }' + F25 + '"react";';
const HEAD25 = (n, c) => [IU25, '', 'function App() {', '  const [coins, setCoins] = useState(' + (c || 100) + ');', '  const [name, setName] = useState("' + (n || 'Kodi') + '");', ''];
const TAIL25 = (pk) => ['', '  return (', '    <div>', '      <p>{name}: {coins}</p>', '      <button onClick={() => setCoins(coins - 10)}>' + pk(P25.buy) + '</button>', '      <button onClick={() => setName("Robo")}>' + pk(P25.rename) + '</button>', '    </div>', '  );', '}', '', RP_ED + 'App;'];
const A25 = (pk, fx) => HEAD25().concat(fx.map((x) => '  ' + x), TAIL25(pk)).join('\n');
const FX25 = (body, deps) => ['useEffect(() => {'].concat(body.map((x) => '  ' + x), ['}' + deps + ');']);
const LOG25 = (pk) => 'console.log("' + pk(P25.opened) + '");';
const TITLE25 = (pk) => 'document.title = "' + pk(P25.coins) + ': " + coins;';
const NOTARR25 = /\}\s*,\s*(?!\[)[^\s)][^)]*\);/;
const nLog25 = (R, s) => R.logs.filter((l) => rpNorm(l) === rpNorm(s)).length;
const SEC25 = (setter, clean) => [IU25, '', 'function App() {', '  const [seconds, setSeconds] = useState(0);', '', '  useEffect(() => {', '    const id = setInterval(() => {', '      ' + setter + ';', '    }, 1000);'].concat(clean ? ['    return () => clearInterval(id);'] : [], ['  }, []);', '', '  return <p>{seconds} s</p>;', '}', '', RP_ED + 'App;']).join('\n');
const sec25 = (R) => { const m = /(\d+) s/.exec(R.text || ''); return m ? +m[1] : null; };

const PR = {
  dev: true,   // консоль — сам результат темы: видна всегда
  file: 'App.jsx',
  next: L3("API nima?", 'Что такое API', 'What is an API'),
  tabs: [
    { ico: 'doc', c: '#7C5CFA', name: L3("[ ]", '[ ]', '[ ]') },
    { ico: 'star', c: '#F59E0B', name: L3("[coins]", '[coins]', '[coins]') },
    { ico: 'key', c: '#0FA38E', name: L3("Tuzatish", 'Починка', 'Fix') },
    { ico: 'heart', c: '#FA4F28', name: L3("Profil", 'Профиль', 'Profile') }
  ],
  hook: { code: (pk) => HEAD25().concat(['  ' + TITLE25(pk), '  ' + LOG25(pk)], TAIL25(pk)), acts: (pk) => ['B:' + pk(P25.buy), 'B:' + pk(P25.buy), 'B:' + pk(P25.buy)], okHook: true },
  own: (pk) => ({ pre: HEAD25(), post: TAIL25(pk), prod: true, acts: ['B:' + pk(P25.buy), 'B:' + pk(P25.rename)] }),
  ownDefault: (pk) => ['  useEffect(() => {', '    ' + LOG25(pk), '  }, []);', '', '  useEffect(() => {', '    document.title = name + ": " + coins;', '  }, [name, coins]);'].join('\n'),
  tasks: [
    // З1 · [] у эффекта «открылся».
    (pk) => {
      const code = (v) => A25(pk, FX25([LOG25(pk)], v === null ? '' : ', ' + v));
      const acts = ['B:' + pk(P25.buy), 'B:' + pk(P25.rename)];
      return rpTask(1, {
        kind: 'slot-deps-empty', prod: true, code0: code(''), answer: code('[]'), ph: L3("massiv", 'массив', 'array'), acts,
        goal: (R) => (R.clean && nLog25(R, pk(P25.opened)) === 1 && !NOTARR25.test(R.code) ? null : false),
        why: (R) => {
          if (NOTARR25.test(R.code)) return C.t1.notArr;
          if (!R.ok || R.warns.length) return null;
          const n = nLog25(R, pk(P25.opened));
          if (n === 3) return C.t1.every;
          if (n === 2) return C.t1.dep;
          return null;
        },
        probe: [['[coins]', 'dep'], ['null', 'notArr'], ['{}', 'notArr'], ['5', 'notArr'], ['[name]', 'dep']],
        sample: ['}, []);'],
        drill: (() => {
          const dc = (v) => A25(pk, ['useEffect(() => {', '  ' + v, '}, []);']);
          return { code0: dc(''), answer: dc(LOG25(pk)), prod: true, acts, goal: (R) => (R.clean && nLog25(R, pk(P25.opened)) === 1 ? null : C.t1.drillNo) };
        })()
      });
    },
    // З2 · [coins] у заголовка вкладки.
    (pk) => {
      const code = (v) => A25(pk, FX25([TITLE25(pk)], ', [' + v + ']'));
      const t25 = (R) => R.title || '';
      return rpTask(2, {
        kind: 'slot-deps-coins', prod: true, code0: code(''), answer: code('coins'), ph: L3("quti", 'коробка', 'box'), acts: ['B:' + pk(P25.buy)],
        goal: (R) => (R.clean && t25(R) === pk(P25.coins) + ': 90' && t25(R.act([])) === pk(P25.coins) + ': 100' ? null : false),
        why: (R) => (R.ok && t25(R) === pk(P25.coins) + ': 100' ? C.t2.stuck : null),
        probe: [['name', 'stuck'], ['setCoins', 'stuck'], ['coins, name', null]],
        sample: ['}, [coins]);'],
        drill: (() => {
          const dc = (v) => A25(pk, FX25(['document.title = ' + v + ';'], ', [name]'));
          return { code0: dc(''), answer: dc('name'), prod: true, acts: ['B:' + pk(P25.rename)], goal: (R) => (R.clean && R.title === 'Robo' ? null : C.t2.drillNo) };
        })()
      });
    },
    // З3 · почини секундомер (dev).
    () => rpTask(3, {
      kind: 'fix-timer', show0: true, waitEnd: 3100, code0: SEC25('setSeconds(seconds + 1)', false), answer: SEC25('setSeconds((s) => s + 1)', true),
      goal: (R) => (R.clean && sec25(R) === 3 ? null : false),
      why: (R) => {
        if (!R.ok) return null;
        const s = sec25(R);
        if (s === 1) return C.t3.old;
        if (s > 3) return C.t3.clean;
        return null;
      },
      probe: [[SEC25('setSeconds(seconds + 1)', true), 'old'], [SEC25('setSeconds((s) => s + 1)', false), 'clean']],
      sample: ['      setSeconds((s) => s + 1);', '    return () => clearInterval(id);'],
      drill: { show0: true, waitEnd: 3100, code0: SEC25('setSeconds((s) => s + 1)', false).replace('    }, 1000);', '    }, 1000);\n    return () => clearInterval();'), answer: SEC25('setSeconds((s) => s + 1)', true),
        goal: (R) => (R.clean && sec25(R) === 3 ? null : C.t3.drillNo) }
    }),
    // З4 · свои два эффекта профиля.
    (pk, store) => {
      const own = PR.own(pk);
      const other = [['useState(100);', 'useState(70);'], ['useState("Kodi");', 'useState("Lola");']];
      return rpTask(4, {
        kind: 'own-effects', big: true, prod: true, pre: own.pre, post: own.post, code0: '', answer: PR.ownDefault(pk), acts: own.acts,
        list: [
          { t: L3("tayyor saytda bitta yozuv", 'на собранном сайте одна строка', 'one line on the built site'), ok: (R) => R.ok && nLog25(R, pk(P25.opened)) === 1 },
          { t: L3("varaq ism va tanga bilan", 'вкладка с именем и монетами', 'the tab has the name and coins'), ok: (R) => R.ok && /Kodi/.test(R.act([]).title) && /100/.test(R.act([]).title) && /Robo/.test(R.title) && /90/.test(R.title) },
          { t: L3("boshqa ma'lumotda ham to'g'ri", 'верно и на других данных', 'right with other data too'), ok: (R) => R.ok && /Lola/.test(R.with(other).act([]).title) && /70/.test(R.with(other).act([]).title) },
          { t: L3("cheksiz aylana yo'q", 'нет бесконечного круга', 'no endless loop'), ok: (R) => R.clean }
        ],
        goal: (R) => {
          if (NOTARR25.test(R.code)) return C.t4.notArr;
          if (!R.ok) return false;
          const n = nLog25(R, pk(P25.opened));
          if (!n) return C.t4.noLog;
          if (n > 1) return C.t4.everyTime;
          const t0 = R.act([]).title, t2 = R.title;
          if (!/Kodi/.test(t0) || !/100/.test(t0)) return C.t4.title;
          if (!/Robo/.test(t2) || !/90/.test(t2)) return /Robo/.test(t2) || /90/.test(t2) ? C.t4.noBoth : C.t4.stuck;
          const tO = R.with(other).act([]).title;
          if (!/Lola/.test(tO) || !/70/.test(tO)) return C.t4.byHand;
          return R.clean ? null : false;
        },
        probe: [[PR.ownDefault(pk).replace('}, []);', '});'), 'everyTime'], [PR.ownDefault(pk).replace('[name, coins]', '[coins]'), 'noBoth'], [PR.ownDefault(pk).replace('[name, coins]', '[]'), 'stuck'], [PR.ownDefault(pk).replace('}, []);', '}, {});'), 'notArr']],
        sample: ['  useEffect(() => {', '    console.log("…");', '  }, []);', '', '  useEffect(() => {', '    document.title = name + ": " + coins;', '  }, [name, coins]);'],
        onSolved: (st) => store.set('myCode', st.code.replace(/\s+$/, ''))
      });
    }
  ]
};

const C = {
  s1: {
    eyebrow: L3("useEffect", 'useEffect', 'useEffect'),
    say: L3("Salom! Varaq nomiga tangalarni yozdim va konsolga ochildi deb yozdim: ikkalasi ham App ichida. Ishga tushiring, oyna uch marta sotib oladi!",
      'Привет! Я записал монеты в название вкладки и вывожу в консоль «открылся»: оба прямо в App. Запусти, окно три раза купит!',
      'Hi! I put the coins into the tab title and log “opened” to the console: both right inside App. Run it, the window will buy three times!'),
    broke: L3("Konsolda sakkizta yozuv! Har chizishda ishlayapti!", 'В консоли восемь строк! Срабатывает на каждой отрисовке!', 'Eight console lines! It runs on every render!'),
    done: L3("Tushundim: App tanasi har chizishda ishlaydi. Ish keyinroq, kerak bo'lgandagina bo'lishi uchun useEffect bor: massiv bo'sh bo'lsa bir marta, coins bo'lsa coins o'zgarganda. Oyna tayyor saytni ochadi, u yerda ikki marta ishlash yo'q. To'rtta topshiriq bor.",
      'Понял: тело App выполняется на каждой отрисовке. Чтобы работа шла после и только когда нужно, есть useEffect: пустой массив — один раз, coins — когда меняется coins. Окно откроет собранный сайт, там двойного запуска нет. Впереди четыре задания.',
      'Got it: App’s body runs on every render. To run work afterwards and only when needed, there’s useEffect: an empty array means once, coins means when coins changes. The window opens the built site, with no double run. Four tasks ahead.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Effektni kerak paytda ishlatamiz", 'Запускаем эффект, когда нужно', 'Run the effect only when needed')
  },
  t1: {
    eyebrow: L3("[ ]", '[ ]', '[ ]'),
    say: L3("Ketdik! Profil ochilganini konsolga faqat bir marta yozamiz. Effekt oxiridagi bog'liqliklar massivini yozing. Oyna sotib oladi va ismni o'zgartiradi.",
      'Поехали! Пишем в консоль «профиль открыт» только один раз. Впиши массив зависимостей в конец эффекта. Окно купит и сменит имя.',
      'Off we go! We log “profile opened” only once. Type the dependency array at the end of the effect. The window buys and changes the name.'),
    ask: L3("Bir marta ishlaydigan massivni yozing", 'Впиши массив для одного запуска', 'Type the array for running once'),
    ok: L3("Ajoyib! Bitta yozuv, xolos!", 'Класс! Ровно одна строка!', 'Awesome! Just one line!'),
    hints: [
      L3("Hech narsaga bog'liq bo'lmasa, massiv qanday?", 'Если ни от чего не зависит, какой массив?', 'If it depends on nothing, what does the array look like?'),
      L3("Bo'sh kvadrat qavslar.", 'Пустые квадратные скобки.', 'Empty square brackets.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    every: L3("Uchta yozuv: effekt har chizishda ishladi. Bo'sh massiv kerak.", 'Три строки: эффект сработал на каждой отрисовке. Нужен пустой массив.', 'Three lines: the effect ran on every render. You need an empty array.'),
    notArr: L3("Bu massiv emas: bog'liqliklar faqat kvadrat qavsda yoziladi.", 'Это не массив: зависимости пишут только в квадратных скобках.', 'That’s not an array: dependencies go only in square brackets.'),
    dep: L3("Ikki yozuv: effekt massivdagi narsa o'zgarganda ham ishladi. Bo'sh massiv kerak.", 'Две строки: эффект сработал и когда изменилось то, что в массиве. Нужен пустой массив.', 'Two lines: the effect also ran when something in the array changed. You need an empty array.'),
    drill: L3("effekt ichiga konsol qatorini yozing", 'впиши строку консоли внутрь эффекта', 'type the console line inside the effect'),
    drillNo: L3("Hali emas: console.log va qo'shtirnoqda profil ochildi so'zlari.", 'Пока нет: console.log и в кавычках слова «профиль открыт».', 'Not yet: console.log with the profile-opened words in quotes.')
  },
  t2: {
    eyebrow: L3("[coins]", '[coins]', '[coins]'),
    say: L3("Bir marta ishladi! Endi varaq nomi tangalarni ko'rsatadi. Tanga o'zgarganda yangilansin: massivga qaysi quti kerak? Oyna sotib oladi.",
      'Один раз сработало! Теперь название вкладки показывает монеты. Пусть обновляется, когда меняются монеты: какую коробку в массив? Окно купит.',
      'It ran once! Now the tab title shows the coins. It should update when the coins change: which box goes in the array? The window will buy.'),
    ask: L3("Massivga qutini yozing", 'Впиши коробку в массив', 'Type the box in the array'),
    ok: L3("A'lo! Varaqda 90!", 'Супер! На вкладке 90!', 'Super! The tab shows 90!'),
    hints: [
      L3("Varaq qaysi qiymatga qarab o'zgaradi?", 'От какого значения меняется вкладка?', 'Which value does the tab depend on?'),
      L3("coins.", 'coins.', 'coins.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    stuck: L3("Sotib olindi, varaqda esa hali 100: effekt tanga o'zgarganda ishlamadi. Massivga coins kerak.", 'Купили, а на вкладке всё ещё 100: эффект не сработал при смене монет. В массив нужен coins.', 'It was bought, but the tab still says 100: the effect didn’t run when coins changed. The array needs coins.'),
    drill: L3("varaqqa ismni yozing, effekt ism o'zgarganda ishlaydi", 'запиши в вкладку имя, эффект срабатывает при смене имени', 'put the name in the tab; the effect runs when the name changes'),
    drillNo: L3("Hali emas: document.title'ga name.", 'Пока нет: в document.title — name.', 'Not yet: document.title gets name.')
  },
  t3: {
    eyebrow: L3("Tuzatish", 'Починка', 'Fix'),
    say: L3("Effektlar ishlayapti! Bu yerda sekundomer bor, ishlab chiqish rejimida. Uch soniyadan keyin 3 s bo'lishi kerak. Lekin sanoq qotadi. Ikki joyni tuzating.",
      'Эффекты работают! Здесь секундомер, в режиме разработки. Через три секунды должно быть 3 s. Но счёт сбивается. Почини два места.',
      'The effects work! Here’s a stopwatch in development mode. After three seconds it should show 3 s. But the count goes wrong. Fix two places.'),
    ask: L3("Sekundomerni tuzating: 3 s", 'Почини секундомер: 3 s', 'Fix the stopwatch: 3 s'),
    ok: L3("Mana shunday! Bir, ikki, uch!", 'Именно так! Раз, два, три!', 'Just like that! One, two, three!'),
    hints: [
      L3("Taymer eski seconds'ni eslab qolgan. Ishlab chiqishda effekt ikki marta ishga tushadi: eski taymer to'xtatilyaptimi?", 'Таймер запомнил старый seconds. А в разработке эффект запускается дважды: старый таймер останавливается?', 'The timer remembered the old seconds. And in development the effect runs twice: is the old timer stopped?'),
      L3("setSeconds'ga funksiya: s'dan s plus 1. Effekt oxirida return va clearInterval(id).", 'В setSeconds — функция: из s в s плюс 1. В конце эффекта return и clearInterval(id).', 'setSeconds gets a function: from s to s plus 1. At the end of the effect, return and clearInterval(id).'),
      L3("Namunada ikkala qator.", 'В образце обе строки.', 'The example shows both lines.')
    ],
    old: L3("Sanoq 1 da qotdi: taymer eski seconds'ni ko'radi. setSeconds'ga funksiya bering.", 'Счёт застыл на 1: таймер видит старый seconds. Передай в setSeconds функцию.', 'The count froze at 1: the timer sees the old seconds. Pass setSeconds a function.'),
    clean: L3("Soniyalar ikkitadan sakrayapti: eski taymer to'xtatilmagan. Effektdan clearInterval qaytaring.", 'Секунды скачут по две: старый таймер не остановлен. Верни из эффекта clearInterval.', 'The seconds jump by two: the old timer isn’t stopped. Return clearInterval from the effect.'),
    drill: L3("bu yerda tozalash bor, lekin unga nima berish kerak?", 'здесь очистка есть, но что ей передать?', 'there’s a cleanup here, but what should it receive?'),
    drillNo: L3("Hali emas: clearInterval qavsida id.", 'Пока нет: в скобках clearInterval — id.', 'Not yet: id in the clearInterval brackets.')
  },
  t4: {
    eyebrow: L3("Profil", 'Профиль', 'Profile'),
    say: L3("Eng qizig'i qoldi! Profilga ikki effekt yozing: biri konsolga profil ochildi deb bir marta yozadi, ikkinchisi varaq nomiga ism va tangani yozadi va ikkalasi o'zgarganda yangilanadi. Oyna tayyor saytda sotib oladi va ismni o'zgartiradi.",
      'Осталось самое интересное! Напиши профилю два эффекта: первый один раз пишет в консоль «профиль открыт», второй пишет во вкладку имя и монеты и обновляется, когда меняются оба. Окно на собранном сайте купит и сменит имя.',
      'The best part is left! Write two effects for the profile: the first logs “profile opened” once, the second puts the name and coins in the tab title and updates when either changes. On the built site, the window buys and changes the name.'),
    ask: L3("Ikki effektni yozing", 'Напиши два эффекта', 'Write two effects'),
    ok: L3("Tabriklayman! Effektlaringiz o'z vaqtida ishlaydi!", 'Поздравляю! Твои эффекты срабатывают вовремя!', 'Congratulations! Your effects run right on time!'),
    hints: [
      L3("Birinchi effekt bo'sh massiv bilan, ikkinchisi ikki nomli massiv bilan.", 'Первый эффект с пустым массивом, второй — с массивом из двух имён.', 'The first effect has an empty array, the second an array of two names.'),
      L3("document.title'ga name, ikki nuqta va coins; massivda name va coins.", 'В document.title — name, двоеточие и coins; в массиве name и coins.', 'document.title gets name, a colon and coins; the array holds name and coins.'),
      L3("Namunani to'ldiring.", 'Дополни образец.', 'Fill in the example.')
    ],
    notArr: L3("Bu massiv emas: bog'liqliklar faqat kvadrat qavsda yoziladi.", 'Это не массив: зависимости пишут только в квадратных скобках.', 'That’s not an array: dependencies go only in square brackets.'),
    noLog: L3("Konsolda profil ochildi yozuvi yo'q: birinchi effekt shuni yozsin.", 'В консоли нет «профиль открыт»: пусть первый эффект это пишет.', 'The console has no “profile opened”: let the first effect write it.'),
    everyTime: L3("Ochildi yozuvi bir necha marta: birinchi effektga bo'sh massiv kerak.", '«Открыт» написано несколько раз: первому эффекту нужен пустой массив.', '“Opened” is logged several times: the first effect needs an empty array.'),
    title: L3("Varaq nomida ism va tanga yo'q: document.title'ga ikkalasini yozing.", 'В названии вкладки нет имени и монет: запиши оба в document.title.', 'The tab title lacks the name and coins: put both in document.title.'),
    noBoth: L3("Varaq faqat bittasi o'zgarganda yangilandi: massivda name ham, coins ham bo'lsin.", 'Вкладка обновилась только от одного: в массиве должны быть и name, и coins.', 'The tab updated for only one of them: the array needs both name and coins.'),
    stuck: L3("Varaq o'zgarmadi: ikkinchi effekt massivida name va coins bo'lsin.", 'Вкладка не изменилась: в массиве второго эффекта должны быть name и coins.', 'The tab didn’t change: the second effect’s array needs name and coins.'),
    byHand: L3("Boshqa ism va tangada varaq eskicha: qiymatlar qo'lda yozilgan.", 'С другим именем и монетами вкладка по-старому: значения вписаны руками.', 'With another name and coins, the tab stays old: the values are typed by hand.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Effektlaringiz tayyor!", 'Твои эффекты готовы!', 'Your effects are ready!') },
      { k: 'a', text: L3("Effekt chizishdan keyin ishlaydi.", 'Эффект работает после отрисовки.', 'An effect runs after rendering.') },
      { k: 'b', text: L3("Bo'sh massiv bir marta, quti bo'lsa u o'zgarganda.", 'Пустой массив — один раз, коробка — когда она меняется.', 'An empty array means once; a box means when it changes.') },
      { k: 'c', text: L3("Taymerni effektdan qaytgan funksiya tozalaydi.", 'Таймер убирает функция, которую возвращает эффект.', 'The function returned from the effect clears the timer.') },
      { k: null, text: L3("Keyingi darsda API nima ekanini bilib olamiz. Ko'rishguncha!", 'На следующем уроке узнаем, что такое API. До встречи!', 'Next lesson we’ll find out what an API is. See you!') }
    ],
    roles: {
      a: L3("useEffect(() => …)", 'useEffect(() => …)', 'useEffect(() => …)'),
      b: L3("[] · [name, coins]", '[] · [name, coins]', '[] · [name, coins]'),
      c: L3("return () => clearInterval(id)", 'return () => clearInterval(id)', 'return () => clearInterval(id)')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
