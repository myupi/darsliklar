// ТЕКСТЫ УРОКА 25 «useEffect: основы». Узбекский — дословно из решения (docs/resheniya-react/urok-25.md, раздел 3; раунд —
// urok-25/), русский и английский — тем же смыслом. Отступление: s4.no.obj — «konsolda ogohlantirish chiqdi» без «sariq»
// (React пишет его console.error — в Chrome строка красная, как в Уроках 3 и 24). Сверх решения (печатное и подсказки):
// eyebrow, ask показов, askDone, s4.ph / hints / no (empty, cyr, syntax, white, fill1, other1, other2, stuck), s5.askTwin /
// askDone / opts, s8.askDone / hints / no.place, s9.askFix / askDone / hints / last / no.fix / ghost / goal, s10.askDone /
// ph / hints / checks / card / no (fill, cyr, syntax, white, notArr, noBoth, hidden), e1.ask / roles.
Object.assign(UI, {
  slot: L3("Bu yerga", 'Сюда', 'Here'),
  press: L3("Kursor bosadi: {q}", 'Курсор нажмёт: {q}', 'The cursor will press: {q}'),
  open: L3("Sahifa ochiladi", 'Страница откроется', 'The page will open'),
  lnDraw: L3("chizildi", 'отрисовка', 'rendered'),
  lnFx: L3("effekt", 'эффект', 'effect'),
  lnQuiet: L3("effekt jim", 'эффект молчит', 'effect silent'),
  lnCancel: L3("bekor qilindi", 'отменён', 'cancelled'),
  laneT: L3("Nima bo'ldi", 'Что произошло', 'What happened'),
  opened: L3("Ochildi", 'Открытие', 'Opened'),
  dev: L3("npm run dev", 'npm run dev', 'npm run dev'),
  build: L3("Tayyor sayt", 'Готовый сайт', 'Built site'),
  lines: L3("{n} ta yozuv", 'строк: {n}', '{n} lines'),
  line1: L3("1 ta yozuv", 'строк: 1', '1 line'),
  writes: L3("Varaq sarlavhasi yozildi: {n} marta", 'Заголовок вкладки записан: {n} раз', 'Tab title written: {n} times'),
  runT: L3("Sinov", 'Проверка', 'Test'),
  runOpen: L3("ochilganda", 'при открытии', 'on open'),
  runTab: L3("varaq", 'вкладка', 'tab'),
  waitSec: L3("Kursor kutadi: 3 sekund", 'Курсор ждёт 3 секунды', 'The cursor waits 3 seconds'),
  runs: [L3("Massiv yo'q", 'Без массива', 'No array'), L3("[ ]", '[ ]', '[ ]'), L3("[coins]", '[coins]', '[coins]')]
});
const NO_SYNTAX = L3("Hechqisi yo'q! Qizil oyna chiqdi: Vite faylni o'qiy olmadi. Qavslar juftini tekshiring.", 'Ничего страшного! Вышло красное окно: Vite не смог прочитать файл. Проверь пары скобок.', 'No problem! A red window appeared: Vite could not read the file. Check the pairs of brackets.');
const NO_EMPTY = L3("Oldin maydonga yozing.", 'Сначала напиши в поле.', 'First write in the field.');
const NO_CYR = L3("Hechqisi yo'q! Kodda faqat lotin harflari bo'ladi.", 'Ничего страшного! В коде только латинские буквы.', 'No problem! Code uses only Latin letters.');
const NO_WHITE = L3("Hechqisi yo'q! Oq sahifa chiqdi. Konsoldagi qizil yozuvni o'qing: u qaysi nom topilmaganini aytadi.", 'Ничего страшного! Страница побелела. Прочитай красную строку в консоли: она говорит, какое имя не найдено.', 'No problem! The page went white. Read the red line in the console: it says which name was not found.');
const C = {
  s1: {
    eyebrow: L3("Varaqdagi tangalar", 'Монеты на вкладке', 'Coins on the tab'),
    say: [
      L3("Yana ko'rishdik! Varaqda tangalar soni tursin deb, document.title qatorini komponent ichiga yozdim. Konsolga esa sahifa ochildi deb yozdirdim.", 'Снова привет! Чтобы на вкладке было видно число монет, я написал document.title прямо в компоненте. А в консоль велел писать «страница открылась».', 'Hello again! So the tab shows the number of coins, I wrote document.title right in the component. And I made the console write that the page opened.'),
      L3("Qani, uch marta sotib olib ko'ring va konsolga qarang.", 'Ну-ка, купи три раза и посмотри в консоль.', 'Come on, buy three times and look at the console.'),
      L3("Sahifa ochildi yozuvi sakkiz marta! Sahifa esa bir marta ochildi-ku. Komponent har chizishda qaytadan ishlaydi. Bir marta ishlaydigan joy kerak.", '«Страница открылась» восемь раз! А открылась она один раз. Компонент выполняется заново при каждой отрисовке. Нужно место, которое сработает один раз.', '“The page opened” eight times! But it opened only once. The component runs again on every render. We need a place that runs once.')
    ],
    ask: L3("«Sotib olish»ni uch marta bosing", 'Нажми «Купить» три раза', 'Press «Buy» three times'),
    askDone: L3("Sahifa bir marta ochildi, yozuv esa sakkiz marta", 'Страница открылась один раз, а строк восемь', 'The page opened once, yet there are eight lines')
  },
  s2: {
    eyebrow: L3("useEffect", 'useEffect', 'useEffect'),
    say: [
      L3("Buning uchun useEffect funksiyasi bor. Ichiga strelkali funksiya beramiz, u sahifa chizilgandan keyin ishlaydi. Ikkinchi qismi bo'sh kvadrat qavs.", 'Для этого есть функция useEffect. Внутрь даём стрелочную функцию, она работает после того, как страница нарисована. Вторая часть — пустые квадратные скобки.', 'For this there is the useEffect function. We give it an arrow function; it runs after the page is rendered. The second part is empty square brackets.'),
      L3("Tugmalarni bosamiz: konsol jim. Lekin ochilganda ikki marta yozildi! Menimcha, useEffect buzildi, u bir marta ishlashi kerak edi. Siz nima deysiz?", 'Жмём кнопки: консоль молчит. Но при открытии написано два раза! По-моему, useEffect сломался, он должен был сработать один раз. А ты что скажешь?', 'We press the buttons: the console is quiet. But on opening it wrote twice! I think useEffect is broken, it should have run once. What do you think?')
    ],
    ask: L3("Kodi useEffect yozadi: lentaga qarang", 'Коди пишет useEffect: смотри на ленту', 'Kodi writes useEffect: watch the strip'),
    askDone: L3("Topishmoq: useEffect ikki marta ishladi, demak, buzildimi?", 'Загадка: useEffect сработал два раза, значит, сломался?', 'Riddle: useEffect ran twice, so is it broken?'),
    help: [
      L3("Lentaga qarang: oldin chizish, keyin effekt.", 'Смотри на ленту: сначала отрисовка, потом эффект.', 'Look at the strip: first the render, then the effect.'),
      L3("useEffect ichidagi ish sahifa ekranga chiqqandan keyin bajariladi.", 'Работа внутри useEffect выполняется после того, как страница появилась на экране.', 'The work inside useEffect runs after the page appears on the screen.'),
      L3("Uyga kirib, chiroqni yoqqandek: oldin eshikdan kirasiz, keyin yoqasiz.", 'Как дома со светом: сначала входишь в дверь, потом включаешь.', 'Like coming home and switching on the light: first you walk in, then you switch it on.')
    ]
  },
  s3: {
    eyebrow: L3("Bog'liqliklar massivi", 'Массив зависимостей', 'The dependency array'),
    say: [
      L3("Ikkinchi qism bog'liqliklar massivi, ya'ni effekt qachon ishlashini aytadigan qism degani. Massiv yo'q: har chizishdan keyin. Bo'sh massiv: faqat ochilganda.", 'Вторая часть, то есть массив зависимостей, говорит, когда работает эффект. Нет массива — после каждой отрисовки. Пустой — только при открытии.', 'The second part, that is, the dependency array, says when the effect runs. No array: after every render. An empty one: only on opening.'),
      L3("Massiv ichida coins bo'lsa, ochilganda va tangalar har o'zgarganda. Sotib olamiz: varaqda ellik. Ismni o'zgartiramiz: effekt jim, chunki ism massivda yo'q.", 'Если в массиве coins, то при открытии и каждый раз, когда меняются монеты. Покупаем: на вкладке пятьдесят. Меняем имя: эффект молчит, потому что имени в массиве нет.', 'If coins is in the array, then on opening and every time the coins change. We buy: the tab says fifty. We change the name: the effect is silent, because the name is not in the array.')
    ],
    ask: L3("Uch xil massiv: konsolni solishtiring", 'Три вида массива: сравни консоль', 'Three kinds of array: compare the console'),
    askDone: L3("Massiv effekt qachon ishlashini aytadi", 'Массив говорит, когда работает эффект', 'The array says when the effect runs'),
    help: [
      L3("Uchta ishga tushirishdagi konsol yozuvlarini solishtiring.", 'Сравни строки консоли в трёх запусках.', 'Compare the console lines in the three runs.'),
      L3("Massivdagi qutilar o'zgarsa, effekt yana ishlaydi.", 'Если коробки из массива меняются, эффект работает снова.', 'If the boxes in the array change, the effect runs again.'),
      L3("Budilnik kabi: har kuni, bir marta yoki faqat dushanbada.", 'Как будильник: каждый день, один раз или только по понедельникам.', 'Like an alarm clock: every day, once, or only on Mondays.')
    ]
  },
  pk: {
    eyebrow: L3("React ichida: solishtirish", 'Внутри React: сравнение', 'Inside React: comparing'),
    say: [
      L3("Endi React ichiga qaraymiz. useEffect sahifa chizilgandan keyin ishlaydi. Har chizishdan keyin React bog'liqliklar massiviga qaraydi va oldingi qiymatni yangisi bilan solishtiradi.",
        'Заглянем внутрь React. useEffect работает после того, как страница нарисована. После каждой отрисовки React смотрит на массив зависимостей и сравнивает прежнее значение с новым.',
        "Let's look inside React. useEffect runs after the page is drawn. After every render React looks at the dependency array and compares the old value with the new one."),
      L3("Sotib oldik: tanga yuzdan to'qsonga o'zgardi. Farq bor, shuning uchun effekt ishladi.",
        'Купили: монеты стали девяносто вместо ста. Есть разница, поэтому эффект сработал.',
        'We bought something: the coins went from a hundred to ninety. There is a difference, so the effect ran.'),
      L3("Endi ism o'zgardi. Massivda faqat coins bor: to'qson va to'qson bir xil, effekt jim.",
        'Теперь поменялось имя. В массиве только coins: девяносто и девяносто одинаковые, эффект молчит.',
        'Now the name changed. Only coins is in the array: ninety and ninety are the same, so the effect is quiet.'),
      L3("Bo'sh massivda solishtiradigan narsa yo'q. Shuning uchun effekt faqat sahifa ochilganda ishladi, sotib olganda esa jim turdi.",
        'В пустом массиве сравнивать нечего. Поэтому эффект сработал только при открытии страницы, а при покупке промолчал.',
        'In an empty array there is nothing to compare. So the effect ran only when the page opened, and stayed quiet when we bought something.')
    ],
    help: [
      L3("Tartib yo'lagiga va solishtirish oynasiga qarang.", 'Смотри на полосу «Порядок» и на окно сравнения.', 'Watch the Order strip and the comparing window.'),
      L3("Farq bo'lsa effekt ishlaydi, bo'lmasa jim turadi.", 'Есть разница — эффект работает, нет — молчит.', 'If something differs, the effect runs; if not, it stays quiet.'),
      L3("Eshik qo'ng'irog'i kabi: faqat eshik ochilganda chalinadi, har daqiqada emas.", 'Как дверной звонок: звенит, только когда открыли дверь, а не каждую минуту.', 'Like a doorbell: it rings only when the door opens, not every minute.')
    ],
    ask: L3("Kuzating: React massivni qanday solishtiradi", 'Смотри: как React сравнивает массив', 'Watch: how React compares the array'),
    askDone: L3("Farq bo'lsa effekt ishlaydi, bo'lmasa jim", 'Есть разница — эффект, нет — тишина', 'A difference means the effect runs, none means quiet')
  },
  s4: {
    eyebrow: L3("Massivni yozing", 'Напиши массив', 'Write the array'),
    ask: [
      L3("Xush kelibsiz yozuvi faqat ochilganda chiqsin: massivni yozing", 'Пусть «Добро пожаловать» выходит только при открытии: напиши массив', 'Let the welcome line appear only on opening: write the array'),
      L3("Varaqdagi yozuv tangalar o'zgarganda yangilansin: massivga nima kiradi?", 'Пусть надпись на вкладке обновляется, когда меняются монеты: что войдёт в массив?', 'Let the tab title update when the coins change: what goes into the array?')
    ],
    askDone: L3("Effekt aynan kerakli paytda ishlayapti", 'Эффект работает ровно когда нужно', 'The effect runs exactly when needed'),
    ph: [L3("massiv", 'массив', 'array'), L3("quti", 'коробка', 'box')],
    hints: [
      [L3("Sinovga qarang: yozuv qachon chiqyapti?", 'Посмотри на проверку: когда выходит строка?', 'Look at the test: when does the line appear?'),
        L3("Faqat ochilganda degani: massivda hech narsa yo'q.", 'Только при открытии значит: в массиве ничего нет.', 'Only on opening means: nothing in the array.'),
        L3("Bo'sh kvadrat qavs yozing.", 'Напиши пустые квадратные скобки.', 'Write empty square brackets.')],
      [L3("Varaqda nima yozilgan? Shu qutiga qarang.", 'Что написано на вкладке? Посмотри на эту коробку.', 'What is written on the tab? Look at that box.'),
        L3("Massivga o'zgarishini kuzatadigan qutini yozamiz.", 'В массив пишем коробку, за которой следим.', 'We write into the array the box whose changes we watch.'),
        L3("Tangalar qutisining nomini yozing: coins.", 'Напиши имя коробки монет: coins.', 'Write the name of the coins box: coins.')]
    ],
    no: {
      none: L3("Massivsiz effekt har bir bosishdan keyin ishladi.", 'Без массива эффект сработал после каждого нажатия.', 'Without an array the effect ran after every press.'),
      coins: L3("Hechqisi yo'q! Bunda effekt tangalar o'zgarganda ham ishlaydi. Faqat ochilganda kerak.", 'Ничего страшного! Так эффект работает и когда меняются монеты. А нужно только при открытии.', 'No problem! This way the effect also runs when the coins change. We need it only on opening.'),
      obj: L3("Unday emas: konsolda ogohlantirish chiqdi, React bu yerda massiv kutadi. Kvadrat qavs yozing.", 'Не так: в консоли вышло предупреждение, React здесь ждёт массив. Напиши квадратные скобки.', 'Not quite: a warning appeared in the console, React expects an array here. Write square brackets.'),
      name: L3("Varaqda tangalar yozilgan, ism emas.", 'На вкладке написаны монеты, а не имя.', 'The tab shows coins, not the name.'),
      setter: L3("Hechqisi yo'q! Bu o'zgartiruvchi funksiya, u o'zgarmaydi. Qutining o'zini yozing.", 'Ничего страшного! Это функция-изменитель, она не меняется. Напиши саму коробку.', 'No problem! That is the setter function, and it never changes. Write the box itself.'),
      str: L3("Unday emas: qo'shtirnoqdagi so'z doim bir xil, effekt boshqa ishlamaydi.", 'Не так: слово в кавычках всегда одинаковое, эффект больше не сработает.', 'Not quite: a word in quotes is always the same, so the effect will not run again.'),
      fill1: L3("Faqat ochilganda ishlashi uchun massiv ichi bo'sh bo'lsin.", 'Чтобы работало только при открытии, пусть массив будет пустым.', 'To run only on opening, let the array be empty.'),
      other1: L3("Effekt ochilgandan keyin ham ishladi. Massiv ichi bo'sh bo'lsin.", 'Эффект сработал и после открытия. Пусть массив будет пустым.', 'The effect ran after opening too. Let the array be empty.'),
      other2: L3("Massivdagi narsa o'zgarmadi va varaq qotib qoldi. Tangalar qutisini yozing.", 'То, что в массиве, не менялось, и вкладка застыла. Напиши коробку монет.', 'What is in the array did not change, so the tab froze. Write the coins box.'),
      empty: NO_EMPTY, cyr: NO_CYR, syntax: NO_SYNTAX, white: NO_WHITE
    },
    ok: L3("Barakalla! Effekt aynan kerakli paytda ishlayapti.", 'Молодец! Эффект работает ровно тогда, когда нужно.', 'Well done! The effect runs exactly when it should.')
  },
  s5: {
    eyebrow: L3("Tayyor saytda necha marta?", 'Сколько раз на готовом сайте?', 'How many times on the built site?'),
    ask: L3("Tayyor saytda konsolga necha marta yoziladi? Variantni tanlang", 'Сколько раз на готовом сайте будет запись в консоли? Выбери вариант', 'How many times will the console write on the built site? Choose an option'),
    askTwin: L3("Shunga o'xshash yana bittasi: necha marta?", 'Ещё один похожий: сколько раз?', 'One more like it: how many times?'),
    askDone: L3("Effekt qachon ishlashini bilasiz", 'Ты знаешь, когда работает эффект', 'You know when the effect runs'),
    right: L3("To'ppa-to'g'ri! Effekt qachon ishlashini bilasiz.", 'В точку! Ты знаешь, когда работает эффект.', 'Spot on! You know when the effect runs.'),
    no: L3("Tayyor saytda effekt ikki marta sinalmaydi. Massiv bormi? Unda nima turibdi va u o'zgardimi?", 'На готовом сайте эффект не проверяется дважды. Массив есть? Что в нём стоит и менялось ли это?', 'On the built site the effect is not checked twice. Is there an array? What is in it, and did it change?'),
    opt: L3("{n} marta", '{n} раз', '{n} times')
  },
  s6: {
    eyebrow: L3("Nega ikki marta?", 'Почему два раза?', 'Why twice?'),
    say: [
      L3("Endi topishmoq. main.jsx'da App birinchi darsdan beri StrictMode ichida. npm run dev paytida React effektni ishga tushiradi, bekor qiladi va yana tushiradi.", 'Теперь загадка. В main.jsx App с первого урока стоит внутри StrictMode. При npm run dev React запускает эффект, отменяет и запускает снова.', 'Now the riddle. In main.jsx, App has been inside StrictMode since the first lesson. During npm run dev React runs the effect, cancels it and runs it again.'),
      L3("Nega? Takrordan buziladigan effektni darrov ko'rsatish uchun. Tayyor saytda, ya'ni npm run build'dan keyin degani, qarang: bir marta.", 'Зачем? Чтобы сразу показать эффект, который ломается от повтора. На готовом сайте, то есть после npm run build, смотри: один раз.', 'Why? To show right away an effect that breaks when repeated. On the built site, that is, after npm run build, look: once.'),
      L3("Topishmoq yechildi: ikki marta bu xato emas, bu React'ning tekshiruvi. StrictMode'ni o'chirmaymiz, u bizga yordam beradi.", 'Загадка решена: два раза — это не ошибка, это проверка React. StrictMode не убираем, он нам помогает.', 'Riddle solved: twice is not a mistake, it is React checking. We do not remove StrictMode, it helps us.')
    ],
    ask: L3("Ikki konsolni solishtiring: dev va tayyor sayt", 'Сравни две консоли: dev и готовый сайт', 'Compare the two consoles: dev and the built site'),
    askDone: L3("Ikki marta bu React'ning tekshiruvi", 'Два раза — это проверка React', 'Twice is React checking'),
    help: [
      L3("Ikki konsolni solishtiring: dev'da ikki, tayyor saytda bir yozuv.", 'Сравни две консоли: в dev две строки, на готовом сайте одна.', 'Compare the two consoles: two lines in dev, one on the built site.'),
      L3("StrictMode faqat ishlab chiqish paytida effektni ikki marta sinab ko'radi.", 'StrictMode проверяет эффект дважды только во время разработки.', 'StrictMode tries the effect twice only during development.'),
      L3("Haydovchi mashinani ikki marta tekshirgandek: yo'lga esa bir marta chiqadi.", 'Как водитель, который проверяет машину дважды, а в дорогу выезжает один раз.', 'Like a driver who checks the car twice, but sets off on the road once.')
    ]
  },
  s7: {
    eyebrow: L3("Cheksiz aylana", 'Бесконечный круг', 'An endless loop'),
    say: [
      L3("Effekt ichida holatni o'zgartirsak va massiv yozmasak-chi? Effekt tangani oshiradi, sahifa qayta chiziladi, effekt yana ishlaydi va yana oshiradi.", 'А если поменять состояние внутри эффекта и не написать массив? Эффект прибавляет монету, страница перерисовывается, эффект снова работает и снова прибавляет.', 'What if we change state inside the effect and write no array? The effect adds a coin, the page re-renders, the effect runs again and adds again.'),
      L3("Tangalar to'xtamay yugurdi va konsol qizil bo'ldi. Qoida: effekt ichida holat o'zgarsa, massiv albatta bo'lsin va shu holatning o'zi unda turmasin.", 'Монеты побежали без остановки, и консоль покраснела. Правило: если в эффекте меняется состояние, массив обязателен, и самого этого состояния в нём быть не должно.', 'The coins ran without stopping and the console turned red. Rule: if state changes inside an effect, the array is a must, and that same state should not be in it.')
    ],
    ask: L3("Massivsiz effekt holatni o'zgartiradi: kuzating", 'Эффект без массива меняет состояние: смотри', 'An effect without an array changes state: watch'),
    askDone: L3("Effekt ichida holat o'zgarsa, massiv albatta bo'lsin", 'Если в эффекте меняется состояние, массив обязателен', 'If state changes in an effect, the array is a must'),
    help: [
      L3("Yugurayotgan tangalarga va qizil yozuvga qarang.", 'Смотри на бегущие монеты и красную строку.', 'Look at the running coins and the red line.'),
      L3("Massivsiz effekt holatni o'zgartirsa, aylana hech qachon tugamaydi.", 'Если эффект без массива меняет состояние, круг никогда не кончится.', 'If an effect without an array changes state, the loop never ends.'),
      L3("Ikki ko'zgu bir-biriga qaratilsa, aks cheksiz takrorlanadi.", 'Если два зеркала смотрят друг на друга, отражение повторяется без конца.', 'When two mirrors face each other, the reflection repeats forever.')
    ]
  },
  s8: {
    eyebrow: L3("Sayohat sekundomeri", 'Секундомер похода', 'The trip stopwatch'),
    ask: L3("Sayohat sekundomerini bo'laklardan yig'ing", 'Собери секундомер похода из кусочков', 'Build the trip stopwatch from pieces'),
    askDone: L3("Sekundomer bir-bir sanayapti", 'Секундомер считает по одной', 'The stopwatch counts one by one'),
    hints: [
      L3("Kodda belgilangan joyga qarang: u yerga qaysi qator keladi?", 'Посмотри на отмеченное место в коде: какая строка туда идёт?', 'Look at the marked place in the code: which line goes there?'),
      L3("Tartib: useEffect, setInterval, yangilash, ming, tozalash, massiv.", 'Порядок: useEffect, setInterval, обновление, тысяча, очистка, массив.', 'Order: useEffect, setInterval, update, thousand, cleanup, array.'),
      L3("Hozirgi joy uchun ko'rsatilgan bo'lakni bosing.", 'Нажми кусочек, который подходит к этому месту.', 'Press the piece that fits this place.')
    ],
    no: {
      stale: L3("Bunda sekund bitta joyda qotib qoladi. Strelkali yangilashni oling: s plyus bir.", 'Так секунда застрянет на одном месте. Возьми обновление со стрелкой: s плюс один.', 'This way the second gets stuck in one place. Take the arrow update: s plus one.'),
      noClean: L3("Unday emas: tozalashsiz dev'da ikkita taymer ishladi va sekundlar ikkitadan sakradi.", 'Не так: без очистки в dev работали два таймера, и секунды прыгали по две.', 'Not quite: without cleanup two timers ran in dev, and the seconds jumped by two.'),
      place: L3("Bu bo'lak boshqa joyga keladi. Belgilangan joyga qarang.", 'Этот кусочек идёт в другое место. Посмотри на отмеченное место.', 'This piece goes somewhere else. Look at the marked place.')
    },
    okDeps: L3("Ishladi! Lekin har sekundda taymer yangidan qo'yilyapti. Bo'sh massiv yetadi.", 'Работает! Но каждую секунду таймер ставится заново. Хватит пустого массива.', 'It works! But every second the timer is set up again. An empty array is enough.'),
    say: L3("return ichidagi funksiyani tozalash deyishadi. React effektni bekor qilganda taymerni to'xtatadi. Shuning uchun ikki marta ishga tushsa ham, taymer bitta.", 'Функцию в return называют очисткой. Когда React отменяет эффект, она останавливает таймер. Поэтому, хоть эффект и запускается дважды, таймер один.', 'The function in return is called cleanup. When React cancels the effect, it stops the timer. So even though it starts twice, there is one timer.'),
    ok: L3("Juda zo'r! Sekundomer bir-bir sanayapti.", 'Очень круто! Секундомер считает по одной.', 'Awesome! The stopwatch counts one by one.')
  },
  s9: {
    eyebrow: L3("Topib tuzating", 'Найди и почини', 'Find and fix'),
    ask: L3("Buzilgan qatorni bosing va tuzating", 'Нажми сломанную строку и почини', 'Press the broken line and fix it'),
    askFix: L3("Qaysi tuzatish to'g'ri? Bosing", 'Какое исправление верное? Нажми', 'Which fix is right? Press it'),
    askDone: L3("Uchala effekt to'g'ri ishlayapti", 'Все три эффекта работают правильно', 'All three effects work correctly'),
    goal: [
      L3("Maqsad: varaq faqat tangalar o'zgarganda yozilsin", 'Цель: вкладка пишется, только когда меняются монеты', 'Goal: the tab is written only when the coins change'),
      L3("Maqsad: varaq tangalar bilan birga o'zgarsin", 'Цель: вкладка меняется вместе с монетами', 'Goal: the tab changes together with the coins'),
      L3("Maqsad: sekundomer bir-bir sanasin", 'Цель: секундомер считает по одной', 'Goal: the stopwatch counts one by one')
    ],
    ghost: L3("bu yerda qator yo'q", 'здесь нет строки', 'no line here'),
    hints: [
      L3("Maqsadga va brauzerga qarang: nima buzilgan?", 'Посмотри на цель и браузер: что не так?', 'Look at the goal and the browser: what is wrong?'),
      L3("Effekt qachon ishlashini qaysi qator aytadi?", 'Какая строка говорит, когда работает эффект?', 'Which line says when the effect runs?')
    ],
    last: [
      L3("document.title qatori tanadan effektga o'tishi kerak. Shu qatorni bosing.", 'Строка document.title должна уйти из тела в эффект. Нажми эту строку.', 'The document.title line must move from the body into an effect. Press that line.'),
      L3("Massiv bo'sh, shuning uchun varaq qotdi. Massiv qatorini bosing.", 'Массив пустой, поэтому вкладка застыла. Нажми строку массива.', 'The array is empty, so the tab froze. Press the array line.'),
      L3("Tozalash qatori yo'q. Uning bo'sh joyini bosing.", 'Строки очистки нет. Нажми её пустое место.', 'The cleanup line is missing. Press its empty spot.')
    ],
    no: {
      below: L3("Bu qator yaxshi. Boshqasini qarang.", 'Эта строка в порядке. Посмотри другую.', 'This line is fine. Look at another.'),
      fix: L3("Natijaga qarang: maqsadga yetmadi. Boshqa tuzatishni tanlang.", 'Посмотри на результат: цель не достигнута. Выбери другое исправление.', 'Look at the result: the goal is not reached. Choose another fix.')
    },
    ok: L3("Barakalla! Effekt to'g'ri ishlayapti.", 'Молодец! Эффект работает правильно.', 'Well done! The effect works correctly.')
  },
  s10: {
    eyebrow: L3("Mening profilim", 'Мой профиль', 'My profile'),
    say: [
      L3("Endi profilingiz! Ochilganda konsolga bir marta yozsin, varaqda esa qahramon ismi va tangalari tursin va ular bilan birga o'zgarsin.", 'Теперь твой профиль! Пусть при открытии один раз напишет в консоль, а на вкладке стоят имя героя и монеты и меняются вместе с ними.', 'Now your profile! Let it write to the console once on opening, and let the tab show the hero name and coins and change along with them.')
    ],
    ask: L3("Ikkita useEffect yozing", 'Напиши два useEffect', 'Write two useEffects'),
    askDone: L3("Profilingiz varaqda ham ko'rinyapti", 'Твой профиль виден и на вкладке', 'Your profile shows on the tab too'),
    card: L3("Kursor «Sotib olish» va «Ism o'zgarsin»ni bosadi. Sayt tayyor holda tekshiriladi.", 'Курсор нажмёт «Купить» и «Сменить имя». Проверяем готовый сайт.', "The cursor will press «Buy» and «Change name». We check the built site."),
    checks: [
      L3("Tayyor saytda bitta yozuv", 'На готовом сайте одна строка', 'One line on the built site'),
      L3("Varaq ism va tangalar bilan o'zgaradi", 'Вкладка меняется с именем и монетами', 'The tab changes with the name and coins'),
      L3("Cheksiz aylana yo'q", 'Нет бесконечного круга', 'No endless loop')
    ],
    ph: { a: L3("massiv", 'массив', 'array'), b: L3("ism va tangalar", 'имя и монеты', 'name and coins'), c: L3("massiv", 'массив', 'array') },
    hints: [
      L3("Uchta joy: birinchi massiv, varaqdagi yozuv va ikkinchi massiv.", 'Три места: первый массив, надпись вкладки и второй массив.', 'Three places: the first array, the tab text and the second array.'),
      L3("Bir marta degani bo'sh massiv. Varaq ism va tangalar o'zgarganda yangilanadi.", 'Один раз — значит пустой массив. Вкладка обновляется, когда меняются имя и монеты.', 'Once means an empty array. The tab updates when the name and coins change.'),
      L3("Pastdagi namunaga qarab yozing.", 'Пиши, глядя на образец ниже.', 'Write it looking at the sample below.')
    ],
    no: {
      everyTime: L3("Ochilish yozuvi har bosishda chiqyapti.", 'Строка об открытии выходит при каждом нажатии.', 'The opening line appears on every press.'),
      stuck: L3("Hechqisi yo'q! Varaqdagi yozuv o'zgarmayapti. Massivda kerakli qutilar bormi?", 'Ничего страшного! Надпись на вкладке не меняется. В массиве есть нужные коробки?', 'No problem! The tab text does not change. Are the right boxes in the array?'),
      loop: L3("Unday emas: aylana to'xtamay ketdi. Massivni tekshiring.", 'Не так: круг пошёл без остановки. Проверь массив.', 'Not quite: the loop went on without stopping. Check the array.'),
      notArr: L3("Unday emas: konsolda ogohlantirish chiqdi, React bu yerda massiv kutadi. Kvadrat qavs yozing.", 'Не так: в консоли вышло предупреждение, React здесь ждёт массив. Напиши квадратные скобки.', 'Not quite: a warning appeared in the console, React expects an array here. Write square brackets.'),
      noBoth: L3("Varaqda ism ham, tangalar ham bo'lsin.", 'Пусть на вкладке будут и имя, и монеты.', 'Let the tab show both the name and the coins.'),
      hidden: L3("Hechqisi yo'q! Boshqa ism va tangalar bilan sinadik, yozuv mos kelmadi. Qutilarning nomini yozing.", 'Ничего страшного! Мы проверили с другим именем и монетами, надпись не совпала. Пиши имена коробок.', 'No problem! We tested with another name and coins, and the text did not match. Write the box names.'),
      fill: L3("Uchala joyni to'ldiring.", 'Заполни все три места.', 'Fill in all three places.'),
      cyr: NO_CYR, syntax: NO_SYNTAX, white: NO_WHITE
    },
    ok: L3("Ajoyib! Profilingiz varaqda ham ko'rinyapti.", 'Отлично! Твой профиль виден и на вкладке.', 'Great! Your profile shows on the tab too.')
  },
  e1: {
    eyebrow: L3("Xulosa", 'Итог', 'Summary'),
    say: [
      L3("Esingizdami, ikki marta ishladi, demak, buzildi degandim? Adashibman! Bu npm run dev'dagi StrictMode tekshiruvi. Tayyor saytda effekt bir marta ishlaydi.", 'Помнишь, я говорил: два раза — значит, сломался? Я ошибся! Это проверка StrictMode при npm run dev. На готовом сайте эффект работает один раз.', "Remember I said twice meant broken? I was wrong! It's the StrictMode check during npm run dev. On the built site the effect runs once."),
      L3("useEffect sahifa chizilgandan keyin ishlaydi. Bo'sh massiv bir marta, massivdagi qutilar o'zgarganda yana. Taymerni esa tozalash funksiyasi to'xtatadi.", 'useEffect работает после того, как страница нарисована. Пустой массив — один раз, а когда меняются коробки из массива — снова. А таймер останавливает функция очистки.', 'useEffect runs after the page is rendered. An empty array means once, and again when the boxes in the array change. And the cleanup function stops the timer.'),
      L3("Ko'pincha ochilish paytida internetdan ma'lumot so'raladi. Internetdagi ma'lumot qayerda turadi va qanday so'raladi? Keyingi darsda API nima ekanini bilamiz!", 'Часто при открытии данные просят из интернета. Где лежат данные в интернете и как их попросить? На следующем уроке узнаем, что такое API!', 'Often on opening, data is requested from the internet. Where does data on the internet live, and how do we ask for it? Next lesson we will find out what an API is!')
    ],
    ask: L3("useEffect ishlaydi", 'useEffect работает', 'useEffect works'),
    roles: {
      after: L3("effekt chizishdan keyin", 'эффект после отрисовки', 'effect after render'),
      once: L3("[ ] bir marta", '[ ] один раз', '[ ] once'),
      deps: L3("[coins] o'zgarganda", '[coins] при изменении', '[coins] on change'),
      dev: L3("dev'da ikki marta", 'в dev два раза', 'twice in dev'),
      clean: L3("tozalash", 'очистка', 'cleanup')
    }
  }
};
