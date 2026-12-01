// Практика 16 «Футбольный клуб Коди», ЧАСТЬ 1: проценты и media (tools/cssp/build-parts.mjs, 28.11.2026).
// Тема — часть 1 урока 16 (tools/qism/conf-css/16.mjs, урок 31): проценты вместо пикселей (баннер 100%), правило @media с
// условием max-width, смысл условия (подходит ли оно окну), flex-direction: column внутри media. Про display: none, порядок
// правил и поломки условия — часть 2. Хук прежний (CSS для телефона стёрся), тексты — на четыре страницы. Общая история
// части — «qoralama daftar» (черновик): готовые куски кода в заданиях (700px, пустое media, число для старого телефона) —
// оттуда, объявлено в s1.done.
// Задания: т1 заменить 700px → 100% (прежнее; страница — та же, что в хуке: баннер и карточки), т2 вписать
// flex-direction: column в пустое правило внутри media (прежнее), т3 НОВОЕ — починить условие: max-width: 300px не подходит
// окну 360px (число — на выбор, граница 360…799), т4 НОВОЕ — два правила с нуля: баннер 100% и media с column для карточек
// билетов (onSolved → вывод E1). Вывод E1 — страница билетов ученика (окно телефона) и умения; дальше — часть 2.
// Классы страницы: banner (баннер), qator (ряд карточек), karta (карточка), jadval (расписание).

Object.assign(P16, {
  trainT: L3("Mashg'ulotlar", 'Тренировки', 'Training'),
  trainNote: L3("Mashg'ulotlar soat 16:00 da boshlanadi", 'Тренировки начинаются в 16:00', 'Practice starts at 16:00'),
  mon: L3("Dushanba", 'Понедельник', 'Monday'),
  wed: L3("Chorshanba", 'Среда', 'Wednesday'),
  fri: L3("Juma", 'Пятница', 'Friday'),
  tix: L3("Chiptalar", 'Билеты', 'Tickets'),
  tixB: L3("Chiptalar sotuvda: birinchi o'yinga shoshiling!", 'Билеты в продаже: спеши на первый матч!', 'Tickets are on sale: hurry to the first match!'),
  tOdd: L3("Oddiy", 'Обычный', 'Regular'),
  tVip: L3("VIP", 'VIP', 'VIP'),
  tFam: L3("Oilaviy", 'Семейный', 'Family')
});
// Страницы новых заданий: тренировки (три карточки дней) и билеты (баннер и три вида билетов).
const p16Train = (pk) => '<p>' + pk(P16.trainNote) + '</p>' + p16Cards(pk, P16.mon, P16.wed, P16.fri);
const p16Tix = (pk) => '<div class="banner">' + pk(P16.tixB) + '</div>' + p16Cards(pk, P16.tOdd, P16.tVip, P16.tFam);
// Граница условия в пикселях: «(max-width: 600px)» и запись диапазоном «(width <= 600px)» (устойчиво к тому, как браузер
// пишет mediaText); меньше 800 — условие не подходит компьютеру.
const p16Cap = (media) => { const t = String(media || ''); let m = /max-width\s*:\s*(\d+(?:\.\d+)?)px/i.exec(t); if (m) return parseFloat(m[1]); m = /width\s*<=?\s*(\d+(?:\.\d+)?)px/i.exec(t); return m ? parseFloat(m[1]) : null; };
const p16Slim = (media) => { const c = p16Cap(media); return c !== null && c < 800; };
// Правило ставит карточки столбиком не только на телефоне (без media).
const p16ColAll = (D) => D.rules.some((r) => !r.media && r.sel && /qator|karta/.test(r.sel) && /column/.test(r.style.getPropertyValue('flex-direction')));
// Есть правило в media про карточки, подходящее окну телефона, но не компьютеру.
const p16NarrowCol = (D) => D.rules.some((r) => r.media && p16Live(D, r.media) && p16Slim(r.media) && r.sel && /qator/.test(r.sel) && /column/.test(r.style.getPropertyValue('flex-direction')));

// Четыре страницы части 1: главная и команда (прежние), тренировки и билеты (новые).
PR.tabs.splice(0, PR.tabs.length,
  { ico: 'ball', c: '#16A34A', name: P16.home, file: 'index.html' },
  { ico: 'star', c: '#F59E0B', name: P16.team, file: 'jamoa.html' },
  { ico: 'sun', c: '#FA4F28', name: P16.trainT, file: 'mashgulot.html' },
  { ico: 'cart', c: '#7C5CFA', name: P16.tix, file: 'chipta.html' }
);
// «Своя» страница части 1 — билеты: код из т4 попадает в вывод и в артефакт (готовых правил над полем здесь нет).
PR.ownPage = p16Tix;
PR.ownGiven = [];
PR.ownDefault = '.banner {\n  width: 100%;\n}\n@media (max-width: 600px) {\n  .qator {\n    flex-direction: column;\n  }\n}';

PR.tasks.splice(0, PR.tasks.length,
  // Т1 · заменить значение в готовом правиле: баннер вылез за окно телефона — во всю ширину (100%). Страница — как в хуке.
  (pk) => cpTask(1, {
    kind: 'change-value', single: true, vw: 360, code0: '.banner { width: 700px; }', answer: '.banner { width: 100%; }',
    page: p16Hook,
    goal: (D) => {
      if (p16Out(D, '.banner')) return C.t1.out;
      const r = p16Last(D, /banner/, 'width');
      const v = r ? r.style.getPropertyValue('width').trim() : '';
      if (v === '100%') return null;
      return /px$/.test(v) ? C.t1.px : C.t1.no;
    },
    sample: ['.menyu { width: 100%; }'],
    drill: { single: true, page: p16Plan, code0: '.jadval { width: 500px; }', answer: '.jadval { width: 100%; }',
      goal: (D) => { const r = p16Last(D, /jadval/, 'width'); return !p16Out(D, '.jadval') && r && r.style.getPropertyValue('width').trim() === '100%' ? null : C.t1.drillNo; } }
  }),
  // Т2 · вписать в готовое правило внутри @media: карточки на телефоне столбиком (flex-direction: column).
  (pk) => cpTask(2, {
    kind: 'write-declaration', vw: 360, code0: '@media (max-width: 600px) {\n  .qator {\n    \n  }\n}',
    answer: '@media (max-width: 600px) {\n  .qator {\n    flex-direction: column;\n  }\n}',
    page: p16Team,
    goal: (D) => {
      if (p16Stacked(D)) {
        if (D.rules.some((r) => r.sel && !r.media && /qator|karta/.test(r.sel))) return C.t2.everywhere;
        // Аудит 30.11.2026: столбик должен дать направление flex (flex-direction column), а не другой display у ряда.
        return /flex/.test(D.cs('.qator', 'display')) && D.cs('.qator', 'flex-direction') === 'column' ? null : C.t2.notDir;
      }
      return p16Why(D) || C.t2.no;
    },
    sample: ['@media (max-width: 600px) {', '  .menyu {', '    flex-direction: column;', '  }', '}'],
    drill: { code0: '@media (max-width: 600px) {\n  .karta {\n    \n  }\n}', answer: '@media (max-width: 600px) {\n  .karta {\n    background-color: orange;\n  }\n}',
      goal: (D) => {
        const r = p16Last(D, /karta/, 'background-color');
        return r && r.media && p16Live(D, r.media) && D.same(D.cs('.karta', 'background-color'), 'orange') ? null : C.t2.drillNo;
      } }
  }),
  // Т3 · НОВОЕ: починить условие. Число 300 писалось для старого телефона и окну 360px не подходит; ученик выбирает число
  // сам — не меньше ширины окна телефона (360) и меньше ширины компьютера (800). Ответ: любое 360…799, образец — 600.
  (pk) => cpTask(3, {
    kind: 'fix', vw: 360, code0: '@media (max-width: 300px) {\n  .qator { flex-direction: column; }\n}',
    answer: '@media (max-width: 600px) {\n  .qator { flex-direction: column; }\n}',
    page: p16Train,
    goal: (D) => {
      if (!D.rules.some((r) => r.media)) return /@media/i.test(D.code) ? (p16Why(D) || C.t3.sleep) : C.t3.needMedia;
      if (!p16Stacked(D)) return p16Why(D) || (D.rules.some((r) => r.media && p16Live(D, r.media) && /qator/.test(r.sel)) ? C.t3.no : C.t3.sleep);
      if (p16ColAll(D)) return C.t3.everywhere;
      return p16NarrowCol(D) ? null : C.t3.wide;
    },
    sample: ['@media (max-width: 500px) {', '  .menyu { flex-direction: column; }', '}'],
    drill: { page: p16Team, code0: '@media (max-width: 200px) {\n  .qator { flex-direction: column; }\n}', answer: '@media (max-width: 600px) {\n  .qator { flex-direction: column; }\n}',
      goal: (D) => (p16Stacked(D) ? (p16NarrowCol(D) ? null : C.t3.drillNo) : (p16Why(D) || C.t3.drillNo)) }
  }),
  // Т4 · НОВОЕ: два правила с нуля — баннер на всю ширину и media с column для карточек билетов; классы — из HTML-справки.
  (pk, store) => cpTask(4, {
    kind: 'write-rules', vw: 360, code0: '',
    answer: '.banner {\n  width: 100%;\n}\n@media (max-width: 600px) {\n  .qator {\n    flex-direction: column;\n  }\n}',
    page: p16Tix,
    htmlAid: () => ['<div class="banner">…</div>', '<div class="qator">…</div>'],
    goal: (D) => {
      const bw = p16Last(D, /banner/, 'width');
      const bv = bw ? bw.style.getPropertyValue('width').trim() : '';
      if (bv !== '100%') return p16Out(D, '.banner') ? C.t4.needBanner : C.t4.no;
      const mq = D.rules.filter((r) => r.media);
      if (!mq.length) return /@media/i.test(D.code) ? (p16Why(D) || C.t4.empty) : C.t4.needMedia;
      if (!mq.some((r) => p16Live(D, r.media))) return p16Why(D) || C.t4.sleep;
      if (!p16Stacked(D)) return C.t4.needCards;
      if (p16ColAll(D)) return C.t4.everywhere;
      return p16NarrowCol(D) ? null : C.t4.wide;
    },
    sample: ['.sarlavha { width: 100%; }', '@media (max-width: 500px) {', '  .menyu { flex-direction: column; }', '}'],
    drill: { code0: '', answer: '@media (max-width: 600px) {\n  .qator {\n    gap: 20px;\n  }\n}',
      goal: (D) => (D.cs('.qator', 'row-gap') === '20px' && D.rules.some((r) => r.media && p16Live(D, r.media) && /qator/.test(r.sel) && (r.style.getPropertyValue('gap') || r.style.getPropertyValue('row-gap'))) ? null : C.t4.drillNo) },
    onSolved: (st) => store.set('myCss', st.code.trim())
  })
);

Object.assign(UI, {
  finishP1: L3("Amaliyotni tugatish", 'Завершить практику', 'Finish the practice'),
  nextPart: L3("Keyingi dars: telefonda yashirish va qoidalar tartibi", 'Следующий урок: скрытие на телефоне и порядок правил', 'Next lesson: hiding on a phone and rule order')
});

// ── Тексты. Звучат: say, broke, done, ok, hints, no …; печатаются: eyebrow, ask, roles. ──
Object.assign(C, {
  s1: {
    eyebrow: L3("Kodining klubi", 'Клуб Коди', 'Kodi’s club'),
    say: L3("Salom! Klubimizning muxlislari saytni ko'pincha telefondan ochadi: chiptani yo'lda, avtobusda olishadi. Mana, men ham telefonimda ochdim. Qarang-chi, banner ekranga chetidan chetigacha sig'ib turibdi, o'yinchilar kartalari ustma-ust terilgan. Buni foiz bilan media qoidasi qilgan. Tepadagi to'rtta varaqda saytning to'rtta sahifasi bor. Yangi mavsum boshlandi, saytni ham yangilab qo'yay: qani, «Yangilash»ni bosing!",
      'Привет! Болельщики нашего клуба открывают сайт в основном с телефона: билеты берут по дороге, в автобусе. Вот и я открыл его на телефоне. Смотри: баннер ровно по экрану, а карточки игроков стоят друг под другом. Это сделали проценты и правило media. Четыре вкладки сверху — четыре страницы сайта. Начался новый сезон, обновлю и сайт: нажми «Обновить»!',
      'Hi! Fans of our club mostly open the site on a phone: they get tickets on the way, on the bus. So I opened it on my phone too. Look: the banner fits the screen exactly, and the player cards are stacked. Percent and a media rule did that. The four tabs at the top are four pages of the site. A new season has started, so I’ll update the site too: tap “Refresh”!'),
    broke: L3("Obbo, telefon uchun yozilgan kod yo'qolibdi! Banner ekrandan chiqib ketibdi, kartalar yana yonma-yon tizilibdi, tepadagi varaqlar so'nibdi.",
      'Ой! Код для телефона стёрся. Баннер вылез за экран, карточки снова встали рядом, а вкладки погасли.',
      'Oh no! The phone code got erased. The banner sticks out of the screen, the cards are side by side again, and the tabs went dark.'),
    done: L3("Hechqisi yo'q, HTML joyida. Qoralama daftarimdagi qoidalar ham omon qolibdi: bannerning kompyuter uchun yozilgan eni, ichi bo'sh media qoidasi, eski telefonim uchun yozgan shartim. Ularni hozirgi telefonga moslab, to'rtta sahifani tuzatamiz. Kodni siz yozasiz. Oynaga qarang-chi: u xuddi telefondek tor, eni uch yuz oltmish piksel.",
      'Ничего страшного, HTML на месте. Правила из моего черновика тоже уцелели: ширина баннера, написанная для компьютера, пустое правило media и условие для моего старого телефона. Подстроим их под нынешний телефон на четырёх страницах, а код будешь писать ты. Посмотри на окно: оно узкое, как телефон, триста шестьдесят пикселей.',
      'No worries, the HTML is fine. The rules from my draft notebook survived too: the banner width written for a computer, an empty media rule and the condition for my old phone. We’ll fit them to this phone on four pages, and you’ll write the code. Look at the window: it’s narrow like a phone, three hundred sixty pixels.'),
    ask: L3("«Yangilash» tugmasini bosing", 'Нажми «Обновить»', 'Tap “Refresh”'),
    askDone: L3("To'rtta sahifani telefonga moslaymiz", 'Подстроим четыре страницы под телефон', 'Let’s fit four pages to a phone')
  },
  t1: {
    eyebrow: L3("Bosh sahifa", 'Главная', 'Home'),
    say: L3("Bosh sahifadan boshlaymiz. Qoralamada bannerning eni kompyuter uchun yozilgan: yetti yuz piksel. Telefon ancha tor, shuning uchun banner sig'may, ekrandan chiqib ketibdi. Qaysi oynada ochilmasin, banner chetidan chetigacha cho'zilsin: qoidadagi qiymatni almashtiring.",
      'Начнём с главной. В черновике ширина баннера написана для компьютера: семьсот пикселей. Телефон гораздо уже, поэтому баннер не помещается и вылез за экран. В любом окне баннер должен идти от края до края: замени значение в правиле.',
      'Let’s start with the home page. In the draft the banner’s width is written for a computer: seven hundred pixels. A phone is much narrower, so the banner doesn’t fit and sticks out of the screen. In any window the banner should go from edge to edge: change the value in the rule.'),
    ask: L3("Banner butun en bo'ylab tursin", 'Сделай баннер во всю ширину окна', 'Make the banner as wide as the window'),
    ok: L3("Gol! Banner telefon ekraniga bus-butun sig'di. Kompyuterda ham u oynaning butun eniga cho'ziladi.",
      'Гол! Баннер ровно поместился в экран телефона. И на компьютере он будет во всю ширину окна.',
      'Goal! The banner fits the phone screen exactly. On a computer it will be as wide as the window too.'),
    hints: [
      L3("Piksel telefonda ham, kompyuterda ham o'zgarmaydi. Oynaning eniga qarab o'zgaradigan o'lchov birligi qaysi edi, esingizdami?",
        'Пиксели и на телефоне, и на компьютере остаются прежними. Какая единица меняется вместе с шириной окна, помнишь?',
        'Pixels stay the same on a phone and on a computer. Which unit changes with the window’s width, do you remember?'),
      L3("Foiz oynaning enidan olinadi: oyna kengaysa, foizdagi narsa ham kengayadi. Ellik foiz oynaning yarmi, butun eni necha foiz bo'ladi?",
        'Проценты считаются от ширины окна: окно стало шире, и всё, что в процентах, стало шире. Пятьдесят процентов — половина окна, а вся ширина — сколько процентов?',
        'Percent is counted from the window’s width: the window gets wider, and everything in percent gets wider. Fifty percent is half the window, and the full width is how many percent?'),
      L3("Butun en yuz foiz bo'ladi, kod tagidagi menyu ham shunday cho'zilgan. Ramkadagi yetti yuz pikselni yuz foizga almashtiring-da, «Tekshirish»ni bosing.",
        'Вся ширина — сто процентов, меню под кодом растянуто именно так. Замени в рамке семьсот пикселей на сто процентов и нажми «Проверить».',
        'The full width is a hundred percent, and the menu under the code is stretched exactly like that. Change the seven hundred pixels in the box to a hundred percent and tap Check.')
    ],
    out: L3("Banner telefonga sig'adimi? Yo'q, u hamon ekrandan chiqib turibdi. Oynaga moslashadigan o'lchov kerak: foiz.",
      'Помещается ли баннер в телефон? Нет, он всё ещё вылез за экран. Нужна единица, которая подстраивается под окно: проценты.',
      'Does the banner fit the phone? No, it still sticks out of the screen. You need a unit that adapts to the window: percent.'),
    px: L3("Telefonga sig'di-yu, kompyuterda tor qoladi: piksel o'zgarmaydi-ku. Butun en uchun yuz foiz yozing.",
      'На телефоне помещается, а на компьютере останется узким: пиксели не меняются. Для всей ширины напиши сто процентов.',
      'It fits on a phone, but on a computer it will stay narrow: pixels don’t change. For the full width, write a hundred percent.'),
    no: L3("Banner sig'di, lekin butun eniga cho'zilmadi. Butun en yuz foiz bo'ladi.",
      'Баннер поместился, но не во всю ширину. Вся ширина — сто процентов.',
      'The banner fits, but not the full width. The full width is a hundred percent.'),
    drill: L3("endi jadval ham telefonga sig'sin", 'теперь пусть и расписание влезет в телефон', 'now make the schedule fit the phone too'),
    drillNo: L3("Jadval butun eniga cho'zilsin: unga ham yuz foiz kerak.",
      'Пусть расписание растянется на всю ширину: ему тоже нужны сто процентов.',
      'Let the schedule stretch to the full width: it needs a hundred percent too.')
  },
  t2: {
    eyebrow: L3("Jamoa", 'Команда', 'Team'),
    say: L3("Banner telefonga sig'di, lekin jamoa sahifasida boshqa tashvish bor: o'yinchilar kartalari bir qatorga tiqilib qolibdi. Qoralamada media qoidasi tayyor, ichida kartalar qatori uchun qoida ham bor, faqat u bo'm-bo'sh. Telefonda kartalar ustma-ust tursin: jingalak qavslar ichiga xususiyat bilan qiymatni yozing.",
      'Баннер поместился, но на странице команды другая беда: карточки игроков сжались в один ряд. В черновике готово правило media, внутри есть правило для ряда карточек, но оно пустое. Пусть на телефоне карточки стоят друг под другом: впиши в скобки свойство и значение.',
      'The banner fits, but the team page has another problem: the player cards are squeezed into one row. In the draft the media rule is ready, and inside it there’s a rule for the row of cards, but it’s empty. Make the cards stack on a phone: write a property and a value inside the braces.'),
    ask: L3("Telefonda kartalar ustma-ust tursin", 'На телефоне поставь карточки друг под другом', 'Stack the cards on a phone'),
    ok: L3("Ustma-ust tushdi! Telefonda kartalar saf tortdi, kompyuterda avvalgidek bir qatorda qoladi.",
      'Встали друг под другом! На телефоне карточки выстроились в столбик, а на компьютере остаются в ряд.',
      'Stacked up! On a phone the cards lined up in a column, and on a computer they stay in a row.'),
    hints: [
      L3("Kartalar nega qatorda turibdi? Chunki qatorga display flex yozilgan. Flexboxda yo'nalishni qaysi xususiyat o'zgartirishini eslaysizmi?",
        'Почему карточки в ряд? Потому что у ряда display flex. Помнишь, какое свойство во Flexbox меняет направление?',
        'Why are the cards in a row? Because the row has display flex. Do you remember which Flexbox property changes the direction?'),
      L3("Yo'nalishni flex-direction xususiyati o'zgartiradi. Unga ikkita tanish qiymatdan biri beriladi: row yoki column. Kartalarni ustma-ust qilish uchun qaysi biri kerak?",
        'Направление меняет свойство flex-direction. У него два знакомых значения: row и column. Какое из них поставит карточки друг под другом?',
        'The direction is changed by the flex-direction property. It has two familiar values: row and column. Which one stacks the cards?'),
      L3("Pastdagi menyu qoidasida bitta kod qatori bor, kartalar qoidasida hech narsa yo'q. Kartalarga ham shunday kod qatori yozing: xususiyati flex-direction, qiymati column. Keyin «Tekshirish»ni bosing.",
        'У меню под кодом в правиле есть одна строка кода, а в правиле карточек пусто. Напиши такую же строку для карточек: свойство flex-direction, значение column. Потом нажми «Проверить».',
        'The menu rule under the code has one line of code, and the cards’ rule is empty. Write such a line for the cards: the property is flex-direction, the value is column. Then tap Check.')
    ],
    no: L3("Kartalar yonma-yon qolgan. Ularni ustma-ust qiladigan narsa flex-direction xususiyatining column qiymati.",
      'Карточки всё ещё рядом. Друг под другом их ставит flex-direction со значением column.',
      'The cards are still side by side. flex-direction with the value column stacks them.'),
    notDir: L3("Kartalar ustma-ust tushdi-yu, lekin boshqa yo'l bilan. Bu yerda ustunni flex yo'nalishi beradi: qatorga flex-direction xususiyatini column qiymati bilan yozing, display esa flex bo'lib qolsin.",
      'Карточки встали друг под другом, но другим способом. Здесь столбик даёт направление flex: дай ряду flex-direction со значением column, а display пусть остаётся flex.',
      'The cards stacked, but in another way. Here the column comes from the flex direction: give the row flex-direction with the value column, and keep display flex.'),
    everywhere: L3("Kartalar kompyuterda ham ustma-ust bo'lib qoldi. Qoidani media ichida qoldiring, shunda u faqat telefonda ishlaydi.",
      'Карточки встали столбиком и на компьютере. Оставь правило внутри media, тогда оно сработает только на телефоне.',
      'The cards stacked on a computer too. Keep the rule inside media, and it will work only on a phone.'),
    drill: L3("endi telefonda kartalar to'q sariq bo'lsin", 'теперь на телефоне сделай карточки оранжевыми', 'now make the cards orange on a phone'),
    drillNo: L3("Kartalarning rangini background-color beradi. Uni media ichidagi qoidaga orange qiymati bilan yozing.",
      'Цвет карточек задаёт background-color. Впиши его в правило внутри media со значением orange.',
      'The cards’ color is set by background-color. Write it in the rule inside media with the value orange.')
  },
  t3: {
    eyebrow: L3("Mashg'ulotlar", 'Тренировки', 'Training'),
    say: L3("Mashg'ulotlar sahifasida kartalar ustma-ust bo'lmayapti, garchi qoralamada ular uchun media qoidasi yozilgan bo'lsa ham. Uni eski telefonim uchun yozgandim: o'sha telefon juda tor edi, eni uch yuz piksel. Hozirgi telefon kengroq, shuning uchun qoida uxlab yotibdi. Shartdagi sonni shunday o'zgartiringki, qoida telefonda ishlasin, kompyuterda esa uxlab qolsin.",
      'На странице тренировок карточки не стоят друг под другом, хотя в черновике для них есть правило media. Я писал его для старого телефона: тот был очень узкий, триста пикселей. Нынешний телефон шире, поэтому правило спит. Поменяй число в условии так, чтобы правило работало на телефоне, а на компьютере спало.',
      'On the training page the cards aren’t stacked, even though the draft has a media rule for them. I wrote it for my old phone: it was very narrow, three hundred pixels. This phone is wider, so the rule is asleep. Change the number in the condition so that the rule works on a phone and sleeps on a computer.'),
    ask: L3("Qoida telefonda ishlasin: shartni tuzating", 'Пусть правило работает на телефоне: поправь условие', 'Make the rule work on a phone: fix the condition'),
    ok: L3("Qoyil! Shartdagi son endi telefonga to'g'ri keladi: kartalar ustma-ust, kompyuter o'z holicha qoladi.",
      'Браво! Число в условии теперь подходит телефону: карточки друг под другом, а компьютер остался как был.',
      'Respect! The number in the condition fits a phone now: the cards are stacked, and the computer stays as it was.'),
    hints: [
      L3("Qoida nega ishlamayapti? Oynaning enini shartdagi son bilan solishtiring-chi: oyna necha piksel, shart qanchagacha ruxsat beryapti?",
        'Почему правило не работает? Сравни ширину окна с числом в условии: сколько пикселей в окне, а до какого числа условие разрешает?',
        'Why isn’t the rule working? Compare the window’s width with the number in the condition: how many pixels is the window, and up to what number does the condition allow?'),
      L3("max-width qoidani oyna shu sondan keng bo'lmaganda yoqadi. Oyna uch yuz oltmish piksel, demak, son undan kichik bo'lmasin. Kompyuterning oynasi sakkiz yuz piksel, qoida u yerda uxlashi uchun son sakkiz yuzdan kichik bo'lsin.",
        'max-width включает правило, когда окно не шире этого числа. Окно у нас триста шестьдесят пикселей, значит, число не должно быть меньше. Окно компьютера — восемьсот пикселей: чтобы правило там спало, число должно быть меньше восьмисот.',
        'max-width turns the rule on when the window is no wider than this number. Our window is three hundred sixty pixels, so the number mustn’t be smaller. A computer’s window is eight hundred pixels: for the rule to sleep there, the number has to be below eight hundred.'),
      L3("Masalan, olti yuz piksel: u uch yuz oltmishdan katta, sakkiz yuzdan kichik, demak, qoida telefonda ishlaydi, kompyuterda uxlaydi. Shartdagi uch yuzni shunga almashtiring-da, «Tekshirish»ni bosing.",
        'Например, шестьсот пикселей: это больше трёхсот шестидесяти и меньше восьмисот, значит, правило работает на телефоне и спит на компьютере. Замени в условии триста на шестьсот и нажми «Проверить».',
        'For example, six hundred pixels: that’s more than three hundred sixty and less than eight hundred, so the rule works on a phone and sleeps on a computer. Change the three hundred in the condition to six hundred and tap Check.')
    ],
    sleep: L3("Qoida uxlab yotibdi: oyna uch yuz oltmish piksel, shartdagi son bu oynaga yetmayapti.",
      'Правило спит: окно триста шестьдесят пикселей, а число в условии до него не дотягивает.',
      'The rule is asleep: the window is three hundred sixty pixels, and the number in the condition doesn’t reach it.'),
    needMedia: L3("Media qoidasi yo'qolibdi. Qoralamadagi kod joyida turishi kerak, faqat shartdagi sonni o'zgartirasiz.",
      'Правило media пропало. Код из черновика должен остаться на месте, поменять нужно только число в условии.',
      'The media rule is gone. The draft code should stay in place, and you only change the number in the condition.'),
    no: L3("Shart telefonga to'g'ri keldi, lekin kartalar yonma-yon turibdi. Qoida ichida flex-direction bilan column bo'lishi kerak.",
      'Условие телефону подошло, но карточки всё ещё рядом. Внутри правила должны стоять flex-direction и column.',
      'The condition fits the phone, but the cards are still side by side. The rule should have flex-direction and column inside.'),
    everywhere: L3("Kartalar kompyuterda ham ustma-ust bo'lib qoldi. Shart media ichida qolsin, shunda kompyuterda kartalar qatorda turadi.",
      'Карточки встали столбиком и на компьютере. Пусть условие останется внутри media, тогда на компьютере карточки будут в ряд.',
      'The cards stacked on a computer too. Keep the condition inside media, and on a computer the cards will stay in a row.'),
    wide: L3("Bu son kompyuterga ham to'g'ri kelib qolibdi: u yerda oyna sakkiz yuz piksel. Kompyuterda kartalar qatorda qolsin, shuning uchun sonni sakkiz yuzdan kichikroq oling.",
      'Это число подходит и компьютеру: там окно восемьсот пикселей. Пусть на компьютере карточки остаются в ряд, поэтому возьми число меньше восьмисот.',
      'This number fits a computer too: its window is eight hundred pixels. Let the cards stay in a row on a computer, so pick a number below eight hundred.'),
    drill: L3("yana bir sahifa: u yerda ham qoida uxlab yotibdi", 'ещё одна страница: и там правило спит', 'one more page: the rule is asleep there too'),
    drillNo: L3("Qoida telefonda ishlashi uchun son uch yuz oltmishdan kichik bo'lmasin, kompyuterda uxlashi uchun sakkiz yuzdan kichik bo'lsin.",
      'Чтобы правило работало на телефоне, число не должно быть меньше трёхсот шестидесяти, а чтобы спало на компьютере — должно быть меньше восьмисот.',
      'For the rule to work on a phone, the number mustn’t be below three hundred sixty, and for it to sleep on a computer, it has to be below eight hundred.')
  },
  t4: {
    eyebrow: L3("Chiptalar", 'Билеты', 'Tickets'),
    say: L3("Muxlislar chiptani yo'lda oladi, deb boshida aytgandim-ku. Oxirgi sahifa aynan shu: chiptalar. Telefonda banner ekrandan chiqib ketgan, chipta turlari yonma-yon siqilgan. Bu safar qoralama yo'q: ikkita qoidani boshidan o'zingiz yozasiz, biri banner uchun, ikkinchisi telefondagi kartalar uchun. Class nomlari pastdagi HTML kodida turibdi.",
      'Я же говорил в начале: болельщики берут билеты по дороге. Последняя страница как раз про это: билеты. На телефоне баннер вылез за экран, а виды билетов сжаты рядом. На этот раз черновика нет: два правила ты пишешь с нуля, одно для баннера, другое для карточек на телефоне. Имена классов видны в HTML внизу.',
      'I told you at the start: fans get tickets on the way. The last page is exactly about that: tickets. On a phone the banner sticks out of the screen and the ticket types are squeezed side by side. This time there’s no draft: you write two rules from scratch, one for the banner and one for the cards on a phone. The class names are in the HTML below.'),
    ask: L3("Chipta sahifasini telefonga moslang", 'Подстрой страницу билетов под телефон', 'Fit the tickets page to a phone'),
    ok: L3("Ana, sayt telefonga mos bo'ldi! Banner ekranga sig'di, chipta turlari ustma-ust, muxlislar chiptani bemalol olishadi.",
      'Вот и сайт под телефон! Баннер поместился, виды билетов друг под другом, болельщики спокойно возьмут билет.',
      'There’s the phone-ready site! The banner fits, the ticket types are stacked, and fans can get their tickets with no trouble.'),
    hints: [
      L3("Bu sahifada ikkita muammo bor: banner ekrandan chiqib ketgan, kartalar yonma-yon siqilgan. Har biriga o'z qoidasi kerak: oldin banner uchun yozing, keyin kartalar uchun.",
        'На странице две беды: баннер вылез за экран, а карточки сжаты рядом. Для каждой нужно своё правило: сначала напиши для баннера, потом для карточек.',
        'The page has two problems: the banner sticks out of the screen, and the cards are squeezed side by side. Each needs its own rule: write the banner’s first, then the cards’.'),
      L3("Bannerning eni foizda bo'lsin. Kartalar uchun media qoidasi kerak: u faqat telefonda ishlaydi, ichida kartalar qatorining yo'nalishi yoziladi.",
        'Ширина баннера — в процентах. А для карточек нужно правило media: оно работает только на телефоне, а внутри записано направление ряда карточек.',
        'The banner’s width goes in percent. And the cards need a media rule: it works only on a phone, and inside it the direction of the row of cards is written.'),
      L3("Ikki qadam bor. Birinchisi: bannerga width va yuz foiz yozing. Ikkinchisi: sharti max-width va olti yuz piksel bo'lgan media qoidasini oching, ichida kartalar qatoriga flex-direction va column bering. Tayyor bo'lsa, «Tekshirish»ni bosing.",
        'Шагов два. Первый: баннеру впиши width и сто процентов. Второй: открой правило media с условием max-width и шестьсот пикселей, а внутри дай ряду карточек flex-direction и column. Готово — нажми «Проверить».',
        'There are two steps. First: give the banner width and a hundred percent. Second: open a media rule whose condition is max-width and six hundred pixels, and inside give the row of cards flex-direction and column. When it’s done, tap Check.')
    ],
    needBanner: L3("Oldin banner: u ekrandan chiqib turibdi. Uning eni foizda yozilishi kerak, butun enga yuz foiz.",
      'Сначала баннер: он вылез за экран. Его ширина должна быть в процентах: на всю ширину — сто процентов.',
      'Banner first: it sticks out of the screen. Its width should be in percent: a hundred percent for the full width.'),
    no: L3("Banner telefonga sig'di, ammo butun enga yetmadi. Uning eni yuz foiz bo'lishi kerak.",
      'Баннер уместился в телефон, но до всей ширины не дотянул. Его ширина должна быть сто процентов.',
      'The banner fits the phone but doesn’t reach the full width. Its width should be a hundred percent.'),
    needMedia: L3("Kartalar uchun media qoidasi hali yo'q. Telefon uchun qoida max-width sharti bilan media ichida yoziladi.",
      'Правила media для карточек пока нет. Правило для телефона пишут внутри media с условием max-width.',
      'There’s no media rule for the cards yet. A rule for a phone is written inside media with a max-width condition.'),
    empty: L3("Media qoidasining ichi bo'm-bo'sh. Kartalar qatori uchun qoidani o'sha yerga yozing.",
      'Внутри правила media пусто. Напиши там правило для ряда карточек.',
      'The media rule is empty inside. Write the rule for the row of cards there.'),
    sleep: L3("Media qoidasi bor, lekin telefonda uxlab yotibdi: shartdagi son oynaning enidan kichik.",
      'Правило media есть, но на телефоне спит: число в условии меньше ширины окна.',
      'The media rule is there, but it sleeps on a phone: the number in the condition is smaller than the window’s width.'),
    needCards: L3("Telefonda kartalar yonma-yon turibdi. Media ichida kartalar qatoriga flex-direction bilan column yozing.",
      'На телефоне карточки стоят рядом. Внутри media напиши ряду карточек flex-direction и column.',
      'On a phone the cards stand side by side. Inside media write flex-direction and column for the row of cards.'),
    everywhere: L3("Kartalar kompyuterda ham ustma-ust turib qoldi. Qoidani media ichiga oling, shunda u faqat telefonda ishlaydi.",
      'Карточки встали столбиком и на компьютере. Перенеси правило внутрь media, тогда оно сработает только на телефоне.',
      'The cards stacked on a computer too. Move the rule inside media, and it will work only on a phone.'),
    wide: L3("Bu shart kompyuterga ham to'g'ri keladi, u yerda oyna sakkiz yuz piksel. Chegarani kichikroq oling, masalan, olti yuz piksel.",
      'Это условие подходит и компьютеру: там окно восемьсот пикселей. Возьми границу поменьше, например шестьсот пикселей.',
      'This condition fits a computer too: its window is eight hundred pixels. Pick a smaller limit, for example six hundred pixels.'),
    drill: L3("endi telefonda kartalar o'rtasiga yigirma piksel joy qo'ying", 'теперь на телефоне поставь между карточками двадцать пикселей', 'now put twenty pixels between the cards on a phone'),
    drillNo: L3("Kartalar o'rtasidagi joyni gap qo'yadi. Uni media ichidagi qoidaga yozing, qiymati yigirma piksel bo'lsin.",
      'Промежутки между карточками ставит gap. Впиши его в правило внутри media, значение — двадцать пикселей.',
      'gap sets the space between the cards. Write it in the rule inside media, with the value twenty pixels.')
  },
  e1: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Mana, klubning to'rtta sahifasi ham telefonga moslashdi! Muxlislar endi chiptani yo'lda bemalol oladi, buni sizning qoidalaringiz qildi.", 'Все четыре страницы клуба подстроены под телефон! Теперь болельщики спокойно берут билеты по дороге, и это сделали твои правила.', 'All four club pages are fitted to a phone! Now fans can get tickets on the way with no trouble, and your rules did it.') },
      { k: 'a', text: L3("Banner ekranga sig'sin desangiz, enini foizda yozasiz: foiz oynaga qarab o'zgaradi, piksel hech qachon o'zgarmaydi.", 'Чтобы баннер поместился в экран, ширину пишут в процентах: проценты меняются вместе с окном, а пиксели нет.', 'To make the banner fit the screen, you write the width in percent: percent changes with the window, and pixels never do.') },
      { k: 'b', text: L3("Kartalarni faqat telefonda ustma-ust qilish uchun media qoidasi yozdingiz, ichiga flex-direction bilan column qo'ydingiz.", 'Чтобы карточки стояли друг под другом только на телефоне, нужно правило media, а внутри него flex-direction и column. Это правило написано твоими руками.', 'To stack the cards only on a phone, you wrote a media rule and put flex-direction and column inside it.') },
      { k: 'c', text: L3("Qoida qachon uyg'onishini shart aytadi: max-width oyna shu sondan keng bo'lmaganda ishlaydi. Eski telefonning uch yuz pikselini hozirgisiga mos songa almashtirdingiz.", 'Когда правилу просыпаться, говорит условие: max-width работает, пока окно не шире этого числа. Триста пикселей старого телефона заменены числом, которое подходит нынешнему.', 'The condition says when a rule wakes up: max-width works while the window is no wider than this number. You replaced the old phone’s three hundred pixels with a number that fits the current one.') },
      { k: 'd', text: L3("Chiptalar sahifasida ikkalasini birga yozdingiz: bannerning eni va telefondagi kartalar. Kompyuterda kartalar o'z qatorida qolaveradi.", 'На странице билетов оба правила собраны вместе: ширина баннера и карточки на телефоне. А на компьютере карточки остаются в ряд.', 'On the tickets page you wrote both together: the banner’s width and the cards on a phone. And on a computer the cards stay in a row.') },
      { k: null, text: L3("Barakalla! Telefonda hali ortiqcha narsa ko'p: masalan, reklama joyni olib turibdi. Keyingi darsda uni yashiramiz va qoidalar tartibi nimaga kerakligini ko'ramiz.", 'Отлично! Но на телефоне ещё много лишнего: например, реклама занимает место. На следующем уроке мы её спрячем и посмотрим, зачем нужен порядок правил.', 'Well done! But there’s still a lot of clutter on a phone: for example, the ad takes up room. In the next lesson we’ll hide it and see why the order of rules matters.') }
    ],
    roles: {
      a: L3("foiz — butun en", 'проценты — вся ширина', 'percent — full width'),
      b: L3("media — telefonda ustma-ust", 'media — столбиком на телефоне', 'media — stacked on a phone'),
      c: L3("shart: max-width", 'условие: max-width', 'condition: max-width'),
      d: L3("ikkalasi bitta sahifada", 'оба вместе на одной странице', 'both on one page')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
});
delete C.t5;
delete C.fin;

// ─────────────────────────────────────────────────────────────────────────────
// E1 · ВЫВОД ЧАСТИ 1: четыре вкладки горят, на странице — билеты ученика в окне телефона и его два правила; плашки
// загораются за речью.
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
            <CpBrowser tabs={tabs} cur={3}><CpPage html={PR.ownPage(pick)} css={(PR.ownGiven || []).join('\n') + '\n' + own} base={PR.base} vw={PR.ownVw} /></CpBrowser>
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
