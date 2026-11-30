// Практика 8 «Магазин игр Коди», ЧАСТЬ 1: углы и тени (tools/cssp/build-parts.mjs, 28.11.2026).
// Тема — часть 1 урока 8: border-radius (px и проценты: квадрат + 50% = круг) и box-shadow (четыре части, тень только
// снизу). Полосы по сторонам (border-left…) и поломки карточек — это часть 2, поэтому в хуке и заданиях их нет.
// Хук — вопрос-догадка «что пропадёт первым: углы или тень?» (пропадает всё сразу), тексты — на четыре страницы.
// Задания: т1 углы 16px (прежнее, рамка в строке), т2 тень только снизу (прежнее, рамка в пустой строке правила),
// т3 НОВОЕ — аватар-квадрат сделать кругом (правило целиком, 50%), т4 НОВОЕ — одно правило с двумя строками
// (углы 20px и тень снизу). Вывод E1 — страница корзины с правилом ученика и умения; дальше — часть 2.

Object.assign(P8, {
  profile: L3("Profil", 'Профиль', 'Profile'),
  master: L3("Robo ustasi · 5-daraja", 'Мастер роботов · 5 уровень', 'Robot master · level 5'),
  medal: L3("Birinchi g'alaba medali", 'Медаль за первую победу', 'First win medal'),
  cart: L3("Savat", 'Корзина', 'Cart')
});
// Квадратные коробки для заданий про круг: сто на сто пикселей, цвет — чтобы форма была видна.
PR.base += '.avatar,.nishon{width:100px;height:100px;margin:10px 6px}.avatar{background-color:orange}.nishon{background-color:teal}';

const p8Avatar = (pk) => '<h1>' + pk(P8.profile) + '</h1><div class="avatar"></div><p>' + pk(P8.master) + '</p>';
const p8Badge = (pk) => '<h1>' + pk(P8.profile) + '</h1><div class="nishon"></div><p>' + pk(P8.medal) + '</p>';
const p8Cart = p8Page(P8.cart, [[P8.city, P8.p30], [P8.foot, P8.p20]]);
// Все четыре угла — не меньше половины стороны (50% или 50px и больше): коробка сто на сто стала кругом.
const p8Corners = (D, sel) => ['top-left', 'top-right', 'bottom-right', 'bottom-left'].map((c) => D.cs(sel, 'border-' + c + '-radius'));
const p8Full = (v) => /(%|px)$/.test(v) && parseFloat(v) >= 50;

// Четыре страницы части 1: новинки, спорт (прежние), профиль и корзина (новые).
PR.tabs.splice(0, PR.tabs.length,
  { ico: 'game', c: '#7C5CFA', name: P8.news, file: 'yangi.html' },
  { ico: 'ball', c: '#0FA38E', name: P8.sport, file: 'sport.html' },
  { ico: 'paw', c: '#F59E0B', name: P8.profile, file: 'profil.html' },
  { ico: 'cart', c: '#FA4F28', name: P8.cart, file: 'savat.html' }
);
// Хук открыт на первой вкладке — «Новинки»; до сбоя у карточек два украшения в одном правиле (линии слева — в части 2).
PR.hook = {
  page: p8Page(P8.news, [[P8.race, P8.p25], [P8.city, P8.p30]]),
  css: ['  .karta {', '    border-radius: 16px;', '    box-shadow: 0px 6px 12px silver;', '  }']
};
// «Своя» страница части 1 — корзина: код из т4 попадает в вывод и в артефакт.
PR.ownPage = p8Cart;
PR.ownDefault = '.karta {\n  border-radius: 20px;\n  box-shadow: 0px 6px 12px gray;\n}';

PR.tasks.splice(2, 3,
  // Т3 · НОВОЕ: правило целиком, угол в процентах — квадратный аватар становится кругом.
  (pk) => cpTask(3, {
    kind: 'write-rule', code0: '', answer: '.avatar {\n  border-radius: 50%;\n}',
    page: p8Avatar,
    htmlAid: (pk2) => ['<h1>' + pk2(P8.profile) + '</h1>', '<div class="avatar"></div>', '<p>' + pk2(P8.master) + '</p>'],
    goal: (D) => {
      const rs = p8Corners(D, '.avatar');
      return rs.every(p8Full) ? null : rs.every((r) => parseFloat(r) === 0) ? C.t3.no : C.t3.other;
    },
    sample: ['.logo {', '  border-radius: 50%;', '}'],
    drill: { page: p8Badge, given: [], code0: '', answer: '.nishon {\n  border-radius: 50%;\n}',
      htmlAid: (pk2) => ['<h1>' + pk2(P8.profile) + '</h1>', '<div class="nishon"></div>', '<p>' + pk2(P8.medal) + '</p>'],
      goal: (D) => (p8Corners(D, '.nishon').every(p8Full) ? null : C.t3.drillNo) }
  }),
  // Т4 · НОВОЕ: одно правило, две строки — углы 20px и тень только снизу; значения названы в задании.
  (pk, store) => cpTask(4, {
    kind: 'write-rule', code0: '', answer: '.karta {\n  border-radius: 20px;\n  box-shadow: 0px 6px 12px gray;\n}',
    page: p8Cart,
    htmlAid: (pk2) => ['<h1>' + pk2(P8.cart) + '</h1>', '<div class="karta">' + pk2(P8.city) + '</div>', '<div class="karta">' + pk2(P8.foot) + '</div>'],
    goal: (D) => {
      const r = p8Rad(D, '.karta'), s = p8Sh(D, '.karta');
      if (r === '0px') return C.t4.needRad;
      if (!s) return C.t4.needShadow;
      if (r !== '20px') return C.t4.no;
      if (s.y <= 0) return C.t4.up;
      return s.x !== 0 ? C.t4.side : null;
    },
    sample: ['.quti {', '  border-radius: 10px;', '  box-shadow: 0px 3px 6px silver;', '}'],
    drill: { page: p8Banner, given: [], code0: '', answer: '.banner {\n  border-radius: 30px;\n  box-shadow: 0px 8px 16px gray;\n}',
      htmlAid: (pk2) => ['<h1>' + pk2(P8.news) + '</h1>', '<div class="banner">' + pk2(P8.banner) + '</div>'],
      goal: (D) => { const s = p8Sh(D, '.banner'); return p8Rad(D, '.banner') === '30px' && s && s.x === 0 && s.y > 0 ? null : C.t4.drillNo; } },
    onSolved: (st) => store.set('myCss', st.code.trim())
  })
);

Object.assign(UI, {
  finishP1: L3("Amaliyotni tugatish", 'Завершить практику', 'Finish the practice'),
  nextPart: L3("Keyingi dars: chiziqlar va buzilgan qoidalar", 'Следующий урок: линии по сторонам и поломки', 'Next lesson: lines on the sides and broken rules')
});

// ── Тексты. Звучат: say, broke, done, ok, hints, no …; печатаются: eyebrow, ask, roles. ──
// Образцы третьей ступени у заданий — разные ходы: т1 шаг, т2 что в образце, т3 короткое правило, т4 вопрос.
// Прежние т1 и т2 — те же задания (правила и страницы в p08.jsx), тексты переписаны под часть 1.
for (const key of Object.keys(C)) delete C[key];
Object.assign(C, {
  s1: {
    eyebrow: L3("O'yinlar do'koni", 'Магазин игр', 'Game store'),
    say: L3("Kecha o'yinlar do'konimdagi kartochkalarga qarab, bir xaridor: «Xuddi haqiqiy quti-ku!» dedi. Rost ham, burchaklari yumaloq, ostida esa yumshoq soya turibdi. Bugun do'konga yangi o'yinlar keldi, shuning uchun saytni yangilayman. Sizningcha, yangilanganda qaysi biri birinchi yo'qoladi: burchaklarmi yoki soyami? «Yangilash»ni bosib, ko'ramiz!",
      'Вчера, глядя на карточки в моём магазине игр, один покупатель сказал: «Прямо как настоящие коробки!» И правда: углы круглые, а снизу мягкая тень. Сегодня в магазин пришли новые игры, поэтому я обновлю сайт. Как думаешь, что пропадёт первым: углы или тень? Нажми «Обновить», и посмотрим!',
      'Yesterday, looking at the cards in my game store, a customer said: “They look just like real boxes!” And it’s true: the corners are round and there’s a soft shadow underneath. New games arrived today, so I’m updating the site. What do you think will vanish first: the corners or the shadow? Tap “Refresh” and we’ll see!'),
    broke: L3("Ikkalasi birdan yo'qoldi! Kod butunlay o'chib ketibdi, kartochkalar oddiy yassi to'rtburchaklarga aylanib qoldi. Tepadagi yorliqlar ham xira tortdi.",
      'Исчезли оба сразу! Код стёрся полностью, карточки стали простыми плоскими прямоугольниками. Вкладки сверху тоже погасли.',
      'Both vanished at once! The code got erased completely, and the cards turned into plain flat rectangles. The tabs at the top went dark too.'),
    done: L3("Demak, ikkalasi ham bir zumda ketar ekan. Lekin HTML joyida: nomlar ham, narxlar ham turibdi. Darsda ikkita bezakni o'rgandingiz-ku: burchakni yumaloqlash va soya berish. Do'konning to'rtta sahifasini ana shu ikki bezak bilan bittalab qaytaramiz, kodni esa siz yozasiz.",
      'Значит, исчезают они оба в один миг. Но HTML на месте: названия и цены тоже. На уроке мы разобрали два украшения: скругление углов и тень. Этими двумя вернём четыре страницы магазина по одной, а код пишешь ты.',
      'So both vanish in an instant. But the HTML is fine: the names and prices are still there. In the lesson we went through two decorations: rounded corners and a shadow. With those two we’ll bring back the store’s four pages one by one, and you write the code.'),
    ask: L3("«Yangilash» tugmasini bosing", 'Нажми «Обновить»', 'Tap “Refresh”'),
    askDone: L3("Burchak va soya: to'rtta sahifa, kodni siz yozasiz", 'Углы и тень: четыре страницы, код пишешь ты', 'Corners and shadows: four pages, you write the code')
  },
  t1: {
    eyebrow: L3("Yangi o'yinlar", 'Новинки', 'New games'),
    say: L3("Birinchi sahifa: yangi o'yinlar. Qoralamadan bitta qoida saqlanib qolibdi, lekin unda burchak nol piksel turibdi, shuning uchun kartochkalar hali o'tkir. Burchaklarni o'n olti piksel yumaloqlang: qoidadagi sonni almashtirsangiz bas.",
      'Первая страница: новинки. От черновика осталось одно правило, но в нём ноль пикселей, поэтому карточки пока острые. Скругли углы на шестнадцать пикселей: достаточно заменить число в правиле.',
      'The first page is new games. One rule is left from the draft, but it says zero pixels, so the cards are still sharp. Round the corners by sixteen pixels: just change the number in the rule.'),
    ask: L3("Kartochka burchaklarini 16px yumaloqlang", 'Скругли углы карточек на 16px', 'Round the card corners by 16px'),
    ok: L3("Qarang, kartochkalar yumshab qoldi! Nol o'rniga o'n olti turibdi-yu, burchaklar darrov yumaloqlandi.",
      'Смотри, карточки смягчились! Вместо нуля теперь шестнадцать, и углы сразу стали круглыми.',
      'Look, the cards softened! Sixteen stands in place of zero, and the corners turned round right away.'),
    hints: [
      L3("Qoidada bitta son bor, u burchak qanchalik yumaloq bo'lishini aytadi. Hozir u nechta, qarang-chi?",
        'В правиле одно число: оно говорит, насколько круглым будет угол. Сколько там сейчас, посмотри?',
        'The rule has one number: it says how round the corner will be. What is it right now, take a look?'),
      L3("Son qancha katta bo'lsa, burchak shuncha yumshoq bo'ladi. Hozir u yerda nol piksel turibdi, demak, burchak umuman yumaloqlanmagan.",
        'Чем больше число, тем мягче угол. Сейчас там ноль пикселей, значит, угол вообще не скруглён.',
        'The bigger the number, the softer the corner. Right now it says zero pixels, so the corner isn’t rounded at all.'),
      L3("Sizga o'n olti kerak. Ramkadagi nolni o'zgartiring, px esa joyida qolsin, keyin «Tekshirish»ni bosing.",
        'Тебе нужно шестнадцать. Поменяй ноль в рамке, а px оставь на месте, потом нажми «Проверить».',
        'You need sixteen. Change the zero in the box, keep the px, then tap Check.')
    ],
    no: L3("Hechqisi yo'q! Burchaklar o'tkirligicha turibdi. Qoidadagi nolni o'n olti piksel bilan almashtiring.",
      'Ничего страшного! Углы всё ещё острые. Замени ноль в правиле на шестнадцать пикселей.',
      'No worries! The corners are still sharp. Replace the zero in the rule with sixteen pixels.'),
    other: L3("Oz qoldi! Burchaklar yumaloqlandi, faqat son boshqacha chiqdi. Bizga aynan o'n olti piksel kerak.",
      'Почти! Углы скруглились, только число другое. Нам нужно ровно шестнадцать пикселей.',
      'Almost! The corners are round, only the number is different. We need exactly sixteen pixels.'),
    drill: L3("endi banner burchaklarini 24px yumaloqlang", 'теперь скругли углы баннера на 24px', 'now round the banner’s corners by 24px'),
    drillNo: L3("Bannerga qaysi son yarashadi? Yigirma to'rt piksel: qoidadagi sonni shunga almashtiring.",
      'Какое число подойдёт баннеру? Двадцать четыре пикселя: замени число в правиле на это.',
      'Which number suits the banner? Twenty-four pixels: change the number in the rule to that.')
  },
  t2: {
    eyebrow: L3("Sport o'yinlari", 'Спорт', 'Sports games'),
    say: L3("Navbat sport sahifasida. Burchak qoidasini oldingi sahifadan ko'chirib qo'ydim, mana, tepada xira turibdi. Lekin kartochkalar sahifaga yopishib qolgandek tuyuladi. Ularga soya bering, faqat soya pastga tushsin: bo'sh qoidaning ichiga xususiyat bilan qiymatni yozing.",
      'Теперь страница спорта. Правило углов я скопировал с прошлой страницы, вот оно, тусклое, сверху. Но карточки всё равно будто приклеены к странице. Дай им тень, и пусть она падает только вниз: впиши в пустое правило свойство и значение.',
      'Now the sports page. I copied the corners rule from the previous page, there it is, dimmed, at the top. But the cards still look glued to the page. Give them a shadow that falls only down: write a property and a value in the empty rule.'),
    ask: L3("Kartochkalarga faqat pastga tushadigan soya bering", 'Дай карточкам тень только снизу', 'Give the cards a shadow only below'),
    ok: L3("Ana, kartochkalar sal ko'tarildi: pastida yumshoq soya paydo bo'ldi.",
      'Вот, карточки слегка приподнялись: снизу легла мягкая тень.',
      'There, the cards lifted a little: a soft shadow settled underneath.'),
    hints: [
      L3("Soya qaysi xususiyatdan chiqadi? Uning qiymatida to'rtta bo'lak bor edi, esingizdami?",
        'Каким свойством задают тень? В её значении четыре части: какие, помнишь?',
        'Which property sets a shadow? Its value has four parts: do you remember them?'),
      L3("Bu box-shadow. Birinchi son soyani o'ngga suradi, shuning uchun u nol bo'lsin. Ikkinchi son pastga suradi, masalan, olti piksel. Keyin xiralik bilan rang keladi.",
        'Это box-shadow. Первое число сдвигает тень вправо, пусть будет ноль. Второе сдвигает вниз, например шесть пикселей. Потом размытие и цвет.',
        'It’s box-shadow. The first number moves the shadow right, make it zero. The second moves it down, like six pixels. Then the blur and the color.'),
      L3("Kod ostidagi sarlavhaga qarang: unga soya faqat pastdan tushyapti. Birinchi son nol, ikkinchisi noldan katta. Kartochkalarga ham shunday soya yozing-da, «Tekshirish»ni bosing.",
        'Посмотри на заголовок под кодом: тень у него падает только вниз. Первое число ноль, второе больше нуля. Напиши такую же тень для карточек и нажми «Проверить».',
        'Look at the heading under the code: its shadow falls only down. The first number is zero, the second is above zero. Write the same kind of shadow for the cards and tap Check.')
    ],
    no: L3("Qarang-chi, kartochkalar tagida soya yo'q. Soyani box-shadow beradi.",
      'Смотри-ка, у карточек снизу нет тени. Тень задаёт box-shadow.',
      'Look, the cards have no shadow underneath. box-shadow sets the shadow.'),
    side: L3("Soya yon tomonga ham chiqib ketibdi. Uni o'ngga birinchi son suradi: soya faqat pastda qolsin desangiz, u nol bo'lsin.",
      'Тень ушла и вбок. Вправо её двигает первое число: чтобы тень была только снизу, пусть оно будет ноль.',
      'The shadow went sideways too. The first number moves it right: for a shadow only below, make it zero.'),
    up: L3("Soya pastga tushmayapti-ku. Uni pastga ikkinchi son suradi, demak, u noldan katta bo'lishi kerak.",
      'Ведь тень не опускается вниз. Вниз её двигает второе число, значит, оно должно быть больше нуля.',
      'The shadow doesn’t go down, you see. The second number moves it down, so it must be above zero.'),
    drill: L3("endi bannerga ham faqat pastki soya bering", 'теперь дай и баннеру тень только снизу', 'now give the banner a shadow only below too'),
    drillNo: L3("Banner tagida soya ko'rinmayapti. Birinchi son nol bo'lsin, ikkinchisi esa noldan katta.",
      'У баннера снизу тени пока нет. Первое число ноль, а второе больше нуля.',
      'The banner has no shadow below yet. The first number is zero, and the second is above zero.')
  },
  t3: {
    eyebrow: L3("Profil", 'Профиль', 'Profile'),
    say: L3("Profil sahifasida o'yinchining rasmi uchun kvadrat quti turibdi: eni ham, bo'yi ham yuz piksel. Ilovalarda esa bunday rasmlar doira bo'ladi. Darsda burchakni foizda ham berishni ko'rgan edik, esingizdami? Qutini to'liq doira qiling, qoidani boshidan oxirigacha o'zingiz yozing.",
      'На странице профиля для фото игрока стоит квадратная коробка: и ширина, и высота по сто пикселей. А в приложениях такие фото круглые. На уроке мы задавали угол в процентах, помнишь? Сделай коробку кругом, а правило напиши целиком сам.',
      'On the profile page there’s a square box for the player’s photo: a hundred pixels wide and a hundred tall. In apps such photos are round. In the lesson we set a corner in percent, remember? Turn the box into a circle and write the whole rule yourself.'),
    ask: L3("Avatarni to'liq doira qiling", 'Сделай аватар кругом', 'Turn the avatar into a circle'),
    ok: L3("Doira chiqdi! Quti kvadrat edi, burchaklar esa yarmigacha yumaloqlandi, shuning uchun hammasi birlashib doira bo'ldi.",
      'Круг получился! Коробка была квадратной, а углы скруглились до середины, поэтому слились в круг.',
      'The circle is there! The box was square and the corners rounded all the way to the middle, so they merged into a circle.'),
    hints: [
      L3("Burchaklar bilan qaysi xususiyat shug'ullanardi? Kvadrat doiraga aylanishi uchun uni yana ishlatamiz.",
        'Каким свойством мы скругляли углы? Чтобы квадрат стал кругом, нужно снова применить его.',
        'Which property rounded our corners? To turn a square into a circle, we’ll use it again.'),
      L3("Burchakni piksel o'rniga foizda ham berish mumkin. Ellik foiz degani tomonning yarmi: shunda to'rtta burchak to'liq aylanib, doira chiqadi.",
        'Угол можно задать не только в пикселях, но и в процентах. Пятьдесят процентов — это половина стороны: тогда четыре угла скругляются полностью, и получается круг.',
        'A corner can be set not only in pixels but in percent. Fifty percent is half a side: then all four corners curve all the way and you get a circle.'),
      L3("Qisqasi, kvadrat quti ellik foiz bilan doiraga aylanadi. Selektor avatar class nomidan yasaladi: oldiga nuqta qo'ying-da, «Tekshirish»ni bosing.",
        'Коротко: у квадратной коробки пятьдесят процентов дают круг. Селектор делается из имени класса avatar, с точкой впереди. Напиши правило и нажми «Проверить».',
        'In short: for a square box, fifty percent makes a circle. The selector is the class name avatar with a dot in front. Write the rule and tap Check.')
    ],
    no: L3("Qani, doira qayerda? Quti hali kvadrat turibdi: burchaklarga hech narsa berilmagan. Ularni border-radius yumaloqlaydi.",
      'А где же круг? Коробка пока квадратная: углам ничего не задано. Их скругляет border-radius.',
      'So where’s the circle? The box is still square: the corners have nothing set. border-radius rounds them.'),
    other: L3("Burchaklar yumaloqlandi-yu, lekin doira chiqmadi: bu hali yumshoq burchakli kvadrat. Burchak tomonning yarmiga yetishi kerak.",
      'Углы скруглились, но круга нет: это пока квадрат с мягкими углами. Угол должен дойти до половины стороны.',
      'The corners are round, but there’s no circle yet: it’s still a square with soft corners. The corner must reach half the side.'),
    drill: L3("endi nishonni ham doira qiling", 'теперь и значок сделай кругом', 'now turn the badge into a circle too'),
    drillNo: L3("Nishon doiraga aylanmadi. Nima yetishmayapti: class nomining oldidagi nuqtami yoki foizmi? Burchak tomonning yarmiga yetishi kerak.",
      'Значок не стал кругом. Чего не хватает: точки перед именем класса или процентов? Угол должен дойти до половины стороны.',
      'The badge didn’t turn into a circle. What’s missing: the dot before the class name or the percent? The corner must reach half the side.')
  },
  t4: {
    eyebrow: L3("Savat", 'Корзина', 'Cart'),
    say: L3("Esingizdami, yangilanishdan oldin kartochkalarda burchak ham, soya ham birga turardi? Savat sahifasida ularni yana birga qaytaramiz: burchak yigirma piksel yumaloqlansin, soya esa faqat pastga tushsin. Qoida bitta bo'ladi, ichida esa ikkita qator. Kodni siz yozasiz, class nomi pastdagi HTML qatorlarida turibdi.",
      'Помнишь, до обновления у карточек были и углы, и тень сразу? На странице корзины вернём их снова вместе: углы скруглены на двадцать пикселей, а тень падает только вниз. Правило одно, а в нём две строки. Код пишешь ты, имя класса есть в HTML внизу.',
      'Remember, before the update the cards had both corners and a shadow together? On the cart page we’ll bring them back together: corners rounded by twenty pixels and a shadow falling only down. It’s one rule with two lines inside. You write the code, and the class name is in the HTML below.'),
    ask: L3("Bitta qoidada: 20px burchak va faqat pastga tushadigan soya", 'В одном правиле: углы 20px и тень только вниз', 'In one rule: 20px corners and a shadow only below'),
    ok: L3("Qoyil! Bitta qoida, ikkita qator, kartochkalar esa yana haqiqiy quti bo'lib qoldi.",
      'Браво! Одно правило, две строки, и карточки снова как настоящие коробки.',
      'Bravo! One rule, two lines, and the cards look like real boxes again.'),
    hints: [
      L3("Bitta qoidaga ikkita bezak qanday sig'adi? Ular jingalak qavslar ichiga alohida qatorlarga yoziladi. Oldin bittasini yozib oling.",
        'Как два украшения помещаются в одно правило? Их пишут в фигурных скобках, каждое с новой строки. Сначала напиши одно.',
        'How do two decorations fit in one rule? You write them inside the curly braces, each on a new line. Write one first.'),
      L3("Burchak uchun border-radius kerak: yigirma piksel. Soya uchun box-shadow: birinchi son nol, ikkinchisi noldan katta. Har bir qatordan keyin nuqtali vergul qo'ying.",
        'Для углов нужен border-radius на двадцать пикселей. Для тени нужен box-shadow: первое число ноль, второе больше нуля. После каждой строки ставь точку с запятой.',
        'Corners need border-radius of twenty pixels. The shadow needs box-shadow: the first number is zero, the second is above zero. Put a semicolon after each line.'),
      L3("Birinchi qatorning oxirida nima turishi kerak, esingizdami? Nuqtali vergul. Uni qo'yib, ikkinchi qatorni yozing-da, «Tekshirish»ni bosing.",
        'Что должно стоять в конце первой строки, помнишь? Точка с запятой. Поставь её, напиши вторую строку и нажми «Проверить».',
        'What goes at the end of the first line, remember? A semicolon. Put it there, write the second line and tap Check.')
    ],
    no: L3("Ikkala bezak ham joyida, lekin burchakning soni boshqacha chiqdi. Yigirma piksel yozing.",
      'Оба украшения на месте, но число у углов другое. Нужно двадцать пикселей.',
      'Both decorations are in place, but the corner number is different. We need twenty pixels.'),
    needRad: L3("Burchaklar yumaloqlanmabdi: border-radius qatorini yozing, qiymatida yigirma piksel bo'lsin.",
      'Углы не скруглены: напиши строку border-radius, пусть в ней будет двадцать пикселей.',
      'The corners aren’t rounded: write a border-radius line with twenty pixels in it.'),
    needShadow: L3("Burchaklar yumaloq, endi soya qoldi. box-shadow qatorini qo'shing: birinchi son nol, ikkinchisi noldan katta.",
      'Углы уже круглые, осталась тень. Добавь строку box-shadow: первое число ноль, второе больше нуля.',
      'The corners are already round, only the shadow is left. Add a box-shadow line: the first number is zero, the second is above zero.'),
    up: L3("Soya pastga tushmayapti: ikkinchi son noldan katta bo'lsin.",
      'Тень не опускается вниз: второе число должно быть больше нуля.',
      'The shadow doesn’t go down: the second number must be above zero.'),
    side: L3("Soya yonga ham chiqib ketdi: birinchi son nol bo'lsin.",
      'Тень ушла ещё и вбок: первое число пусть будет ноль.',
      'The shadow went sideways too: make the first number zero.'),
    drill: L3("endi bannerga 30px burchak va pastga tushadigan soya bering", 'теперь дай баннеру углы 30px и тень вниз', 'now give the banner 30px corners and a shadow below'),
    drillNo: L3("Bannerda ikkala qator ham bo'lishi kerak: burchak o'ttiz piksel, soya esa faqat pastga.",
      'У баннера должны быть обе строки: углы тридцать пикселей, а тень только вниз.',
      'The banner needs both lines: corners of thirty pixels and a shadow only down.')
  },
  e1: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Do'konning to'rtta sahifasi yana yumshoq va soyali! Boshida «qaysi biri birinchi yo'qoladi?» deb so'ragandim, esingizdami? Ikkalasi birdan ketgandi, sizning kodingiz esa ikkalasini ham qaytardi.",
        'Все четыре страницы магазина снова мягкие и с тенью! Помнишь, в начале я спрашивал, что пропадёт первым? Исчезли оба сразу, а вернул их твой код.',
        'All four store pages are soft and shadowed again! Remember, at the start I asked what would vanish first? Both went at once, and your code brought them back.') },
      { k: 'a', text: L3("Birinchi sahifada burchakni border-radius yumaloqladi: qiymat qancha katta bo'lsa, burchak shuncha yumshoq bo'ladi.",
        'На первой странице углы скруглил border-radius: чем больше число, тем мягче угол.',
        'On the first page border-radius rounded the corners: the bigger the number, the softer the corner.') },
      { k: 'b', text: L3("Soyani box-shadow beradi. Birinchi son uni o'ngga suradi, ikkinchisi pastga: soya faqat pastga tushsin desangiz, birinchi son nol bo'ladi.",
        'Тень даёт box-shadow. Первое число двигает её вправо, второе вниз: чтобы тень была только снизу, первое число ноль.',
        'The shadow comes from box-shadow. The first number moves it right and the second moves it down: for a shadow only below, the first number is zero.') },
      { k: 'c', text: L3("Profilda kvadrat quti ellik foiz bilan doiraga aylandi.",
        'В профиле квадратная коробка и пятьдесят процентов дали круг.',
        'On the profile page a square box and fifty percent made a circle.') },
      { k: 'd', text: L3("Savatda ikkita bezak bitta qoidaga sig'di. Undagi har bir qator nuqtali vergul bilan tugaydi.",
        'В корзине два украшения уместились в одном правиле. Каждая строка в нём заканчивается точкой с запятой.',
        'In the cart two decorations fit into one rule. Every line in it ends with a semicolon.') },
      { k: null, text: L3("Darsning boshidagi kartochka esingizdami? Uning chap tomonida to'q sariq chiziq ham bor edi. Uni keyingi darsda chizamiz, buzilgan qoidalarni ham tuzatamiz. Davom etamizmi?",
        'Помнишь карточку из начала урока? У неё слева была ещё оранжевая линия. Её мы нарисуем на следующем уроке, а заодно починим сломанные правила. Пойдём дальше?',
        'Remember the card from the start of the lesson? It had an orange line on the left too. We’ll draw it in the next lesson and fix some broken rules along the way. Shall we go on?') }
    ],
    roles: {
      a: L3("border-radius — burchak", 'border-radius — углы', 'border-radius — corners'),
      b: L3("box-shadow: o'ngga, pastga", 'box-shadow: вправо, вниз', 'box-shadow: right, down'),
      c: L3("doira: kvadrat va foiz", 'круг: квадрат и проценты', 'circle: a square and percent'),
      d: L3("ikki qator, bitta qoida", 'две строки, одно правило', 'two lines, one rule')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// E1 · ВЫВОД ЧАСТИ 1: четыре вкладки горят, на странице — корзина ученика и его правило; плашки загораются за речью.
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
