// ТЕСТЫ К ТЕМЕ 14 «useState — часть 2» (урок 13 курса React, 19.12.2026) — 5 вопросов.
// Тема: два setCoins(coins + 10) в одном нажатии дают +10 (оба считают от старого); функция в set (c) => c + 10 берёт
// свежее значение; useState("5") — текст, + 1 склеивает «51»; true / false React не пишет на страницу; несколько состояний
// меняются отдельно. Верные ответы: C, A, D, B, A. Проверка — движок курса (reactcheck.mjs 14).
const SLUG = 'usestate-2';
const IMP = 'import { useState } from "react";\n\n';
const APP = (decl, fns, tags) => IMP + 'function App() {\n' + decl.map((d) => '  ' + d).join('\n') + '\n' + fns.map((f) => '\n' + f).join('') + '\n\n  return (\n    <div>\n' + tags.map((t) => '      ' + t).join('\n') + '\n    </div>\n  );\n}\n\nexport default App;';
const ST = 'const [coins, setCoins] = useState(100);';
const BONUS = (x) => '  function bonus() {\n    setCoins(' + x + ');\n    setCoins(' + x + ');\n  }';
const TAGS = ['<p>Tanga: {coins}</p>', '<button onClick={bonus}>Bonus</button>'];
const QS = [
  { id: 'react-13t1', target: 'react-13', ptype: 'React', tag: 'batch', correct: 2, mono: true,
    code: APP([ST], [BONUS('coins + 10')], TAGS), hl: ['setCoins(coins + 10)'], acts: ['B:Bonus'], page: 'hide',
    chk: { mode: 'map', map: ['p~Tanga: 120', 'p~Tanga: 100', 'p~Tanga: 110', 'p~Tanga: 130'] },
    opts: ['Tanga: 120', 'Tanga: 100', 'Tanga: 110', 'Tanga: 130'],
    uz: { ctx: "bonus ichida setCoins(coins + 10) ikki marta yozilgan. Tugma bir marta bosildi.", q: "Bir bosishdan keyin sahifada nechta tanga chiqadi?",
      ok: "To'g'ri! Ikkala qator ham coins'ning eski qiymatini, ya'ni 100 ni ko'radi: ikkalasi ham 110 so'raydi. Natija 110.", hint: "Bosish paytida coins qancha? Ikkinchi qator birinchisining natijasini ko'radimi?", alt: "Ikki marta setCoins yozilgan bonus" },
    ru: { ctx: 'В bonus дважды написано setCoins(coins + 10). Кнопку нажали один раз.', q: 'Сколько монет выйдет на странице после одного нажатия?',
      ok: 'Верно! Обе строки видят старое значение coins, то есть 100: обе просят 110. Итог — 110.', hint: 'Сколько coins в момент нажатия? Видит ли вторая строка результат первой?', alt: 'bonus с двумя setCoins' },
    en: { ctx: 'bonus has setCoins(coins + 10) written twice. The button was clicked once.', q: 'How many coins show on the page after one click?',
      ok: 'Right! Both lines see the old value of coins, which is 100: both ask for 110. The result is 110.', hint: 'How much is coins at the moment of the click? Does the second line see the first one’s result?', alt: 'bonus with two setCoins' } },
  { id: 'react-13t2', target: 'react-13', ptype: 'React', tag: 'updater', correct: 0, mono: true,
    code: APP([ST], [BONUS('___')], TAGS), hl: ['___'], acts: ['B:Bonus'], page: 'none',
    chk: { mode: 'fill', want: 'p~Tanga: 120' },
    opts: ['(c) => c + 10', 'coins + 10', '(c) => coins + 10', 'c + 10'],
    uz: { ctx: "Kodi bir bosishda ikki marta 10 qo'shilib, 120 bo'lishini xohlaydi.", q: "Ikkala qatorga nima yozilsa, bir bosishda Tanga: 120 bo'ladi?",
      ok: "Ha! Funksiya berilsa, React unga eng so'nggi qiymatni beradi: 100 dan 110, keyin 110 dan 120.", hint: "Qaysi variant eski coins'ga emas, React bergan yangi qiymatga qo'shadi?", alt: "Ikki qatori bo'sh bonus" },
    ru: { ctx: 'Коди хочет, чтобы за одно нажатие дважды прибавилось 10 и вышло 120.', q: 'Что написать в обе строки, чтобы за одно нажатие стало Монеты: 120?',
      ok: 'Да! Если дать функцию, React передаёт ей самое свежее значение: из 100 — 110, потом из 110 — 120.', hint: 'Какой вариант прибавляет не к старому coins, а к свежему значению от React?', alt: 'bonus с двумя пустыми строками' },
    en: { ctx: 'Kodi wants one click to add 10 twice and reach 120.', q: 'What goes in both lines so one click gives Coins: 120?',
      ok: 'Yes! Given a function, React passes it the freshest value: from 100 to 110, then from 110 to 120.', hint: 'Which option adds not to the old coins but to the fresh value from React?', alt: 'bonus with two empty lines' } },
  { id: 'react-13t3', target: 'react-13', ptype: 'React', tag: 'text-state', correct: 3,
    code: APP(['const [power, setPower] = useState("5");'], ['  function up() {\n    setPower(power + 1);\n  }'], ['<p>Kuch: {power}</p>', '<button onClick={up}>+1</button>']), hl: ['useState("5")'], acts: ['B:+1'], page: 'hide',
    chk: { mode: 'map', map: ['p~Kuch: 6', 'p=Kuch: 5 +1', 'white', 'p~Kuch: 51'] },
    opts: ['Kuch: 6', 'Kuch: 5', 'Oq ekran', 'Kuch: 51'],
    uz: { ctx: "Kodi kuchning boshlang'ich qiymatini qo'shtirnoq ichida yozdi.", q: "useState(\"5\") bo'lsa, +1 bir marta bosilgach, sahifada nima chiqadi?",
      opts: ['Kuch: 6', 'Kuch: 5', 'Oq ekran', 'Kuch: 51'],
      ok: "Topdingiz! \"5\" matn: matnga 1 qo'shilsa, ular yopishib \"51\" bo'ladi. Son kerak bo'lsa, useState(5) qo'shtirnoqsiz yoziladi.", hint: "Qo'shtirnoq ichidagi \"5\" son yoki matn? Matnga plyus nima qiladi?", alt: "Matnli holat va +1 tugmasi" },
    ru: { ctx: 'Коди записал начальную силу в кавычках.', q: 'Если useState("5"), что выйдет на странице после одного нажатия +1?',
      opts: ['Сила: 6', 'Сила: 5', 'Белый экран', 'Сила: 51'],
      ok: 'Точно! "5" — текст: если прибавить 1, они склеятся в "51". Нужно число — пиши useState(5) без кавычек.', hint: '"5" в кавычках — число или текст? Что плюс делает с текстом?', alt: 'Текстовое состояние и кнопка +1' },
    en: { ctx: 'Kodi wrote the starting power in quotes.', q: 'With useState("5"), what shows on the page after one click on +1?',
      opts: ['Power: 6', 'Power: 5', 'A white screen', 'Power: 51'],
      ok: 'Exactly! "5" is text: adding 1 glues them into "51". For a number, write useState(5) without quotes.', hint: 'Is "5" in quotes a number or text? What does plus do with text?', alt: 'Text state and a +1 button' } },
  { id: 'react-13t4', target: 'react-13', ptype: 'React', tag: 'boolean', correct: 1,
    code: APP(['const [shield, setShield] = useState(false);'], ['  function toggle() {\n    setShield(!shield);\n  }'], ['<p>Qalqon: {shield}</p>', '<button onClick={toggle}>Boshlash</button>']), hl: ['{shield}'], acts: ['B:Boshlash'], page: 'hide',
    chk: { mode: 'map', map: ['p~Qalqon: true', 'p=Qalqon: Boshlash', 'p~Qalqon: false', 'white'] },
    uz: { ctx: "Tugma bosilgach, shield false'dan true'ga o'tdi.", q: "<p>Qalqon: {shield}</p> qatorida sahifada nima chiqadi?",
      opts: ['Qalqon: true degan yozuv', "Qalqon: so'zidan keyin bo'sh", 'Qalqon: false degan yozuv', 'Oq ekran va qizil yozuv'],
      ok: "Aynan! React true va false'ni sahifaga yozmaydi. Ular so'z kerak bo'lganda, masalan, keyingi darsdagi shart bilan ishlatiladi.", hint: "React qaysi qiymatlarni sahifaga chiqarmaydi? Yo'q xususiyat, ya'ni undefined bilan nima bo'lgandi?", alt: "Boolean holat va Qalqon yozuvi" },
    ru: { ctx: 'После нажатия shield сменился с false на true.', q: 'Что выйдет на странице в строке <p>Щит: {shield}</p>?',
      opts: ['Надпись Щит: true', 'После слова Щит: пусто', 'Надпись Щит: false', 'Белый экран и красная строка'],
      ok: 'Именно! true и false React на страницу не пишет. Чтобы показать слово, их используют с условием, как в следующем уроке.', hint: 'Какие значения React не выводит на страницу? Что было с undefined, когда свойства не было?', alt: 'Логическое состояние и надпись Щит' },
    en: { ctx: 'After the click, shield switched from false to true.', q: 'What shows on the page in the line <p>Shield: {shield}</p>?',
      opts: ['The text Shield: true', 'Empty after Shield:', 'The text Shield: false', 'A white screen and a red line'],
      ok: 'That’s it! React doesn’t write true or false on the page. To show a word, they’re used with a condition, as in the next lesson.', hint: 'Which values does React not print on the page? What happened with undefined when a property was missing?', alt: 'Boolean state and the Shield label' } },
  { id: 'react-13t5', target: 'react-13', ptype: 'React', tag: 'many', correct: 0,
    code: APP(['const [name, setName] = useState("Kodi");', ST], ['  function become() {\n    setName("Robo");\n  }'], ['<h3>{name}</h3>', '<p>Tanga: {coins}</p>', '<button onClick={become}>Robo bo\'lish</button>']), hl: ['setName("Robo")'], acts: ["B:Robo bo'lish"], page: 'hide',
    chk: { mode: 'map', map: ['p~Robo Tanga: 100', 'p~Robo Tanga: 0', 'p~Kodi Tanga: 100', 'white'] },
    uz: { ctx: "Ikki holat bor: ism va tanga. Robo bo'lish tugmasi bosildi.", q: "Bosishdan keyin sahifada nima turadi?",
      opts: ['Robo, Tanga: 100', 'Robo, Tanga: 0', 'Kodi, Tanga: 100', 'Oq ekran'],
      ok: "Ha! Har bir useState o'z qiymatini alohida saqlaydi. setName faqat ismni o'zgartirdi, tangalar joyida qoldi.", hint: "setName qaysi holatni o'zgartiradi? coins'ga u tegadimi?", alt: "Ism va tanga holatlari" },
    ru: { ctx: 'Есть два состояния: имя и монеты. Нажали кнопку «Стать Robo».', q: 'Что будет на странице после нажатия?',
      opts: ['Robo, Монеты: 100', 'Robo, Монеты: 0', 'Kodi, Монеты: 100', 'Белый экран'],
      ok: 'Да! Каждый useState хранит своё значение отдельно. setName поменял только имя, монеты остались на месте.', hint: 'Какое состояние меняет setName? Трогает ли он coins?', alt: 'Состояния имени и монет' },
    en: { ctx: 'There are two states: a name and coins. The “Become Robo” button was clicked.', q: 'What is on the page after the click?',
      opts: ['Robo, Coins: 100', 'Robo, Coins: 0', 'Kodi, Coins: 100', 'A white screen'],
      ok: 'Yes! Each useState keeps its own value separately. setName changed only the name; the coins stayed put.', hint: 'Which state does setName change? Does it touch coins?', alt: 'Name and coins states' } }
];
