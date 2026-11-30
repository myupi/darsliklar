// Практика 6 «Игра Коди», ЧАСТЬ 1: ширина в px и в процентах (tools/cssp/build-parts.mjs, 28.11.2026).
// Тема — часть 1 урока 6: width, пиксели (не меняются с окном), проценты (часть целого). Высоты здесь нет: её учит часть 2.
// Хук — прежний (обновление стёрло размеры), тексты — на четыре страницы. Задания: т1 заменить значение (полоска 10% → 50%),
// т2 вписать width в готовое правило (кнопка 150px) — оба прежние; т3 НОВОЕ — правило целиком, полоска здоровья на три
// четверти (75%); т4 НОВОЕ — два правила: карточка растёт с окном (проценты), монетка не меняется (пиксели), единицу выбирает
// ученик. Вывод E1 — страница наград ученика и умения; дальше — часть 2.

Object.assign(P6, {
  life: L3("Jon", 'Здоровье', 'Health'),
  prize: L3("Mukofotlar", 'Награды', 'Rewards'),
  cup: L3("Oltin kubok", 'Золотой кубок', 'Golden cup'),
  price: L3("Narxi:", 'Цена:', 'Price:')
});
// Страницы новых заданий: здоровье героя (полоска в дорожке) и награды (карточка и монетка).
const p6Life = (pk) => '<h1>' + pk(P6.hero) + '</h1><p>' + pk(P6.life) + '</p><div class="track"><div class="hp"></div></div>';
const p6Prize = (pk) => '<h1>' + pk(P6.prize) + '</h1><div class="card">' + pk(P6.cup) + '</div><p>' + pk(P6.price) + '</p><div class="coin">100</div>';
// Какую долю ширины контейнера занимает элемент (0…1).
const p6Share = (D, sel, par) => { const a = D.q(sel), b = D.q(par); return a && b && b.clientWidth ? a.offsetWidth / b.clientWidth : 0; };

// Четыре страницы части 1: загрузка, кнопка (прежние), здоровье и награды (новые).
PR.tabs.splice(0, PR.tabs.length,
  { ico: 'rocket', c: '#22C55E', name: P6.load, file: 'loading.html' },
  { ico: 'game', c: '#FA4F28', name: P6.btn, file: 'button.html' },
  { ico: 'heart', c: '#EF4444', name: P6.life, file: 'health.html' },
  { ico: 'cup', c: '#F59E0B', name: P6.prize, file: 'rewards.html' }
);
// В хуке на экране — только ширина (высота в этой практике ещё не пройдена).
PR.hook = {
  page: p6Hook,
  css: ['  .track { width: 80%; }', '  .bar { width: 60%; }', '  .btn { width: 140px; }']
};
// «Своя» страница части 1 — награды: код из т4 попадает в вывод и в артефакт.
PR.ownPage = p6Prize;
PR.ownDefault = '.card { width: 70%; }\n.coin { width: 60px; }';

PR.tasks.splice(1, 4,
  // Т2 · вписать свойство и значение в готовое правило: кнопка шириной 150px (прежнее; доп. задача — про ширину).
  (pk) => cpTask(2, {
    kind: 'write-declaration', code0: '.btn {\n  \n}', answer: '.btn {\n  width: 150px;\n}',
    page: p6Btn,
    goal: (D) => (p6Is(D, '.btn', 'width', 150) ? null : p6Pct(p6Last(D, '.btn', 'width')) ? C.t2.pct : C.t2.no),
    sample: ['h1 {', '  width: 200px;', '}'],
    drill: { code0: '.btn {\n  \n}', answer: '.btn {\n  width: 100px;\n}',
      goal: (D) => (p6Is(D, '.btn', 'width', 100) ? null : C.t2.drillNo) }
  }),
  // Т3 · НОВОЕ: правило целиком — полоска здоровья на три четверти (75%). Класс — из HTML под браузером.
  (pk) => cpTask(3, {
    kind: 'write-rule', code0: '', answer: '.hp {\n  width: 75%;\n}',
    page: p6Life,
    htmlAid: (pk2) => ['<h1>' + pk2(P6.hero) + '</h1>', '<p>' + pk2(P6.life) + '</p>', '<div class="track">', '  <div class="hp"></div>', '</div>'],
    goal: (D) => {
      const v = p6Last(D, '.hp', 'width');
      if (p6Pct(v) && Math.abs(p6Share(D, '.hp', '.track') - 0.75) < 0.02) return null;
      return p6Px(v) ? C.t3.px : C.t3.no;
    },
    sample: ['.mp {', '  width: 40%;', '}'],
    drill: { code0: '', answer: '.hp { width: 25%; }',
      goal: (D) => { const v = p6Last(D, '.hp', 'width'); return p6Pct(v) && Math.abs(p6Share(D, '.hp', '.track') - 0.25) < 0.02 ? null : C.t3.drillNo; } }
  }),
  // Т4 · НОВОЕ: два правила — карточка растёт вместе с окном (проценты), монетка не меняется (пиксели).
  (pk, store) => cpTask(4, {
    kind: 'write-rules', code0: '', answer: '.card {\n  width: 70%;\n}\n.coin {\n  width: 60px;\n}',
    page: p6Prize,
    goal: (D) => {
      const c = p6Last(D, '.card', 'width'), k = p6Last(D, '.coin', 'width');
      if (!c) return C.t4.needCard;
      if (!k) return C.t4.needCoin;
      if (p6Px(c)) return C.t4.cardPx;
      if (p6Pct(k)) return C.t4.coinPct;
      return p6Pct(c) && Math.abs(p6Share(D, '.card', 'body') - 0.7) < 0.02 && p6Is(D, '.coin', 'width', 60) ? null : C.t4.no;
    },
    sample: ['.panel { width: 40%; }', '.badge { width: 80px; }'],
    drill: { code0: '', answer: '.card { width: 100%; }',
      goal: (D) => { const v = p6Last(D, '.card', 'width'); return p6Pct(v) && p6Share(D, '.card', 'body') > 0.98 ? null : C.t4.drillNo; } },
    onSolved: (st) => store.set('myCss', st.code.trim())
  })
);

Object.assign(UI, {
  finishP1: L3("Amaliyotni tugatish", 'Завершить практику', 'Finish the practice'),
  nextPart: L3("Keyingi dars: balandlik va buzilgan o'lchamlar", 'Следующий урок: высота и поломки размеров', 'Next lesson: height and broken sizes')
});

// ── Тексты. Звучат: say, broke, done, ok, hints, no …; печатаются: eyebrow, ask, roles. ──
Object.assign(C, {
  s1: {
    eyebrow: L3("Kodining o'yini", 'Игра Коди', 'Kodi’s game'),
    say: L3("Kecha o'yinimni do'stlarimga ko'rsatdim. Ularga yuklanish chizig'i ham, «O'ynash» tugmasi ham juda yoqdi. Mana, o'yin saytining to'rtta sahifasi: ularning yorliqlari tepada turibdi. Hozir yangi versiyani yuklayman, siz tugmani bosing-chi: nima bo'larkin?",
      'Вчера я показал свою игру друзьям. Им понравились и полоска загрузки, и кнопка «Играть». Вот четыре страницы сайта игры, их вкладки сверху. Сейчас я загружу новую версию, а ты нажми кнопку. Интересно, что будет?',
      'Yesterday I showed my game to my friends. They liked both the loading bar and the “Play” button. Here are the game site’s four pages, their tabs are at the top. I’m about to upload a new version, and you tap the button. I wonder what will happen?'),
    broke: L3("E, bu nima bo'ldi? Yangi versiyada o'lchamlar yo'qolibdi: yuklanish chizig'i ham, tugma ham oynaning butun eniga cho'zilib yotibdi.",
      'Это что такое? В новой версии пропали размеры: и полоска загрузки, и кнопка растянулись на всё окно.',
      'What is this? The new version lost the sizes: both the loading bar and the button stretched across the whole window.'),
    done: L3("Ranglar o'z joyida turibdi, faqat o'lchamlar o'chib ketibdi. Darsda width xususiyatini o'rgangandik, esingizdami? Kenglikni pikselda ham, foizda ham yozish mumkin ekan. Shu ikki usul bilan to'rtta sahifaning kengligini qaytaramiz, kodni esa siz yozasiz.",
      'Цвета на месте, пропали только размеры. На уроке мы разобрали width, помнишь? Ширину можно писать и в пикселях, и в процентах. Этими двумя способами вернём ширину на четырёх страницах, а код пишешь ты.',
      'The colors are fine, only the sizes are gone. In the lesson we learned width, remember? Width can be written in pixels and in percent. With those two ways we’ll bring the width back on four pages, and you write the code.'),
    ask: L3("«Yangilash» tugmasini bosing", 'Нажми «Обновить»', 'Tap “Refresh”'),
    askDone: L3("To'rtta sahifaning kengligini qaytaramiz", 'Вернём ширину на четырёх страницах', 'Let’s bring the width back on four pages')
  },
  t3: {
    eyebrow: L3("Jon", 'Здоровье', 'Health'),
    say: L3("Tugma tayyor, endi o'yinning ichiga kiramiz! Qahramonning jon chizig'i hozir oxirigacha to'lib turibdi, go'yo unga hech kim tegmagandek. Lekin u zarba yedi, jonining to'rtdan uch qismi qoldi. Chiziqni shunchasigacha to'ldiring. Bu safar kod butunlay bo'sh, qoidani boshidan yozasiz. Class nomi esa pastdagi HTML kodida turibdi.",
      'Кнопка готова, заходим в саму игру! Полоска здоровья героя сейчас заполнена до конца, будто его никто не трогал. Но герой получил удар, осталось три четверти здоровья. Заполни полоску на столько. На этот раз кода нет совсем, правило пишешь с нуля. Имя класса видно в HTML внизу.',
      'The button is ready, now let’s go into the game itself! The hero’s health bar is full right now, as if nobody had touched him. But he took a hit, and three quarters of his health is left. Fill the bar that much. This time there’s no code at all, you write the rule from scratch. The class name is in the HTML below.'),
    ask: L3("Jon chizig'ini to'rtdan uch qismigacha to'ldiring", 'Заполни полоску здоровья на три четверти', 'Fill the health bar three quarters of the way'),
    ok: L3("To'ppa-to'g'ri! Jon chizig'i butunning to'rtdan uch qismida turibdi, qahramon zarbadan keyin ham tetik.",
      'В точку! Полоска показывает ровно три четверти, герой держится бодро.',
      'Spot on! The bar shows exactly three quarters, the hero is holding up well.'),
    hints: [
      L3("HTML kodi brauzer oynasining tagida turibdi. Qizil chiziq qanaqa class nomi bilan yozilgan ekan?",
        'HTML-код стоит под браузером. С каким именем класса записана красная полоска?',
        'The HTML is under the browser. What class name is the red bar written with?'),
      L3("Class nomi hp, uning oldiga nuqta qo'ying. Jingalak qavs ichiga width yozing, qiymati esa foizda bo'ladi: butunning to'rtdan uch qismi yetmish besh foiz deyiladi.",
        'Класс называется hp, перед ним ставится точка. В фигурных скобках пиши width, а значение — в процентах: три четверти целого — это семьдесят пять процентов.',
        'The class is called hp, with a dot in front of it. Inside the curly braces write width, and the value is in percent: three quarters of the whole is seventy-five percent.'),
      L3("Qadamma-qadam yozing: nuqta bilan hp, jingalak qavs, width, ikki nuqta, yetmish besh va foiz belgisi, nuqtali vergul, yopuvchi qavs. Kerak bo'lsa, namunaga ham ko'z tashlang.",
        'Пиши по шагам: точка и hp, фигурная скобка, width, двоеточие, семьдесят пять и знак процента, точка с запятой, закрывающая скобка. Если нужно, загляни и в образец.',
        'Write it step by step: a dot and hp, a curly brace, width, a colon, seventy-five and the percent sign, a semicolon, a closing brace. If you need to, peek at the example too.')
    ],
    no: L3("Hechqisi yo'q, chiziq hali to'rtdan uch qismida emas. Butunning to'rtdan uchi yetmish besh foiz bo'ladi.",
      'Полоска пока не на трёх четвертях. Три четверти целого — это семьдесят пять процентов.',
      'The bar isn’t at three quarters yet. Three quarters of the whole is seventy-five percent.'),
    px: L3("Piksel aniq o'lchamni beradi, butunning qismini esa foiz aytadi. To'rtdan uch qismi butunning bir bo'lagi-ku, shuning uchun foiz yozing.",
      'Пиксели задают точный размер, а часть целого записывают в процентах. Три четверти — это часть целого, поэтому пиши проценты.',
      'Pixels set an exact size, and a part of the whole is written in percent. Three quarters is a part of the whole, so use percent.'),
    drill: L3("endi qahramon yana zarba yedi: jonining chorak qismi qoldi", 'теперь герою досталось ещё: осталась четверть здоровья', 'now the hero took another hit: a quarter of his health is left'),
    drillNo: L3("Jon chizig'i hali chorak qismida emas. Chorak qism yigirma besh foiz bo'ladi.",
      'Полоска пока не на четверти. Четверть — это двадцать пять процентов.',
      'The bar isn’t at a quarter yet. A quarter is twenty-five percent.')
  },
  t4: {
    eyebrow: L3("Mukofotlar", 'Награды', 'Rewards'),
    say: L3("Jon chizig'i ham joyiga tushdi. Endi mukofotlar sahifasi: unda ikkita narsa bor, kartochka va tanga. Menimcha, kartochka oyna bilan birga o'zgarib tursa chiroyli, tanga esa har doim bir xil o'lchamda tursa yaxshi. Shunday qilamizmi? Kartochkaga yetmish, tangaga oltmish yozing, birligini esa shu fikrga qarab o'zingiz tanlang. Ikkita qoida kerak: biri kartochka uchun, ikkinchisi tanga uchun.",
      'Полоска здоровья на месте. Теперь страница наград, на ней две вещи: карточка и монетка. По-моему, карточке лучше меняться вместе с окном, а монетке — всегда оставаться одного размера. Идёт? Дай карточке семьдесят, монетке шестьдесят, а единицу выбери сам, исходя из этой мысли. Нужны два правила: одно для карточки, другое для монетки.',
      'The health bar is in place. Now the rewards page, with two things on it: a card and a coin. I think the card should change with the window, and the coin should always stay the same size. Deal? Give the card seventy and the coin sixty, and pick the unit yourself based on that idea. You need two rules: one for the card and one for the coin.'),
    ask: L3("Kartochka — 70, tanga — 60: birliklarni tanlang", 'Карточка — 70, монетка — 60: выбери единицы', 'Card — 70, coin — 60: pick the units'),
    ok: L3("Qoyil! Kartochka oyna bilan birga o'zgarib turadi, tanga esa o'z o'lchamidan chiqmaydi.",
      'Вот это да! Карточка меняется вместе с окном, а монетка держит свой размер.',
      'Wow! The card changes with the window, and the coin keeps its size.'),
    hints: [
      L3("O'ylab ko'ring-chi: oyna torayganda qaysi biri ham torayishi kerak, qaysi biri esa o'zgarmasligi kerak?",
        'Подумай: когда окно сужается, что должно сузиться вместе с ним, а что остаться прежним?',
        'Think: when the window gets narrower, which one should shrink with it, and which one should stay the same?'),
      L3("Oyna bilan birga o'zgarishi kerak bo'lganga foiz yoziladi, o'zgarmasligi kerak bo'lganga esa piksel. Demak, kartochkaga foiz, tangaga piksel mos keladi.",
        'Что меняется вместе с окном, записывают в процентах, а что остаётся прежним — в пикселях. Значит, карточке подходят проценты, а монетке пиксели.',
        'What changes with the window is written in percent, and what stays the same is written in pixels. So percent suits the card, and pixels suit the coin.'),
      L3("Namunada ikkita qoida yonma-yon turibdi: birida foiz, ikkinchisida piksel. Siz ham kartochkaga bittasini, tangaga ikkinchisini yozing.",
        'В образце рядом стоят два правила: в одном проценты, в другом пиксели. Напиши так же: одно для карточки, другое для монетки.',
        'In the example two rules stand side by side: one in percent, the other in pixels. Write it the same way: one for the card, one for the coin.')
    ],
    needCard: L3("Kartochka uchun qoida hali yo'q ekan. Nuqta bilan card yozib, jingalak qavs ichiga width qo'ying.",
      'Для карточки правила пока нет. Напиши точку и card, а в фигурных скобках — width.',
      'There’s no rule for the card yet. Write a dot and card, and width inside the curly braces.'),
    needCoin: L3("Endi tanga navbati: nuqta bilan coin yozib, ichiga width qo'ying.",
      'Теперь монетка: напиши точку и coin, а в скобках — width.',
      'Now the coin: write a dot and coin, and width inside the braces.'),
    cardPx: L3("Kartochka pikselda yozilibdi, shuning uchun oyna torayganda u torayib bormaydi. Biz uni oyna bilan birga o'zgartirmoqchimiz, demak, foiz kerak.",
      'Карточка записана в пикселях, и при сужении окна она не сузится. Мы хотим, чтобы она менялась вместе с окном, значит, нужны проценты.',
      'The card is in pixels, so it won’t shrink when the window narrows. We want it to change with the window, so it needs percent.'),
    coinPct: L3("Tanga foizga o'tib qolibdi, endi u oyna bilan birga o'zgarib ketadi. Tanga esa doim bir xil bo'lsin: unga piksel yozing.",
      'Монетка записана в процентах, теперь она поплывёт вместе с окном. А ей нужен один размер всегда: пиши пиксели.',
      'The coin is in percent, so now it will drift with the window. It should always stay the same size: use pixels.'),
    no: L3("Kodingiz ishlayapti, lekin sonlar yoki birliklar boshqacha chiqdi: kartochkaga yetmish foiz, tangaga oltmish piksel kerak.",
      'Код работает, но числа или единицы другие: карточке нужно семьдесят процентов, а монетке шестьдесят пикселей.',
      'The code works, but the numbers or the units are different: the card needs seventy percent and the coin sixty pixels.'),
    drill: L3("endi kartochka butun oynaning eniga cho'zilsin", 'теперь пусть карточка растянется на всю ширину окна', 'now let the card stretch across the whole window'),
    drillNo: L3("Kartochka hali butun eniga yetmadi. Butun oyna yuz foiz bo'ladi.",
      'Карточка пока не заняла всё окно. Всё окно — это сто процентов.',
      'The card hasn’t filled the whole window yet. The whole window is one hundred percent.')
  },
  e1: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Mana, o'yinning to'rtta sahifasi yana o'z kengligiga qaytdi! Yangilanish yutib yuborgan kenglikning hammasini sizning qoidalaringiz qaytardi.",
        'Все четыре страницы игры снова нужной ширины! Всю ширину, которую съело обновление, вернули твои правила.',
        'All four pages of the game are the right width again! Your rules brought back all the width the update ate.') },
      { k: 'a', text: L3("Kenglikni width xususiyati beradi, qiymati esa ikki bo'lakdan turadi: son va birlik.",
        'Ширину задаёт width, а значение состоит из двух частей: числа и единицы.',
        'width sets the width, and the value has two parts: a number and a unit.') },
      { k: 'b', text: L3("Piksel hech qachon o'zgarmaydi: yuz ellik piksel oyna qanday bo'lmasin, yuz elligicha qoladi.",
        'Пиксели не меняются: сто пятьдесят пикселей остаются ими при любом окне.',
        'Pixels never change: one hundred fifty pixels stay one hundred fifty in any window.') },
      { k: 'c', text: L3("Foiz esa butunning bir qismi: ellik foiz yarmi, yetmish besh foiz to'rtdan uch qismi, yuz foiz esa hammasi.",
        'А проценты — часть целого: пятьдесят — половина, семьдесят пять — три четверти, сто — всё.',
        'And percent is a part of the whole: fifty is half, seventy-five is three quarters, one hundred is all of it.') },
      { k: 'd', text: L3("Birlikni ham ma'noga qarab tanladingiz: oyna bilan birga o'zgarishi kerak bo'lganga foiz, o'zgarmasligi kerak bo'lganga piksel.",
        'Единицу тоже выбирали по смыслу: что должно меняться вместе с окном — проценты, что должно остаться прежним — пиксели.',
        'You picked the unit by meaning too: what should change with the window gets percent, what should stay the same gets pixels.') },
      { k: null, text: L3("Barakalla! Lekin hammasi hal bo'ldi, deb bo'lmaydi: balandlikka hali tegmadik. Keyingi darsda surat, qahramon va do'konni to'g'rilaymiz. Qani, davom etamiz!",
        'Молодец! Но это ещё не всё: до высоты мы пока не дошли. На следующем уроке приведём в порядок фото, героя и магазин. Идём дальше!',
        'Well done! But that’s not everything yet: we haven’t touched the height. In the next lesson we’ll sort out the photo, the hero and the shop. Let’s go on!') }
    ],
    roles: {
      a: L3("width: kenglik", 'width: ширина', 'width: the width'),
      b: L3("px: o'zgarmaydi", 'px: не меняется', 'px: stays the same'),
      c: L3("foiz: butunning qismi", 'проценты: часть целого', 'percent: part of the whole'),
      d: L3("ikki birlik tanlovi", 'выбор из двух единиц', 'choosing between two units')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
});
// Прежние т1 и т2 — те же задания; ступень 3 и похвала переписаны, чтобы рамка у заданий части не повторялась.
C.t1.hints = [C.t1.hints[0], C.t1.hints[1],
  L3("Kod ostida namuna paydo bo'ldi. U ham chiziqni foizda to'ldiryapti, faqat chorak qismigacha. Sizga yarmi kerak, shuning uchun namunadagi sonni o'zgartirsangiz bas.",
    'Под кодом появился образец: он тоже заполняет полоску в процентах, но на четверть. Тебе нужна половина, так что поменяй число.',
    'An example appeared under the code: it also fills the bar in percent, but a quarter of the way. You need half, so change the number.')];
C.t2.hints = [C.t2.hints[0], C.t2.hints[1],
  L3("Namunani bo'laklab o'qib chiqing: xususiyat nomi, ikki nuqta, son va birlik, oxirida nuqtali vergul. Tugma uchun ham shu bo'laklar kerak, sonni esa yuz ellik qiling.",
    'Прочитай образец по частям: имя свойства, двоеточие, число и единица, в конце точка с запятой. Для кнопки нужны те же части, а число — сто пятьдесят.',
    'Read the example piece by piece: a property name, a colon, a number and a unit, a semicolon at the end. The button needs the same pieces, with one hundred fifty as the number.')];
C.t2.ok = L3("Barakalla! Endi bu rostakam tugma: ixchamgina, bosgingiz keladi.", C.t2.ok.ru, C.t2.ok.en);
C.t2.drill = L3("endi tugmani torroq qiling: 100 piksel", 'теперь сделай кнопку поуже: 100 пикселей', 'now make the button narrower: 100 pixels');
C.t2.drillNo = L3("Tugma hali yuz piksel bo'lmadi. Kenglikni width beradi, unga yuz piksel yozing.",
  'Кнопка пока не шириной сто пикселей. Ширину задаёт width, впиши сто пикселей.',
  'The button isn’t one hundred pixels wide yet. width sets the width, write one hundred pixels.');
delete C.t5;
delete C.fin;

// ─────────────────────────────────────────────────────────────────────────────
// E1 · ВЫВОД ЧАСТИ 1: четыре вкладки горят, на странице — награды ученика и его два правила; плашки загораются за речью.
// ─────────────────────────────────────────────────────────────────────────────
function E1({ p }) {
  const pick = usePick();
  const store = useStore();
  const c = C.e1;
  const [speaker, , spoken] = useVoice(c.say.map((x, i) => ({ text: x.text, pose: i === c.say.length - 1 ? 'curious' : i === 0 ? 'celebrate' : 'point' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const curK = (c.say.find((x) => x.text === speaker.text) || {}).k || null;
  const tabs = useCpTabs(true);
  const own = store.get('myCss') || PR.ownDefault;
  const keys = Object.keys(c.roles);
  const COLS = ['#FA4F28', '#7C5CFA', '#0FA38E', '#F59E0B'];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={UI.finishP1} /></>}>
      <Sheet cls="cp-sheet cp-fin">
        <KzAsk text={c.ask} />
        <div className="cp-work">
          <div className="cp-side">
            <CpBrowser tabs={tabs} cur={3}><CpPage html={PR.ownPage(pick)} css={own} base={PR.base} vw={PR.ownVw} /></CpBrowser>
            <div className="cp-ready"><Icon name="check" size={16} />{pick(UI.workReady)}</div>
          </div>
          <div className="cp-main">
            <CpCode lines={['<style>'].concat(String(own).split('\n'), ['</style>'])} />
            <div className="kz-roles cp-roles">
              {keys.map((k, i) => (
                <span key={k} className={'kz-role' + (curK === k ? ' is-on' : '')} style={{ '--c': COLS[i % COLS.length] }}>
                  <i aria-hidden="true" />{pick(c.roles[k])}
                </span>
              ))}
            </div>
            <div className="kz-next"><Icon name="doc" size={18} /><span><b>{pick(UI.nextPart)}</b></span></div>
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}
