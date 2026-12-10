// ТЕСТЫ К ТЕМЕ 31 «Простая проверка формы» (урок 17, часть 2 курса JavaScript, 10.12.2026) — 5 вопросов.
// Тема: в функции отправки if / else if / else: пустое поле (value === ""), короткий ник (.length < 3);
// предупреждение в msg.textContent; принятое поле очищается. Верные ответы: B, D, A, C, B.
const SLUG = 'formy';
const FRM = '<form id="reg">\n  <input id="nick">\n  <button>Yuborish</button>\n</form>\n<p id="msg"></p>';
const CHECK = 'let form = document.querySelector("#reg");\nlet nick = document.querySelector("#nick");\nlet msg = document.querySelector("#msg");\nfunction check(event) {\n  event.preventDefault();\n  if (nick.value === "") {\n    msg.textContent = "Nik yozing!";\n  } else if (nick.value.length < 3) {\n    msg.textContent = "Juda qisqa";\n  } else {\n    msg.textContent = "Qabul qilindi";\n    nick.value = "";\n  }\n}\nform.addEventListener("submit", check);';
const SHOW = CHECK.split('\n').slice(3, 14).join('\n'); // на картинке — только функция проверки (11 строк), запуск — весь код
const READ = 'document.querySelector("#msg").textContent';
const send = (v) => [{ do: 'type', sel: '#nick', value: v }, { do: 'submit', sel: '#reg' }];
const QS = [
  { id: 'javascript-17q2t1', target: 'javascript-17q2', ptype: 'JavaScript', tag: 'empty', correct: 1, mono: true,
    code: SHOW, chk: { mode: 'out', html: FRM, code: CHECK, acts: [{ do: 'submit', sel: '#reg' }], read: READ },
    opts: ['Juda qisqa', 'Nik yozing!', 'Qabul qilindi', "Hech narsa yozilmaydi"],
    uz: { ctx: "O'yinchi hech narsa yozmasdan «Yuborish» ni bosdi.", q: "msg abzasida nima yoziladi?",
      ok: "Topdingiz! Maydon bo'sh: birinchi shart true bo'ldi va undan pastdagilar tekshirilmadi.", hint: "Shartlarni tepadan pastga tekshiring: bo'sh maydonda nick.value === \"\" nima beradi?", alt: "Bo'sh anketani yuborish" },
    ru: { ctx: 'Игрок ничего не ввёл и нажал «Yuborish».', q: 'Что будет написано в абзаце msg?',
      opts: ['Juda qisqa', 'Nik yozing!', 'Qabul qilindi', 'Ничего не напишется'],
      ok: 'Точно! Поле пустое: первое условие дало true, а нижние уже не проверялись.', hint: 'Проверяй условия сверху вниз: что даёт nick.value === "" для пустого поля?', alt: 'Отправка пустой анкеты' },
    en: { ctx: 'The player typed nothing and pressed “Yuborish”.', q: 'What will the msg paragraph say?',
      opts: ['Juda qisqa', 'Nik yozing!', 'Qabul qilindi', 'Nothing gets written'],
      ok: 'Exactly! The field is empty: the first condition was true, and the ones below weren’t checked.', hint: 'Check the conditions top to bottom: what does nick.value === "" give for an empty field?', alt: 'Sending an empty form' } },
  { id: 'javascript-17q2t2', target: 'javascript-17q2', ptype: 'JavaScript', tag: 'short', correct: 3, mono: true,
    code: SHOW, chk: { mode: 'out', html: FRM, code: CHECK, acts: send('Al'), read: READ },
    opts: ['Nik yozing!', 'Qabul qilindi', 'Al', 'Juda qisqa'],
    uz: { ctx: "O'yinchi nik sifatida Al deb yozdi.", q: "msg abzasida nima yoziladi?",
      ok: "Ha, shunday! Maydon bo'sh emas, lekin Al nikining uzunligi 2 — bu 3 dan kam, ikkinchi shart ishladi.", hint: "Al bo'sh matnmi? Al nechta harfdan iborat va bu 3 dan kammi?", alt: "Al nigi bilan yuborish" },
    ru: { ctx: 'Игрок ввёл ник Al.', q: 'Что будет написано в абзаце msg?',
      ok: 'Да, так! Поле не пустое, но длина Al — 2, это меньше 3: сработало второе условие.', hint: 'Al — пустой текст? Сколько в Al букв и меньше ли это 3?', alt: 'Отправка ника Al' },
    en: { ctx: 'The player entered the nickname Al.', q: 'What will the msg paragraph say?',
      ok: 'That’s it! The field isn’t empty, but Al has length 2 — less than 3, so the second condition ran.', hint: 'Is Al empty text? How many letters does Al have — is that less than 3?', alt: 'Sending the nickname Al' } },
  { id: 'javascript-17q2t3', target: 'javascript-17q2', ptype: 'JavaScript', tag: 'edge', correct: 0, mono: true,
    code: SHOW, chk: { mode: 'out', html: FRM, code: CHECK, acts: send('Ali'), read: READ },
    opts: ['Qabul qilindi', 'Juda qisqa', 'Nik yozing!', 'Ali'],
    uz: { ctx: "Bu safar nik — Ali, roppa-rosa uch harf.", q: "msg abzasida nima yoziladi?",
      ok: "Qoyil! 3 < 3 — false: uch harf yetarli. Ikkala shart false bo'lgani uchun else ishladi.", hint: "Ali nikining uzunligi nechta? 3 < 3 true mi yoki false mi?", alt: "Ali nigi bilan yuborish" },
    ru: { ctx: 'На этот раз ник — Ali, ровно три буквы.', q: 'Что будет написано в абзаце msg?',
      ok: 'Здорово! 3 < 3 — false: трёх букв хватает. Оба условия false, поэтому сработал else.', hint: 'Какая длина у Ali? 3 < 3 — true или false?', alt: 'Отправка ника Ali' },
    en: { ctx: 'This time the nickname is Ali — exactly three letters.', q: 'What will the msg paragraph say?',
      ok: 'Nice! 3 < 3 is false: three letters are enough. Both conditions were false, so else ran.', hint: 'What is the length of Ali? Is 3 < 3 true or false?', alt: 'Sending the nickname Ali' } },
  { id: 'javascript-17q2t4', target: 'javascript-17q2', ptype: 'JavaScript', tag: 'cond', correct: 2, mono: true,
    html: FRM, code: 'function check(event) {\n  event.preventDefault();\n  if (___) {\n    msg.textContent = "Nik yozing!";\n  }\n}\nform.addEventListener("submit", check);',
    chk: { mode: 'fill', fill: 'let form = document.querySelector("#reg");\nlet nick = document.querySelector("#nick");\nlet msg = document.querySelector("#msg");\nfunction check(event) {\n  event.preventDefault();\n  if (___) {\n    msg.textContent = "Nik yozing!";\n  }\n}\nform.addEventListener("submit", check);', want: 'Nik yozing!', acts: [{ do: 'submit', sel: '#reg' }], read: READ },
    opts: ['nick === ""', 'form.value === ""', 'nick.value === ""', 'nick.value = ""'],
    uz: { ctx: "Bo'sh anketa yuborilganda «Nik yozing!» chiqishi kerak.", q: "Qavs ichiga qaysi shart yoziladi?",
      ok: "To'ppa-to'g'ri! Maydondagi matn — nick.value, bo'shligini === \"\" tekshiradi. Bitta = esa so'ramaydi, qiymat qo'yadi.", hint: "Matn qayerda: nick qutisidami yoki nick.value xususiyatidami? So'rash uchun nechta teng belgisi kerak?", alt: "Bo'sh shartli tekshiruv" },
    ru: { ctx: 'Пустая анкета должна давать «Nik yozing!».', q: 'Какое условие вписать в скобки?',
      ok: 'Верно! Текст поля — nick.value, пустоту проверяет === "". А один = не спрашивает, а ставит значение.', hint: 'Где текст: в nick или в nick.value? Сколько знаков равно нужно для вопроса?', alt: 'Проверка с пустым условием' },
    en: { ctx: 'An empty form must give “Nik yozing!”.', q: 'Which condition goes in the brackets?',
      ok: 'Right! The field’s text is nick.value, and === "" checks it’s empty. A single = doesn’t ask, it sets a value.', hint: 'Where is the text: in nick or in nick.value? How many equals signs does a question need?', alt: 'A check with an empty condition' } },
  { id: 'javascript-17q2t5', target: 'javascript-17q2', ptype: 'JavaScript', tag: 'clear', correct: 1, mono: true,
    code: SHOW, chk: { mode: 'out', html: FRM, code: CHECK, acts: send('Kodi'), read: '"[" + document.querySelector("#nick").value + "]"', as: ['[Kodi]', '[]', '[undefined]', '[Qabul qilindi]'] },
    uz: { ctx: "Kodi nigi qabul qilindi.", q: "Shundan keyin nik maydonida nima qoladi?",
      opts: ['Kodi', "Maydon bo'sh", 'undefined', 'Qabul qilindi'],
      ok: "Juda zo'r! else ichidagi nick.value = \"\" qabul qilingan nikni maydondan tozaladi.", hint: "else blokining oxirgi qatoriga qarang: u maydonga nima yozadi?", alt: "Qabul qilingandan keyingi maydon" },
    ru: { ctx: 'Ник Kodi приняли.', q: 'Что останется после этого в поле ника?',
      opts: ['Kodi', 'Поле пустое', 'undefined', 'Qabul qilindi'],
      ok: 'Отлично! nick.value = "" внутри else очистил поле после приёма ника.', hint: 'Посмотри на последнюю строку блока else: что она пишет в поле?', alt: 'Поле после приёма' },
    en: { ctx: 'The nickname Kodi was accepted.', q: 'What is left in the nickname field after that?',
      opts: ['Kodi', 'The field is empty', 'undefined', 'Qabul qilindi'],
      ok: 'Great! nick.value = "" inside else cleared the field after accepting the nickname.', hint: 'Look at the last line of the else block: what does it put in the field?', alt: 'The field after accepting' } }
];
