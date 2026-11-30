// Практика 14 «Кинотеатр Коди», ЧАСТЬ 1: время и свойства (tools/cssp/build-parts.mjs, 28.11.2026).
// Тема — часть 1 урока 14: transition в собственном правиле элемента, время в секундах, свойство по имени
// (transform, background-color) или all; transition внутри hover уходит вместе с мышкой (разгадка части 1 урока).
// Миллисекунд, linear / ease и «поломок» (0,5s, transfrom) здесь нет — это часть 2. Хук — первое «обновление»:
// у сайта стёрся код эффектов, но нашлась запасная копия — в ней правила hover и черновики transition (одна история
// на всю часть: у т1 в черновике три секунды, у т2 пустое правило, у т4 строка transition попала внутрь hover).
// Задания: т1 заменить время 3s на полсекунды (прежнее Т1), т2 вписать transition: all в пустое правило карточки
// (прежнее Т2), т3 НОВОЕ — места в зале: правило целиком, цвет фона меняется под мышкой, свойство называют по имени,
// т4 НОВОЕ — плакаты: transition лежит внутри hover, плакат возвращается рывком; перенести строку в собственное
// правило. Вывод E1 — страница плакатов с правилами ученика и умения; дальше — часть 2.

Object.assign(P14, {
  seats: L3("Joylar", 'Места', 'Seats'),
  seatsP: L3("Joyingizni tanlang", 'Выбери своё место', 'Pick your seat'),
  posters: L3("Plakatlar", 'Плакаты', 'Posters'),
  posterA: L3("Kosmik mushuk", 'Космический кот', 'Space Cat'),
  posterB: L3("Robot do'stim", 'Мой друг робот', 'My Robot Friend')
});
// Новые предметы сайта (ученику не видны): места в зале (серо-фиолетовые квадраты) и плакаты (розовые карточки).
PR.base = PR.base +
  '.seat{display:inline-block;width:48px;height:48px;line-height:48px;border-radius:10px;background:#5B5599;color:#fff;font-weight:700;margin:8px;cursor:pointer}' +
  '.poster{display:inline-block;vertical-align:top;width:104px;height:132px;box-sizing:border-box;padding:10px;border-radius:12px;background:#E44D8A;color:#fff;font-weight:700;line-height:1.25;margin:10px;cursor:pointer}';
const p14Seats = (pk) => '<h1>' + pk(P14.seats) + '</h1><p>' + pk(P14.seatsP) + '</p><span class="seat">1</span><span class="seat">2</span><span class="seat">3</span>';
const p14Posters = (pk) => '<h1>' + pk(P14.posters) + '</h1><div class="poster">' + pk(P14.posterA) + '</div><div class="poster">' + pk(P14.posterB) + '</div>';
// Есть ли transition внутри правила с hover (в любом правиле, которое выбирает элемент под мышкой).
const p14HoverTr = (D, sel) => p14Hovers(D, sel).some((r) => p14Sec(r.style.getPropertyValue('transition-duration')) > 0);

// Четыре страницы части 1: афиша, билеты (прежние), места и плакаты (новые).
PR.tabs.splice(0, PR.tabs.length,
  { ico: 'film', c: '#FA4F28', name: P14.afisha, file: 'afisha.html' },
  { ico: 'cart', c: '#7C5CFA', name: P14.tickets, file: 'chiptalar.html' },
  { ico: 'pin', c: '#0FA38E', name: P14.seats, file: 'joylar.html' },
  { ico: 'palette', c: '#E44D8A', name: P14.posters, file: 'plakat.html' }
);
// Хук открыт на первой вкладке части 1 — «Афиша»: кнопка плавно растёт за четыре десятых секунды.
PR.hook = {
  page: p14Afisha,
  css: ['  .btn { transition: transform 0.4s; }', '  .btn:hover { transform: scale(1.2); }']
};
// «Своя» страница части 1 — плакаты: код из т4 попадает в вывод и в артефакт.
PR.ownPage = p14Posters;
PR.ownDefault = '.poster {\n  transition: transform 0.5s;\n}\n.poster:hover {\n  transform: scale(1.15);\n}';

PR.tasks.splice(0, PR.tasks.length,
  // Т1 · заменить значение в готовом правиле (рамка в строке): кнопка растёт не за три секунды, а за полсекунды.
  (pk) => cpTask(1, {
    kind: 'change-value', single: true, code0: '.btn { transition: transform 3s; }', answer: '.btn { transition: transform 0.5s; }',
    page: p14Afisha, given: ['.btn:hover { transform: scale(1.2); }'],
    goal: (D) => (p14Smooth(D, '.btn', 'transform') && p14Eq(p14Dur(D, '.btn'), 0.5) ? null : C.t1.no),
    sample: ['.btn { transition: transform 0.2s; }'],
    drill: { single: true, page: p14Afisha, code0: '.btn { transition: transform 3s; }', answer: '.btn { transition: transform 1s; }',
      goal: (D) => (p14Smooth(D, '.btn', 'transform') && p14Eq(p14Dur(D, '.btn'), 1) ? null : C.t1.drillNo) }
  }),
  // Т2 · вписать transition в пустое правило (рамка в пустой строке): под мышкой меняются размер и цвет — плавно всё (all).
  (pk) => cpTask(2, {
    kind: 'write-declaration', code0: '.card {\n  \n}', answer: '.card {\n  transition: all 0.5s;\n}',
    page: p14Tickets, given: ['.card:hover { transform: scale(1.1); background-color: orange; }'],
    goal: (D) => {
      if (!p14Dur(D, '.card')) return C.t2.no;
      const tf = p14Smooth(D, '.card', 'transform'), bg = p14Smooth(D, '.card', 'background-color');
      if (!tf || !bg) return tf ? C.t2.onlyTf : bg ? C.t2.onlyBg : C.t2.prop;
      return p14Eq(p14Dur(D, '.card'), 0.5) ? null : C.t2.time;
    },
    sample: ['.btn {', '  transition: all 2s;', '}'],
    drill: { page: p14Tickets, code0: '.card {\n  \n}', answer: '.card {\n  transition: all 2s;\n}',
      goal: (D) => (p14Smooth(D, '.card', 'transform') && p14Smooth(D, '.card', 'background-color') && p14Eq(p14Dur(D, '.card'), 2) ? null : C.t2.drillNo) }
  }),
  // Т3 · НОВОЕ: правило целиком — под мышкой у места меняется только цвет фона; свойство называют по имени
  // (background-color, подойдёт и all), время — одна секунда. Класс места — из HTML под браузером.
  (pk) => cpTask(3, {
    kind: 'write-rule', code0: '', answer: '.seat {\n  transition: background-color 1s;\n}',
    page: p14Seats, given: ['.seat:hover { background-color: limegreen; }'],
    htmlAid: () => ['<span class="seat">1</span>', '<span class="seat">2</span>', '<span class="seat">3</span>'],
    goal: (D) => {
      if (!p14Dur(D, '.seat')) return p14InHover(D, '.seat') ? C.t3.hover : C.t3.no;
      if (!p14Smooth(D, '.seat', 'background-color')) return C.t3.prop;
      return p14Eq(p14Dur(D, '.seat'), 1) ? null : C.t3.time;
    },
    sample: ['.sign {', '  transition: color 2s;', '}'],
    drill: { page: p14Seats, code0: '', answer: '.seat { transition: background-color 2s; }',
      goal: (D) => (p14Smooth(D, '.seat', 'background-color') && p14Eq(p14Dur(D, '.seat'), 2) ? null : C.t3.drillNo) }
  }),
  // Т4 · НОВОЕ: найти и починить — строка transition лежит внутри hover, плакат плавно растёт, а обратно прыгает.
  // Перенести её в собственное правило плаката (hover остаётся с одним лишь изменением). Дополнительная — то же с сердечком.
  (pk, store) => cpTask(4, {
    kind: 'fix', code0: '.poster:hover {\n  transform: scale(1.15);\n  transition: transform 0.5s;\n}',
    answer: '.poster {\n  transition: transform 0.5s;\n}\n.poster:hover {\n  transform: scale(1.15);\n}',
    page: p14Posters,
    goal: (D) => {
      if (p14HoverTr(D, '.poster')) return C.t4.no;
      if (!p14Changed(D, '.poster').length) return C.t4.lost;
      if (!p14Dur(D, '.poster')) return C.t4.none;
      if (!p14Smooth(D, '.poster', 'transform')) return C.t4.prop;
      return p14Eq(p14Dur(D, '.poster'), 0.5) ? null : C.t4.time;
    },
    sample: ['.lamp {', '  transition: color 1s;', '}', '.lamp:hover {', '  color: gold;', '}'],
    drill: { page: p14Reviews, code0: '.like:hover {\n  transform: scale(1.2);\n  transition: transform 0.4s;\n}',
      answer: '.like {\n  transition: transform 0.4s;\n}\n.like:hover {\n  transform: scale(1.2);\n}',
      goal: (D) => (!p14HoverTr(D, '.like') && p14Changed(D, '.like').length && p14Smooth(D, '.like', 'transform') && p14Eq(p14Dur(D, '.like'), 0.4) ? null : C.t4.drillNo) },
    onSolved: (st) => store.set('myCss', st.code.trim())
  })
);

Object.assign(UI, {
  finishP1: L3("Amaliyotni tugatish", 'Завершить практику', 'Finish the practice'),
  nextPart: L3("Keyingi dars: tezlik va o'z tugmangiz", 'Следующий урок: скорость и своя кнопка', 'Next lesson: speed and your own button')
});

// ── Тексты. Звучат: say, broke, done, ok, hints, no …; печатаются: eyebrow, ask, roles. ──
// Все задания, кроме т3 и т4, — те же, что в целой практике (она не меняется); тексты частей написаны заново.
for (const key of Object.keys(C)) delete C[key];
Object.assign(C, {
  s1: {
    eyebrow: L3("Kodining kinoteatri", 'Кинотеатр Коди', 'Kodi’s cinema'),
    say: L3("«Chipta olish» tugmasiga sichqonchani olib boring-chi. Ko'ryapsizmi, u sakramaydi, sekin-asta kattalashadi! Buni transition qilyapti. Kinoteatrimning to'rtta sahifasida hamma narsa shunday jonlanadi: tepada ularning varaqlari turibdi. Premyeradan oldin saytni bir yangilab qo'yaman. «Yangilash»ni bosing!",
      'Наведи мышку на кнопку «Купить билет». Видишь, она не прыгает, а плавно растёт! Это делает transition. На всех четырёх страницах моего кинотеатра всё оживает так же: сверху их вкладки. Перед премьерой я ещё раз обновлю сайт. Нажми «Обновить»!',
      'Move the mouse over the “Buy a ticket” button. See, it doesn’t jump, it grows smoothly! transition does that. On all four pages of my cinema, everything comes alive like that: their tabs are at the top. Before the premiere I’ll update the site once more. Tap “Refresh”!'),
    broke: L3("Mana sizga! Tugma sichqonchaga umuman javob bermayapti: effektlarning kodi yo'qolibdi, varaqlar ham so'ndi.",
      'Вот тебе раз! Кнопка совсем не отзывается на мышку: код эффектов пропал, а вкладки погасли.',
      'Well, look at that! The button doesn’t react to the mouse at all: the effects code is gone and the tabs went dark.'),
    done: L3("Xayriyat, zaxira nusxa saqlanib qolgan ekan! Unda hover qoidalari bor, qoralamalar ham bor: ba'zisida silliqlik qatori chala qolgan, ba'zisida adashgan joyga tushib qolgan. Shuning uchun tugmalar sichqoncha kelganda o'zgaradi-yu, sakrab o'zgaradi. Darsda silliqlikni qanday qaytarishni o'rgandingiz: qaysi xususiyat va necha soniyada. Endi shuni to'rtta sahifaga yozamiz. Ish afishadan boshlanadi.",
      'Хорошо, что осталась запасная копия! В ней есть правила с hover и черновики: в одних строка плавности недописана, в других попала не туда. Поэтому кнопки под мышкой меняются, но рывком. На уроке мы разобрали, как вернуть плавность: какое свойство и за сколько секунд. Вот это и напишем на четырёх страницах. Начнём с афиши.',
      'Good thing there’s a backup copy! It has the hover rules and some drafts: in some the smoothness line is unfinished, in others it ended up in the wrong place. That’s why the buttons change under the mouse, but with a jump. In the lesson you learned how to bring smoothness back: which property and in how many seconds. That’s what we’ll write on four pages. We start with the showtimes.'),
    ask: L3("«Yangilash» tugmasini bosing", 'Нажми «Обновить»', 'Tap “Refresh”'),
    askDone: L3("Silliqlikni qaytaramiz: kodni siz yozasiz", 'Вернём плавность: код пишешь ты', 'Let’s bring back the smoothness: you write the code')
  },
  t1: {
    eyebrow: L3("Afisha", 'Афиша', 'Showtimes'),
    say: L3("Afisha sahifasidan boshlaymiz. Zaxiradagi qoralamada transition bor, lekin tugma butun uch soniya o'syapti, xuddi toshbaqadek! Tomoshabin shuncha kutib o'tirmaydi. Tugma yarim soniyada o'ssin: ramkadagi vaqtni almashtiring.",
      'Начнём со страницы афиши. В черновике из запасной копии transition есть, но кнопка растёт целых три секунды, как черепаха! Зритель столько ждать не станет. Пусть кнопка растёт за полсекунды: замени время в рамке.',
      'We start with the showtimes page. The draft from the backup has a transition, but the button takes three whole seconds to grow, like a turtle! A viewer won’t wait that long. Make the button grow in half a second: change the time in the box.'),
    ask: L3("Tugma yarim soniyada o'ssin", 'Пусть кнопка растёт за полсекунды', 'Make the button grow in half a second'),
    ok: L3("Mana, tugma chaqqon bo'ldi! Bitta son almashdi, afisha jonlanib ketdi.",
      'Вот это скорость! Поменялось одно число, а афиша ожила.',
      'Now that’s speed! One number changed and the showtimes page came alive.'),
    hints: [
      L3("Qoidadagi transform so'zining yonida nima turibdi? Tugma qancha vaqtda o'sishini aynan o'sha son hal qiladi.",
        'Что стоит в правиле рядом со словом transform? Именно это число решает, за какое время вырастет кнопка.',
        'What stands next to the word transform in the rule? That number decides how long the button takes to grow.'),
      L3("Hozir u yerda uch soniya yozilgan. Yarim soniya bir soniyadan kam: sonni kasr bilan yozasiz, oxiriga s harfini qo'shasiz.",
        'Сейчас там три секунды. Полсекунды — меньше одной: число пишут дробью, а в конце ставят букву s.',
        'Right now it says three seconds. Half a second is less than one: the number is written as a fraction, with the letter s at the end.'),
      L3("Kod ostidagi juda tez tugmaning qoidasida qaysi son boshqacha? Aynan shu joyga o'z vaqtingizni yozing-da, «Tekshirish»ni bosing.",
        'Какое число другое в правиле очень быстрой кнопки под кодом? Впиши на это же место своё время и нажми «Проверить».',
        'Which number is different in the rule of the very fast button under the code? Write your own time in that same spot and tap Check.')
    ],
    no: L3("Hechqisi yo'q, tugma hali yarim soniyada o'smayapti. Yarim soniya kodda nol butun o'ndan besh va s harfi bilan yoziladi.",
      'Ничего страшного, кнопка пока растёт не за полсекунды. Полсекунды в коде — это ноль целых пять десятых и буква s.',
      'No worries, the button doesn’t grow in half a second yet. In code, half a second is zero point five and the letter s.'),
    drill: L3("endi tugma roppa-rosa bir soniyada o'ssin", 'теперь пусть кнопка растёт ровно за одну секунду', 'now make the button grow in exactly one second'),
    drillNo: L3("Bir soniya kodda qanday yoziladi? Bir raqami va s harfi bilan.",
      'Как в коде записывается одна секунда? Единицей и буквой s.',
      'How is one second written in code? A one and the letter s.')
  },
  t2: {
    eyebrow: L3("Chiptalar", 'Билеты', 'Tickets'),
    say: L3("Afisha tayyor, endi chipta kassasi! Kartochkaga sichqoncha kelsa, u kattalashadi va to'q sariq bo'ladi, lekin ikkalasi bir zumda almashyapti. Zaxiradagi qoralamada kartochkaning qoidasi bo'm-bo'sh, ichida hech narsa yo'q. Rang ham, o'lcham ham yarim soniyada silliq o'zgarsin: qavslar ichiga transition yozing.",
      'Афиша готова, теперь билетная касса! Под мышкой карточка растёт и становится оранжевой, но и то и другое меняется мгновенно. В черновике из запасной копии правило карточки пустое, внутри ничего нет. Пусть и цвет, и размер меняются плавно за полсекунды: впиши в скобки transition.',
      'The showtimes are ready, now the ticket office! Under the mouse a card grows and turns orange, but both happen in an instant. In the draft from the backup, the card’s rule is empty, with nothing inside. Make both the color and the size change smoothly in half a second: write transition inside the braces.'),
    ask: L3("Rang ham, o'lcham ham yarim soniyada silliq o'zgarsin", 'Пусть цвет и размер меняются плавно за полсекунды', 'Make the color and the size change smoothly in half a second'),
    ok: L3("Ana, kassa ochildi! Kartochka endi boshdan-oyoq silliq o'zgaryapti.",
      'Вот и касса открыта! Теперь карточка меняется плавно вся целиком.',
      'And the ticket office is open! Now the whole card changes smoothly.'),
    hints: [
      L3("hover qoidasiga qarang-chi: unda bitta emas, ikkita narsa o'zgaryapti. Ikkalasini birdaniga silliq qiladigan so'zni esingizdami?",
        'Посмотри на правило с hover: в нём меняются сразу две вещи. Помнишь слово, которое делает плавным всё сразу?',
        'Look at the hover rule: two things change there at once. Remember the word that makes everything smooth at once?'),
      L3("Bu so'z all, inglizchada «hammasi» degani. U transition qatorida xususiyat nomining o'rniga turadi.",
        'Это all, то есть «всё». В строке transition оно стоит вместо имени свойства.',
        'It’s all, meaning “everything”. In a transition line it stands in place of a property name.'),
      L3("Hamma o'zgarishni birga silliq qiladigan so'z namunada ham bor: u xususiyat nomi o'rnida yozilgan. Qatoringizga shu so'zni qo'ying, vaqt yarim soniya bo'lsin.",
        'Слово, которое делает плавными все изменения сразу, есть и в образце: оно записано на месте имени свойства. Поставь его в свою строку, время пусть будет полсекунды.',
        'The word that makes every change smooth at once is in the example too: it’s written where a property name would be. Put it in your line, and let the time be half a second.')
    ],
    no: L3("Kartochka baribir sakrab o'zgaryapti: qavslar ichida transition yo'q.",
      'Карточка всё равно меняется рывком: в скобках нет transition.',
      'The card still changes with a jump: there’s no transition inside the braces.'),
    onlyTf: L3("O'lcham silliq bo'ldi, lekin rang hali sakrab almashyapti. Rang ham silliq bo'lsin desangiz, xususiyat nomi o'rniga all yozing.",
      'Размер стал плавным, а цвет всё ещё прыгает. Чтобы цвет тоже стал плавным, напиши all.',
      'The size is smooth now, but the color still jumps. To make the color smooth too, write all.'),
    onlyBg: L3("Rang silliq bo'ldi, o'lcham sakrayapti. Ikkalasini birga silliq qilish uchun bitta so'z yetadi: all.",
      'Цвет стал плавным, а размер прыгает. Чтобы сделать плавными оба сразу, хватит одного слова: all.',
      'The color is smooth now, but the size jumps. One word is enough to make both smooth at once: all.'),
    prop: L3("transition qatorida kartochkada o'zgarmaydigan xususiyat yozilgan. Kartochkada o'lcham bilan rang o'zgaradi: ikkalasi uchun all yozing.",
      'В transition стоит другое свойство. У карточки меняются размер и цвет: для всего сразу напиши all.',
      'transition names a different property. The card’s size and color change: write all for everything.'),
    time: L3("Hammasi silliq o'zgaryapti, faqat vaqti boshqacha. Bizga yarim soniya kerak: nol butun o'ndan besh va s harfi.",
      'Всё плавно, но время другое. Нужно полсекунды: ноль целых пять десятых и буква s.',
      'Everything is smooth, but the time is different. We need half a second: zero point five and the letter s.'),
    drill: L3("endi kartochka sekin, ikki soniyada o'zgarsin", 'теперь пусть карточка меняется медленно, за две секунды', 'now make the card change slowly, in two seconds'),
    drillNo: L3("Qarang-chi: kartochka ikki soniyada o'zgarmayapti. Ikki soniya ikki raqami va s harfi bo'ladi, all so'zi joyida qolsin.",
      'Смотри: карточка меняется не за две секунды. Две секунды — это двойка и буква s, а all оставь на месте.',
      'Look: the card doesn’t change in two seconds. Two seconds is a two and the letter s, and keep all in place.')
  },
  t3: {
    eyebrow: L3("Joylar", 'Места', 'Seats'),
    say: L3("Chiptani qaysi joyga olamiz? Zal sxemasi shunday: uchta joy turibdi. Sichqoncha kelsa, joy yashil bo'ladi, lekin rang bir zumda almashyapti. Bu safar kattalashish yo'q, faqat fon o'zgaradi. Qaysi xususiyat silliq bo'lishini o'zingiz ayting: qoidani boshidan oxirigacha yozasiz. Joyning class nomi pastdagi HTML kodida ko'rinib turibdi.",
      'На какое место берём билет? Схема зала такая: три места. Под мышкой место становится зелёным, но цвет меняется мгновенно. В этот раз размер не растёт, меняется только фон. Какое свойство должно стать плавным, ты называешь в правиле: оно пишется целиком твоими руками. Имя класса места видно в HTML-коде внизу.',
      'Which seat do we book the ticket for? The hall map looks like this: three seats. Under the mouse a seat turns green, but the color changes in an instant. This time the size doesn’t grow, only the background changes. You name which property should become smooth: you write the whole rule. The seat’s class name is in the HTML code below.'),
    ask: L3("Joy rangi bir soniyada silliq o'zgarsin", 'Пусть место меняет цвет плавно, за секунду', 'Make the seat change color smoothly, in one second'),
    ok: L3("Qoyil, joylar asta-sekin yashil tusga kirmoqda! Xususiyatni nomi bilan aytganingiz ish berdi.",
      'Красота! Места плавно зеленеют. Свойство названо по имени, и это сработало.',
      'Nicely done! The seats turn green smoothly. Naming the property worked.'),
    hints: [
      L3("Sichqoncha kelganda joyning nimasi o'zgaryapti: o'lchamimi, rangimi? Aynan o'sha narsa silliq bo'lishi kerak.",
        'Что меняется у места под мышкой: размер или цвет? Именно это и должно стать плавным.',
        'What changes on a seat under the mouse: the size or the color? That’s exactly what should become smooth.'),
      L3("Joyning orqa foni yashil bo'lyapti, demak, silliq bo'ladigan narsa fonning rangi. Fon rangining xususiyat nomini CSS darslaridan bilasiz: transition qatorida aynan o'sha nom turadi.",
        'Фон места становится зелёным, значит, плавным должен стать цвет фона. Имя этого свойства ты знаешь из уроков CSS: именно оно и стоит в transition.',
        'The seat’s background turns green, so the background color is what should become smooth. You know that property’s name from the CSS lessons: that’s the name that goes into transition.'),
      L3("Qoida qisqa: transition, keyin o'zgaradigan xususiyat, keyin vaqt. Bu yerda xususiyat background-color, vaqt bir soniya. Shuni joyning o'z qoidasiga yozing-da, «Tekshirish»ni bosing.",
        'Правило короткое: transition, потом меняющееся свойство, потом время. Здесь свойство — background-color, время — одна секунда. Напиши это в правило самого места и нажми «Проверить».',
        'The rule is short: transition, then the property that changes, then the time. Here the property is background-color and the time is one second. Write that in the seat’s own rule and tap Check.')
    ],
    no: L3("Joy rangni hali ham bir zumda almashtiryapti: uning o'z qoidasida transition yo'q.",
      'Место всё равно зеленеет мгновенно: в его собственном правиле нет transition.',
      'The seat still turns green in an instant: its own rule has no transition.'),
    hover: L3("Transition qatori hover qoidasiga tushib qolgan: u faqat sichqoncha ustida ishlaydi. Qatorni joyning o'z qoidasiga yozing.",
      'Строка transition стоит в правиле с hover, а оно работает только пока мышка сверху. Напиши строку в правило самого места.',
      'The transition line is in the hover rule, and that works only while the mouse is on the seat. Write the line in the seat’s own rule.'),
    prop: L3("Joy faqat rang almashtiryapti, transition qatorida boshqa xususiyat nomi yozilgan. Fon rangining nomini yozing, hammasi uchun all ham ishlaydi.",
      'Место меняет только цвет, а в transition названо другое свойство. Напиши имя цвета фона, для всего сразу подойдёт и all.',
      'The seat only changes color, but transition names a different property. Write the background color’s name, and all works for everything too.'),
    time: L3("Rang silliq o'zgaryapti, faqat vaqti boshqa. Bizga bir soniya kerak.",
      'Цвет меняется плавно, но время другое. Нужна одна секунда.',
      'The color changes smoothly, but the time is different. We need one second.'),
    drill: L3("endi joylar rangni sekin, ikki soniyada almashtirsin", 'теперь пусть места меняют цвет медленно, за две секунды', 'now let the seats change color slowly, in two seconds'),
    drillNo: L3("Vaqtga bir qarang: ikki soniya ikki raqami va s harfi bo'ladi. Xususiyat nomiga tegmang.",
      'Загляни во время: две секунды — это двойка и буква s. Имя свойства не трогай.',
      'Take a look at the time: two seconds is a two and the letter s. Don’t touch the property name.')
  },
  t4: {
    eyebrow: L3("Plakatlar", 'Плакаты', 'Posters'),
    say: L3("Oxirgi sahifada plakatlar bor, zaxiradan olganimda bir narsa ko'zimga tashlandi: transition qatori hover qoidasining ichida turibdi. Sichqonchani plakat ustiga olib boring: u silliq kattalashadi. Endi olib keting: plakat birdan sakrab qaytyapti! Plakat ikki tomonga ham silliq yursin: transition qatorini kerakli joyga ko'chiring.",
      'На последней странице плакаты. Когда я достал их из запасной копии, мне кое-что бросилось в глаза: строка transition лежит внутри правила с hover. Наведи мышку на плакат: он плавно растёт. А теперь убери мышку: плакат резко прыгает назад! Пусть плакат плавно двигается в обе стороны: перенеси строку transition куда нужно.',
      'The last page has the posters. When I pulled them out of the backup, something caught my eye: the transition line sits inside the hover rule. Move the mouse over a poster: it grows smoothly. Now move it away: the poster jumps back at once! Make the poster move smoothly both ways: move the transition line to where it belongs.'),
    ask: L3("Plakat borganda ham, qaytganda ham silliq yursin", 'Пусть плакат плавно растёт и плавно возвращается', 'Make the poster grow smoothly and come back smoothly'),
    ok: L3("Topdingiz! Endi plakat sichqoncha ketganda ham silliq qaytyapti. Transition o'z joyiga tushdi.",
      'Получилось! Теперь плакат плавно возвращается, когда мышка уходит. Transition встал на своё место.',
      'You got it! Now the poster comes back smoothly when the mouse leaves. The transition is where it belongs.'),
    hints: [
      L3("Sichqoncha ketganda hover qoidasi o'chib qoladi. Transition qatori u bilan birga ketmasligi uchun qaysi qoidada turishi kerak?",
        'Когда мышка уходит, правило с hover выключается. В каком правиле должна стоять строка transition, чтобы не уйти вместе с ним?',
        'When the mouse leaves, the hover rule switches off. Which rule should the transition line be in, so it doesn’t leave with it?'),
      L3("Plakatning o'z qoidasi doim ishlab turadi. Shuning uchun transition qatori shu qoidaga tushishi kerak. Hover qoidasida faqat o'zgarishning o'zi qolsin.",
        'Собственное правило плаката работает всегда. Поэтому строка transition должна лежать в нём, а в правиле с hover остаётся только само изменение.',
        'The poster’s own rule works all the time. So the transition line belongs in it, and the hover rule keeps only the change itself.'),
      L3("Ikki ish qiling: oldin transition qatorini hover qoidasidan o'chiring, keyin plakat uchun yangi qoida oching-da, shu qatorni unga yozing. Kod ostidagi namunada ham qoidalar xuddi shunday ikkiga bo'lingan.",
        'Сделай два шага: сначала убери строку transition из правила с hover, потом открой новое правило для плаката и впиши её туда. В образце под кодом правила тоже разделены на два.',
        'Do two things: first remove the transition line from the hover rule, then open a new rule for the poster and write it there. In the example under the code, the rules are split in two the same way.')
    ],
    no: L3("Transition qatori hover qoidasida qolib ketibdi. Uni o'sha yerdan olib, plakatning o'z qoidasiga yozing.",
      'Строка transition осталась в правиле с hover. Убери её оттуда и впиши в собственное правило плаката.',
      'The transition line stayed in the hover rule. Take it out of there and write it in the poster’s own rule.'),
    lost: L3("Plakatni kattalashtiradigan qator yo'qolibdi. Uni o'chirmang: hover qoidasida o'zgarish qolsin, faqat transition qatori boshqa joyga o'tsin.",
      'Строка, которая увеличивает плакат, пропала. Её стирать не нужно: в правиле с hover должно остаться изменение, а строка transition переезжает.',
      'The line that enlarges the poster is gone. Don’t erase it: the hover rule should keep the change, and only the transition line moves.'),
    none: L3("Qator o'chib ketdi, endi plakatda transition umuman yo'q. Uni o'chirmang, plakatning o'z qoidasiga ko'chiring.",
      'Строка стёрта, и теперь у плаката вообще нет transition. Не стирай её, а перенеси в правило самого плаката.',
      'The line is erased, so now the poster has no transition at all. Don’t erase it, move it to the poster’s own rule.'),
    prop: L3("Plakat kattalashadi, transition qatorida boshqa nom yozilgan. Hover qoidasida o'zgaradigan xususiyatni yozing.",
      'Плакат увеличивается, а в transition названо другое. Напиши свойство, которое меняется в правиле с hover.',
      'The poster grows, but transition names something else. Write the property that changes in the hover rule.'),
    time: L3("Silliq ishlayapti, faqat vaqt boshqacha: qoralamada yarim soniya yozilgan edi. Uni o'zgartirmay, shundayligicha qoldiring.",
      'Плавно, но время другое: в черновике была полсекунды. Не меняй его, оставь как было.',
      'It’s smooth, but the time is different: the draft had half a second. Don’t change it, leave it as it was.'),
    drill: L3("endi yurak tugmasi uchun ham shuni qiling", 'теперь сделай то же для кнопки с сердечком', 'now do the same for the heart button'),
    drillNo: L3("Qaytganda yurak tugmasi sakrayapti. Tugmaning o'z qoidasida transition bo'lsin, hover qoidasida faqat kattalashish qolsin.",
      'При возврате сердечко прыгает. Пусть transition будет в правиле самой кнопки, а в правиле с hover останется только увеличение.',
      'The heart jumps on the way back. Let the transition be in the button’s own rule, and keep only the growing in the hover rule.')
  },
  e1: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Esingizdami, boshida tugma sakramay, sekin-asta kattalashardi? Endi shu silliqlikni o'zingiz qaytardingiz: plakatlarga qarang-chi, sichqoncha kelsa ham, ketsa ham silliq!", 'Помнишь, в начале кнопка плавно росла, а не прыгала? Теперь эта плавность снова на сайте, её вернули твои правила: посмотри на плакаты, они плавные и когда мышка приходит, и когда уходит!', 'Remember, at the start the button grew smoothly instead of jumping? Now you brought that smoothness back yourself: look at the posters, they’re smooth both when the mouse comes and when it leaves!') },
      { k: 'a', text: L3("Oldin vaqtni almashtirdingiz: transition qatorida soniyalar qancha kam bo'lsa, tugma shuncha tez o'zgaradi.", 'Сначала время: чем меньше секунд в строке transition, тем быстрее меняется кнопка.', 'First you changed the time: the fewer seconds in the transition line, the faster the button changes.') },
      { k: 'b', text: L3("Keyin hamma o'zgarishni birdaniga silliq qilish uchun xususiyat nomi o'rniga all yozdingiz.", 'Потом all: оно стоит вместо имени свойства, и все изменения становятся плавными сразу.', 'Then you wrote all instead of a property name, to make every change smooth at once.') },
      { k: 'c', text: L3("Joylarda xususiyatni nomi bilan aytdingiz: background-color rang almashishini silliq qildi.", 'У мест свойство названо по имени: background-color сделал плавной смену цвета.', 'On the seats you named the property: background-color made the color change smooth.') },
      { k: 'd', text: L3("Plakatlarda transition qatori hover ichidan chiqib, plakatning o'z qoidasiga o'tdi. Shunda plakat ikki tomonga ham silliq yuradi.", 'У плакатов строка transition вышла из hover в собственное правило плаката. Теперь плакат плавный в обе стороны.', 'On the posters the transition line moved out of hover into the poster’s own rule. Now the poster is smooth both ways.') },
      { k: null, text: L3("Barakalla! Hozircha tugmalar vaqtni faqat soniyalarda sanayapti. Keyingi darsda millisoniyalarni, tezlikni va o'zingizning tugmangizni qo'shamiz. Davom etamiz!", 'Молодец! Пока время считается только в секундах. На следующем уроке добавим миллисекунды, скорость и твою собственную кнопку. Идём дальше!', 'Well done! So far the time is counted only in seconds. In the next lesson we’ll add milliseconds, speed and your own button. Let’s go on!') }
    ],
    roles: {
      a: L3("vaqt soniyalarda", 'время в секундах', 'time in seconds'),
      b: L3("all: hammasi silliq", 'all: всё плавно', 'all: everything smooth'),
      c: L3("xususiyat nomi bilan", 'свойство по имени', 'a property by name'),
      d: L3("transition o'z qoidasida", 'transition в своём правиле', 'transition in its own rule')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// E1 · ВЫВОД ЧАСТИ 1: четыре вкладки горят, на странице — плакаты ученика и его два правила; плашки загораются за речью.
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
