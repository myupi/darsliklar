// Тексты Урока 29 — дополнение и замены (03 п. 4.2): подписи экранов, образцы кода, OUT.start. Идёт после j16b.texts.part.jsx и заменяет четыре текста.
const lit2 = (s) => L3(s, s, s);
tx(OUT, 'start', L3('Boshlash', 'Старт', 'Start'));
const EYEB = [['h2', L3("Tanlovni kim eshitadi?", 'Кто слышит выбор', 'Who hears the choice')], ['s1', L3("Matn — o'yinchiga, value — kodga", 'Надпись — игроку, value — коду', 'A label for the player, value for the code')],
  ['s2', L3("Nima bo'ladi?", 'Что будет?', 'What will happen?')], ['s3', L3('Galochka: checked', 'Флажок: checked', 'The checkbox: checked')], ['s4', L3('Sozlamalar eshitadi', 'Настройки слушают', 'The settings listen')],
  ['s5', L3('Mavzu tanlov bilan', 'Тема по выбору', 'A theme by choice')], ['s6', L3('Topib tuzating', 'Найди и почини', 'Find and fix')], ['s7', L3("O'z sozlamangiz", 'Своя настройка', 'Your own setting')]];
EYEB.forEach((x) => tx(C, x[0] + '.eyebrow', x[1]));
tx(C, 's1.ask', L3("Yonib turgan qatorga va konsolga qarang", 'Смотри на горящую строку и на консоль', 'Watch the glowing line and the console'));
tx(C, 's1.askDone', L3("Tushunarli! Endi o'zingiz tanlab ko'ring.", 'Понятно! Теперь выбери сам.', 'Got it! Now pick for yourself.'));
tx(C, 's3.ask', L3("Xotirada nima o'zgarishini kuzating", 'Следи за «Памятью»: что меняется', 'Watch Memory: what changes'));
tx(C, 's3.askDone', L3("Tushunarli! Endi galochkani o'zingiz qo'ying.", 'Понятно! Теперь поставь галочку сам.', 'Got it! Now tick the box yourself.'));
tx(C, 's4.askDone', L3('Barakalla!', 'Молодец!', 'Well done!'));
tx(C, 's5.example', lit2('function size() {\n  if (font.value === "big") {\n    title.style.fontSize = "30px";\n  }\n}\nfont.addEventListener("change", size);'));
tx(C, 's4.rounds[0].example', lit2('color.value'));
tx(C, 's4.rounds[1].example', lit2('cityInp.addEventListener("change", keep);'));
tx(C, 's4.rounds[2].example', lit2('tips.checked'));
tx(C, 's7.exampleA', lit2('function show() {\n  if (music.checked) {\n    note.textContent = "' + 'Musiqa: bor' + '";\n  } else {\n    note.textContent = "' + "Musiqa: yo'q" + '";\n  }\n}\nmusic.addEventListener("change", show);'));
tx(C, 's7.exampleB', lit2('function size() {\n  title.style.fontSize = font.value;\n}\nfont.addEventListener("change", size);'));
tx(C, 's6.msgs.none', L3('', '', ''));
// Замены п. 4.2 документа 03: правдивые тексты про click у списка, pressBox и мост к Уроку 30.
tx(C, 's5.msgs.clickPiece', L3("click — bu bosish, tanlov emas: u tanlov o'zgarmaganda ham keladi.", 'click — это нажатие, а не выбор: он приходит и тогда, когда выбор не поменялся.', 'click is a press, not a choice: it comes even when the choice hasn’t changed.'));
tx(C, 's7.msgs.clickSel', L3("Bu bosish hodisasi, tanlov hodisasi emas: u tanlov o'zgarmaganda ham keladi. Tanlov qilindi — bu change.", 'Это событие нажатия, а не выбора: оно приходит и тогда, когда выбор не поменялся. Выбор сделан — это change.', 'That’s a press event, not a choice event: it comes even when the choice hasn’t changed. The choice is made: that’s change.'));
tx(C, 's7.msgs.pressBox', L3("Bu hodisa galochka almashishidan oldin yuz beradi. Jadvalga qarang. Galochka almashdi — bu change.", 'Это событие бывает раньше, чем галочка поменялась. Посмотри на таблицу. Галочка поменялась — это change.', 'That event happens before the tick changes. Look at the table. The tick changed: that’s change.'));
C.e2.say[C.e2.say.length - 1] = { k: null, text: L3("Endi sahifa harflarni ham, tanlovni ham, galochkani ham eshitadi. Haqiqiy o'yinda bular bitta anketaga yig'iladi: ism, qiyinlik — va «Yuborish» tugmasi. HTML darslarida ko'rgandik: anketa tugmasi bosilsa, sahifa qaytadan ochiladi, maydonlar esa tozalanib qoladi. Anketani birorta so'zini yo'qotmasdan qanday yuboramiz? Keyingi darsda shuni o'rganamiz!",
  'Теперь страница слышит и буквы, и выбор, и галочки. В настоящей игре их собирают в одну анкету: имя, сложность — и кнопка «Отправить». Мы видели это в уроках HTML: нажмёшь кнопку анкеты — страница открывается заново, а поля очищаются. Как отправить анкету и не потерять ни слова? Это узнаем в следующем уроке!',
  'Now the page hears letters, choices, and ticks. In a real game, they go into one form: name, difficulty, and a Send button. We saw it in the HTML lessons: press the form’s button, and the page opens again, with the fields wiped clean. How do we send the form without losing a single word? We’ll find out in the next lesson!') };
tx(UI, 'hiddenRows', L3('Boshqa sahifa', 'Другая страница', 'Another page'));
