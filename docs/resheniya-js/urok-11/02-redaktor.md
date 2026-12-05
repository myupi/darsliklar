Агент: редактор узбекского · Область: замысел и тексты Урока 11 JS «else if: много веток» (урок 6, часть 1), все три языка
Запуск: — · Версия: черновик v1 методиста
Файлы: прочитал черновик `/private/tmp/claude-501/-Users-mac-Projects-darsliklar/27529410-ef7f-4700-a78c-8a580afaf877/scratchpad/plan11/01-metodist.md`; навык `.claude/skills/uzbekcha/` (SKILL, uslub, hikoya, lugat, qoliplar, ovoz, namuna-urok1-v3); `tools/js5/j5.src.jsx` (UI, C целиком); `tools/qism/conf-javascript/05.mjs`; `lessons/javascript/_course.js`. Ничего не менял, `tekshir.mjs` не запускал: текстов в исходнике пока нет.
Итог: тексты готовы. Охвачены S1–S8, E1, новые строки UI и консоли. Смысл между языками сверен по каждой строке.

# 1. Ответы на 7 вопросов

1. **«yo'l».** В уроке 10 уже есть «ikki yo'ldan bittasi», «ikkinchi yo'l», а в textFixes — «else if: ko'p yo'l». «tarmoq» — новое книжное слово, оно разорвало бы курс. В русском в речи брать «путь», как в репликах урока 10 («из двух путей», «второй путь»). «Ветка» остаётся только в названии урока: оно уже стоит в `_course.js`. В английском — path.
2. **«else if, ya'ni aks holda agar degani».** Формула сложена из двух уже знакомых: урок 9 — «if, ya'ni agar degani», урок 10 — «else, ya'ni aks holda degani». «esa» здесь лишнее: это частица противопоставления, она утяжеляет фразу и спорит с правилом «одно противопоставление». На экране можно с запятой: «aks holda, agar».
3. **Ни то, ни другое.** «shartlar qatori» нельзя: в курсе «qator» — это строка кода, и «shartlar qatori» прочитается как «строка с условиями». «zinapoya» книжное и даёт второй образ рядом с «yo'l». Я обошёлся без термина: «savollar tepadan pastga, bittalab beriladi» («tepadan pastga», «bittalab» — слова образца v3) и «birinchi true javobida to'xtaydi». Если методисту нужен образ на ярлыке экрана, подойдёт «zina» (разговорное), но не в речи.
4. **«so'ralmadi».** Это продолжение урока 9, где условие названо вопросом («shart, ya'ni savol degani»). «tekshirilmadi» звучит рядом с кнопкой «Tekshirish» и путает. RU — «не проверялось», EN — «not checked».
5. **«qattiq / keng shart» ученику непонятно.** Лучше конкретно: «katta son tepada turadi» / «katta son bilan savol birinchi so'raladi». Это верно, пока все цепочки урока на «больше». Сейчас так и есть, но знак «меньше» в цепочках урока не вводить.
6. **Названия.**
   - Oltin / Kumush / Bronza medal, Olmos / Oltin / Oddiy sandiq, Sandiq yo'q, Ehtiyot bo'ling!, Yana urinib ko'ring (уже есть в уроке 9) звучат естественно.
   - «Kuchli!» как реакция игры звучит как ярлык персонажа. Заменить на «Oldinga!» / «Вперёд!» / «Go for it!»: пара к «Ehtiyot bo'ling!» тогда сама понятна.
   - В близнецах S3 «A daraja!» спорит с курсом: «daraja» в курсе — уровень (Keyingi daraja, коробка level). Предлагаю «Chempion!» / «Yaxshi!» / «Yana mashq qiling».
7. **Знаки — словами, как в курсе:** «katta belgisi», «bitta tenglik belgisi». Граница — «aynan yigirma» («aynan yuz» уже есть в уроке 10, msgs exact/edge). Слово «chegara» не вводить. Знак «больше или равно» на уроках не называли. В разборе `>=` знак не называть, говорить по результату: «aynan yigirma ochko ham bronza oldi».

# 2. Замечания к замыслу

**Где задание или реакция непонятны по-узбекски**
- **S1, загадка.** Коди называет else if раньше, чем S2 его «назовёт». Это допустимо, если подать как слух: «Eshitishimcha, buning uchun else if degan so'z bor» — слово без смысла, смысл даёт S2. Так и написал.
- **S3, вариант «Oltin medal! + Kumush medal!».** Плюс на кнопке и две строки читаются тяжело. Как в уроке 10 («Ikkalasi ham»): «Ikkala medal» / «Обе медали» / «Both medals».
- **S7, причина `below`.** В раундах 1 и 3 ошибка синтаксическая, и JavaScript не выполняет ни одной строки, поэтому формулировка урока 1 («после ошибки останавливается») неточна. Дал свой текст. В раунде 2 ошибки нет, `below` там не ставить.
- **S8: `else if (lives)` и S7 раунд 3.** S8 засчитывает `else if (lives)`, а в S7 раунд 3 `else if (score)` неверен. Число как условие не проходили (урок 9 — только коробка с true/false). Засчитывать молча можно, но в похвале и в образце это не показывать.

**Где термин спорит с курсом**
- «label / метка true-false»: «belgi» в курсе — знак операции («katta belgisi»). Метки у строк в речи называю «true va false yozuvlari».
- «Hisob qatori» = «Расчёт», «Xotira» = «Память», «ochko» = очки (score), «tanga» = монеты, «jon» = жизни — как в уроках 9–10.
- «Keyingi dars: Va va YOKI» читается как «И и ИЛИ» с двумя «va» подряд, звучит нескладно. Предлагаю «VA hamda YOKI: && va ||» (смысл совпадает с RU-названием в `_course.js`).

**Где реплика выйдет длинной или скучной**
- S2 у методиста — 3 остановки плюс называние. Разбил на 5 шагов по 15–30 слов, термин — в шаге 3, после погасшего else.
- В E1 четыре реплики, каждая до ~35 слов, это в норме.
- Повторы: «sizdan yashirina olmaydi» уже было в похвале урока 9 (s13), в S7 дал другую похвалу. Похвалы S3–S8 разные: Zo'r / Barakalla / Mana, tuzaldi / Qoyil / Ajoyib / Bu sizning dasturingiz.

**Где много текста на телефоне (риски длины)**
- **S8 — главный риск.** Карточка правила (3 строки) + код (8 строк) + 2 поля + 4 кнопки значений + 3 плашки веток + консоль + «Память». Предлагаю совместить: каждая строка карточки правила сама и есть плашка ветки и загорается при срабатывании. Отдельный ряд плашек убрать, «Память» на этом экране свернуть.
- **S6:** таблица из 6 прогонов на 360×640 займёт полэкрана. Оставить 4 строки (150, 30, 21, 20) или сделать таблицу сворачиваемой.
- **S3:** «Yana urinib ko'ring» — самый длинный вариант (19 знаков). Четыре кнопки на телефоне — по две в ряд.
- **S5:** RU «Нажимай условия в правильном порядке» длиннее uz. На 360 px умещается в одну строку только без вступления.

**Предложения по сценарию**
- Близнецы S3 — переменная `stars`, вывод «Chempion! / Yaxshi! / Yana mashq qiling».
- S8 — «Oldinga!» вместо «Kuchli!», карточка правила = плашки.
- В E1 образ «лестница» в речи не использовать: разгадка сказана через «birinchi true javobida to'xtaydi».

# 3. Тексты

Исполнителю:
- Узбекская строка с апострофом — в двойных кавычках. В английских строках внутри одинарных кавычек апостроф типографский ’, как в js5.
- В коде урока строки консоли с апострофом (`"Ehtiyot bo'ling!"`, `"Sandiq yo'q"`, `"Yana urinib ko'ring"`) в массивах с одинарными кавычками экранировать `\'`.
- Числа в звучащих репликах — словами, как в уроках 9–10.

## META и UI
```js
lessonTitle: L3("11-dars. else if: ko'p yo'l", 'Урок 11. else if: много веток', 'Lesson 11. else if: many branches'),

// UI (новое)
unchecked: L3("so'ralmadi", 'не проверялось', 'not checked'),          // серая метка у строки условия
expected:  L3('Kerak', 'Ожидается', 'Expected'),                        // заголовки таблицы прогонов S4–S6
got:       L3('Chiqdi', 'Вышло', 'Got'),
colScore:  L3('Ochko', 'Очки', 'Score'),
colCoins:  L3('Tanga', 'Монеты', 'Coins'),
colLives:  L3('Jon', 'Жизни', 'Lives'),
livesBtns: L3('Jon soni', 'Жизней', 'Lives'),                           // подпись к кнопкам 0 1 2 3 в S8
next:      L3('VA hamda YOKI: && va ||', 'И и ИЛИ: && и ||', 'AND and OR: && and ||'),

// Тексты в консоли (подставляются в код каждого языка)
OUT: {
  gold:   L3('Oltin medal!', 'Золотая медаль!', 'Gold medal!'),
  silver: L3('Kumush medal!', 'Серебряная медаль!', 'Silver medal!'),
  bronze: L3('Bronza medal!', 'Бронзовая медаль!', 'Bronze medal!'),
  again:  L3("Yana urinib ko'ring", 'Попробуй ещё раз', 'Try again'),
  both:   L3('Ikkala medal', 'Обе медали', 'Both medals'),              // вариант ответа S3, не вывод
  diamond: L3('Olmos sandiq', 'Алмазный сундук', 'Diamond chest'),
  goldCh:  L3('Oltin sandiq', 'Золотой сундук', 'Gold chest'),
  plainCh: L3('Oddiy sandiq', 'Простой сундук', 'Plain chest'),
  noCh:    L3("Sandiq yo'q", 'Сундука нет', 'No chest'),
  go:      L3('Oldinga!', 'Вперёд!', 'Go for it!'),
  careful: L3("Ehtiyot bo'ling!", 'Осторожно!', 'Careful!'),
  over:    L3('Game over', 'Game over', 'Game over'),
  // близнецы S3 (переменная stars)
  champ:   L3('Chempion!', 'Чемпион!', 'Champion!'),
  good:    L3('Yaxshi!', 'Хорошо!', 'Good!'),
  train:   L3('Yana mashq qiling', 'Потренируйся ещё', 'Practise more'),
  bothTw:  L3('Ikkalasi ham', 'Оба', 'Both')
}
```

## S1 · HOOK
```js
s1: {
  eyebrow: L3('Ikkita medal', 'Две медали', 'Two medals'),
  ask: L3('Kodni ishga tushiring', 'Запусти код', 'Run the code'),
  say: L3("Salom! O'yinimda endi medallar bor: har bir daraja oxirida o'yinchi ochkosiga qarab medal oladi. Mana, kodim. Ishga tushiring-chi, bir yuz ellik ochkoga qanday medal chiqarkin?",
    'Привет! В моей игре теперь есть медали: в конце каждого уровня игрок получает медаль по своим очкам. Вот мой код. Запусти: какая медаль выйдет за сто пятьдесят очков?',
    'Hi! My game has medals now: at the end of every level, the player gets a medal for their score. Here’s my code. Run it: which medal will a hundred and fifty points get?'),
  two: L3("Voy, bitta o'yinchiga ikkita medal chiqdi: oltin ham, kumush ham! Ikkala shart ham true bo'ldi, ikkala if ham o'z blokini bajardi. Lekin o'yinchiga bitta medal kerak.",
    'Ой, одному игроку выпали две медали: и золото, и серебро! Оба условия стали true, и оба if выполнили свои блоки. А игроку нужна одна медаль.',
    'Whoa, one player got two medals: gold and silver! Both conditions came out true, and both ifs ran their blocks. But the player needs just one medal.'),
  riddle: L3("Eshitishimcha, buning uchun else if degan so'z bor. Lekin menimcha, u yordam bermaydi: bir yuz ellik yuzdan ham katta, ellikdan ham katta. Demak, baribir ikkala medal chiqadi. Men haqmanmi? Dars davomida bilib olamiz.",
    'Говорят, для этого есть слово else if. Но по-моему, оно не поможет: сто пятьдесят больше и ста, и пятидесяти. Значит, всё равно выйдут обе медали. Прав ли я? Узнаем по ходу урока.',
    'I’ve heard there’s a word for this: else if. But I think it won’t help: a hundred and fifty is more than a hundred, and more than fifty too. So both medals will still come out. Am I right? We’ll find out during the lesson.'),
  askDone: L3("Topishmoq: else if bilan ham ikkala medal chiqadimi?", 'Загадка: с else if всё равно выйдут обе медали?', 'Riddle: with else if, will both medals still come out?')
}
```

## S2 · SHOW (RunShow, два запуска)
```js
s2: {
  eyebrow: L3("Uch yo'l", 'Три пути', 'Three paths'),
  ask: L3('Qaysi xabar chiqarkin? Kuzatib turing', 'Какое сообщение выйдет? Следи', 'Which message will appear? Keep watching'),
  askDone: L3("Birinchi true javobida to'xtaydi", 'Останавливается на первом true', 'It stops at the first true'),
  say: L3("Men kodni o'zgartirdim: endi unda uchta yo'l bor. Ochko saksonta. Qani, JavaScript qaysi yo'ldan ketarkin? Kuzatib turing.",
    'Я переделал код: теперь в нём три пути. Очков восемьдесят. Посмотрим, каким путём пойдёт JavaScript? Следи.',
    'I changed the code: now it has three paths. The score is eighty. Let’s see which path JavaScript takes. Keep watching.'),
  steps: [
    // запуск 1, строка 2: false
    L3("Birinchi savol: sakson yuzdan kattami? Hisob qatoriga qarang: yo'q, false. Oltin medal bloki o'tkazib yuborildi.",
      'Первый вопрос: восемьдесят больше ста? Смотри на «Расчёт»: нет, false. Блок с золотой медалью пропущен.',
      'First question: is eighty greater than a hundred? Look at the Calculation: no, false. The gold medal block is skipped.'),
    // запуск 1, строка 4: true, выполняется строка 5
    L3("Endi to'rtinchi qatordagi savol: sakson ellikdan kattami? Ha, true! Kumush medal chiqdi.",
      'Теперь вопрос в четвёртой строке: восемьдесят больше пятидесяти? Да, true! Вышла серебряная медаль.',
      'Now the question on line four: is eighty greater than fifty? Yes, true! A silver medal came out.'),
    // запуск 1, else гаснет; называние термина
    L3("else bloki esa o'chib qoldi: JavaScript unga kirmadi. To'rtinchi qatordagi so'z else if, ya'ni aks holda agar degani. U o'z savolini faqat tepadagi savolning javobi false bo'lganda beradi.",
      'А блок else погас: JavaScript в него не зашёл. Слово в четвёртой строке — else if, то есть «иначе, если». Он задаёт свой вопрос, только когда ответ на вопрос выше — false.',
      'And the else block went grey: JavaScript didn’t go in. The word on line four is else if, meaning otherwise, if. It asks its question only when the answer to the question above is false.'),
    // запуск 2: score = 30, оба false
    L3("Endi ochko o'ttizta. O'ttiz yuzdan katta emas, ellikdan ham katta emas: ikkala savolga javob false.",
      'Теперь очков тридцать. Тридцать не больше ста и не больше пятидесяти: на оба вопроса ответ false.',
      'Now the score is thirty. Thirty isn’t greater than a hundred, or than fifty: both answers are false.'),
    // запуск 2: выполняется else
    L3("Savollar tugadi, shuning uchun else ishladi: Yana urinib ko'ring. Demak, JavaScript savollarni tepadan pastga, bittalab beradi va uchta yo'ldan faqat bittasini tanlaydi.",
      'Вопросы кончились, поэтому сработал else: «Попробуй ещё раз». Значит, JavaScript задаёт вопросы сверху вниз, по одному, и из трёх путей выбирает только один.',
      'No questions left, so else ran: Try again. So JavaScript asks the questions top to bottom, one by one, and picks only one path of the three.')
  ],
  help: [
    L3("Ikkinchi va to'rtinchi qator yonidagi true va false yozuvlariga, keyin Hisob qatoriga qarang.",
      'Смотри на метки true и false у второй и четвёртой строк, потом на «Расчёт».',
      'Look at the true and false labels on lines two and four, then at the Calculation.'),
    L3("Savollar tepadan pastga, bittalab beriladi. Birinchi true javobida JavaScript to'xtaydi.",
      'Вопросы задаются сверху вниз, по одному. На первом true JavaScript останавливается.',
      'Questions are asked top to bottom, one by one. At the first true, JavaScript stops.'),
    L3("Hayotda ham shunday: yomg'ir yog'sa, soyabon olaman. Aks holda, agar quyosh charaqlasa, kepka kiyaman. Aks holda hech narsa olmayman.",
      'В жизни так же: если идёт дождь, беру зонт. Иначе, если светит солнце, надеваю кепку. Иначе ничего не беру.',
      'Same in life: if it’s raining, I take an umbrella. Otherwise, if it’s sunny, I wear a cap. Otherwise I take nothing.')
  ]
}
```

## S3 · PREDICT (близнецы)
```js
s3: {
  eyebrow: L3('Qaysi medal?', 'Какая медаль?', 'Which medal?'),
  ask: L3('Konsolda nima chiqadi?', 'Что появится в консоли?', 'What will the console show?'),
  say: L3("Endi taxmin qilish navbati sizda. Kod o'sha, faqat ochko boshqa. Birinchi savolda topishmoqni tekshiramiz: bir yuz ellik ochkoga nechta medal chiqarkin?",
    'Теперь угадываешь ты. Код тот же, другие только очки. Первый вопрос проверяет загадку: сколько медалей выйдет за сто пятьдесят очков?',
    'Now it’s your turn to guess. Same code, only the score changes. The first question tests the riddle: how many medals will a hundred and fifty points get?'),
  opts: L3(['Oltin medal!', 'Kumush medal!', 'Ikkala medal', "Yana urinib ko'ring"], ['Золотая медаль!', 'Серебряная медаль!', 'Обе медали', 'Попробуй ещё раз'], ['Gold medal!', 'Silver medal!', 'Both medals', 'Try again']),
  rounds: [
    { /* score = 150, a: 0 */
      why: L3("Bir yuz ellik yuzdan katta: true. JavaScript shu yerda to'xtadi, to'rtinchi qatordagi savol so'ralmadi ham.",
        'Сто пятьдесят больше ста: true. Тут JavaScript и остановился, вопрос в четвёртой строке даже не задавался.',
        'A hundred and fifty is greater than a hundred: true. JavaScript stopped right there; the question on line four wasn’t even asked.'),
      no: {
        both: L3("Qarang: to'rtinchi qatordagi savol umuman so'ralmadi. Birinchi true javobidan keyin JavaScript qolgan savollarni bermaydi.",
          'Смотри: вопрос в четвёртой строке вообще не задавался. После первого true JavaScript остальные вопросы не задаёт.',
          'Look: the question on line four was never asked. After the first true, JavaScript asks no more questions.'),
        silver: L3("Bir yuz ellik yuzdan katta-ku! Birinchi savolning o'zi true bo'ldi.",
          'Сто пятьдесят же больше ста! Уже первый вопрос дал true.',
          'A hundred and fifty is greater than a hundred! The very first question came out true.')
      },
      twin: { /* let stars = 9; > 7 Chempion!, > 4 Yaxshi!, else Yana mashq qiling; a: Chempion */
        opts: L3(['Chempion!', 'Yaxshi!', 'Ikkalasi ham', 'Yana mashq qiling'], ['Чемпион!', 'Хорошо!', 'Оба', 'Потренируйся ещё'], ['Champion!', 'Good!', 'Both', 'Practise more']),
        why: L3("To'qqiz yettidan katta: true. Keyingi savol so'ralmadi.", 'Девять больше семи: true. Следующий вопрос не задавался.', 'Nine is greater than seven: true. The next question wasn’t asked.') } },
    { /* score = 100, a: 1 */
      why: L3("Yuz yuzdan katta emas, ular teng: false. Keyingi savol: yuz ellikdan katta, true. Kumush medal.",
        'Сто не больше ста, они равны: false. Следующий вопрос: сто больше пятидесяти, true. Серебро.',
        'A hundred isn’t greater than a hundred, they’re equal: false. Next question: a hundred is greater than fifty, true. Silver.'),
      no: {
        gold: L3("Yuz yuzdan kattami? Yo'q, aynan yuz, ular teng. Katta belgisi tenglikda false beradi.",
          'Сто больше ста? Нет, ровно сто, они равны. Знак «больше» при равенстве даёт false.',
          'Is a hundred greater than a hundred? No, it’s exactly a hundred, they’re equal. Greater-than gives false when they’re equal.')
      },
      twin: { /* stars = 7 → Yaxshi! */
        why: L3("Yetti yettidan katta emas, ular teng. To'rtdan esa katta: Yaxshi!", 'Семь не больше семи, они равны. А четырёх больше: «Хорошо!»', 'Seven isn’t greater than seven, they’re equal. But it’s greater than four: Good!') } },
    { /* score = 50, a: 3 */
      why: L3("Ellik yuzdan ham, ellikdan ham katta emas: ikkalasi false. Savollar tugadi, else ishladi.",
        'Пятьдесят не больше ни ста, ни пятидесяти: оба false. Вопросы кончились, сработал else.',
        'Fifty isn’t greater than a hundred or than fifty: both false. No questions left, so else ran.'),
      no: {
        silver: L3("Ellik ellikdan kattami? Yo'q, aynan ellik. Ikkinchi savol ham false bo'ladi.",
          'Пятьдесят больше пятидесяти? Нет, ровно пятьдесят. Второй вопрос тоже false.',
          'Is fifty greater than fifty? No, it’s exactly fifty. The second question is false too.')
      },
      twin: { /* stars = 4 → Yana mashq qiling */
        why: L3("To'rt to'rtdan katta emas: ikkala savol false, else ishladi.", 'Четыре не больше четырёх: оба вопроса false, сработал else.', 'Four isn’t greater than four: both questions are false, so else ran.') } }
  ],
  right: [L3("To'ppa-to'g'ri!", 'В точку!', 'Spot on!'), L3('Xuddi shunday!', 'Точно!', 'Exactly!'), L3('Topdingiz!', 'Верно!', 'You got it!')],
  hint1: L3("Tepadan boshlang: birinchi savolga javob true yoki false?", 'Начни сверху: ответ на первый вопрос — true или false?', 'Start at the top: is the first answer true or false?'),
  hint2: L3("Birinchi true javobida to'xtang: pastdagi savollar so'ralmaydi. Hammasi false bo'lsa, else ishlaydi.",
    'Остановись на первом true: вопросы ниже не задаются. Если всё false, работает else.',
    'Stop at the first true: the questions below aren’t asked. If all are false, else runs.'),
  hint3: L3("Hisob qatori ochildi: birinchi savolning javobiga qarang.", 'Открылся «Расчёт»: посмотри ответ на первый вопрос.', 'The Calculation is open: look at the answer to the first question.'),
  ok: L3("Zo'r! Siz uch yo'lli kodni ham JavaScript kabi o'qiysiz: tepadan pastga, birinchi true javobigacha.",
    'Супер! Ты читаешь код с тремя путями как JavaScript: сверху вниз, до первого true.',
    'Awesome! You read three-path code just like JavaScript: top to bottom, up to the first true.')
}
```
Исполнителю: в уроке 10 RU-похвала «Угадал!» имеет род. Здесь вместо неё «Верно!».

## S4 · LEVEL-1 (GapTask)
```js
s4: {
  eyebrow: L3('Ikkinchi savol', 'Второй вопрос', 'The second question'),
  ask: L3("Bo'sh joyga so'z yozing va ishga tushiring", 'Впиши слова в пропуск и запусти', 'Type the words in the gap and run'),
  ph: L3("so'zlar", 'слова', 'words'),
  say: L3("Endi navbat sizga! To'rtinchi qatordan ikki so'z tushib qolibdi. U yerga shunday so'zlar yozingki, yangi savol faqat tepadagi javob false bo'lganda berilsin. Keyin ishga tushiring.",
    'Теперь твоя очередь! Из четвёртой строки пропали два слова. Впиши такие, чтобы новый вопрос задавался, только когда ответ выше — false. Потом запусти.',
    'Your turn! Two words dropped out of line four. Type the ones that ask a new question only when the answer above is false. Then run it.'),
  msgs: {
    empty: L3("Bo'sh joyga so'z yozing.", 'Впиши слова в пропуск.', 'Type the words into the gap.'),
    joined: L3("Oz qoldi! Bu ikki alohida so'z: ularning o'rtasida bo'sh joy bo'ladi.", 'Почти! Это два отдельных слова, между ними пробел.', 'Close! These are two separate words, with a space between them.'),
    elseOnly: L3("else o'zi savol bermaydi. Yana bir savol berish uchun undan keyin savol beradigan so'z kerak.",
      'else сам вопросов не задаёт. Чтобы спросить ещё раз, после него нужно слово, которое задаёт вопрос.',
      'else doesn’t ask questions on its own. To ask again, it needs the question word after it.'),
    ifOnly: L3("Qarang: bir yuz ellik ochkoga yana ikkita medal chiqdi. if savolni qaytadan beradi, oltin berilgan bo'lsa ham. Bu yerga aks holda agar degan so'zlar kerak.",
      'Смотри: за сто пятьдесят снова две медали. if задаёт вопрос заново, даже если золото уже выдано. Здесь нужно «иначе, если».',
      'Look: a hundred and fifty points got two medals again. if asks all over again, even though gold was already given. Here you need otherwise, if.'),
    caps: L3("JavaScript bu so'zlarni faqat kichik harflar bilan taniydi.", 'JavaScript узнаёт эти слова только маленькими буквами.', 'JavaScript only knows these words in lowercase.'),
    withCond: L3("Shart allaqachon turibdi. Bo'sh joyga faqat so'zlarni yozing.", 'Условие уже стоит. Впиши в пропуск только слова.', 'The condition is already there. Type only the words into the gap.'),
    other: L3("JavaScript buni tanimadi. Bu yerga yangi savol beradigan ikki so'z kerak.", 'JavaScript этого не узнал. Здесь нужны два слова, которые задают новый вопрос.', 'JavaScript didn’t recognise that. You need two words here that ask a new question.')
    // cyr — общий cyrIn
  },
  hints: [
    L3("Aks holda agar degan gapni o'zingiz biladigan so'zlar bilan qanday yozasiz?", 'Как записать «иначе, если» словами, которые ты уже знаешь?', 'How do you write otherwise, if with words you already know?'),
    L3("Birinchi so'zni o'tgan darsda ko'rgansiz: aks holda degani. Ikkinchisi esa savol beradigan so'z.",
      'Первое слово — из прошлого урока, «иначе». Второе — слово, которое задаёт вопрос.',
      'The first word is from last lesson: otherwise. The second is the word that asks a question.'),
    L3("Namunani ko'chirib yozing.", 'Перепиши образец.', 'Copy the example.')
  ],
  example: L3('} else if (score > 50) {', '} else if (score > 50) {', '} else if (score > 50) {'),
  ok: L3("Barakalla! Bir yuz ellikka faqat oltin, saksonga kumush, o'ttizga Yana urinib ko'ring. Har safar bitta xabar chiqdi.",
    'Ура! За сто пятьдесят только золото, за восемьдесят серебро, за тридцать «Попробуй ещё раз». Каждый раз одно сообщение.',
    'Hooray! A hundred and fifty gets only gold, eighty gets silver, thirty gets Try again. One message every time.')
}
```

## S5 · LEVEL-2 (порядок сундуков)
```js
s5: {
  eyebrow: L3('Sandiqlar tartibi', 'Порядок сундуков', 'Chest order'),
  ask: L3("Shartlarni to'g'ri tartibda bosing", 'Нажимай условия в правильном порядке', 'Tap the conditions in the right order'),
  say: L3("Voy, besh yuz tangam bor edi, lekin menga oddiy sandiq chiqdi! Olmos sandiq qayoqqa ketdi? Shartlarni qaytadan, to'g'ri tartibda bosing: birinchi bosganingiz if bo'ladi, keyingilari else if.",
    'Ой, у меня было пятьсот монет, а выпал простой сундук! Куда делся алмазный? Нажми условия заново в правильном порядке: первое станет if, следующие — else if.',
    'Whoa, I had five hundred coins, but I got a plain chest! Where did the diamond chest go? Tap the conditions again in the right order: the first becomes if, the next ones else if.'),
  miss: {
    p1_10: L3("Unday emas: besh yuz o'ndan katta, javob darrov true. Keyingi savollar so'ralmaydi, olmos sandiq hech qachon chiqmaydi.",
      'Не так: пятьсот больше десяти, ответ сразу true. Остальные вопросы не задаются, алмазный сундук не выпадет никогда.',
      'Not quite: five hundred is greater than ten, so the answer is true straight away. The other questions aren’t asked, and the diamond chest never comes out.'),
    p1_100: L3("Oz qoldi! Besh yuz yuzdan ham katta: oltin sandiq chiqib qoladi. Lekin besh yuz tangaga olmos sandiq kerak.",
      'Почти! Пятьсот больше и ста: выпадет золотой сундук. А за пятьсот монет положен алмазный.',
      'Close! Five hundred is greater than a hundred too, so the gold chest comes out. But five hundred coins should get the diamond one.'),
    p2_10: L3("Hechqisi yo'q! Bir yuz ellik tanga o'ndan katta, shuning uchun oddiy sandiq chiqadi. Oltin sandiqqa navbat kelmaydi.",
      'Ничего страшного! Сто пятьдесят больше десяти, поэтому выпадет простой сундук. До золотого очередь не дойдёт.',
      'No worries! A hundred and fifty is greater than ten, so the plain chest comes out. The gold chest never gets its turn.')
  },
  hints: [
    L3("Besh yuz tanga qaysi shartlarga true beradi? Hammasiga!", 'Пятьсот монет — для каких условий true? Для всех!', 'Which conditions are true for five hundred coins? All of them!'),
    L3("Eng katta son bilan shart birinchi so'ralsin, eng kichigi esa oxirida.", 'Условие с самым большим числом спрашивается первым, с самым маленьким — последним.', 'The condition with the biggest number is asked first, the smallest one last.'),
    L3("Yonib turgan kartochkani bosing.", 'Нажми подсвеченную карточку.', 'Tap the highlighted card.')
  ],
  ok: L3("Mana, tuzaldi! Besh yuzga olmos, bir yuz ellikka oltin, ellikka oddiy sandiq, beshga esa sandiq yo'q. Katta son tepada turgani uchun har bir sandiq o'z egasini topdi.",
    'Вот, исправлено! Пятьсот — алмазный, сто пятьдесят — золотой, пятьдесят — простой, а за пять сундука нет. Большое число стоит выше, поэтому каждый сундук нашёл своего хозяина.',
    'There, fixed! Five hundred gets diamond, a hundred and fifty gold, fifty plain, and five gets no chest. The biggest number is on top, so every chest found its owner.')
}
```

## S6 · LEVEL-2 (бронза, вся строка)
```js
s6: {
  eyebrow: L3('Bronza medal', 'Бронза', 'Bronze'),
  ask: L3("Qoidaga mos qator yozing", 'Напиши строку под правило', 'Write the line for the rule'),
  goal: L3("Qoida: ochko yigirmadan ko'p bo'lsa, bronza medal", 'Правило: очков больше двадцати — бронза', 'Rule: more than twenty points gets bronze'),
  ph: L3("so'zlar va shart", 'слова и условие', 'words and condition'),
  say: L3("Endi uchinchi medal ham bo'lsin: bronza. Qoidani o'qing-da, bo'sh joyga butun qatorni yozing: yangi savol va uning sharti. Keyin ishga tushiring.",
    'Пусть будет и третья медаль — бронза. Прочитай правило и впиши в пропуск всю строку: новый вопрос и его условие. Потом запусти.',
    'Let’s add a third medal: bronze. Read the rule and type the whole line into the gap: the new question and its condition. Then run it.'),
  msgs: {
    empty: L3("Bo'sh joyga yangi savol qatorini yozing.", 'Впиши в пропуск строку с новым вопросом.', 'Type the line with the new question into the gap.'),
    edge: L3("Oz qoldi! Lekin aynan yigirma ochko ham bronza oldi. Qoida esa yigirmadan ko'p, deydi.",
      'Почти! Но ровно двадцать очков тоже получили бронзу. А правило — больше двадцати.',
      'Close! But exactly twenty points got bronze too. The rule says more than twenty.'),
    dir: L3("Belgi teskari bo'lib qoldi: besh ochko bronza oldi, o'ttiz ochko esa olmadi. Qoida yigirmadan ko'p, deydi.",
      'Знак наоборот: пять очков получили бронзу, а тридцать — нет. Правило — больше двадцати.',
      'The sign is backwards: five points got bronze, and thirty didn’t. The rule says more than twenty.'),
    never: L3("O'ttiz ochko bronza olmadi: bu shart hech qachon true bo'lmaydi, chunki katta ochkoni tepadagi savollar olib qo'yadi. Qoidadagi songa qarang.",
      'Тридцать очков не получили бронзу: это условие никогда не станет true, ведь большие очки забирают вопросы выше. Посмотри на число в правиле.',
      'Thirty points got no bronze: this condition can never be true, because the questions above take the big scores. Check the number in the rule.'),
    always: L3("Besh ochko ham bronza oldi. Shart faqat ochko yigirmadan ko'p bo'lganda true bo'lsin.",
      'И пять очков получили бронзу. Условие должно быть true, только когда очков больше двадцати.',
      'Five points got bronze too. The condition must be true only when the score is over twenty.'),
    two: L3("Qarang: oltmish ochkoga ikkita medal chiqdi, kumush ham, bronza ham. if savolni qaytadan berdi. Bu savol faqat tepadagilar false bo'lganda berilsin.",
      'Смотри: за шестьдесят очков вышли две медали, серебро и бронза. if задал вопрос заново. Пусть этот вопрос звучит, только когда ответы выше — false.',
      'Look: sixty points got two medals, silver and bronze. if asked all over again. This question should be asked only when the answers above are false.'),
    noParen: L3("Shart qavs ichida turadi. Konsoldagi qizil xabar ham shu qatorni ko'rsatyapti.", 'Условие стоит в круглых скобках. Красное сообщение в консоли тоже указывает на эту строку.', 'The condition goes in round brackets. The red message in the console points to this line too.'),
    elseCond: L3("Yolg'iz else so'zidan keyin shart yozilmaydi. Shartli savol uchun else so'zidan keyin yana bir so'z kerak.",
      'После одного else условие не пишут. Для вопроса с условием после else нужно ещё одно слово.',
      'else alone takes no condition. For a question with a condition, else needs one more word after it.'),
    joined: L3("Bu ikki alohida so'z: ularning o'rtasida bo'sh joy bo'ladi.", 'Это два отдельных слова, между ними пробел.', 'These are two separate words, with a space between them.'),
    assign: L3("Bitta tenglik belgisi qutiga soladi, solishtirmaydi. Qoidada ko'p so'zi bor: bu yerda katta belgisi kerak.",
      'Один знак равно кладёт в коробку, а не сравнивает. В правиле слово «больше» — нужен знак «больше».',
      'One equals sign puts into a box, it doesn’t compare. The rule says more: use greater-than.'),
    name: L3("Bunday quti yo'q. Quti nomi score, kichik harflar bilan.", 'Такой коробки нет. Имя коробки — score, маленькими буквами.', 'There’s no such box. The box name is score, in lowercase.'),
    syntax: L3("JavaScript buni tushunmadi. Tepadagi to'rtinchi qatorga qarang: xuddi shu shaklda yozing.", 'JavaScript не понял. Посмотри на четвёртую строку выше: напиши в таком же виде.', 'JavaScript didn’t understand. Look at line four above: write it the same way.')
  },
  hints: [
    L3("Qoidadagi qaysi so'z belgini aytadi?", 'Какое слово в правиле подсказывает знак?', 'Which word in the rule tells you the sign?'),
    L3("Oldin aks holda agar degan ikki so'z, keyin qavs ichida shart: quti nomi, belgi, son.",
      'Сначала два слова «иначе, если», потом условие в скобках: имя коробки, знак, число.',
      'First the two words for otherwise, if, then the condition in brackets: box name, sign, number.'),
    L3("Namunani ko'chirib yozing.", 'Перепиши образец.', 'Copy the example.')
  ],
  example: L3('} else if (score > 20) {', '} else if (score > 20) {', '} else if (score > 20) {'),
  ok: L3("Qoyil! Endi to'rtta yo'l bor: o'ttiz ochko bronza oldi, aynan yigirma esa olmadi. Qoida qanday bo'lsa, shunday ishladi.",
    'Здорово! Теперь путей четыре: тридцать очков получили бронзу, а ровно двадцать — нет. Всё как в правиле.',
    'Nice! Now there are four paths: thirty points got bronze, but exactly twenty didn’t. Just like the rule says.')
}
```

## S7 · CHECK (нажать строку → выбрать исправление)
```js
s7: {
  eyebrow: L3('Kodni tuzating', 'Почини код', 'Fix the code'),
  ask: L3("Buzuq qatorni bosing, keyin tuzatishni tanlang", 'Нажми сломанную строку, потом выбери исправление', 'Tap the broken line, then pick the fix'),
  say: L3("Voy, men medallar kodini yana buzib qo'yibman! Konsolga qarang yoki medallarni sanang: qaysi qator aybdor? Uni bosing-da, to'g'ri tuzatishni tanlang.",
    'Ой, я опять сломал код с медалями! Посмотри на консоль или посчитай медали: какая строка виновата? Нажми её и выбери верное исправление.',
    'Oops, I broke the medal code again! Look at the console or count the medals: which line is to blame? Tap it and pick the right fix.'),
  rounds: [
    { /* 80, } elseif (score > 50) { */
      why: L3("else if ikki so'z: ularning o'rtasida bo'sh joy turadi.", 'else if — это два слова, между ними пробел.', 'else if is two words, with a space between them.'),
      fixNo: {
        elseCond: L3("Konsol yana qizardi: yolg'iz else so'zidan keyin shart yozilmaydi.", 'Консоль снова покраснела: после одного else условие не пишут.', 'The console turned red again: else alone takes no condition.'),
        noCond: L3("Konsol yana qizardi: else if savoli shartsiz bo'lmaydi, qavs ichida shart kerak.", 'Консоль снова покраснела: у else if без условия нет вопроса, нужно условие в скобках.', 'The console turned red again: else if can’t ask without a condition in brackets.')
      } },
    { /* 150, } if (score > 50) { */
      why: L3("Bu qator yangi if boshladi: savol qaytadan berildi va bir yuz ellik ochkoga ikkita medal chiqdi.",
        'Эта строка начала новый if: вопрос задан заново, и за сто пятьдесят очков вышли две медали.',
        'This line started a new if: the question was asked again, and a hundred and fifty points got two medals.'),
      wrongLine: L3("Bu qator joyida: bir yuz ellik yuzdan katta, oltin medal haqli chiqdi.", 'Эта строка в порядке: сто пятьдесят больше ста, золото заслужено.', 'This line is fine: a hundred and fifty is greater than a hundred, the gold is deserved.'),   // нажата строка 2
      fixNo: {
        ge: L3("Yana ikkita medal! Belgi o'zgardi, lekin if baribir savolni qaytadan beryapti.", 'Снова две медали! Знак поменялся, но if всё равно задаёт вопрос заново.', 'Two medals again! The sign changed, but if still asks all over again.'),
        twoElse: L3("Konsol qizardi: endi ketma-ket ikkita else turibdi, ikkinchisini JavaScript tushunmadi.", 'Консоль покраснела: теперь два else подряд, второй JavaScript не понял.', 'The console turned red: now there are two elses in a row, and JavaScript didn’t understand the second.')
      } },
    { /* 30, правило «больше 50 — серебро», } else if { */
      why: L3("else if o'z savolini berishi kerak, lekin qavs ichida sharti yo'q.", 'else if должен задать свой вопрос, а условия в скобках у него нет.', 'else if has to ask its own question, but it has no condition in brackets.'),
      fixNo: {
        boxOnly: L3("Qarang: o'ttiz ochko ham kumush oldi. Qavs ichida faqat quti turibdi, ellik bilan solishtirish yo'q.", 'Смотри: тридцать очков тоже получили серебро. В скобках только коробка, сравнения с пятьюдесятью нет.', 'Look: thirty points got silver too. There’s only the box in the brackets, no comparison with fifty.'),
        twoElse: L3("Konsol qizardi: endi ketma-ket ikkita else turibdi, ikkinchisini JavaScript tushunmadi.", 'Консоль покраснела: теперь два else подряд, второй JavaScript не понял.', 'The console turned red: now there are two elses in a row, and JavaScript didn’t understand the second.')
      } }
  ],
  wrong: L3("Bu qator joyida. Konsolga va medallarga yana qarang.", 'Эта строка в порядке. Посмотри ещё раз на консоль и медали.', 'This line is fine. Look at the console and the medals again.'),
  below: L3("Bu qator ishga ham tushmadi: kodda shunday xato bo'lsa, JavaScript birorta qatorni bajarmaydi. Qizil xabar yonidagi raqamga qarang.",   // только раунды 1 и 3
    'Эта строка даже не запустилась: при такой ошибке JavaScript не выполняет ни одной строки. Посмотри на номер у красного сообщения.',
    'This line didn’t even run: with an error like this, JavaScript runs no lines at all. Look at the number next to the red message.'),
  right: [L3("Ana, o'sha qator!", 'Вот она!', 'There it is!'), L3('Qoyil!', 'Здорово!', 'Nice!'), L3("To'g'ri!", 'Верно!', 'Right!')],
  hint1: L3("Konsoldagi qizil xabarni o'qing yoki chiqqan medallarni sanang.", 'Прочитай красное сообщение в консоли или посчитай медали.', 'Read the red message in the console or count the medals.'),
  hint2: L3("else if bu ikki so'z, qavs ichida esa uning o'z sharti turadi.", 'else if — это два слова, а в скобках стоит его собственное условие.', 'else if is two words, and its own condition sits in the brackets.'),
  hint3: L3("Yonib turgan tuzatishni tanlang.", 'Выбери подсвеченное исправление.', 'Pick the highlighted fix.'),
  ok: L3("Ajoyib! Uchta buzilishni topib, tuzatdingiz: qo'shilib ketgan so'zlar, ortiqcha if va sharti yo'q savol.",
    'Отлично! Три поломки найдены и исправлены: слитные слова, лишний if и вопрос без условия.',
    'Excellent! You found and fixed three bugs: joined words, an extra if and a question with no condition.')
}
```
Исполнителю: близнецы S7 (цепочка `stars`) используют те же `why` и `fixNo`, только с числами близнеца. Если тексты числовые, нужен свой комплект. Пришлю по запросу.

## S8 · TRANSFER
```js
s8: {
  eyebrow: L3("Jonlar uchun uch yo'l", 'Три пути для жизней', 'Three paths for lives'),
  ask: L3("Ikkala bo'sh joyni to'ldiring, keyin jonlarni sinang", 'Заполни оба пропуска, потом проверь жизни', 'Fill both gaps, then test the lives'),
  askTry: L3("Jon sonini bosing: uchala yo'l ham yonsin", 'Нажимай число жизней: пусть загорятся все три пути', 'Tap the numbers of lives: light up all three paths'),
  goal: L3(["Ikkitadan ko'p jon: Oldinga!", "Kamida bitta jon: Ehtiyot bo'ling!", "Jon yo'q: Game over"],
    ['Больше двух жизней: «Вперёд!»', 'Хоть одна жизнь: «Осторожно!»', 'Жизней нет: Game over'],
    ['More than two lives: Go for it!', 'At least one life: Careful!', 'No lives: Game over']),     // карточка правила = плашки веток
  ph: [L3('lives …', 'lives …', 'lives …'), L3("so'zlar va shart", 'слова и условие', 'words and condition')],
  say: L3("Oxirgi topshiriq: jonlar uchun uch yo'lni o'zingiz yozasiz. Kartochkadagi qoidani o'qing, ikkala bo'sh joyni to'ldiring. Keyin jon sonlarini bosib, uchala yo'lni ham sinab ko'ring.",
    'Последнее задание: три пути для жизней пишешь ты. Прочитай правило на карточке и заполни оба пропуска. Потом нажимай числа жизней и испытай все три пути.',
    'Last task: you write the three paths for lives yourself. Read the rule on the card and fill both gaps. Then tap the numbers of lives and test all three paths.'),
  msgs: {
    empty1: L3("Birinchi bo'sh joyga shart yozing.", 'Впиши условие в первый пропуск.', 'Type a condition into the first gap.'),
    empty2: L3("Ikkinchi bo'sh joyga yangi savol qatorini yozing.", 'Впиши во второй пропуск строку с новым вопросом.', 'Type the line with the new question into the second gap.'),
    order: L3("Qarang: uch jonda ham Ehtiyot bo'ling chiqdi. Birinchi savolga jon bo'lsa bas, true chiqyapti, pastdagi savolga navbat kelmayapti. Katta son bilan savol tepada tursin.",
      'Смотри: при трёх жизнях тоже вышло «Осторожно!». Первый вопрос даёт true при любых жизнях, до нижнего очередь не доходит. Пусть вопрос с большим числом стоит выше.',
      'Look: three lives also got Careful! The first question is true for any lives, so the one below never gets a turn. Put the question with the bigger number on top.'),
    edgeTop: L3("Oz qoldi! Lekin ikki jonda ham Oldinga chiqdi. Qoida ikkitadan ko'p, deydi.", 'Почти! Но при двух жизнях тоже вышло «Вперёд!». А правило — больше двух.', 'Close! But two lives also got Go for it! The rule says more than two.'),
    edgeLow: L3("Oz qoldi! Lekin bitta jonda Game over chiqdi. Qoida esa kamida bitta jon bo'lsa, ehtiyot bo'ling, deydi.", 'Почти! Но при одной жизни вышел Game over. А по правилу хоть одна жизнь — это «Осторожно!».', 'Close! But one life got Game over. The rule says at least one life means Careful!'),
    never: L3("Qarang: nol jonda Ehtiyot bo'ling, bir jonda esa Game over chiqdi. Teskari bo'lib qoldi: ikkinchi savol jon bormi, deb so'rasin.",   // ¤2 lives === 0
      'Смотри: при нуле жизней вышло «Осторожно!», а при одной — Game over. Получилось наоборот: пусть второй вопрос спрашивает, есть ли жизни.',
      'Look: zero lives got Careful!, and one life got Game over. It’s backwards: make the second question ask whether there are any lives.'),
    two: L3("Qarang: uch jonda ikkita xabar chiqdi. Ikkinchi qator if bilan boshlangan, u savolni qaytadan beryapti. Bu savol faqat tepadagisi false bo'lganda berilsin.",
      'Смотри: при трёх жизнях вышло два сообщения. Вторая строка начинается с if и задаёт вопрос заново. Пусть этот вопрос звучит, только когда ответ выше — false.',
      'Look: three lives got two messages. The second line starts with if and asks all over again. This question should come only when the answer above is false.'),
    joined: L3("Bu ikki alohida so'z: ularning o'rtasida bo'sh joy bo'ladi.", 'Это два отдельных слова, между ними пробел.', 'These are two separate words, with a space between them.'),
    elseCond: L3("Yolg'iz else so'zidan keyin shart yozilmaydi. Shartli savol uchun else so'zidan keyin yana bir so'z kerak.", 'После одного else условие не пишут. Для вопроса с условием после else нужно ещё одно слово.', 'else alone takes no condition. For a question with a condition, else needs one more word after it.'),
    assign: L3("Bitta tenglik belgisi qutiga soladi, solishtirmaydi. Bu yerda solishtiradigan belgi kerak.", 'Один знак равно кладёт в коробку, а не сравнивает. Нужен знак, который сравнивает.', 'One equals sign puts into a box, it doesn’t compare. You need a comparing sign.'),
    name: L3("Bunday quti yo'q. Quti nomi lives, kichik harflar bilan.", 'Такой коробки нет. Имя коробки — lives, маленькими буквами.', 'There’s no such box. The box name is lives, in lowercase.'),
    syntax: L3("JavaScript buni tushunmadi. Birinchi bo'sh joyda shart: quti nomi, belgi, son. Ikkinchisida ikki so'z va qavs ichida shart.",
      'JavaScript не понял. В первом пропуске условие: имя коробки, знак, число. Во втором — два слова и условие в скобках.',
      'JavaScript didn’t understand. First gap: a condition, box name, sign, number. Second gap: two words and a condition in brackets.'),
    same: L3("Bu yo'l allaqachon yongan. Boshqa jon sonini bosing.", 'Этот путь уже горит. Нажми другое число жизней.', 'That path is already lit. Tap another number of lives.')
  },
  lit: {   // при загорании плашки
    top: L3("Oldinga! Jon ikkitadan ko'p, birinchi savolning o'zi true bo'ldi.", '«Вперёд!» Жизней больше двух, уже первый вопрос дал true.', 'Go for it! More than two lives, so the very first question came out true.'),
    mid: L3("Ehtiyot bo'ling! Birinchi savol false, ikkinchisi true.", '«Осторожно!» Первый вопрос false, второй true.', 'Careful! The first question is false, the second is true.'),
    low: L3("Game over: ikkala savol false, else ishladi.", 'Game over: оба вопроса false, сработал else.', 'Game over: both questions are false, so else ran.')
  },
  hints: [
    L3("Qaysi savolni birinchi so'rash kerak? Qaysi xabarga eng ko'p jon kerak?", 'Какой вопрос задать первым? Для какого сообщения нужно больше всего жизней?', 'Which question goes first? Which message needs the most lives?'),
    L3("Birinchi bo'sh joyda shart: quti nomi, belgi, son. Ikkinchisida aks holda agar degan ikki so'z, keyin qavs ichida shart.",
      'В первом пропуске — условие: имя коробки, знак, число. Во втором — два слова «иначе, если» и условие в скобках.',
      'First gap: a condition, box name, sign, number. Second gap: the two words for otherwise, if, then a condition in brackets.'),
    L3("Namunani ko'chirib yozing.", 'Перепиши образец.', 'Copy the example.')
  ],
  example: L3('lives > 2   ·   else if (lives > 0)', 'lives > 2   ·   else if (lives > 0)', 'lives > 2   ·   else if (lives > 0)'),
  ok: L3("Bu sizning dasturingiz! Uchala yo'l ham yondi va har safar faqat bitta xabar chiqdi. Katta son tepada, else esa eng pastda turibdi.",
    'Это твоя программа! Загорелись все три пути, и каждый раз выходило только одно сообщение. Большое число наверху, а else — в самом низу.',
    'This is your program! All three paths lit up, and each time only one message came out. The big number is on top, and else is at the very bottom.')
}
```

## E1 · ACHIEVEMENT
```js
e1: {
  eyebrow: L3('Xulosa', 'Итог', 'Summary'),
  ask: L3("else if: ko'p yo'l", 'else if: много веток', 'else if: many branches'),
  next: L3('VA hamda YOKI: && va ||', 'И и ИЛИ: && и ||', 'AND and OR: && and ||'),   // рядом с UI.nextLesson «Keyingi dars»
  roles: {
    elseIf: L3("else if: tepasi false bo'lsa, yangi savol", 'else if — новый вопрос, если выше false', 'else if: a new question if the one above is false'),
    first:  L3("Birinchi true: pastdagilar so'ralmaydi", 'Первый true — ниже не спрашивают', 'First true: the rest aren’t asked'),
    order:  L3('Katta son tepada', 'Большое число — выше', 'Biggest number on top')
  },
  say: [
    { k: 'riddle', text: L3("Esingizdami, men else if bilan ham ikkala medal chiqadi, degandim? Adashibman! JavaScript birinchi true javobida to'xtaydi: bir yuz ellik yuzdan katta, oltin chiqdi, kumush haqidagi savol esa umuman so'ralmadi.",
      'Помнишь, я говорил, что и с else if выйдут обе медали? Я ошибся! JavaScript останавливается на первом true: сто пятьдесят больше ста, вышло золото, а вопрос про серебро вообще не задавался.',
      'Remember when I said both medals would come out even with else if? I was wrong! JavaScript stops at the first true: a hundred and fifty is greater than a hundred, gold came out, and the silver question was never asked.') },
    { k: 'elseIf', text: L3("else if, ya'ni aks holda agar degani. U o'z savolini faqat tepadagi javob false bo'lganda beradi.",
      'else if — это «иначе, если». Он задаёт свой вопрос, только когда ответ выше — false.',
      'else if means otherwise, if. It asks its question only when the answer above is false.') },
    { k: 'first', text: L3("Savollar tepadan pastga, bittalab beriladi. Birinchi true javobida yo'l tanlanadi, pastdagi savollar so'ralmaydi. Hammasi false bo'lsa, else ishlaydi.",
      'Вопросы задаются сверху вниз, по одному. На первом true путь выбран, вопросы ниже не задаются. Если всё false, работает else.',
      'Questions are asked top to bottom, one by one. At the first true the path is chosen, and the questions below aren’t asked. If all are false, else runs.') },
    { k: 'order', text: L3("Shuning uchun tartib muhim: katta son bilan savol tepada turadi. Aks holda kichik son hammani o'zi olib ketadi, xuddi oddiy sandiq kabi.",
      'Поэтому важен порядок: вопрос с большим числом стоит выше. Иначе маленькое число заберёт всех себе, как простой сундук.',
      'That’s why order matters: the question with the bigger number goes on top. Otherwise the small number grabs everyone, like the plain chest did.') },
    { k: null, text: L3("Barakalla! Endi dasturingiz ko'p yo'ldan bittasini tanlay oladi. Lekin o'yinda ba'zan ikkita shart birga kerak: kalit ham bo'lsin, uchta jon ham. Buni qanday yozamiz? Keyingi darsda bilib olamiz!",
      'Ура! Теперь твоя программа умеет выбирать один путь из многих. Но в игре иногда нужны два условия сразу: и ключ есть, и три жизни. Как это записать? Узнаем на следующем уроке!',
      'Hooray! Now your program can pick one path out of many. But sometimes a game needs two conditions at once: you have the key, and three lives too. How do we write that? We’ll find out next lesson!') }
  ]
}
```

# 4. Что проверено и что нет

- **Смысл между языками** сверен построчно: задания, условия, правильные ответы, подсказки ведут к одному действию. В EN-строках прогонов числа те же.
- **Озвучка.** В звучащих ключах (say, steps, help, msgs, miss, fixNo, why, no, wrong, wrongLine, below, lit, hints, hint1–3, right, ok, riddle, two) нет символов `+ = < > / { } ( ) ;` и тире в узбекском. Знаки названы словами, имён нет, ввода ученика в голосе нет. Образцы `example` и коды — печатные.
- **Подсказки.** Ни одна реплика и ни одна вторая ступень не называет ответ дословно: в S4 hint2 описано «aks holda» + «savol beradigan so'z», без «else if».
- **RU** — на «ты» без форм рода: «Угадал!» заменено на «Верно!»; «я ошибся / сломал» — это Коди о себе. **EN** — на «you».
- **Новые слова — draft, требуют проверки узбекским методистом курса:** «so'ralmadi» (метка), «Olmos sandiq», «Oldinga!», «Chempion!», «bo'lsa bas», «Yolg'iz else».
- **Не проверено:**
  - `tekshir.mjs` — прогнать после вставки в `tools/js6/j6.src.jsx`;
  - звучание живым голосом: «bir yuz ellik», «aks holda agar», «else if» в узбекской фразе — только прогоном с сервисом озвучки;
  - раскладка S8 и S6 на 360×640.