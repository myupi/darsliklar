// Тексты Урока 31, часть 3: подписи, поля, образцы — добавлены исполнителем (не из 02 редактора; без вычитки редактором узбекского).
const lit3 = (s) => L3(s, s, s);
tx(OUT, 'nickTitle', L3('Profil', 'Профиль', 'Profile'));
[['h2', L3('Bitta harf', 'Одна буква', 'One letter')], ['s1', L3('Matnda nechta harf', 'Сколько знаков в тексте', 'How many characters in text')],
  ['s2', L3('Sahifada nima chiqadi?', 'Что будет на странице?', 'What will the page show?')], ['s3', L3('Tekshiruv butunlay', 'Проверка целиком', 'The whole check')],
  ['s4', L3('Turnir anketani tekshiradi', 'Турнир проверяет анкету', 'The tournament checks the form')], ['s5', L3('Kodi bilan chat', 'Чат с Коди', 'Chat with Kodi')],
  ['s6', L3('Topib tuzating', 'Найди и почини', 'Find and fix')], ['s7', L3("O'z tekshiruvingiz", 'Своя проверка', 'Your own check')]].forEach((x) => tx(C, x[0] + '.eyebrow', x[1]));
tx(C, 'e2.ask', L3('Anketalar qanday tekshirilishini kuzating', 'Смотри, как проверяются анкеты', 'Watch how forms get checked'));
tx(C, 's4.rounds[0].ph', L3('xossa', 'свойство', 'property'));
tx(C, 's4.rounds[1].ph', L3('shart', 'условие', 'condition'));
tx(C, 's4.rounds[2].ph', L3('belgi va son', 'знак и число', 'sign and number'));
tx(C, 's4.rounds[0].empty', L3('Xossani yozing.', 'Впиши свойство.', 'Type the property.'));
tx(C, 's4.rounds[1].empty', L3('Shartni yozing.', 'Впиши условие.', 'Type the condition.'));
tx(C, 's4.rounds[2].empty', L3('Belgi va sonni yozing.', 'Впиши знак и число.', 'Type the sign and the number.'));
tx(C, 's4.rounds[0].example', lit3('if (cityInp.value.length > 15) {'));
tx(C, 's4.rounds[1].example', lit3('if (cityInp.value === "Toshkent") {'));
tx(C, 's4.rounds[2].example', lit3('} else if (cityInp.value.length > 15) {'));
const exChat = (a, b) => 'if (cityInp.value.length > 15) {\n  note.textContent = "' + a + '";\n} else {\n  note.textContent = "' + b + '" + cityInp.value;\n  cityInp.value = "";\n}';
tx(C, 's5.example', L3(exChat('Juda uzun', 'Shahar: '), exChat('Слишком длинно', 'Город: '), exChat('Too long', 'City: ')));
tx(C, 's6.ask', L3("Ishlamayotgan qatorni toping", 'Найди неверную строку', 'Find the wrong line'));
tx(C, 's6.askFix', L3("Qatorni tuzating", 'Исправь строку', 'Fix the line'));
tx(C, 's6.rounds[0].goal', C.s4.rounds[0].goal);
tx(C, 's6.rounds[1].goal', C.s4.rounds[1].goal);
tx(C, 's6.rounds[2].goal', C.s4.rounds[1].goal);
tx(C, 's7.ph[0]', L3('tekshiruv', 'проверка', 'check'));
tx(C, 's7.ph[1]', L3('anketani tinglash', 'слушать анкету', 'listen to the form'));
const exKeep = (a, b, c2) => 'function keep(event) {\n  event.preventDefault();\n  if (cityInp.value === "") {\n    note.textContent = "' + a + '";\n  } else if (cityInp.value.length > 15) {\n    note.textContent = "' + b + '";\n  } else {\n    note.textContent = "' + c2 + '" + cityInp.value;\n    cityInp.value = "";\n  }\n}\ncityForm.addEventListener("submit", keep);';
tx(C, 's7.exampleA', L3(exKeep('Shaharni yozing', 'Juda uzun', 'Shahar: '), exKeep('Напиши город', 'Слишком длинно', 'Город: '), exKeep('Type a city', 'Too long', 'City: ')));
const exBoth = (a) => 'function keep(event) {\n  event.preventDefault();\n  if (cityInp.value === "" || dayInp.value === "") {\n    note.textContent = "' + a + '";\n  } else {\n    note.textContent = cityInp.value + ": " + dayInp.value;\n  }\n}\ncityForm.addEventListener("submit", keep);';
tx(C, 's7.exampleB', L3(exBoth('Shahar va kunni tanlang'), exBoth('Выбери город и день'), exBoth('Pick a city and a day')));
tx(C, 's4.other', L3("Natija jadvaldagidek emas: qaysi yuborish kartochkadagidek chiqmadi, qarang.", 'Результат не как нужно: посмотри в таблице, какая отправка вышла не так.', 'The result isn’t what’s needed: look in the table at which sending came out wrong.'));
