// Практика 12 «Метки и ракеты» (космический сайт Коди), ЧАСТЬ 2: fixed, поломки и своя карточка (tools/cssp/build-parts.mjs, 28.11.2026).
// Тема — часть 2 урока 12 «Позиционирование»: fixed (прилипает к окну, при прокрутке остаётся на месте), отступы top, right,
// bottom, left у fixed, поломки (сдвиг без position, absolut без последней буквы), своя карточка с меткой.
// Хук — второе «обновление» с новым поворотом: Коди стирает старое оформление сам и задаёт настоящий вопрос — на скольких из
// четырёх страниц что-то должно оставаться в окне при прокрутке (он думает — на трёх; ответ — на двух: панель новостей и
// кнопка дневника; вывод Fin возвращается к вопросу). История та же, что в части 1: бледные строки — правила из отдельного файла
// оформления, остались; то, что в поле кода, пропало (s1.done).
// Задания: т1 НОВОЕ — панель новостей absolute → fixed (рамка на значении), т2 кнопка «Наверх»: правило целиком — fixed в правом
// нижнем углу окна (прежнее т3), т3 две поломки — сдвиг без position у Луны и absolut у звезды (прежнее т4), т4 своя карточка с
// меткой (прежнее т5, четыре условия). Страница новостей — длинная (data-nofit): окно листается, fixed-панель остаётся.

Object.assign(P12, {
  news: L3("Yangiliklar", 'Новости', 'News'),
  paper: L3("Kosmik gazeta", 'Космическая газета', 'Space gazette'),
  nw1: L3("Bugun raketa Oyga sog'-salomat qo'ndi.", 'Сегодня ракета благополучно села на Луну.', 'Today the rocket landed safely on the Moon.'),
  nw2: L3("Marsda yangi qizil tosh topildi, uni hamma ko'rmoqchi.", 'На Марсе нашли новый красный камень, и все хотят на него посмотреть.', 'A new red rock was found on Mars, and everyone wants to see it.'),
  nw3: L3("Kosmik bekatga uchta yangi mehmon keldi.", 'На космическую станцию прилетели три новых гостя.', 'Three new guests arrived at the space station.'),
  nw4: L3("Saturn halqalarini sanash musobaqasi boshlandi.", 'Начался конкурс по подсчёту колец Сатурна.', 'The contest to count Saturn’s rings has begun.'),
  nw5: L3("Yulduzlar xaritasi yangilandi: unda endi ko'proq yulduz bor.", 'Карта звёзд обновилась: на ней стало больше звёзд.', 'The star map was updated: it has more stars now.'),
  nw6: L3("Ertaga yangi sayohatga uchamiz, chiptalar hali bor!", 'Завтра летим в новое путешествие, билеты ещё есть!', 'Tomorrow we fly on a new trip, tickets are still available!')
});

// Страница новостей: длинная (окно листается), сверху — панель. Место под панель оставлено (padding), сама панель — вне потока.
const p12News = (pk) => '<div class="lenta" data-nofit><div class="menyu">' + pk(P12.paper) + '</div><h1>' + pk(P12.news) + '</h1>' +
  [P12.nw1, P12.nw2, P12.nw3, P12.nw4, P12.nw5, P12.nw6].map((x) => '<p>' + pk(x) + '</p>').join('') + '</div>';
PR.base += 'html:has(.lenta){zoom:1!important}.lenta{padding-top:46px}.menyu{left:0;right:0;padding:10px 12px;font:700 15px/1.2 Arial,Helvetica,sans-serif}';
// На сколько пикселей элемент поднялся вверх от своего места (минус — опустился): по вычисленному top, а если у спрятанной рамки
// раскладки нет (телефон, «Kod / Natija»), то по записанным top и bottom.
const p12Up = (D, sel) => {
  const c = D.cs(sel, 'top');
  if (/px$/.test(c)) return -parseFloat(c);
  const t = parseFloat(D.val(sel, 'top')), b = parseFloat(D.val(sel, 'bottom'));
  if (!isNaN(t)) return -t;
  return isNaN(b) ? 0 : b;
};

// Четыре страницы части 2: новости (новая), дневник, планеты, своя карточка (прежние).
PR.tabs.splice(0, PR.tabs.length,
  { ico: 'mail', c: '#FA4F28', name: P12.news, file: 'yangilik.html' },
  { ico: 'book', c: '#0FA38E', name: P12.diaryTab, file: 'kundalik.html' },
  { ico: 'sun', c: '#F59E0B', name: P12.planets, file: 'sayyora.html' },
  { ico: 'star', c: '#E44D8A', name: P12.mine, file: 'my.html' }
);
// Хук открыт на первой вкладке части 2 — «Новости»: панель fixed на месте, страницу можно листать — панель остаётся.
PR.hook = {
  page: p12News,
  css: ['  .menyu {', '    position: fixed;', '    top: 0px;', '    background-color: gold;', '  }']
};
// «Своя» страница части 2 — карточка с меткой (PR.ownPage, PR.ownGiven, PR.ownDefault из целой практики), как у т5 целой.

// Аудит 30.11.2026: «в углу» — отступ от края окна небольшой (0–30px; в подсказке — 10px), а не «bottom: 500px».
const p12Near = (D, sel, side) => { const v = D.cs(sel, side); return /px$/.test(v) && parseFloat(v) >= 0 && parseFloat(v) <= 30; };

PR.tasks.splice(0, PR.tasks.length,
  // Т1 · НОВОЕ: заменить значение — панель absolute → fixed (рамка на значении): прокрутишь, и панель остаётся в окне.
  (pk) => cpTask(1, {
    kind: 'change-value', single: true, code0: '.menyu { position: absolute; top: 0px; }', answer: '.menyu { position: fixed; top: 0px; }',
    page: p12News, given: ['.menyu { background-color: gold; }'],
    goal: (D) => {
      const p = D.cs('.menyu', 'position');
      if (p === 'fixed') return null;
      return p === 'absolute' ? C.t1.abs : p === 'relative' ? C.t1.rel : C.t1.no;
    },
    sample: ['.reklama { position: fixed; left: 0px; }'],
    // Своя страница у дополнительной задачи (30.11.2026): иначе под ней остаётся решённое «top: 0px» основного задания —
    // панель растягивается на всё окно, и верный ответ не засчитывается (нашла автопроверка).
    drill: { single: true, slot: false, page: p12News, given: ['.menyu { background-color: gold; }'],
      code0: '.menyu { position: fixed; top: 0px; }', answer: '.menyu { position: fixed; bottom: 0px; }',
      goal: (D) => (D.cs('.menyu', 'position') === 'fixed' && p12Decl(D, '.menyu', 'bottom') && !p12Decl(D, '.menyu', 'top') ? null : C.t1.drillNo) }
  }),
  // Т2 · правило целиком: кнопка «Наверх» — fixed в правом нижнем углу окна длинного дневника (прежнее т3).
  (pk) => cpTask(2, {
    kind: 'write-rule', code0: '', answer: '.tugma {\n  position: fixed;\n  bottom: 10px;\n  right: 10px;\n}',
    page: p12Diary, given: ['.tugma { background-color: gold; padding: 8px; }'],
    htmlAid: (pick) => ['<button class="tugma">' + pick(P12.up) + '</button>'],
    goal: (D) => {
      const pos = D.cs('.tugma', 'position');
      if (pos === 'fixed') {
        if (!p12Decl(D, '.tugma', 'bottom') || !p12Decl(D, '.tugma', 'right')) return C.t2.corner;
        return p12Near(D, '.tugma', 'bottom') && p12Near(D, '.tugma', 'right') ? null : C.t2.far;
      }
      if (pos === 'absolute') return C.t2.abs;
      if (pos === 'relative') return C.t2.rel;
      if (['top', 'right', 'bottom', 'left'].some((x) => p12Decl(D, '.tugma', x))) return C.t2.noPos;
      return C.t2.no;
    },
    sample: ['.chat {', '  position: fixed;', '  top: 10px;', '  left: 10px;', '}'],
    drill: { code0: '', answer: '.tugma {\n  position: fixed;\n  bottom: 10px;\n  left: 10px;\n}', page: p12Diary, given: ['.tugma { background-color: gold; padding: 8px; }'],
      goal: (D) => (D.cs('.tugma', 'position') === 'fixed' && p12Decl(D, '.tugma', 'bottom') && p12Decl(D, '.tugma', 'left') &&
        p12Near(D, '.tugma', 'bottom') && p12Near(D, '.tugma', 'left') ? null : C.t2.drillNo) }
  }),
  // Т3 · найти и починить две поломки: сдвиг без position (Луна) и absolut (звезда) (прежнее т4).
  (pk) => cpTask(3, {
    kind: 'fix', code0: '.oy { top: 20px; left: 60px; }\n.yulduz { position: absolut; top: 0px; right: 0px; }',
    answer: '.oy { position: relative; top: 20px; left: 60px; }\n.yulduz { position: absolute; top: 0px; right: 0px; }',
    page: p12Space, given: ['.kosmos { position: relative; background-color: midnightblue; }'],
    goal: (D) => {
      const star = D.cs('.yulduz', 'position') !== 'absolute';
      const m = D.cs('.oy', 'position');
      if (star && m === 'static') return C.t3.no;
      if (star) return C.t3.star;
      if (m === 'static') return C.t3.noPos;
      return m === 'relative' ? null : C.t3.moonRel;
    },
    sample: ['.raketa { position: relative; bottom: 30px; }', '.belgi { position: absolute; bottom: 0px; left: 0px; }'],
    drill: { single: true, code0: '.raketa { bottom: 40px; }', answer: '.raketa { position: relative; bottom: 40px; }', page: p12Rocket, given: P12_ROCKET,
      goal: (D) => (D.cs('.raketa', 'position') === 'relative' && Math.abs(p12Up(D, '.raketa') - 40) < 1 ? null : C.t3.drillNo) }
  }),
  // Т4 · своя карточка: метка absolute, сдвиг по вертикали и по горизонтали, цвет фона; метка внутри карточки (прежнее т5).
  (pk, store) => cpTask(4, {
    kind: 'own-page', big: true, code0: '', answer: '.belgi {\n  position: absolute;\n  top: 8px;\n  right: 8px;\n  background-color: gold;\n}',
    page: p12Mine, given: ['.karta { position: relative; background-color: lavender; }'],
    list: [
      { t: L3("belgi — absolute", 'метка — absolute', 'badge — absolute'), ok: (D) => D.cs('.belgi', 'position') === 'absolute' },
      { t: L3("top yoki bottom", 'top или bottom', 'top or bottom'), ok: (D) => !!(p12Decl(D, '.belgi', 'top') || p12Decl(D, '.belgi', 'bottom')) },
      { t: L3("left yoki right", 'left или right', 'left or right'), ok: (D) => !!(p12Decl(D, '.belgi', 'left') || p12Decl(D, '.belgi', 'right')) },
      { t: L3("belgi foni — rang", 'фон метки — цвет', 'badge background'), ok: (D) => !!p12Decl(D, '.belgi', 'background-color') }
    ],
    goal: (D) => {
      if (D.cs('.belgi', 'position') !== 'absolute') return C.t4.needAbs;
      if (!p12Decl(D, '.belgi', 'top') && !p12Decl(D, '.belgi', 'bottom')) return C.t4.needV;
      if (!p12Decl(D, '.belgi', 'left') && !p12Decl(D, '.belgi', 'right')) return C.t4.needH;
      if (!p12Decl(D, '.belgi', 'background-color')) return C.t4.needBg;
      if (!p12Inside(D, '.belgi', '.karta')) return C.t4.out;
      return null;
    },
    sample: ['.belgi {', '  position: absolute;', '  bottom: 6px;', '  left: 6px;', '  background-color: tomato;', '}'],
    onSolved: (st) => store.set('myCss', st.code.trim())
  })
);

// ── Тексты. Звучат: say, broke, done, ok, hints, no …; печатаются: eyebrow, ask, roles, list. ──
for (const key of Object.keys(C)) delete C[key];
Object.assign(C, {
  s1: {
    eyebrow: L3("Kosmik gazeta", 'Космическая газета', 'Space gazette'),
    say: L3("Yangi sahifalar tayyor: yangiliklar, kundalik, sayyoralar va sizning kartochkangiz. Bitta savol meni qiziqtiryapti: shu to'rttadan nechtasida biror narsa sahifa aylanganda ham oynada joyidan jilmasligi kerak? Menimcha, uchtasida. Siz nima deysiz? Javobni sahifalarning o'zi ko'rsatadi. Buning uchun eski bezakni o'chirib, qoidalarni yangidan yozamiz. «Yangilash»ni bosing!",
      'Новые страницы готовы: новости, дневник, планеты и твоя карточка. Меня занимает один вопрос: на скольких из этих четырёх что-то должно оставаться на месте в окне, даже когда страницу прокручивают? Я думаю, на трёх. А ты как считаешь? Ответ покажут сами страницы. Для этого я сотру старое оформление, и правила мы напишем заново. Нажми «Обновить»!',
      'The new pages are ready: news, the diary, planets and your card. One question is bugging me: on how many of these four pages should something stay put in the window even when the page scrolls? I think three. What do you think? The pages themselves will show the answer. For that I’ll wipe the old styling and we’ll write the rules again. Tap “Refresh”!'),
    broke: L3("Tayyor, bezak o'chdi: panel matn qatoriga tushib qoldi, tepadagi varaqlar ham so'ndi.",
      'Готово, оформление стёрто: панель опустилась в строки текста, вкладки сверху погасли.',
      'Done, the styling is wiped: the bar dropped into the lines of text, and the tabs at the top went dark.'),
    done: L3("Xira qatorlarga tegmadik: ular ko'rinish faylida turgani uchun joyida qoldi. Kod maydonidagilari yo'q bo'lib ketdi yoki chala qoldi. Ularni to'rtta sahifada qaytaramiz: oldin panelni, keyin tugmani, undan so'ng buzilgan kodni tuzatamiz. Oxirgi sahifa sizniki.",
      'Бледные строки мы не трогали: они лежат в отдельном файле оформления и остались на месте. Пропало только то, что было в поле кода. Вернём это на четырёх страницах: сначала панель, потом кнопку, а потом починим сломанный код. Последняя страница твоя.',
      'We didn’t touch the dim lines: they live in a separate styling file and stayed in place. Only what was in the code box is gone. We’ll bring it back on four pages: first the bar, then the button, and then we fix the broken code. The last page is yours.'),
    ask: L3("«Yangilash» tugmasini bosing", 'Нажми «Обновить»', 'Tap “Refresh”'),
    askDone: L3("Panel, tugma, buzilgan kod va o'z kartochkangiz", 'Панель, кнопка, сломанный код и своя карточка', 'The bar, the button, broken code and your own card')
  },
  t1: {
    eyebrow: L3("Yangiliklar", 'Новости', 'News'),
    say: L3("Gazeta sahifasidan boshlaymiz. Panelning rangi xira qatorlarda omon qolgan, joylashuvi esa kod maydonida. Sahifani pastga aylantirib ko'ring-chi: panel matn bilan birga ketib qolyapti, chunki unda absolute turibdi. Absolute sahifaga yopishadi, oynaga emas. Qiymatni almashtiring, panel doim ko'z oldingizda tursin.",
      'Начнём со страницы газеты. Цвет панели уцелел в бледных строках, а положение осталось в поле кода. Прокрути страницу вниз: панель уезжает вместе с текстом, потому что у неё absolute. Absolute держится за страницу, а не за окно. Замени значение, чтобы панель всегда была перед глазами.',
      'Let’s start with the gazette page. The bar’s color survived in the dim lines, while its position stayed in the code box. Scroll the page down: the bar leaves together with the text, because it has absolute. Absolute holds on to the page, not the window. Change the value so the bar is always in front of your eyes.'),
    ask: L3("Panel sahifa aylanganda ham tepada tursin", 'Пусть панель стоит наверху, как ни прокручивай', 'Keep the bar at the top however you scroll'),
    ok: L3("Barakalla! Aylantirib ko'ring: matn panel ostidan o'tib ketyapti, panelning o'zi joyida turibdi.",
      'Молодец! Прокрути: текст уезжает под панель, а сама панель стоит на месте.',
      'Well done! Scroll it: the text slides under the bar while the bar itself stays put.'),
    hints: [
      L3("Panel nimaga sahifa bilan birga ketyapti? U sahifaga yopishgan. Oynaga yopishtiradigan position qiymatini eslay olasizmi?",
        'Почему панель едет вместе со страницей? Она держится за страницу. Помнишь значение position, которое приклеивает к окну?',
        'Why does the bar move with the page? It holds on to the page. Do you remember the position value that sticks to the window?'),
      L3("Sahifaga absolute bog'laydi. Oynaga bog'laydigan qiymat ham bor, uning nomi fixed.",
        'К странице привязывает absolute. Есть и значение, которое привязывает к окну, его зовут fixed.',
        'absolute ties to the page. There’s also a value that ties to the window, and it’s called fixed.'),
      L3("Qisqasi: fixed bilan top oynaning tepasidan masofa beradi, sahifaning tepasidan emas. Namunadagi reklama shunday qilib oynaning chap chetiga yopishgan. Sizda siljish qatori tayyor, faqat position qiymati almashadi. Yozing-da, «Tekshirish»ni bosing.",
        'Коротко: с fixed отступ top считается от верха окна, а не страницы. В образце под кодом реклама так прилипла к левому краю окна. У тебя строка сдвига уже готова, меняется только значение position. Впиши и нажми «Проверить».',
        'In short: with fixed the top offset counts from the top of the window, not the page. In the example under the code an ad sticks to the window’s left edge that way. Your offset line is already there, only the position value changes. Write it and tap Check.')
    ],
    no: L3("Hechqisi yo'q: panel hali sahifa bilan birga ketyapti. Uni oynada ushlab turadigan position qiymati fixed bo'ladi.",
      'Ничего страшного: панель пока едет вместе со страницей. Удержать её в окне может значение position fixed.',
      'No worries: the bar still moves with the page. The position value fixed can hold it in the window.'),
    abs: L3("Panelda hali absolute turibdi: u sahifaga yopishgan, aylantirsangiz panel ketib qoladi. Oynaga yopishtirish uchun boshqa qiymat kerak.",
      'У панели всё ещё absolute: она держится за страницу и уедет при прокрутке. Чтобы приклеить к окну, нужно другое значение.',
      'The bar still has absolute: it holds on to the page and will leave when you scroll. To stick it to the window you need a different value.'),
    rel: L3("Relative panelni faqat o'z joyidan siljitadi, oynaga bog'lamaydi: aylantirsangiz, baribir ketib qoladi. Oynaga bog'laydigan qiymat boshqa.",
      'Relative лишь сдвигает панель от её места и не привязывает к окну: прокрутишь, и она всё равно уедет. Привязывает к окну другое значение.',
      'Relative only moves the bar from its own place and doesn’t tie it to the window: scroll, and it will still leave. A different value ties it to the window.'),
    drill: L3("endi panelni oynaning pastiga tushiring", 'теперь опусти панель вниз окна', 'now move the bar to the bottom of the window'),
    drillNo: L3("Panel oynaning pastida turishi uchun tepadan emas, pastdan masofa kerak. Qaysi siljish buni beradi?",
      'Чтобы панель стояла внизу окна, нужен отступ не от верха, а от низа. Какой сдвиг его задаёт?',
      'For the bar to stand at the bottom of the window you need a distance not from the top but from the bottom. Which offset sets it?')
  },
  t2: {
    eyebrow: L3("Kundalik", 'Дневник', 'Diary'),
    say: L3("Panel joyiga o'tirdi, endi kundalikka qaraymiz. Bu sahifa uzun, «Yuqoriga» tugmasi eng pastda yashirinib yotibdi: sahifani oxirigacha aylantirsangiz, topasiz. Men tugma sahifa qancha aylansa ham oynaning o'ng pastki burchagida tursin deyman. Bu safar qoidani boshidan oxirigacha o'zingiz yozasiz.",
      'Панель встала на место, теперь дневник. Эта страница длинная, а кнопка «Наверх» спряталась в самом низу: прокрути страницу до конца, и найдёшь. Я хочу, чтобы кнопка, как ни прокручивай, стояла в правом нижнем углу окна. В этот раз правило ты пишешь целиком сам.',
      'The bar is in place, now the diary. This page is long, and the To top button is hiding at the very bottom: scroll the page to the end and you’ll find it. I want the button to stay in the bottom right corner of the window however you scroll. This time you write the whole rule yourself.'),
    ask: L3("Tugmani oynaning o'ng pastki burchagiga mahkamlang", 'Закрепи кнопку в правом нижнем углу окна', 'Pin the button to the window’s bottom right corner'),
    ok: L3("Ajoyib! Tugma oynaning burchagiga yopishib oldi, endi uni sahifaning eng tagidan qidirib o'tirmaysiz.",
      'Отлично! Кнопка прилипла к углу окна, и теперь её не надо искать в самом низу страницы.',
      'Great! The button stuck to the window’s corner, and you no longer have to hunt for it at the very bottom of the page.'),
    hints: [
      L3("Darsdagi mashina oynasiga yopishtirilgan stikerni eslaysizmi? Yo'l o'tib ketaveradi, stiker joyida turadi. Qaysi position qiymati elementni shunday yopishtiradi?",
        'Помнишь наклейку на стекле машины из урока? Дорога проносится мимо, а наклейка на месте. Какое значение position приклеивает элемент так же?',
        'Remember the sticker on a car window from the lesson? The road rushes by while the sticker stays. Which position value sticks an element the same way?'),
      L3("Bu fixed qiymati. U elementni oynaga yopishtiradi, lekin qaysi burchakda turishini o'zingiz aytishingiz kerak.",
        'Это fixed. Он приклеивает элемент к окну, но в каком углу стоять, нужно сказать самому.',
        'That’s fixed. It sticks the element to the window, but you have to say which corner it stands in.'),
      L3("Qoidani tugma nomli class uchun yozing, ichida uchta qator bo'ladi: position fixed, pastdan masofa bottom va o'ngdan masofa right, ikkalasi o'n piksel. Kod ostidagi namunada chat oynaning chap tepa burchagida turibdi: u top bilan left olgan. Yozib bo'lgach, «Tekshirish»ni bosing.",
        'Напиши правило для класса tugma, внутри три строки: position fixed, отступ от низа bottom и отступ от правой стороны right, оба десять пикселей. В образце под кодом чат стоит в левом верхнем углу окна: у него top и left. Когда напишешь, нажми «Проверить».',
        'Write the rule for the tugma class, with three lines inside: position fixed, the bottom distance and the right distance, both ten pixels. In the example under the code a chat stands in the window’s top left corner: it has top and left. When you’re done, tap Check.')
    ],
    abs: L3("Tugma burchakka chiqdi-ku, lekin absolute uni sahifaga bog'laydi: kundalikni aylantirsangiz, tugma ham sahifa bilan ketadi. Oynaga fixed yopishtiradi.",
      'Кнопка вышла в угол, но absolute держится за страницу: прокрутишь дневник — уедет и кнопка. К окну приклеивает fixed.',
      'The button went to a corner, but absolute holds on to the page: scroll the diary and the button leaves too. fixed sticks to the window.'),
    rel: L3("Tugma kundalikning eng tagida qolib ketdi: relative uni faqat o'z joyidan siljitadi. Oynaga fixed mahkamlaydi.",
      'relative лишь сдвигает кнопку от её места, поэтому она осталась внизу дневника. К окну её прикрепляет fixed.',
      'relative only moves the button from its own place, so it stayed at the bottom of the diary. fixed pins it to the window.'),
    noPos: L3("Siljishlarni yozibsiz, lekin position yo'q ekan, shuning uchun tugma ularga quloq ham solmayapti. Unga position fixed kerak.",
      'Сдвиги есть, а position нет, поэтому кнопка их не слушает. Ей нужен position fixed.',
      'The offsets are there, but there’s no position, so the button ignores them. It needs position fixed.'),
    corner: L3("Tugma oynaga yopishdi, endi unga burchak kerak: pastdan va o'ngdan masofa.",
      'Кнопка прилипла к окну, теперь ей нужен угол: отступ от низа и от правой стороны.',
      'The button stuck to the window, now it needs a corner: a distance from the bottom and from the right side.'),
    far: L3("Tugma oynaga yopishdi, lekin burchakdan ancha uzoqda turibdi. Burchak degani chetdan kichkina masofa, masalan, o'n piksel.",
      'Кнопка прилипла к окну, но стоит далеко от угла. Угол — это маленький отступ от края, например десять пикселей.',
      'The button stuck to the window, but it stands far from the corner. A corner means a small distance from the edge, like ten pixels.'),
    no: L3("Tugma oynadami? Yo'q, u hali kundalikning eng tagida yotibdi. Uni oynaga position fixed mahkamlaydi.",
      'Кнопка в окне? Нет, она всё ещё лежит в самом низу дневника. К окну её прикрепляет position fixed.',
      'Is the button in the window? No, it’s still lying at the very bottom of the diary. position fixed pins it to the window.'),
    drill: L3("endi tugmani oynaning chap pastki burchagiga mahkamlang", 'теперь закрепи кнопку в левом нижнем углу окна', 'now pin the button to the window’s bottom left corner'),
    drillNo: L3("Chap pastki burchakni qaysi ikki siljish beradi? Ular bilan birga fixed ham yozilishi kerak.",
      'Какие два сдвига дают левый нижний угол? Вместе с ними нужен и fixed.',
      'Which two offsets give the bottom left corner? Along with them you need fixed too.')
  },
  t3: {
    eyebrow: L3("Sayyoralar", 'Планеты', 'Planets'),
    say: L3("Qani, uchinchi sahifaga o'tamiz: sayyoralar. Bu yerda bezak chala o'chgan: kod joyida turibdi, lekin ikki joyi buzilgan. Oy Yerdan o'ngga va pastga siljishi kerak edi, yulduz esa koinot qutisining burchagida yarqirashi kerak edi. Ularni topib, tuzating.",
      'Теперь третья страница: планеты. Здесь оформление стёрлось не до конца: код на месте, но в нём две поломки. Луна должна была сдвинуться вправо и вниз от Земли, а звезда — сиять в углу космической коробки. Найди и почини их.',
      'Now the third page: the planets. Here the wipe wasn’t complete: the code is in place, but it has two broken spots. The Moon was supposed to move right and down from the Earth, and the star was supposed to shine in the corner of the space box. Find and fix them.'),
    ask: L3("Ikkita buzilgan joyni toping va tuzating", 'Найди и почини две поломки', 'Find and fix the two broken spots'),
    ok: L3("Topdingiz! Oy Yerdan nariroqqa siljidi, yulduz koinot qutisining burchagida yarqirab turibdi.",
      'Нашлось! Луна отъехала от Земли, а звезда сияет в углу космической коробки.',
      'Got them! The Moon moved off from the Earth and the star shines in the corner of the space box.'),
    hints: [
      L3("Ikkala qoidani bittalab o'qing. Oyning siljishlariga position hamroh bo'lyaptimi? Yulduz qoidasidagi so'zlarning hammasi oxirigacha yozilganmi?",
        'Прочитай оба правила по очереди. Есть ли у сдвигов Луны свой position? Все ли слова в правиле звезды дописаны до конца?',
        'Read both rules one by one. Do the Moon’s offsets have a position with them? Is every word in the star’s rule written to the end?'),
      L3("Siljish faqat position bilan ishlaydi: Oyning ikkita siljishi yolg'iz qolgan. Yulduzda esa qoida joyida, lekin brauzer bitta so'zni tanimayapti.",
        'Сдвиг работает только вместе с position: у Луны два сдвига остались одни. У звезды правило на месте, но браузер не узнаёт одно слово.',
        'An offset only works together with position: the Moon’s two offsets are left alone. The star’s rule is in place, but the browser doesn’t recognize one word.'),
      L3("Kod ostida ikkita ishlaydigan qoida turibdi: raketa bilan belgi. Ularning siljishlaridan oldin qaysi qator bor? Shu qatorni Oyga qo'shing, yulduzdagi so'zni belgidagi bilan solishtiring. Tuzatib bo'lgach, «Tekshirish»ni bosing.",
        'Под кодом два рабочих правила: ракеты и метки. Какая строка стоит перед сдвигами у каждого? Добавь такую строку Луне, а слово у звезды сравни со словом у метки. Когда поправишь, нажми «Проверить».',
        'Under the code there are two working rules: the rocket’s and the badge’s. Which line comes before the offsets in each? Add such a line to the Moon, and compare the star’s word with the badge’s. When you’ve fixed it, tap Check.')
    ],
    no: L3("Ikkala qoidada ham nimadir yetishmayapti: Oy joyidan qimirlamayapti, yulduz burchakka chiqmayapti. Har birini o'qib, sababini toping.",
      'В обоих правилах чего-то не хватает: Луна не двигается, а звезда не выходит в угол. Прочитай каждое и найди причину.',
      'Something is missing in both rules: the Moon doesn’t move, and the star doesn’t go to the corner. Read each one and find the reason.'),
    noPos: L3("Yulduz joyiga chiqdi, Oy esa hali Yerning yonida turibdi. top bilan left faqat position bilan ishlaydi, shuning uchun Oyga relative yozing.",
      'Звезда на месте, а Луна не сдвинулась. Сдвиги top и left работают только с position: допиши Луне relative.',
      'The star is in place, but the Moon didn’t move. The top and left offsets only work with position: give the Moon relative.'),
    moonRel: L3("Oy o'z joyini tashlab, uchib ketdi-ku! U faqat o'z joyidan sal nariga siljishi kerak edi, buni relative qiladi.",
      'Луна должна сдвинуться от своего места — это умеет relative.',
      'The Moon should move from its own place, and relative does that.'),
    star: L3("Yulduz burchakka chiqmadi. U oqimdan chiqib, qutining burchagiga o'tishi uchun absolute kerak: so'zning oxirini tekshiring.",
      'Звезда пока не в углу. Ей нужно выйти из потока и встать в угол: absolute. Проверь конец слова.',
      'The star isn’t in the corner yet. It needs to leave the flow and go to the corner: absolute. Check the end of the word.'),
    drill: L3("endi raketani tuzating: u qirq piksel tepaga ko'tarilsin", 'теперь почини ракету: пусть поднимется на сорок пикселей', 'now fix the rocket: let it rise forty pixels'),
    drillNo: L3("Raketa startdan hali jilmayapti. bottom yozilgan-u, lekin position bo'lmasa, siljish ishlamaydi: relative qo'shing.",
      'Ракета пока на старте. Сдвиг работает только с position: добавь relative.',
      'The rocket is still on the pad. An offset only works with position: add relative.')
  },
  t4: {
    eyebrow: L3("Mening sayohatim", 'Моё путешествие', 'My trip'),
    say: L3("Hisoblab ko'ring-chi: nechta sahifa qoldi? Bittasi, u ham sizniki: o'zingizning sayohatingiz kartochkasi. Kartochka allaqachon langar, belgini esa o'zingiz joylaysiz. Uni xohlagan burchakka qo'ying va rang bering. Oyna ostidagi ro'yxatda shartlar bittalab yonib boradi.",
      'Посчитай-ка: сколько страниц осталось? Одна, и она твоя: карточка твоего путешествия. Карточка уже якорь, а метку расставляешь ты. Поставь её в любой угол и выбери цвет. Под окном условия загораются по одному.',
      'Count for yourself: how many pages are left? One, and it’s yours: a card for your own trip. The card is already an anchor, and you place the badge yourself. Put it in any corner and pick a color. Under the window the conditions light up one by one.'),
    ask: L3("Belgini joylang: to'rtta shart", 'Размести метку: четыре условия', 'Place the badge: four conditions'),
    ok: L3("Ura! Sayohatingiz kartochkasi tayyor, SUPER belgisi o'zingiz tanlagan burchakda yarqirab turibdi!",
      'Ура! Карточка твоего путешествия готова, метка СУПЕР сияет в выбранном тобой углу!',
      'Hooray! Your trip card is ready, and the SUPER badge shines in the corner you picked!'),
    hints: [
      L3("Bitta qoida yetadi: belgi nomli class uchun. Oldin position, keyin ikkita siljish va rang.",
        'Хватит одного правила для класса belgi. Сначала position, потом два сдвига и цвет.',
        'One rule for the belgi class is enough. First position, then two offsets and a color.'),
      L3("Belgini oqimdan absolute chiqaradi. Balandlikni top yoki bottom, tomonni left yoki right beradi, rangni esa background-color qo'yadi.",
        'Метку выводит из потока absolute. Высоту задаёт top или bottom, сторону — left или right, а цвет — background-color.',
        'absolute takes the badge out of the flow. top or bottom sets the height, left or right sets the side, and background-color sets the color.'),
      L3("Namunada belgi pastki chap burchakda, rangi tomato. Sizniki boshqa burchakda va o'zingiz yoqtirgan rangda bo'lsin: qoidaning shakli o'sha, qiymatlari sizniki. Tayyor bo'lsa, «Tekshirish»ni bosing.",
        'В образце под кодом метка в левом нижнем углу, цвет tomato. У тебя пусть будет другой угол и любимый цвет: форма правила та же, значения твои. Когда готово, нажми «Проверить».',
        'In the example under the code the badge is in the bottom left corner, the color is tomato. Yours should be in another corner and in a color you like: the rule has the same shape, the values are yours. When it’s ready, tap Check.')
    ],
    needAbs: L3("Belgi haligacha matn qatoriga tiqilib turibdi. Uni oqimdan position absolute chiqarib oladi.",
      'Метка пока стоит в строке текста. Вынь её из потока: position absolute.',
      'The badge is still in the line of text. Take it out of the flow: position absolute.'),
    needV: L3("Belgi tepada tursinmi yoki pastda? Buni top yoki bottom bilan ayting.",
      'На какой высоте стоять метке? Напиши top или bottom.',
      'At what height should the badge stand? Write top or bottom.'),
    needH: L3("Endi tomonini tanlang: chapdami yoki o'ngda? Buning uchun left yoki right yozing.",
      'С какой стороны стоять метке? Напиши left или right.',
      'Which side should the badge be on? Write left or right.'),
    needBg: L3("Belgi hali rangsiz turibdi. background-color yozib, unga o'zingizga yoqqan rang bering.",
      'У метки нет фона. Напиши цвет для background-color.',
      'The badge has no background. Write a color for background-color.'),
    out: L3("Belgi kartochkadan chiqib, ochiq koinotga uchib ketibdi! Siljishlarni kichikroq qiling, masalan, o'n piksel.",
      'Метка вылетела за карточку. Возьми сдвиги поменьше, например десять пикселей.',
      'The badge flew out of the card. Use smaller offsets, for example ten pixels.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Mana, to'rttala sahifa tayyor! Boshida so'ragan savolimni esingizdami: nechta sahifada narsa sahifa aylanganda ham oynada jilmasligi kerak? Birga sanab chiqamiz.", 'Все четыре страницы готовы! Помнишь мой вопрос в начале: на скольких страницах что-то должно оставаться в окне при прокрутке? Давай вместе посчитаем.', 'All four pages are ready! Remember my question from the start: on how many pages should something stay in the window when you scroll? Let’s count together.') },
      { k: 'a', text: L3("Birinchisi yangiliklar: panelni absolute emas, fixed oynada ushlab turdi.", 'Первая — новости: панель в окне удержал не absolute, а fixed.', 'The first is the news: it was fixed, not absolute, that held the bar in the window.') },
      { k: 'b', text: L3("Ikkinchisi kundalik: tugma ham fixed bilan oynaning burchagiga yopishdi, burchakni bottom bilan right ko'rsatdi.", 'Вторая — дневник: кнопка тоже прилипла к окну с fixed, а угол показали bottom и right.', 'The second is the diary: the button also stuck to the window with fixed, and bottom and right showed the corner.') },
      { k: 'c', text: L3("Sayyoralarda hech narsa oynaga yopishmadi. U yerda siz buzilgan ikki joyni topdingiz: position yozilmagan siljishni va oxiri tushib qolgan absolute so'zini.", 'На планетах ничего не клеилось к окну. Там нашлись две поломки: сдвиг без position и absolute без последней буквы.', 'On the planets nothing stuck to the window. There two broken spots turned up: an offset without position and an absolute missing its last letter.') },
      { k: 'd', text: L3("O'z kartochkangizda ham fixed kerak bo'lmadi: belgini absolute burchakka olib bordi, rangni background-color berdi.", 'В твоей карточке fixed тоже не понадобился: метку увёл в угол absolute, а цвет дал background-color.', 'In your own card fixed wasn’t needed either: absolute took the badge to a corner and background-color gave it a color.') },
      { k: null, text: L3("Sanab chiqdik: ikkitasida. Men uchtasida deb o'ylagandim, demak, hisobda adashibman. Keyingi darsda sichqoncha ustiga kelganda jonlanadigan tugmalar yasaymiz: hover bilan transform.", 'Посчитали: на двух. Я думал, на трёх, значит, обсчитался. На следующем уроке сделаем кнопки, которые оживают под мышкой: hover и transform.', 'We counted: two. I thought three, so I miscounted. Next lesson we’ll make buttons that come alive under the mouse: hover and transform.') }
    ],
    roles: {
      a: L3("fixed — panel oynada", 'fixed — панель в окне', 'fixed — the bar in the window'),
      b: L3("bottom va right — burchak", 'bottom и right — угол', 'bottom and right — the corner'),
      c: L3("tuzatish: position, absolute", 'починка: position, absolute', 'fixing: position, absolute'),
      d: L3("o'z belgingiz", 'своя метка', 'your own badge')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
});
