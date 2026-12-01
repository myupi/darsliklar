// Практика 12 «Метки и ракеты» (космический сайт Коди), ЧАСТЬ 1: relative и absolute (tools/cssp/build-parts.mjs, 28.11.2026).
// Тема — часть 1 урока 12 «Позиционирование»: relative (сдвиг от своего места, место остаётся; top толкает вниз, bottom — вверх,
// left — вправо), absolute (вне потока, в угол ближайшего родителя-якоря; без якоря — в угол страницы) и чтение углов по
// top, right, bottom, left. fixed и поломки с опечатками — часть 2, поэтому в хуке и заданиях части 1 их нет.
// Одна история на всю часть (в s1.done): правила из отдельного файла уцелели — это «xira» строки над полем (given);
// то, что должно быть в самом поле кода, пропало, недописано или сбито — это и чинит ученик.
// Задания: т1 карточка static → relative (метка из угла страницы — в угол карточки, прежнее), т2 ракета: bottom поднимает
// на 40px (прежнее; проверка — по сдвигу вверх, а не по раскладке: на телефоне окно браузера бывает спрятано),
// т3 НОВОЕ — «починить»: метка закрыла заголовок, поменять оба сдвига (top, left → bottom, right), т4 НОВОЕ — два правила
// с нуля: якорь у орбиты (relative) и угол у спутника (absolute, top, left). Вывод E1 — страница спутника и два правила ученика.

Object.assign(P12, {
  shop: L3("Do'kon", 'Магазин', 'Shop'),
  watch: L3("Kosmik soat", 'Космические часы', 'Space watch'),
  watchP: L3("Koinotda ham to'xtamaydi!", 'Не остановятся даже в космосе!', 'It won’t stop even in space!'),
  sale: L3("AKSIYA", 'АКЦИЯ', 'SALE'),
  satTab: L3("Yo'ldosh", 'Спутник', 'Satellite')
});

// Страница спутника: орбита (коробка), в ней планета и сам спутник — пока обычный кусочек текста в строке под Землёй.
const p12Orbit = (pk) => '<h1>' + pk(P12.satTab) + '</h1><div class="orbita"><div class="sayyora"><img src="yer.svg" alt=""></div><span class="yoldosh"><img src="yoldosh.svg" alt=""></span></div>';
const P12_ORBIT = ['.orbita { background-color: midnightblue; }'];
PR.base += '.orbita{padding:34px 12px;border-radius:10px;text-align:center}.sayyora{font-size:44px;line-height:1.1}.yoldosh{font-size:26px;line-height:1}';
// На сколько пикселей элемент поднялся вверх от своего места (минус — опустился). Считаем по вычисленному top, а если у спрятанной
// рамки раскладки нет (телефон, «Kod / Natija»), то по записанным top и bottom — ответ один и тот же.
const p12Up = (D, sel) => {
  const c = D.cs(sel, 'top');
  if (/px$/.test(c)) return -parseFloat(c);
  const t = parseFloat(D.val(sel, 'top')), b = parseFloat(D.val(sel, 'bottom'));
  if (!isNaN(t)) return -t;
  return isNaN(b) ? 0 : b;
};
// То же вбок: на сколько пикселей элемент сдвинулся вправо.
const p12Right = (D, sel) => {
  const c = D.cs(sel, 'left');
  if (/px$/.test(c)) return parseFloat(c);
  const l = parseFloat(D.val(sel, 'left')), r = parseFloat(D.val(sel, 'right'));
  if (!isNaN(l)) return l;
  return isNaN(r) ? 0 : -r;
};

// Четыре страницы части 1: путешествия, ракета (прежние), магазин и спутник (новые).
PR.tabs.splice(0, PR.tabs.length,
  { ico: 'pin', c: '#FA4F28', name: P12.trips, file: 'sayohat.html' },
  { ico: 'rocket', c: '#7C5CFA', name: P12.rocket, file: 'raketa.html' },
  { ico: 'cart', c: '#F59E0B', name: P12.shop, file: 'dokon.html' },
  { ico: 'star', c: '#0FA38E', name: P12.satTab, file: 'yoldosh.html' }
);
// Хук (страница путешествий, карточка с меткой в углу) — прежний, из целой практики. «Своя» страница части 1 — спутник:
// код из т4 попадает в вывод и в артефакт.
PR.ownPage = p12Orbit;
PR.ownGiven = P12_ORBIT;
PR.ownDefault = '.orbita {\n  position: relative;\n}\n.yoldosh {\n  position: absolute;\n  top: 0px;\n  left: 0px;\n}';

PR.tasks.splice(0, PR.tasks.length,
  // Т1 · заменить значение: карточка становится якорем (static → relative), метка из угла страницы — в угол карточки. Рамка на значении.
  (pk) => cpTask(1, {
    kind: 'change-value', single: true, code0: '.karta { position: static; }', answer: '.karta { position: relative; }',
    page: p12Trips, given: ['.karta { background-color: lavender; }', '.belgi { background-color: gold; }', '.belgi { position: absolute; top: 0px; right: 0px; }'],
    goal: (D) => {
      const p = D.cs('.karta', 'position');
      if (p === 'relative') return null;
      return p === 'absolute' || p === 'fixed' ? C.t1.abs : C.t1.no;
    },
    sample: ['.rasm { position: relative; }'],
    drill: { single: true, code0: '.kosmos { position: static; }', answer: '.kosmos { position: relative; }',
      page: p12Space, given: ['.kosmos { background-color: midnightblue; }', '.yulduz { position: absolute; top: 0px; right: 0px; }'],
      goal: (D) => (D.cs('.kosmos', 'position') === 'relative' ? null : C.t1.drillNo) }
  }),
  // Т2 · вписать свойство и значение в пустую строку правила: ракета поднимается на 40px (bottom толкает вверх). Рамка в пустой строке.
  (pk) => cpTask(2, {
    kind: 'write-declaration', code0: '.raketa {\n  position: relative;\n  \n}', answer: '.raketa {\n  position: relative;\n  bottom: 40px;\n}',
    page: p12Rocket, given: P12_ROCKET,
    goal: (D) => {
      if (D.cs('.raketa', 'position') !== 'relative') return C.t2.pos;
      const up = p12Up(D, '.raketa');
      if (Math.abs(up - 40) < 1) return null;
      if (up < 0) return C.t2.down;
      return up > 0 ? C.t2.amount : C.t2.no;
    },
    sample: ['.oy {', '  position: relative;', '  left: 30px;', '}'],
    drill: { code0: '.raketa {\n  position: relative;\n  \n}', answer: '.raketa {\n  position: relative;\n  left: 50px;\n}',
      goal: (D) => (D.cs('.raketa', 'position') === 'relative' && Math.abs(p12Right(D, '.raketa') - 50) < 1 ? null : C.t2.drillNo) }
  }),
  // Т3 · НОВОЕ, «починить»: метка закрыла заголовок. Два слова в двух строках: top → bottom и left → right (угол выбирают два сдвига).
  // Якорь у карточки уже есть (given): цель — читать углы, а не якорь.
  (pk) => cpTask(3, {
    kind: 'fix', code0: '.belgi {\n  position: absolute;\n  top: 0px;\n  left: 0px;\n}', answer: '.belgi {\n  position: absolute;\n  bottom: 0px;\n  right: 0px;\n}',
    page: p12Card(P12.shop, P12.watch, P12.watchP, P12.sale), given: ['.karta { position: relative; background-color: lavender; }', '.belgi { background-color: gold; }'],
    goal: (D) => {
      if (D.cs('.belgi', 'position') !== 'absolute') return C.t3.pos;
      const h = (p) => !!p12Decl(D, '.belgi', p);
      if (h('top')) return C.t3.top;
      if (h('left')) return C.t3.left;
      return h('bottom') && h('right') ? null : C.t3.no;
    },
    sample: ['.yulduz {', '  position: absolute;', '  bottom: 0px;', '  left: 0px;', '}'],
    drill: { single: true, code0: '.belgi { position: absolute; bottom: 0px; right: 0px; }', answer: '.belgi { position: absolute; top: 0px; right: 0px; }',
      goal: (D) => {
        const h = (p) => !!p12Decl(D, '.belgi', p);
        return D.cs('.belgi', 'position') === 'absolute' && h('top') && h('right') && !h('bottom') && !h('left') ? null : C.t3.drillNo;
      } }
  }),
  // Т4 · НОВОЕ: два правила с нуля — якорь у орбиты и угол у спутника. Без якоря спутник улетает в угол страницы (своя причина).
  (pk, store) => cpTask(4, {
    kind: 'write-rules', code0: '', answer: '.orbita {\n  position: relative;\n}\n.yoldosh {\n  position: absolute;\n  top: 0px;\n  left: 0px;\n}',
    page: p12Orbit, given: P12_ORBIT,
    htmlAid: () => ['<div class="orbita">', '  <div class="sayyora"><img src="yer.svg" alt=""></div>', '  <span class="yoldosh"><img src="yoldosh.svg" alt=""></span>', '</div>'],
    goal: (D) => {
      const a = D.cs('.orbita', 'position'), s = D.cs('.yoldosh', 'position');
      const h = (p) => !!p12Decl(D, '.yoldosh', p);
      if (s !== 'absolute') return a === 'relative' ? C.t4.needAbs : C.t4.no;
      if (a === 'static') return C.t4.needAnchor;
      if (a !== 'relative') return C.t4.anchorRel;
      return h('top') && h('left') && !h('bottom') && !h('right') ? null : C.t4.corner;
    },
    sample: ['.kema { position: relative; }', '.bayroq {', '  position: absolute;', '  bottom: 0px;', '  right: 0px;', '}'],
    drill: { code0: '', answer: '.yoldosh {\n  position: absolute;\n  bottom: 0px;\n  left: 0px;\n}', page: p12Orbit, given: ['.orbita { position: relative; background-color: midnightblue; }'],
      goal: (D) => {
        const h = (p) => !!p12Decl(D, '.yoldosh', p);
        return D.cs('.yoldosh', 'position') === 'absolute' && h('bottom') && h('left') && !h('top') && !h('right') ? null : C.t4.drillNo;
      } },
    onSolved: (st) => store.set('myCss', st.code.trim())
  })
);

Object.assign(UI, {
  finishP1: L3("Amaliyotni tugatish", 'Завершить практику', 'Finish the practice'),
  nextPart: L3("Keyingi dars: fixed va nosozliklar", 'Следующий урок: fixed и поломки', 'Next lesson: fixed and bugs')
});

// ── Тексты. Звучат: say, broke, done, ok, hints, no …; печатаются: eyebrow, ask, roles. ──
for (const key of Object.keys(C)) delete C[key];
Object.assign(C, {
  s1: {
    eyebrow: L3("Kodining kosmik sayti", 'Космический сайт Коди', 'Kodi’s space site'),
    say: L3("Raketam Marsga uchishga tayyor! Sayohatlar sahifasida uning kartochkasi bor: burchagida YANGI belgisi yarqirab turibdi, xuddi o'yin do'konlaridagidek. Uni o'sha yerga position qoidasi qo'ygan. Saytda yana uchta sahifa bor: raketa, do'kon va yo'ldosh. Yangi sayohatlar chiqishi uchun saytni yangilayman. «Yangilash»ni bosing!",
      'Моя ракета готова лететь на Марс! На странице путешествий лежит её карточка: в углу сияет метка «НОВОЕ», как в настоящих игровых магазинах. Её туда поставило правило position. На сайте ещё три страницы: ракета, магазин и спутник. Чтобы вышли новые путешествия, я обновлю сайт. Нажми «Обновить»!',
      'My rocket is ready to fly to Mars! The trips page has its card: a NEW badge shines in the corner, just like in real game stores. The position rule put it there. The site has three more pages: the rocket, the shop and the satellite. To release the new trips I’ll update the site. Tap “Refresh”!'),
    broke: L3("Voy-bo'y, bu nima bo'ldi? YANGI belgisi burchakdan tushib, matn qatoriga aralashib ketibdi, tepadagi varaqlar ham so'ndi.",
      'Ой, что случилось? Метка «НОВОЕ» упала из угла в строку текста, а вкладки сверху погасли.',
      'Oh no, what happened? The NEW badge fell from the corner into the line of text, and the tabs at the top went dark.'),
    done: L3("Hammasi ketgani yo'q: alohida faylda saqlangan qoidalar omon qolgan, ularni kod maydonining tepasida xira qatorlar qilib ko'rasiz. Kod maydonidagi qoidalar yo'q yoki chala, ba'zilarida adashgan joy ham bor. Ularni darsda o'rgangan relative va absolute qaytaradi. Kodni siz yozasiz.",
      'Не всё пропало: правила из отдельного файла уцелели, их видно бледными строками над полем кода. А то, что должно быть в самом поле, или исчезло, или недописано, а где-то есть и промах. Их вернут relative и absolute, которые мы разбирали на уроке. Код пишешь ты.',
      'Not everything is gone: the rules from a separate file survived, you can see them as dim lines above the code box. What belongs in the box itself is either gone or half-written, and in places there’s a slip too. The relative and absolute you learned in the lesson will bring them back. You write the code.'),
    ask: L3("«Yangilash» tugmasini bosing", 'Нажми «Обновить»', 'Tap “Refresh”'),
    askDone: L3("Relative va absolute bilan hammasini joyiga qaytaramiz", 'Вернём всё на место с relative и absolute', 'Let’s put everything back with relative and absolute')
  },
  t1: {
    eyebrow: L3("Sayohatlar", 'Путешествия', 'Trips'),
    say: L3("Sayohatlar sahifasidan boshlaymiz. Belgining absolute qatori va burchagi xira qatorlarda omon qolgan, lekin qarang-chi: belgi kartochkaning emas, butun sahifaning burchagiga uchib ketibdi. Nega? Chunki kartochkada position static turibdi, bunday kartochka belgini ushlab turolmaydi. Qiymatni almashtiring-da, kartochkani belgiga langar qiling.",
      'Начнём со страницы путешествий. Строки absolute и угла у метки уцелели, но смотри: метка улетела не в угол карточки, а в угол всей страницы. Почему? У карточки position static, а такая карточка не удержит метку. Замени значение и сделай карточку якорем для метки.',
      'Let’s start with the trips page. The badge’s absolute and corner lines survived, but look: the badge flew not to the card’s corner but to the corner of the whole page. Why? The card has position static, and such a card can’t hold the badge. Change the value and make the card an anchor for the badge.'),
    ask: L3("Belgini kartochka burchagiga qaytaring", 'Верни метку в угол карточки', 'Bring the badge back to the card’s corner'),
    ok: L3("Ana endi boshqa gap! Kartochka langarga aylandi, YANGI belgisi darrov uning burchagiga qaytib keldi.",
      'Вот это другое дело! Карточка стала якорем, и метка сразу вернулась в её угол.',
      'Now that’s better! The card became the anchor, and the badge came right back to its corner.'),
    hints: [
      L3("Belgini ushlab turishi uchun kartochkada qaysi position qiymati bo'lishi kerak? Darsda langar haqida gapirganda shu qiymatni aytgan edik.",
        'Какое значение position должно быть у карточки, чтобы она удержала метку? На уроке, когда говорили про якорь, мы его называли.',
        'Which position value does the card need to hold the badge? We named it in the lesson when we talked about the anchor.'),
      L3("Bu relative qiymati: kartochka o'z joyidan jilmaydi, belgini o'ziga bog'lab oladi. static so'zini o'chirib, o'rniga shuni yozing.",
        'Это relative: карточка остаётся на месте, а метку привязывает к себе. Сотри static и впиши его.',
        'It’s relative: the card stays in place and ties the badge to itself. Erase static and write it instead.'),
      L3("Kod ostida namuna paydo bo'ldi: unda rasm langarga aylanyapti, uning qoidasida static yo'q, relative bor. Kartochkaga ham shu so'zni yozing, keyin «Tekshirish»ni bosing.",
        'Под кодом появился образец: в нём якорем становится картинка, и в её правиле вместо static стоит relative. Напиши то же слово для карточки и нажми «Проверить».',
        'An example appeared under the code: there a picture becomes the anchor, and its rule has relative instead of static. Write the same word for the card and tap Check.')
    ],
    no: L3("Belgi kartochkaning burchagidami? Hozircha yo'q. Kartochka langar bo'lishi uchun unga relative kerak.",
      'Метка в углу карточки? Пока нет. Чтобы карточка стала якорем, ей нужен relative.',
      'Is the badge in the card’s corner? Not yet. For the card to become an anchor it needs relative.'),
    abs: L3("Kartochka langar bo'ldi-yu, lekin o'zi ham oqimdan chiqib, joyini tashlab ketibdi. Langarga relative kerak: u o'z joyida qoladi.",
      'Карточка стала якорем, но сама ушла со своего места. Якорю нужен relative: он остаётся на месте.',
      'The card became an anchor, but it left its own place. An anchor needs relative: it stays in place.'),
    drill: L3("endi yulduzni koinot qutisining burchagiga qaytaring", 'теперь верни звезду в угол космической коробки', 'now bring the star back to the corner of the space box'),
    drillNo: L3("Yulduz qutining burchagiga qaytishi uchun quti langar bo'lishi kerak. Hozirgina kartochkaga yozgan qiymatingizni unga ham bering.",
      'Чтобы звезда вернулась в угол коробки, коробка должна стать якорем. Дай ей то же значение, что только что получила карточка.',
      'For the star to come back to the box’s corner, the box has to become an anchor. Give it the same value you just wrote for the card.')
  },
  t2: {
    eyebrow: L3("Raketa", 'Ракета', 'Rocket'),
    say: L3("Endi raketaga qarang: unda relative qatori bor, lekin raketa startda qimirlamay turibdi. Chunki qoidada hali siljish yozilmagan. Uni qirq piksel tepaga ko'taring. Qaysi siljish tepaga itarishini oldin o'ylab ko'ring-chi.",
      'Теперь посмотри на ракету: строка relative у неё есть, а ракета стоит на старте. Потому что в правиле ещё нет сдвига. Подними её на сорок пикселей вверх. Сначала подумай, какой сдвиг толкает вверх.',
      'Now look at the rocket: it has the relative line, but it’s standing on the launch pad. That’s because the rule has no offset yet. Lift it forty pixels up. First think about which offset pushes up.'),
    ask: L3("Raketani 40px tepaga ko'taring", 'Подними ракету на 40px вверх', 'Lift the rocket 40px up'),
    ok: L3("Parvoz boshlandi! Raketa startdan qirq piksel tepaga ko'tarildi.",
      'Взлетела! Ракета поднялась над стартом на сорок пикселей.',
      'Liftoff! The rocket rose forty pixels above the pad.'),
    hints: [
      L3("Har bir siljish qaysidir tomondan masofa beradi. Raketa tepaga chiqishi uchun qaysi tomondan uzoqlashishi kerak: tepadanmi yoki pastdan?",
        'Любой сдвиг задаёт отступ от какой-то стороны. Чтобы ракета поехала вверх, от какой стороны ей отодвинуться: от верха или от низа?',
        'Any offset sets a distance from some side. For the rocket to go up, which side should it move away from: the top or the bottom?'),
      L3("Pastdan masofani bottom beradi, shuning uchun raketani tepaga aynan u ko'taradi. top teskarisini qiladi: pastga itaradi.",
        'Отступ от низа задаёт bottom, поэтому вверх ракету поднимает именно он. А top делает обратное: толкает вниз.',
        'The distance from the bottom is set by bottom, so it’s the one that lifts the rocket up. And top does the opposite: it pushes down.'),
      L3("Namunadagi Oy chap tomondan o'ttiz piksel uzoqlashgan. Sizning raketangiz pastdan qancha uzoqlashsin, birligi bilan? Shu xususiyatni qiymati bilan yozing-da, «Tekshirish»ni bosing.",
        'В образце под кодом Луна отодвинута от левой стороны на тридцать пикселей. А на сколько ракете отодвинуться от низа, с единицей? Впиши это свойство со значением и нажми «Проверить».',
        'In the example under the code the Moon is moved away thirty pixels from the left side. How far should your rocket move from the bottom, with the unit? Write that property with its value and tap Check.')
    ],
    down: L3("Raketa uchish o'rniga pastga tushib ketibdi-ku! top tepadan masofa beradi, shuning uchun u raketani pastga itaradi. Tepaga ko'tarish uchun bottom kerak.",
      'Ракета ушла не вверх, а вниз! top — отступ от верха, поэтому он толкает ракету вниз. Чтобы поднять, нужен bottom.',
      'The rocket went down instead of up! top is the distance from the top, so it pushes the rocket down. To lift it you need bottom.'),
    amount: L3("Raketa ko'tarildi, lekin qirq piksel emas. Siljishdagi sonni bir tekshirib ko'ring: kerakli son qirq.",
      'Ракета поднялась, но не на сорок пикселей. Проверь число в сдвиге: нужно сорок.',
      'The rocket rose, but not by forty pixels. Check the number in the offset: it should be forty.'),
    pos: L3("Raketada position relative qatori turishi kerak: siljish position bo'lmasa ishlamaydi. Uni joyiga qaytaring.",
      'У ракеты должна остаться строка position relative: без position сдвиг не работает. Верни её.',
      'The rocket needs to keep the position relative line: without position the offset doesn’t work. Put it back.'),
    no: L3("Hechqisi yo'q: raketa startdan hali jilmadi. Uni tepaga ko'taradigan siljishni qoidaga qo'shing.",
      'Ничего страшного: ракета пока не сдвинулась со старта. Добавь в правило сдвиг, который поднимает её вверх.',
      'No worries: the rocket hasn’t moved from the pad yet. Add the offset that lifts it up to the rule.'),
    drill: L3("endi raketani o'ngga 50px suring", 'теперь сдвинь ракету на 50px вправо', 'now move the rocket 50px to the right'),
    drillNo: L3("Raketa o'ngga ellik piksel surildimi? Yo'q. O'ngga chap tomondan masofa itaradi, uning nomi left.",
      'Ракета сдвинулась вправо на пятьдесят пикселей? Нет. Вправо толкает отступ от левой стороны, он называется left.',
      'Did the rocket move fifty pixels to the right? No. The distance from the left side pushes it right, and it’s called left.')
  },
  t3: {
    eyebrow: L3("Do'kon", 'Магазин', 'Shop'),
    say: L3("Raketa uchdi, endi do'konga kiramiz. Kosmik soat sotilyapti, AKSIYA belgisi esa uning sarlavhasini yopib qo'yibdi. Kartochka allaqachon langar, belgi chap tepa burchakda turibdi: uni pastki o'ng burchakka olib boring. Burchakni ikkita siljish yig'adi, demak, qoidadagi ikkalasini ham o'zgartirasiz.",
      'Ракета взлетела, теперь заглянем в магазин. Там продаются космические часы, а метка «АКЦИЯ» закрыла их название. Карточка уже якорь, метка стоит в левом верхнем углу: перенеси её в правый нижний. Угол складывается из двух сдвигов, значит, меняй в правиле оба.',
      'The rocket has lifted off, now let’s step into the shop. A space watch is on sale, and the SALE badge covers its title. The card is already an anchor, and the badge is in the top left corner: move it to the bottom right one. A corner is made of two offsets, so change both in the rule.'),
    ask: L3("AKSIYA belgisini pastki o'ng burchakka olib boring", 'Перенеси метку АКЦИЯ в правый нижний угол', 'Move the SALE badge to the bottom right corner'),
    ok: L3("Sarlavha ochildi, AKSIYA belgisi pastki o'ng burchakka ko'chdi: ikkala siljish ham almashdi!",
      'Название открылось, а метка АКЦИЯ переехала в правый нижний угол: оба сдвига заменены!',
      'The title is clear, and the SALE badge moved to the bottom right corner: both offsets are swapped!'),
    hints: [
      L3("Belgi hozir qaysi burchakda turibdi: tepadami yoki pastda, chapdami yoki o'ngda? Bizga qaysi burchak kerak?",
        'В каком углу метка сейчас: сверху или снизу, слева или справа? А какой угол нужен нам?',
        'Which corner is the badge in now: top or bottom, left or right? And which corner do we need?'),
      L3("Burchakni ikkita siljish tanlaydi: biri tepa yoki pastni, ikkinchisi chap yoki o'ngni. Qoidadagi ikkala so'z hozir qarama-qarshi tomonga qarab turibdi.",
        'Угол выбирают два сдвига: один — верх или низ, второй — левую или правую сторону. Оба слова в правиле сейчас смотрят в противоположную сторону.',
        'A corner is picked by two offsets: one chooses the top or the bottom, the other the left or the right side. Both words in the rule now look the opposite way.'),
      L3("Qoida qisqa: top tepaga, bottom pastga, left chapga, right o'ngga bog'laydi. Namunadagi yulduz pastki chap burchakka yopishgan, siz esa belgini pastki o'ngga olib borasiz. Demak, qoidada bottom bilan right qolsin, keyin «Tekshirish»ni bosing.",
        'Правило короткое: top привязывает вверх, bottom — вниз, left — влево, right — вправо. Звезда в образце прижата к левому нижнему углу, а ты ведёшь метку в правый нижний. Значит, в правиле должны остаться bottom и right, потом нажми «Проверить».',
        'The rule is short: top ties up, bottom ties down, left ties left, right ties right. The star in the example is pinned to the bottom left corner, and you’re taking the badge to the bottom right. So bottom and right should stay in the rule, then tap Check.')
    ],
    pos: L3("Belgi oqimga qaytib tushibdi: qoidada position absolute qatori turishi kerak. Uni joyiga qo'ying.",
      'Метка вернулась в поток: в правиле должна остаться строка position absolute. Верни её.',
      'The badge went back into the flow: the rule needs to keep the position absolute line. Put it back.'),
    top: L3("Qarang-chi, belgi hali ham tepadan masofa olyapti: top qatori qolib ketibdi. Pastki burchakda tursin desak, masofa tepadan emas, pastdan kerak.",
      'Смотри, метка всё ещё держится за верх: строка top осталась. Чтобы метка стояла в нижнем углу, отступ нужен не от верха, а от низа.',
      'Look, the badge still holds onto the top: the top line is still there. For the badge to stand in a bottom corner, the distance has to come not from the top but from the bottom.'),
    left: L3("Belgi hali chap chetga yopishib turibdi: left qatori qolgan. O'ng burchakda tursin desak, masofa o'ng chetdan kerak.",
      'Метка всё ещё прижата к левому краю: строка left осталась. Чтобы метка стояла в правом углу, отступ нужен от правого края.',
      'The badge is still stuck to the left edge: the left line is still there. For the badge to stand in a right corner, the distance has to come from the right edge.'),
    no: L3("Burchak hali yig'ilmadi: unga pastdan ham, o'ngdan ham masofa kerak.",
      'Угол пока не собран: ему нужен отступ и от низа, и от правой стороны.',
      'The corner isn’t assembled yet: it needs a distance from the bottom and from the right side.'),
    drill: L3("endi belgini yuqori o'ng burchakka qo'ying", 'теперь поставь метку в правый верхний угол', 'now put the badge in the top right corner'),
    drillNo: L3("Belgi yuqori o'ng burchakda tursin desak, qaysi siljish almashadi? O'ng chetdagisi joyida qoladi.",
      'Если метка должна стоять в правом верхнем углу, какой сдвиг меняется? Сдвиг от правого края остаётся на месте.',
      'If the badge should stand in the top right corner, which offset changes? The one from the right edge stays in place.')
  },
  t4: {
    eyebrow: L3("Yo'ldosh", 'Спутник', 'Satellite'),
    say: L3("Mana, YANGI belgisidagi voqea yana takrorlanyapti: yo'ldosh ham orbitaning burchagiga chiqishi kerak. Hozir u Yerning ostida, matn qatorida turibdi. Absolute yolg'iz ishlamasligini bilasiz: langar bo'lmasa, yo'ldosh sahifa burchagiga uchib ketadi. Shuning uchun ikkita qoida yozing: biri orbitani langar qiladi, ikkinchisi yo'ldoshni chap tepa burchakka olib boradi.",
      'История с меткой «НОВОЕ» повторяется: спутник тоже должен выйти в угол орбиты. Сейчас он под Землёй, в строке текста. Ты знаешь, что absolute в одиночку не работает: без якоря спутник улетит в угол страницы. Поэтому напиши два правила: одно делает орбиту якорем, второе уводит спутник в левый верхний угол.',
      'The story with the NEW badge repeats: the satellite also has to go to the orbit’s corner. Right now it’s under the Earth, in the line of text. You know absolute doesn’t work alone: without an anchor the satellite flies to the page’s corner. So write two rules: one makes the orbit an anchor, the other takes the satellite to the top left corner.'),
    ask: L3("Yo'ldosh chap tepa burchakda tursin: ikkita qoida", 'Пусть спутник стоит в левом верхнем углу: два правила', 'Put the satellite in the top left corner: two rules'),
    ok: L3("Yo'ldosh orbitaning burchagiga chiqdi! Langar ham, burchak ham sizning qoidangizdan.",
      'Спутник вышел в угол орбиты! И якорь, и угол — из твоих правил.',
      'The satellite went to the orbit’s corner! Both the anchor and the corner came from your rules.'),
    hints: [
      L3("Yo'ldoshni burchakka qo'yadigan ikkita narsa bor: biri yo'ldoshning o'zida, ikkinchisi uni ushlab turadigan orbitada. Ularning har biri qaysi qiymat?",
        'Спутник в угол ставят две вещи: одна у самого спутника, другая у орбиты, которая его держит. Какое значение у каждой?',
        'Two things put the satellite in the corner: one on the satellite itself, the other on the orbit that holds it. What is the value of each?'),
      L3("Yo'ldoshga position absolute va burchak uchun ikkita siljish kerak. Orbitaga langarlikni beradigan qiymat kerak. Ularni alohida qoidalarga yozasiz.",
        'Спутнику нужны position absolute и два сдвига для угла. Орбите — значение, которое делает её якорем. Пишутся они в разных правилах.',
        'The satellite needs position absolute and two offsets for the corner. The orbit needs the value that makes it an anchor. They’re written in separate rules.'),
      L3("Ikkita qoida yozing, nomlarni pastdagi HTML kodidan oling. Orbitaga position relative, yo'ldoshga position absolute va chap tepa burchak uchun top bilan left, qiymatlari nol piksel. Kod ostidagi namunada bayroq ana shunday qo'yilgan, faqat pastki o'ng burchakda. Yozib bo'lgach, «Tekshirish»ni bosing.",
        'Напиши два правила, имена возьми из HTML внизу. Орбите — position relative, спутнику — position absolute и top с left для левого верхнего угла, значения ноль пикселей. В образце под кодом флаг расставлен так же, только в правом нижнем углу. Когда напишешь, нажми «Проверить».',
        'Write two rules and take the names from the HTML below. The orbit gets position relative, the satellite gets position absolute and top with left for the top left corner, both zero pixels. In the example under the code a flag is set up the same way, only in the bottom right corner. When you’re done, tap Check.')
    ],
    no: L3("Ikkita narsa yetishmayapti: orbitaga langar va yo'ldoshga burchak. Ikkalasini ham HTML kodidagi nomlar bilan yozing.",
      'Не хватает двух вещей: якоря у орбиты и угла у спутника. Пиши оба правила с именами из HTML-кода.',
      'Two things are missing: an anchor for the orbit and a corner for the satellite. Write both rules with the names from the HTML code.'),
    needAbs: L3("Langar tayyor, endi yo'ldoshni burchakka olib chiqadigan qiymat kerak: absolute.",
      'Якорь готов, теперь нужно значение, которое выведет спутник в угол: absolute.',
      'The anchor is ready, now you need the value that takes the satellite to a corner: absolute.'),
    needAnchor: L3("Orbitada hali langar yo'q, shuning uchun yo'ldosh orbitaga emas, butun sahifaga bog'lanib qoladi. Unga ham relative yozing.",
      'У орбиты ещё нет якоря, поэтому спутник привязывается не к орбите, а ко всей странице. Напиши и ей relative.',
      'The orbit has no anchor yet, so the satellite ties itself not to the orbit but to the whole page. Give it relative too.'),
    anchorRel: L3("Orbita yo'ldoshni ushlab turibdi, lekin o'zi joyidan chiqib ketibdi. Langar joyida qolishi uchun unga relative kerak.",
      'Орбита держит спутник, но сама ушла со своего места. Чтобы якорь остался на месте, ему нужен relative.',
      'The orbit holds the satellite, but it has left its own place. For the anchor to stay in place it needs relative.'),
    corner: L3("Langar ham, absolute ham joyida. Endi chap tepa burchak kerak: tepadan va chapdan masofa, masalan, nol piksel.",
      'Якорь и absolute на месте. Теперь нужен левый верхний угол: отступ от верха и от левой стороны, например ноль пикселей.',
      'The anchor and absolute are in place. Now you need the top left corner: a distance from the top and from the left side, for example zero pixels.'),
    drill: L3("endi yo'ldoshni pastki chap burchakka olib boring", 'теперь отправь спутник в левый нижний угол', 'now send the satellite to the bottom left corner'),
    drillNo: L3("Pastki chap burchakni pastdan va chapdan masofa yig'adi, yo'ldoshga esa absolute ham kerak.",
      'Левый нижний угол собирают отступы от низа и от левой стороны, а спутнику к ним нужен ещё и absolute.',
      'The bottom left corner is made by the distances from the bottom and from the left side, and the satellite needs absolute with them.')
  },
  e1: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Mana, to'rttala sahifa yana joyida: sayohatlar, raketa, do'kon va yo'ldosh. Buni sizning qoidalaringiz qildi!", 'Все четыре страницы снова на месте: путешествия, ракета, магазин и спутник. Это сделали твои правила!', 'All four pages are back in place: trips, the rocket, the shop and the satellite. Your rules did it!') },
      { k: 'a', text: L3("Sayohatlardagi YANGI belgisini kartochkaga yozilgan relative qaytardi: kartochka langarga aylandi.", 'Метку «НОВОЕ» на странице путешествий вернул relative у карточки: она стала якорем.', 'The NEW badge on the trips page was brought back by relative on the card: it became the anchor.') },
      { k: 'b', text: L3("Raketani tepaga bottom ko'tardi: relative elementni o'z joyidan siljitadi, top esa uni pastga itaradi.", 'Ракету поднял bottom: relative сдвигает элемент от его места, а top толкает вниз.', 'bottom lifted the rocket: relative moves an element from its own place, and top pushes it down.') },
      { k: 'c', text: L3("Do'kondagi AKSIYA belgisini top, bottom, left va right ko'chirdi: burchakni ikkita siljish tanlaydi.", 'Метку АКЦИЯ в магазине перенесли top, bottom, left и right: угол выбирают два сдвига.', 'The SALE badge in the shop was moved by top, bottom, left and right: a corner is chosen by two offsets.') },
      { k: 'd', text: L3("Yo'ldoshda ikkalasi birga ishladi: orbitadagi relative langar bo'ldi, yo'ldoshdagi absolute uni burchakka olib bordi.", 'На спутнике сработали оба вместе: relative у орбиты стал якорем, а absolute у спутника увёл его в угол.', 'With the satellite both worked together: relative on the orbit became the anchor, and absolute on the satellite took it to the corner.') },
      { k: null, text: L3("Kartochkamdagi YANGI belgisi yana burchakda, raketam esa Marsga uchishga tayyor. Faqat sahifa aylansa, ba'zi narsalar u bilan birga ketib qoladi. Keyingi darsda ularni oynaga yopishtiramiz!", 'Метка «НОВОЕ» снова в углу карточки, а ракета готова лететь на Марс. Только когда страницу прокручивают, кое-что уезжает вместе с ней. На следующем уроке приклеим это к окну!', 'The NEW badge is back in the card’s corner, and the rocket is ready to fly to Mars. Only when the page scrolls does something leave with it. In the next lesson we’ll stick it to the window!') }
    ],
    roles: {
      a: L3("relative — langar", 'relative — якорь', 'relative — the anchor'),
      b: L3("bottom — tepaga", 'bottom — вверх', 'bottom — up'),
      c: L3("top, bottom, left, right", 'top, bottom, left, right', 'top, bottom, left, right'),
      d: L3("langar va burchak birga", 'якорь и угол вместе', 'anchor and corner together')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// E1 · ВЫВОД ЧАСТИ 1: четыре вкладки горят, на странице — спутник и два правила ученика; плашки загораются за речью.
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
