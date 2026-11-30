// Практика 6 «Игра Коди», ЧАСТЬ 2: высота, фото и поломки размеров (tools/cssp/build-parts.mjs, 28.11.2026).
// Тема — часть 2 урока 6: height, фото только с width (высота подстроится сама), поломки размеров (число без px, пробел).
// Хук — второе «обновление»: друг-тестер писал про растянутое фото и героя-«палку», Коди не поверил — и сбой повторился.
// Задания: т1 НОВОЕ — фото растянуто (width и height заданы вместе): оставить только width; т2 герой 100 на 100 (прежнее т3;
// доп. задача — высота полоски здоровья); т3 две поломки в карточке (прежнее т4); т4 свой уровень (прежнее т5).
// Вывод Fin — тот же экран, новый текст. Картинка — рисунок «ночное небо» (SVG, растягивается, как настоящий файл).

Object.assign(P6, {
  sky: L3("Osmon surati", 'Фото неба', 'Sky photo'),
  skyCap: L3("Tunda olingan surat", 'Снято ночью', 'Shot at night')
});
// Фото — ночное небо с луной: растянутая луна сразу видна. Размер файла 320 на 200, SVG растягивается по двум размерам.
const P6_SKY = "<svg xmlns='http://www.w3.org/2000/svg' width='320' height='200' viewBox='0 0 320 200' preserveAspectRatio='none'>" +
  "<rect width='320' height='200' fill='#1E1B4B'/><circle cx='238' cy='62' r='28' fill='#FDE68A'/>" +
  "<circle cx='54' cy='38' r='4' fill='#FFFFFF'/><circle cx='118' cy='84' r='3' fill='#FFFFFF'/><circle cx='168' cy='28' r='3' fill='#FFFFFF'/><circle cx='292' cy='132' r='3' fill='#FFFFFF'/>" +
  "<path d='M0 200V150Q80 112 160 150T320 142V200Z' fill='#16A34A'/></svg>";
const P6_PIC = 'data:image/svg+xml,' + encodeURIComponent(P6_SKY);
const p6Photo = (pk) => '<h1>' + pk(P6.sky) + '</h1><img src="' + P6_PIC + '" alt="' + pk(P6.sky) + '"><p>' + pk(P6.skyCap) + '</p>';
const p6PhotoHook = (pk) => '<h1>' + pk(P6.sky) + '</h1><img src="' + P6_PIC + '" alt="' + pk(P6.sky) + '"><div class="card">' + pk(P6.skyCap) + '</div>';

// Четыре страницы части 2: фото (новая), герой и магазин (прежние), своя.
PR.tabs.splice(0, PR.tabs.length,
  { ico: 'film', c: '#0FA38E', name: P6.sky, file: 'photo.html' },
  { ico: 'star', c: '#7C5CFA', name: P6.hero, file: 'hero.html' },
  { ico: 'cart', c: '#F59E0B', name: P6.shop, file: 'shop.html' },
  { ico: 'sun', c: '#E44D8A', name: P6.mine, file: 'my.html' }
);
// Хук открыт на первой вкладке части 2 — «Фото»: страница и вкладка совпадают (здесь высота уже пройдена).
PR.hook = {
  page: p6PhotoHook,
  css: ['  img { width: 180px; }', '  .card { width: 70%; height: 50px; }']
};

PR.tasks.splice(0, PR.tasks.length,
  // Т1 · НОВОЕ: фото растянуто — задано и width, и height. Оставить только width (высота подстроится сама).
  (pk) => cpTask(1, {
    kind: 'fix', single: true, code0: 'img { width: 180px; height: 180px; }', answer: 'img { width: 180px; }',
    page: p6Photo,
    goal: (D) => {
      const w = p6Last(D, 'img', 'width'), h = p6Last(D, 'img', 'height');
      const hOk = !h || /^auto$/i.test(h);
      if (p6Is(D, 'img', 'width', 180) && hOk) return null;
      if (!hOk) return w ? C.t1.no : C.t1.noW;
      return C.t1.width;
    },
    sample: ['.poster { width: 240px; }'],
    drill: { single: true, code0: 'img { width: 220px; height: 60px; }', answer: 'img { width: 220px; }',
      goal: (D) => { const w = p6Last(D, 'img', 'width'), h = p6Last(D, 'img', 'height'); return p6Is(D, 'img', 'width', 220) && (!h || /^auto$/i.test(h)) && w ? null : C.t1.drillNo; } }
  }),
  // Т2 · правило целиком: герой — квадрат 100×100 (width и height) (прежнее т3).
  (pk) => cpTask(2, {
    kind: 'write-rule', code0: '', answer: '.hero {\n  width: 100px;\n  height: 100px;\n}',
    page: p6Hero,
    htmlAid: (pk2) => ['<h1>' + pk2(P6.hero) + '</h1>', '<div class="hero">K</div>', '<p>' + pk2(P6.power) + '</p>', '<div class="hp"></div>'],
    goal: (D) => {
      const w = p6Is(D, '.hero', 'width', 100), h = p6Is(D, '.hero', 'height', 100);
      if (w && h) return null;
      if (w) return C.t2.needH;
      if (h) return C.t2.needW;
      return C.t2.no;
    },
    sample: ['.box {', '  width: 60px;', '  height: 80px;', '}'],
    drill: { code0: '', answer: '.hp { height: 30px; }',
      goal: (D) => (p6Is(D, '.hp', 'height', 30) ? null : C.t2.drillNo) }
  }),
  // Т3 · найти и починить две поломки урока: пробел в «160 px» и число без px (прежнее т4).
  (pk) => cpTask(3, {
    kind: 'fix', code0: '.card { width: 160 px; height: 90; }', answer: '.card { width: 160px; height: 90px; }',
    page: p6Shop,
    goal: (D) => (p6Is(D, '.card', 'width', 160) && p6Is(D, '.card', 'height', 90) ? null : C.t3.no),
    sample: ['.box { width: 120px; height: 60px; }'],
    drill: { single: true, code0: '.coin { width: 40%; height: 40px; }', answer: '.coin { width: 40px; height: 40px; }',
      goal: (D) => (p6Is(D, '.coin', 'width', 40) && p6Is(D, '.coin', 'height', 40) ? null : C.t3.drillNo) }
  }),
  // Т4 · свой уровень: полоска в процентах, герой с width и height, кнопка в пикселях (прежнее т5).
  (pk, store) => cpTask(4, {
    kind: 'own-page', big: true, code0: '', answer: '.bar { width: 70%; }\n.hero { width: 50px; height: 50px; }\n.btn { width: 160px; }',
    page: p6Mine,
    list: [
      { t: L3(".bar: foiz", '.bar: %', '.bar: %'), ok: (D) => { const v = p6Last(D, '.bar', 'width'); return p6Pct(v) && parseFloat(v) <= 100; } },
      { t: L3(".hero: 2 o'lcham", '.hero: 2 размера', '.hero: 2 sizes'), ok: (D) => !!p6Last(D, '.hero', 'width') && !!p6Last(D, '.hero', 'height') },
      { t: L3(".btn: px", '.btn: px', '.btn: px'), ok: (D) => p6Px(p6Last(D, '.btn', 'width')) }
    ],
    goal: (D) => {
      const bar = p6Last(D, '.bar', 'width'), bw = p6Last(D, '.btn', 'width');
      if (!bar) return C.t4.needBar;
      if (!p6Pct(bar)) return C.t4.barPx;
      if (parseFloat(bar) > 100) return C.t4.over;
      if (!p6Last(D, '.hero', 'width') || !p6Last(D, '.hero', 'height')) return C.t4.needHero;
      if (!bw) return C.t4.needBtn;
      if (!p6Px(bw)) return C.t4.btnPct;
      return null;
    },
    sample: ['.bar { width: 40%; }', '.hero { width: 60px; height: 80px; }', '.btn { width: 200px; }'],
    onSolved: (st) => store.set('myCss', st.code.trim())
  })
);

// ── Тексты. Звучат: say, broke, done, ok, hints, no …; печатаются: eyebrow, ask, roles, list. ──
const FIN_PREV = C.fin;
const T3_PREV = C.t3;
const T4_PREV = C.t4;
const T5_PREV = C.t5;
for (const key of Object.keys(C)) delete C[key];
Object.assign(C, {
  s1: {
    eyebrow: L3("Kodining o'yini", 'Игра Коди', 'Kodi’s game'),
    say: L3("Do'stlarim o'yinning ikkinchi qismini ham sinab ko'rishdi. Bittasi yozibdi: «Hammasi zo'r, faqat qahramon cho'pga o'xshaydi, suratlar esa cho'zilib ketgan». Men sahifaga qarayman: surat ham joyida, kartochka ham. Menimcha, do'stim sahifani yangilanish payti ko'rib qolgan. Yangi versiya tayyor, tugma esa sizda: bosib yuboring, hech narsa o'zgarmasligi kerak!",
      'Друзья проверили и вторую половину игры. Один написал: «Всё здорово, только герой похож на палку, а картинки растянуты». Я смотрю на страницу: и фото на месте, и карточка. Думаю, друг увидел страницу в момент обновления. Новая версия готова, а кнопка у тебя: жми, ничего не должно измениться!',
      'My friends tested the second half of the game too. One wrote: “It’s all great, only the hero looks like a stick and the pictures are stretched.” I look at the page: the photo is fine and so is the card. I think my friend caught the page in the middle of an update. The new version is ready and the button is yours: tap it, nothing should change!'),
    broke: L3("Mana, do'stim aytgan narsa! O'lchamlar yana yo'qolibdi: surat katta-kattagina bo'lib qoldi, kartochka esa oynaning butun eniga yoyilib yotibdi.",
      'Вот оно, то, о чём писал друг! Размеры снова пропали: фото стало огромным, а карточка растянулась на всё окно.',
      'There’s what my friend wrote about! The sizes are gone again: the photo became huge, and the card stretched across the whole window.'),
    done: L3("Demak, do'stim bekorga yozmagan ekan. Darsda height xususiyatini o'rgandik, suratga faqat width berishni ham, buzilgan o'lchamlarni topishni ham ko'rdik. Endi shularni sahifama-sahifa qo'llaymiz, oxirgi sahifa esa sizning darajangiz bo'ladi.",
      'Выходит, друг писал не зря. На уроке мы разобрали height, узнали, что фото достаточно одной ширины, и учились находить сломанные размеры. Применим всё это страница за страницей, а последняя будет твоим уровнем.',
      'So my friend didn’t write for nothing. In the lesson we learned height, saw that a photo needs only a width, and practiced finding broken sizes. We’ll use all of it page by page, and the last page will be your own level.'),
    ask: L3("«Yangilash» tugmasini bosing", 'Нажми «Обновить»', 'Tap “Refresh”'),
    askDone: L3("Surat, qahramon, do'kon va o'z darajangiz", 'Фото, герой, магазин и свой уровень', 'The photo, the hero, the shop and your own level')
  },
  t1: {
    eyebrow: L3("Surat", 'Фото', 'Photo'),
    say: L3("Oldin do'stim gapirgan suratdan boshlaymiz. Internetda bir maslahat o'qigandim: «Suratga kenglik bilan balandlikni birdaniga bersangiz, ishonchliroq bo'ladi». Men shunday qildim. Ko'ryapsizmi, oy dumaloq emas, cho'zilib qolibdi! Suratni oldingi holiga qaytaring, buning uchun kodni o'zgartirsangiz bas.",
      'Начнём с фото, про которое писал друг. Я прочитал в интернете совет: «Задай картинке и ширину, и высоту сразу, так надёжнее». Так я и сделал. Смотри, луна не круглая, а растянутая! Верни фото прежний вид, для этого поправь код.',
      'Let’s start with the photo my friend wrote about. I read a tip on the internet: “Give the picture both a width and a height at once, it’s more reliable.” So that’s what I did. Look, the moon isn’t round, it’s stretched! Bring the photo back to normal, just fix the code.'),
    ask: L3("Suratni cho'zilmagan holiga qaytaring", 'Верни фото без растяжения', 'Bring the photo back without stretching'),
    ok: L3("Zo'r! Oy yana dumaloq bo'ldi: balandlikni brauzer o'zi hisoblab qo'ydi.",
      'Отлично! Луна снова круглая: высоту браузер посчитал сам.',
      'Great! The moon is round again: the browser worked out the height itself.'),
    hints: [
      L3("Suratdagi oyga qarang-chi, u nega cho'zilib qoldi? Kodda suratga ikkita o'lcham berilgan.",
        'Посмотри на луну на фото: почему она растянулась? В коде фото получило сразу два размера.',
        'Look at the moon in the photo: why did it stretch? In the code the photo got two sizes at once.'),
      L3("Kenglik bilan balandlik birga yozilsa, brauzer suratni ikkala o'lchamga majburan sig'diradi. Faqat kenglik qolsa, balandlikni u o'zi mos qilib hisoblaydi. Demak, ortiqchasini o'chirish kerak.",
        'Если записать и ширину, и высоту, браузер втиснет фото в оба размера. Если останется одна ширина, высоту он подберёт сам. Значит, лишнее нужно убрать.',
        'If both a width and a height are written, the browser squeezes the photo into both sizes. If only the width is left, it works out the height itself. So the extra one has to go.'),
      L3("Namunada surat faqat kenglik bilan yozilgan. Siz ham qoidangizdan height qismini olib tashlang, kenglik esa joyida qolsin.",
        'В образце у фото записана только ширина. Убери из своего правила часть с height, а ширина пусть остаётся.',
        'In the example the photo has only a width. Remove the height part from your rule and keep the width.')
    ],
    no: L3("Surat hamon ikki o'lchamga siqilib turibdi. Brauzer balandlikni o'zi topishi uchun uni qoidadan olib tashlang.",
      'Фото всё ещё зажато в двух размерах. Убери высоту из правила, чтобы браузер подобрал её сам.',
      'The photo is still squeezed into two sizes. Remove the height from the rule so the browser can work it out itself.'),
    noW: L3("Kenglik o'chib ketibdi-ku, aynan u qolishi kerak edi. Balandlikni olib tashlang, kenglik esa joyiga qaytsin.",
      'Пропала ширина, а нужно было оставить именно её. Убери высоту, а ширину верни на место.',
      'The width is gone, and it was the one to keep. Remove the height and put the width back.'),
    width: L3("Suratning kengligi boshqacha chiqdi. Uni yuz sakson piksel qilib qoldiring, ortiqchasi faqat balandlik edi.",
      'Ширина фото другая. Оставь её в сто восемьдесят пикселей, а лишней была только высота.',
      'The photo’s width is different. Keep it at one hundred eighty pixels, the only extra thing was the height.'),
    drill: L3("endi surat yassi bo'lib qolibdi, uni ham tuzating", 'теперь фото сплюснуто, исправь и его', 'now the photo is squashed, fix that one too'),
    drillNo: L3("Surat hali yassi turibdi. Balandlikni qoidadan olib tashlang, faqat kenglik qolsin.",
      'Фото пока сплюснуто. Убери высоту из правила, пусть останется одна ширина.',
      'The photo is still squashed. Remove the height from the rule and leave only the width.')
  },
  t2: {
    eyebrow: L3("Qahramon", 'Герой', 'Hero'),
    say: L3("Surat joyiga tushdi, endi o'yin qahramoniga navbat. Uning kodi butunlay yo'qolgan, shuning uchun u kvadratga emas, uzun chiziqqa o'xshab turibdi. Uni kvadrat qilamiz: kengligi ham, balandligi ham yuz piksel bo'lsin. Qoidani boshidan o'zingiz yozasiz, qahramonning class nomi hero.",
      'Фото на месте, теперь очередь героя игры. Его код пропал совсем, поэтому он похож не на квадрат, а на длинную полосу. Сделаем его квадратом: и ширина, и высота по сто пикселей. Правило пишешь целиком сам, класс героя называется hero.',
      'The photo is in place, now it’s the game hero’s turn. His code is gone completely, so he looks like a long stripe, not a square. Let’s make him a square: both width and height one hundred pixels. You write the whole rule yourself, the hero’s class is called hero.'),
    ask: L3("Qahramonni 100 ga 100 pikselli kvadrat qiling", 'Сделай героя квадратом 100 на 100 пикселей', 'Make the hero a 100 by 100 pixel square'),
    ok: L3("Aynan shunday! Qahramon kvadrat bo'ldi: kengligi ham, balandligi ham yuz piksel.",
      'Именно так! Герой стал квадратом: и ширина, и высота по сто пикселей.',
      'Exactly! The hero is a square: both width and height are one hundred pixels.'),
    hints: [
      T3_PREV.hints[0],
      T3_PREV.hints[1],
      L3("Namunaga qarang: unda nom, jingalak qavs va ikkita qator bor, har qatorning oxirida nuqtali vergul turibdi. Shu ko'rinishda hero uchun o'zingiznikini yozing.",
        'Посмотри на образец под кодом: имя, фигурная скобка и две строки, в конце каждой точка с запятой. В таком же виде напиши своё правило для hero.',
        'Look at the example under the code: a name, a curly brace and two lines, each ending with a semicolon. Write your own rule for hero in the same shape.')
    ],
    no: T3_PREV.no,
    needH: T3_PREV.needH,
    needW: T3_PREV.needW,
    drill: L3("endi jon chizig'ini yo'g'onroq qiling: balandligi 30 piksel", 'теперь сделай полоску здоровья потолще: высота 30 пикселей', 'now make the health bar thicker: 30 pixels tall'),
    drillNo: L3("Jon chizig'i hali yo'g'onlashmadi. Uning class nomi hp, balandligiga esa o'ttiz piksel bering.",
      'Полоска здоровья пока тонкая. Её класс hp, высоту нужно тридцать пикселей.',
      'The health bar is still thin. Its class is hp, and the height should be thirty pixels.')
  },
  t3: {
    eyebrow: T4_PREV.eyebrow,
    say: L3("Qahramon ham tayyor, endi do'konga o'tamiz! Mahsulot kartochkasining kodini eski papkadan ko'chirib oldim, lekin kartochka butun oynaga yoyilib ketdi. Brauzer tushunmagan qiymatni hech narsa demay tashlab ketadi, buzilgan joyni esa o'zimiz topishimiz kerak. Kodda ulardan ikkita bor: ikkalasini toping-da, tuzating.",
      'Герой готов, идём в магазин! Код карточки товара я скопировал из старой папки, а карточка растянулась на всё окно. Браузер молча выбрасывает значение, которое не понял, а искать сломанное приходится нам самим. В коде таких мест два: найди оба и почини.',
      'The hero is done, on to the shop! I copied the item card’s code from an old folder, and the card stretched across the whole window. The browser silently throws away a value it doesn’t understand, so we have to find the broken spots ourselves. There are two in the code: find both and fix them.'),
    ask: T4_PREV.ask,
    ok: L3("Hammasi joy-joyida! Kartochka ixchamgina bo'ldi, do'kon ham xaridorlarni kutyapti.", T4_PREV.ok.ru, T4_PREV.ok.en),
    hints: [
      T4_PREV.hints[0],
      T4_PREV.hints[1],
      L3("Ishlaydigan qoida kod ostida turibdi. Uni o'z kodingiz bilan yonma-yon qo'yib, qiymatlarni birma-bir solishtiring: farq qayerda ekan?",
        'Рабочее правило стоит под кодом. Сравни свои значения с его значениями по одному: где разница?',
        'A working rule is under the code. Compare your values with its values one by one: where’s the difference?')
    ],
    no: T4_PREV.no,
    drill: T4_PREV.drill,
    drillNo: T4_PREV.drillNo
  },
  t4: Object.assign({}, T5_PREV, {
    say: L3("Surat, qahramon va do'kon o'z o'lchamiga qaytdi, oxirgi sahifa esa sizniki: o'z darajangizni yasaysiz. Yuklanish chizig'ini foizda to'ldiring, qahramonga kenglik bilan balandlik bering, tugmaning kengligini esa pikselda yozing. Sonlarni xohlaganingizcha tanlang. Nimalar tayyor bo'lganini oyna ostidagi ro'yxatdan ko'rib turasiz.",
      'Фото, герой и магазин снова нужных размеров, а последняя страница твоя: собери свой уровень. Заполни полоску в процентах, дай герою ширину и высоту, а кнопке ширину в пикселях. Числа выбирай любые. Под окном видно, что уже готово.',
      'The photo, the hero and the shop are the right size again, and the last page is yours: build your own level. Fill the bar in percent, give the hero a width and a height, and give the button a width in pixels. Pick any numbers. Under the window you can see what’s done.'),
    hints: [
      T5_PREV.hints[0],
      T5_PREV.hints[1],
      L3("Kod ostidagi namunada bar uchun foiz, hero uchun ikkita o'lcham, btn uchun piksel yozilgan. Siz ham uchalasini yozing, sonlarni esa o'zingiz tanlang.",
        'В образце под кодом у bar проценты, у hero два размера, у btn пиксели. Напиши все три правила, а числа выбери сам.',
        'In the example under the code bar has percent, hero has two sizes and btn has pixels. Write all three rules and pick the numbers yourself.')
    ]
  }),
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Do'stim endi hech narsa deya olmaydi: o'yinning hamma sahifasi o'z o'lchamida turibdi! Surat ham, qahramon ham, do'kon ham joyida.",
        'Теперь друг не придерётся: все страницы игры снова нужных размеров! И фото, и герой, и магазин на месте.',
        'Now my friend has nothing to complain about: all the game’s pages are the right size again! The photo, the hero and the shop are all in place.') },
      { k: 'a', text: L3("Balandlikni height xususiyati beradi. U sarlavhaga ham, qahramonga ham, jon chizig'iga ham yoziladi.",
        'Высоту задаёт height. Её пишут и заголовку, и герою, и полоске здоровья.',
        'height sets the height. You can write it for a heading, a hero or a health bar.') },
      { k: 'b', text: L3("Suratga esa faqat width bering, balandlikni brauzer o'zi topadi. Ikkalasini birga yozsangiz, oy kabi dumaloq narsa ham cho'zilib ketadi.",
        'А фото достаточно одной ширины, высоту браузер найдёт сам. Если записать обе, даже круглая луна растянется.',
        'A photo needs only a width, the browser finds the height itself. If you write both, even a round moon stretches.') },
      { k: 'c', text: L3("Kvadrat uchun esa ikkalasi kerak bo'ldi: qahramonning kengligi ham, balandligi ham yuz piksel.",
        'Для квадрата нужны обе: и ширина, и высота героя по сто пикселей.',
        'A square needed both: the hero’s width and height of one hundred pixels.') },
      { k: 'd', text: L3("Buzilgan qiymatni ham topa olasiz: son yonida birlik yo'q bo'lsa yoki son bilan birlik o'rtasida bo'sh joy qolsa, brauzer uni tushunmaydi.",
        'И сломанное значение найдёшь: если у числа нет единицы или между числом и единицей пробел, браузер его не поймёт.',
        'And you can find a broken value: if a number has no unit or there’s a space between the number and the unit, the browser won’t understand it.') },
      { k: null, text: L3("Barakalla, o'yin yangi darajaga chiqishga tayyor! Navbatdagi darsda elementlar atrofiga bo'sh joy va ramka qo'shishni o'rganamiz: bu Box Model deyiladi.",
        'Молодец, игра готова к новому уровню! На следующем уроке научимся добавлять вокруг элементов свободное место и рамку: это называется Box Model.',
        'Well done, the game is ready for a new level! In the next lesson we’ll learn to add space and a border around elements: it’s called the Box Model.') }
    ],
    roles: {
      a: L3("height: balandlik", 'height: высота', 'height: the height'),
      b: L3("surat: faqat width", 'фото: только width', 'photo: width only'),
      c: L3("kvadrat: width va height", 'квадрат: width и height', 'square: width and height'),
      d: L3("tuzatish: px, bo'sh joysiz", 'починка: px без пробела', 'fixing: px, no space')
    },
    ask: FIN_PREV.ask
  }
});
