// Практика 9 «Кнопки кинотеатра», ЧАСТЬ 1: block, inline и none (tools/cssp/build-parts.mjs, 28.11.2026).
// Тема — часть 1 урока 9 (tools/qism/conf-css/09.mjs): теги div и span, блочные и строчные элементы, display: block /
// inline / none. inline-block и ширина строчного элемента — это часть 2, поэтому в хуке и в заданиях их нет.
// Хук — прежняя история (сайт кинотеатра теряет CSS), но с настоящим вопросом: реклама спрятана — значит, её со
// страницы совсем убрали? Нет: после сбоя она возвращается (none только прячет). Страницы: афиша, зал, буфет, сеансы. Задания: т1 спрятать рекламу (заменить
// значение в готовом правиле), прежнее; т2 НОВОЕ — поставить места зала div в один ряд (вписать свойство и значение
// в рамку в пустом правиле), т3 каждое блюдо на своей строке (правило целиком), прежнее, но с другой третьей
// ступенью и образцом; т4 НОВОЕ — два зеркальных правила на одной странице (span столбиком, div рядом).
// Вывод E1 — страница сеансов с правилами ученика и умения; дальше — часть 2.

Object.assign(P9, {
  hall: L3("Zal", 'Зал', 'Hall'),
  hallH: L3("Zal sxemasi", 'Схема зала', 'Hall map'),
  row1: L3("Birinchi qator:", 'Первый ряд:', 'First row:'),
  seat1: L3("1-joy", 'Место 1', 'Seat 1'),
  seat2: L3("2-joy", 'Место 2', 'Seat 2'),
  seat3: L3("3-joy", 'Место 3', 'Seat 3'),
  seat4: L3("4-joy", 'Место 4', 'Seat 4'),
  shows: L3("Seanslar", 'Сеансы', 'Screenings'),
  filmsNow: L3("Bugungi filmlar:", 'Фильмы дня:', 'Today’s films:'),
  f1: L3("Kosmos sirlari", 'Тайны космоса', 'Space secrets'),
  f2: L3("Dinozavrlar", 'Динозавры', 'Dinosaurs'),
  f3: L3("Robotlar", 'Роботы', 'Robots'),
  startsAt: L3("Boshlanish vaqti:", 'Начало:', 'Starts at:'),
  sizeP: L3("Hajmni tanlang:", 'Выбери размер:', 'Pick a size:'),
  sz1: L3("Kichik", 'Малый', 'Small'),
  sz2: L3("O'rta", 'Средний', 'Medium'),
  sz3: L3("Katta", 'Большой', 'Large')
});

// Страницы новых заданий.
const p9Hall = (pk) => '<h1>' + pk(P9.hallH) + '</h1><p>' + pk(P9.row1) + '</p>' +
  [P9.seat1, P9.seat2, P9.seat3, P9.seat4].map((s) => '<div class="kreslo">' + pk(s) + '</div>').join(' ');
const p9Sizes = (pk) => '<h1>' + pk(P9.popcorn) + '</h1><p>' + pk(P9.sizeP) + '</p>' +
  [P9.sz1, P9.sz2, P9.sz3].map((s) => '<div class="hajm">' + pk(s) + '</div>').join(' ');
const p9Shows = (pk) => '<h1>' + pk(P9.shows) + '</h1><p>' + pk(P9.filmsNow) + '</p><p>' +
  [P9.f1, P9.f2, P9.f3].map((f) => '<span class="film">' + pk(f) + '</span>').join(' ') + '</p><p>' + pk(P9.startsAt) + '</p>' +
  P9_TIMES.map((t) => '<div class="seans">' + t + '</div>').join(' ');
const p9MenuPage = (pk) => '<h1>' + pk(P9.afisha) + '</h1>' + p9Menu(pk);
// «Рядом»: строчный элемент, а inline-block (его ученик увидит в части 2) тоже ставит рядом — результат тот же, засчитываем.
const p9Row = (D, sel) => { const els = D.qa(sel); return els.length > 0 && els.every((el) => /^inline(-block)?$/.test(D.win.getComputedStyle(el).display)); };

// Стили сайта по умолчанию для новых страниц (ученику не видны).
PR.base += '.kreslo{background-color:#BBF7D0;padding:4px 8px;margin:4px 0}.hajm{background-color:#FED7AA;padding:3px 8px}' +
  '.film{background-color:lightyellow;padding:2px 6px}.seans{background-color:lightblue;padding:3px 8px;margin:3px 0}';

// Четыре страницы части 1: афиша, зал, буфет, сеансы.
PR.tabs.splice(0, PR.tabs.length,
  { ico: 'film', c: '#7C5CFA', name: P9.afisha, file: 'afisha.html' },
  { ico: 'pin', c: '#0FA38E', name: P9.hall, file: 'zal.html' },
  { ico: 'cup', c: '#F59E0B', name: P9.bufet, file: 'bufet.html' },
  { ico: 'cart', c: '#FA4F28', name: P9.shows, file: 'seanslar.html' }
);
// Хук открыт на первой вкладке — «Афиша»: до сбоя меню столбиком (block), реклама спрятана (none); inline-block — часть 2.
PR.hook = {
  page: p9Hook,
  css: ['  a { display: block; }', '  .reklama { display: none; }']
};
// «Своя» страница части 1 — сеансы: код из т4 попадает в вывод и в артефакт.
PR.ownPage = p9Shows;
PR.ownDefault = '.film { display: block; }\n.seans { display: inline; }';

const T_OLD = PR.tasks.slice();
PR.tasks.splice(0, PR.tasks.length,
  // Т1 · заменить значение в готовом правиле: спрятать рекламу (none) (прежнее т1).
  T_OLD[0],
  // Т2 · НОВОЕ: вписать свойство и значение в пустое правило — места зала (div) в один ряд, как слова: inline.
  (pk) => cpTask(2, {
    kind: 'write-declaration', code0: '.kreslo {\n  \n}', answer: '.kreslo {\n  display: inline;\n}',
    page: p9Hall,
    goal: (D) => {
      if (p9Row(D, '.kreslo')) return null;
      const d = D.val('.kreslo', 'display');
      if (d === 'none') return C.t2.none;
      if (d === 'block') return C.t2.block;
      return C.t2.no;
    },
    sample: ['.kun {', '  display: inline;', '}'],
    drill: { page: p9Sizes, code0: '.hajm {\n  \n}', answer: '.hajm {\n  display: inline;\n}',
      goal: (D) => (p9Row(D, '.hajm') ? null : C.t2.drillNo) }
  }),
  // Т3 · правило целиком: каждое блюдо на своей строке (.class из урока 2 + block) (прежнее т3; свой образец и ступени).
  (pk) => cpTask(3, {
    kind: 'write-rule', code0: '', answer: '.taom { display: block; }',
    page: p9Bufet,
    htmlAid: (pk2) => ['<h1>' + pk2(P9.bufet) + '</h1>', '<p>' + pk2(P9.today), '  <span class="taom">' + pk2(P9.popcorn) + '</span>',
      '  <span class="taom">' + pk2(P9.juice) + '</span> …</p>'],
    goal: (D) => {
      if (p9All(D, '.taom', 'block')) return null;
      const d = p9D(D, '.taom');
      if (d === 'none') return C.t3.none;
      if (d === 'inline-block') return C.t3.ib;
      return C.t3.no;
    },
    sample: ['.tur { display: block; }'],
    drill: { page: p9Halls, code0: '', answer: '.zal { display: block; }',
      htmlAid: (pk2) => ['<h1>' + pk2(P9.hallsH) + '</h1>', '<p>' + pk2(P9.halls), '  <span class="zal">' + pk2(P9.big) + '</span>',
        '  <span class="zal">' + pk2(P9.small) + '</span></p>'],
      goal: (D) => (p9All(D, '.zal', 'block') ? null : C.t3.drillNo) }
  }),
  // Т4 · НОВОЕ: два зеркальных правила — фильмы (span) столбиком, время сеансов (div) в один ряд. Два класса — два правила.
  (pk, store) => cpTask(4, {
    kind: 'write-rules', code0: '', answer: '.film {\n  display: block;\n}\n.seans {\n  display: inline;\n}',
    page: p9Shows,
    htmlAid: (pk2) => ['<p><span class="film">' + pk2(P9.f1) + '</span> …</p>', '<div class="seans">10:00</div>', '<div class="seans">14:00</div> …'],
    goal: (D) => {
      if (!D.val('.film', 'display')) return C.t4.needFilm;
      if (!D.val('.seans', 'display')) return C.t4.needSeans;
      const filmOk = p9All(D, '.film', 'block'), seansOk = p9Row(D, '.seans');
      if (filmOk && seansOk) return null;
      if (p9Row(D, '.film') && p9All(D, '.seans', 'block')) return C.t4.swap;
      if (filmOk) return C.t4.seansNo;
      if (seansOk) return C.t4.filmNo;
      return C.t4.no;
    },
    sample: ['.kun { display: block; }', '.soat { display: inline; }'],
    drill: { page: p9MenuPage, code0: '', answer: 'a { display: block; }', goal: (D) => (p9All(D, 'a', 'block') ? null : C.t4.drillNo) },
    onSolved: (st) => store.set('myCss', st.code.trim())
  })
);

Object.assign(UI, {
  finishP1: L3("Amaliyotni tugatish", 'Завершить практику', 'Finish the practice'),
  nextPart: L3("Keyingi dars: inline-block va tugmalar", 'Следующий урок: inline-block и кнопки', 'Next lesson: inline-block and buttons')
});

// ── Тексты. Звучат: say, broke, done, ok, hints, no …; печатаются: eyebrow, ask, roles. ──
for (const key of Object.keys(C)) delete C[key];
Object.assign(C, {
  s1: {
    eyebrow: L3("Kinoteatr", 'Кинотеатр', 'Cinema'),
    say: L3("Salom! Bugun kechqurun kinoteatrimda «Kosmos sirlari» premyerasi bo'ladi, saytim esa to'rtta sahifa bilan tayyor turibdi: afisha, zal sxemasi, bufet va seanslar. Menyuga qarang-chi: havolalar ustun bo'lib turibdi, jonga tegadigan reklama esa ko'rinmaydi. Men uni yashirib qo'yganman. Sizningcha, reklama endi sahifadan butunlay o'chib ketdimi? Keling, saytni yangilab, o'zimiz tekshiramiz. «Yangilash»ni bosing!",
      'Привет! Сегодня вечером в моём кинотеатре премьера «Тайн космоса», а сайт готов, на нём четыре страницы: афиша, схема зала, буфет и сеансы. Смотри на меню: ссылки стоят столбиком, а надоедливой рекламы не видно. Я её спрятал. Как думаешь, реклама теперь совсем пропала со страницы? Давай обновим сайт и проверим сами. Нажми «Обновить»!',
      'Hi! Tonight my cinema has the premiere of “Space secrets”, and the site is ready with four pages: showtimes, the hall map, the snack bar and screenings. Look at the menu: the links stand in a column, and the annoying ad is nowhere to be seen. I hid it. Do you think the ad is now gone from the page completely? Let’s refresh the site and check for ourselves. Tap “Refresh”!'),
    broke: L3("Voy, CSS kodi yo'q bo'lib qoldi! Havolalar yana yonma-yon turib qoldi, reklama esa qaytib chiqdi: demak, u hech qayoqqa ketmagan ekan. Tepadagi yorliqlar ham xira tortdi.",
      'Ой, CSS пропал! Ссылки снова стоят рядом, а реклама вернулась: значит, никуда она не пропадала. Вкладки сверху тоже погасли.',
      'Oh no, the CSS is gone! The links sit side by side again, and the ad is back: so it never went anywhere. The tabs at the top went dark too.'),
    done: L3("Reklama butun vaqt sahifada turgan ekan, kod uni shunchaki ko'rsatmay turgan. O'sha kodni o'tgan darsda o'rgandik: bu display xususiyati, qiymatlari esa block, inline va none. HTML joyida turibdi, shuning uchun to'rtta sahifani bittalab qaytaramiz. Qoidalarni men emas, siz yozasiz: birinchi navbat afishaniki.",
      'Реклама всё это время лежала на странице, а код просто не показывал её. Этот код мы разобрали на уроке: свойство display со значениями block, inline и none. HTML на месте, поэтому вернём четыре страницы по одной. Правила пишешь не я, а ты: первая очередь — афиша.',
      'The ad was on the page all along, the code just wasn’t showing it. We studied that code in the lesson: the display property with the values block, inline and none. The HTML is fine, so we’ll bring the four pages back one by one. You write the rules, not me: the showtimes are first.'),
    ask: L3("«Yangilash» tugmasini bosing", 'Нажми «Обновить»', 'Tap “Refresh”'),
    askDone: L3("Afisha, zal, bufet va seanslar: qoidalarni siz yozasiz", 'Афиша, зал, буфет и сеансы: правила пишешь ты', 'Showtimes, hall, snack bar and screenings: you write the rules')
  },
  t1: {
    eyebrow: L3("Afisha", 'Афиша', 'Showtimes'),
    say: L3("Afishadan boshlaymiz. Qarang-a, katta reklama filmlarni to'sib qo'yibdi! Qoralamalar papkasidan reklamaning qoidasi chiqdi, lekin unda display block yozilgan: o'sha kuni reklama qanday ko'rinishini sinab ko'rgandim. Endi tomoshabinga filmlar kerak. Qoidadagi qiymatni almashtirib, reklamani sahifadan yashiring.",
      'Начнём с афиши. Смотри, огромная реклама загораживает фильмы! В папке черновиков нашлось правило рекламы, но в нём display block: в тот день я проверял, как она выглядит. Теперь зрителю нужны фильмы. Замени значение в правиле и спрячь рекламу со страницы.',
      'Let’s start with the showtimes. Look, a huge ad is blocking the films! The ad rule turned up in my drafts folder, but it says display block: that day I was testing how the ad looks. Now the viewers need the films. Change the value in the rule and hide the ad from the page.'),
    ask: L3("Reklamani yashiring", 'Спрячь рекламу', 'Hide the ad'),
    ok: L3("Ana endi boshqa gap! Reklama g'oyib bo'ldi, o'rnida bo'sh joy ham qolmadi, filmlarning nomi esa yaqqol ko'rinib turibdi.",
      'Вот это другое дело! Реклама исчезла, даже пустого места не осталось, а названия фильмов видно сразу.',
      'Now that’s better! The ad vanished without leaving a gap, and the film names are easy to see.'),
    hints: [
      L3("display xususiyatining bitta qiymati elementni umuman ko'rsatmaydi. O'sha so'z esingizdami?", 'Одно значение display не показывает элемент совсем. Помнишь, какое?', 'One display value doesn’t show an element at all. Remember which one?'),
      L3("Bu none so'zi, inglizchada «hech narsa» degani. Demak, block so'zini o'chirib, o'rniga none yozasiz.", 'Это none, по-английски «ничего». Сотри block и напиши none.', 'It’s none, which means nothing. Erase block and write none.'),
      L3("Abzasni kod tagidagi kichkina namuna yashirib qo'ygan, o'rnida bo'sh joy ham qoldirmagan. U qaysi so'z bilan yashirilganini topib, reklamaga ham shuni yozing.",
        'Абзац в образце под кодом спрятан так, что не осталось даже пустого места. Найди, каким словом, и напиши его для рекламы.',
        'The small example under the code hides a paragraph without leaving even an empty gap. Find which word does it and write that word for the ad.')
    ],
    no: L3("Reklama hali filmlarni to'sib turibdi. Bizga uni butunlay yashiradigan so'z kerak.", 'Реклама всё ещё закрывает фильмы. Нужно слово, которое прячет её совсем.', 'The ad still covers the films. We need the word that hides it completely.'),
    drill: L3("endi obuna xabarini ham yashiring", 'теперь спрячь и плашку подписки', 'now hide the subscribe box too'),
    drillNo: L3("Obuna xabari ko'rinib turibdi-ku. Uni ham reklamani yashirgan o'sha so'z yashiradi.",
      'Плашка подписки всё ещё видна. Спрячет её то же слово, что и рекламу.',
      'The subscribe box is still showing. The same word that hid the ad will hide it.')
  },
  t2: {
    eyebrow: L3("Zal", 'Зал', 'Hall'),
    say: L3("Zal sxemasiga qarang: bu zal emas, minora-ku! Joylar div tegida turibdi, div esa block element, shuning uchun hammasi ustun bo'lib terilib qolgan. Qoidaning boshi qoralamada qolgan ekan, ichini to'ldirishga ulgurmabman. Joylar gapdagi so'zlardek bir qatorda tursin: bo'sh qoidaga xususiyat bilan qiymatni yozing.",
      'Посмотри на схему зала: это не зал, а башня! Места лежат в тегах div, а div — блочный элемент, поэтому все выстроились столбиком. Начало правила осталось в черновике, а заполнить я не успел. Пусть места стоят в один ряд, как слова в предложении: впиши в пустое правило свойство и значение.',
      'Look at the hall map: that’s not a hall, it’s a tower! The seats are in div tags, and div is a block element, so they all lined up in a column. The start of the rule stayed in my drafts, and I never got to fill it in. Let the seats stand in one row, like words in a sentence: write a property and a value in the empty rule.'),
    ask: L3("Joylar bir qatorda tursin", 'Поставь места в один ряд', 'Put the seats in one row'),
    ok: L3("Voy, bu endi zalga o'xshadi! Joylar bir qatorda yonma-yon turibdi, tomoshabin o'z joyini oson topadi.",
      'Вот теперь это похоже на зал! Места стоят в один ряд, и своё найти легко.',
      'Now that looks like a hall! The seats sit in one row, and anyone can find their own.'),
    hints: [
      L3("Joylar nega ustunda turibdi? div qanaqa element, esingizdami: block elementmi yoki inline elementmi?",
        'Почему места стоят столбиком? Вспомни, какой элемент div: блочный или строчный?',
        'Why are the seats in a column? Remember what kind of element div is: block or inline?'),
      L3("div block element, shuning uchun har biri yangi qatordan boshlanadi. Gapdagi so'zdek turadigan element esa inline bo'ladi. Demak, display xususiyatiga inline qiymatini berish kerak.",
        'div — блочный элемент, поэтому каждый начинается с новой строки. А строчный элемент, inline, стоит в строке, как слово в предложении. Значит, display нужно дать значение inline.',
        'div is a block element, so each one starts on a new line. An element that stands like a word is inline. So give display the value inline.'),
      L3("Kod tagidagi namunada selektor boshqa, lekin qoidaning ichida aynan sizga kerak narsa turibdi. Uni o'z qoidangizga yozing-da, «Tekshirish»ni bosing.",
        'В образце под кодом другой селектор, а внутри правила — как раз то, что нужно тебе. Впиши это в своё правило и нажми «Проверить».',
        'In the example under the code the selector is different, but the inside of the rule is exactly what you need. Write it into your rule and tap Check.')
    ],
    no: L3("Oz qoldi! Joylar hali bir qatorga tushmadi. Bizga elementni so'zdek yonma-yon qo'yadigan qiymat kerak.",
      'Чуть-чуть не хватило! Места пока не встали в ряд. Нужно значение, с которым элемент стоит рядом, как слово.',
      'Almost there! The seats haven’t lined up in a row yet. We need the value that makes an element sit side by side like a word.'),
    block: L3("block yozsangiz, joylar ustunda qolaveradi. Ularni bir qatorga terib qo'yadigan qiymat boshqa.",
      'С block места так и останутся столбиком. Ряд собирает другое значение.',
      'With block the seats stay in a column. A different value puts them in a row.'),
    none: L3("none bilan joylar butunlay yo'qolib qoldi-ku! Zal bo'sh qolmasin: ular ko'rinsin, faqat bir qatorda tursin.",
      'С none места пропали совсем! Пусть будут видны, просто в один ряд.',
      'With none the seats vanished! Keep them visible, just in one row.'),
    drill: L3("endi popkorn hajmlarini ham bir qatorga qo'ying", 'теперь поставь в один ряд и размеры попкорна', 'now put the popcorn sizes in one row too'),
    drillNo: L3("Hajmlar nega hali ustunda? Ular ham div tegida, demak, joylardagi o'sha qiymat bu yerda ham kerak.",
      'Почему размеры всё ещё столбиком? Они тоже в тегах div, значит, нужно то же значение, что и для мест.',
      'Why are the sizes still in a column? They’re in div tags too, so they need the same value as the seats.')
  },
  t3: {
    eyebrow: L3("Bufet", 'Буфет', 'Snack bar'),
    say: L3("Film oldidan nima qilamiz? Albatta, bufetga boramiz: popkornsiz kino bo'lmaydi-ku! Taomlar span tegida turibdi, span esa inline element, shuning uchun hammasi bitta qatorga tiqilib qolgan. Bu sahifada kod umuman yo'q: na qoida, na qavs. Har bir taom o'z qatorida tursin. Qoidani boshidan oxirigacha o'zingiz yozing, taomlarning klassi esa brauzer ostidagi HTML kodida ko'rinib turibdi.",
      'Что делаем перед фильмом? Конечно, идём в буфет: кино без попкорна не бывает! Блюда лежат в тегах span, а span — строчный элемент, поэтому все столпились в одной строке. Кода на странице нет совсем: ни правила, ни скобок. Пусть каждое блюдо стоит на своей строке. Правило напиши целиком сам, класс блюд виден в HTML-коде под браузером.',
      'What do we do before a movie? Head to the snack bar, of course: no movie without popcorn! The items are in span tags, and span is an inline element, so they’re all crammed into one line. There’s no code on this page at all: no rule, no braces. Let each item stand on its own line. Write the whole rule yourself, the items’ class is in the HTML code under the browser.'),
    ask: L3("Har bir taom o'z qatorida tursin", 'Поставь каждое блюдо на свою строку', 'Put each item on its own line'),
    ok: L3("Qoyil! Har bir taom o'z qatorida turibdi, bufet menyusini o'qish ancha oson bo'ldi.",
      'Вот! Каждое блюдо на своей строке, меню буфета читать намного проще.',
      'There! Each item is on its own line, and the snack bar menu is much easier to read.'),
    hints: [
      L3("Oldin selektordan boshlang: taomlarning klassi nima ekan? Keyin o'ylab ko'ring-chi, qaysi elementlar doim yangi qatordan boshlanadi?",
        'Сначала селектор: какой класс у блюд? Потом подумай: какие элементы всегда начинаются с новой строки?',
        'First the selector: what class do the items have? Then think: which elements always start on a new line?'),
      L3("Selektor nuqtadan boshlanadi, keyin taom so'zi keladi. Xususiyat display bo'ladi, qiymati esa block: u elementni xuddi qutidek butun qatorga cho'zadi.",
        'Селектор — точка и слово taom. Свойство display, значение block: он, как коробка, занимает всю строку.',
        'The selector is a dot and the word taom. The property is display, the value is block: like a box, it takes the whole line.'),
      L3("Qoidada uchta bo'lak bor: selektor, jingalak qavslar va qavslar ichidagi bitta xususiyat. Kod tagidagi namuna shu uchala bo'lakni ko'rsatib turibdi, siz esa shuni taomlar uchun yozasiz.",
        'У правила три части: селектор, фигурные скобки и одно свойство внутри. Образец под кодом показывает все три, а ты напиши то же для блюд.',
        'A rule has three parts: a selector, curly braces and one property inside. The example under the code shows all three, and you write the same for the items.')
    ],
    no: L3("Hechqisi yo'q, taomlar hali bitta qatorda turibdi. Har biri yangi qatordan boshlanishi uchun block kerak.",
      'Ничего страшного, блюда всё ещё в одной строке. Чтобы каждое начиналось с новой строки, нужен block.',
      'No worries, the items are still on one line. For each to start on a new line, you need block.'),
    ib: L3("Bu qiymat bilan taomlar baribir yonma-yon qoladi. Bizga esa har biri o'z qatorida kerak.",
      'С этим значением блюда остаются рядом. А нужно каждое на своей строке.',
      'With this value the items stay side by side. We need each one on its own line.'),
    none: L3("Taomlar ko'rinmay qoldi, tomoshabinlar och qoladi-ku! Ular ko'rinsin, faqat har biri o'z qatorida tursin.",
      'Блюд не видно, зрители останутся голодными! Пусть они будут видны, просто каждое на своей строке.',
      'The items are gone, and the viewers will go hungry! Keep them visible, just each on its own line.'),
    drill: L3("endi har bir zalni ham o'z qatoriga qo'ying", 'теперь поставь на свою строку и каждый зал', 'now put each hall on its own line too'),
    drillNo: L3("Qarang-chi, zallar hali bitta qatorda. Klassi zal, qiymati esa avvalgidek block bo'ladi.",
      'Смотри, залы всё ещё в одной строке. Класс у них zal, а значение прежнее, block.',
      'Look, the halls are still on one line. Their class is zal, and the value is the same, block.')
  },
  t4: {
    eyebrow: L3("Seanslar", 'Сеансы', 'Screenings'),
    say: L3("Eng qiziq sahifa oxirida: seanslar! Bu yerda ikkita muammo bor, ular bir-biriga teskari. Filmlarning nomi span tegida, shuning uchun bir qatorga yopishib qolgan. Seans vaqtlari div tegida, shuning uchun ustun bo'lib turibdi. Filmlar ustunga, vaqtlar esa bir qatorga tushsin. Har birining o'z klassi bor, shuning uchun ikkita qoida kerak. Klasslar brauzer ostidagi HTML kodida ko'rinib turibdi.",
      'Самая интересная страница напоследок: сеансы! Здесь две проблемы, и они зеркальные. Названия фильмов лежат в тегах span, поэтому все слиплись в одну строку. Время сеансов лежит в тегах div, поэтому стоит столбиком. Пусть фильмы встанут столбиком, а время — в один ряд. На две вещи нужно два правила, у каждой свой класс. Классы видны в HTML-коде под браузером.',
      'The most interesting page comes last: screenings! There are two problems here, and they’re mirror images. The film names are in span tags, so they’re all stuck on one line. The times are in div tags, so they stand in a column. Let the films stand in a column and the times in one row. Two things need two rules, and each has its own class. The classes are in the HTML code under the browser.'),
    ask: L3("Filmlar ustunda, vaqtlar bir qatorda", 'Фильмы столбиком, время в один ряд', 'Films in a column, times in one row'),
    ok: L3("Hammasi joy-joyida! Filmlar ustunga tizildi, vaqtlar esa bir qatorda turibdi. To'rtta sahifa ham tayyor!",
      'Вот это работа! Фильмы выстроились столбиком, а время — в один ряд. Все четыре страницы готовы!',
      'Now that’s work! The films lined up in a column and the times stand in one row. All four pages are ready!'),
    hints: [
      L3("Hammasini bir yo'la yozish shart emas. Oldin bitta qoida, masalan, filmlar uchun. Ikkinchisini uning ostidan, yangi qatordan boshlaysiz.",
        'Писать всё сразу не нужно. Сначала одно правило, например для фильмов, а второе начни ниже, с новой строки.',
        'You don’t have to write it all at once. First one rule, say for the films, and start the second one below it, on a new line.'),
      L3("Filmlarga butun qator kerak, demak, ularga block. Vaqtlar esa so'zdek yonma-yon turishi kerak, ularga inline. Qiymatlarni almashtirib yubormang.",
        'Фильмам нужна целая строка: им block. А время должно стоять рядом, как слова: ему inline. Не перепутай значения.',
        'The films need a whole line: block for them. The times should sit side by side like words: inline for them. Don’t mix up the values.'),
      L3("Birinchi qoidani yozib, «Tekshirish»ni bosing: sahifada nima o'zgarishini ko'rasiz. Keyin ikkinchisiga o'tasiz.",
        'Напиши первое правило и нажми «Проверить»: увидишь, что изменилось на странице. Потом переходи ко второму.',
        'Write the first rule and tap Check: you’ll see what changed on the page. Then move on to the second one.')
    ],
    needFilm: L3("Filmlar uchun qoida hali yo'q. Ularning klassi film, display xususiyatini shu klassga bering.",
      'Для фильмов правила пока нет. Их класс — film: дай ему свойство display.',
      'There’s no rule for the films yet. Their class is film: give it the display property.'),
    needSeans: L3("Endi vaqtlarga navbat keldi: ularning klassi seans. Unga ham display yozing.",
      'Теперь очередь времени: его класс — seans. Дай и ему display.',
      'Now it’s the times’ turn: their class is seans. Give it display too.'),
    swap: L3("Ikkala qoida bor, lekin qiymatlar o'rin almashib qolibdi. Filmlarga o'z qatori, vaqtlarga esa bitta qator kerak.",
      'Оба правила на месте, но значения поменялись местами: фильмам нужна своя строка, а времени — один ряд.',
      'Both rules are there, but the values swapped places: the films need a line each and the times need one row.'),
    seansNo: L3("Filmlar ustunga tizildi, vaqtlar esa hali ham ustunda turibdi. Ularni bir qatorga so'zdek yonma-yon qo'ying.",
      'Фильмы уже стоят столбиком, а время пока тоже столбиком. Поставь его в один ряд, как слова.',
      'The films are in a column, but the times are still in a column too. Put them in one row, like words.'),
    filmNo: L3("Vaqtlar bir qatorga tushdi, filmlar esa hali yopishib turibdi. Har bir filmga o'z qatorini bering.",
      'Время встало в один ряд, а фильмы всё ещё слиплись. Дай каждому фильму свою строку.',
      'The times are in one row, but the films are still stuck together. Give each film its own line.'),
    no: L3("Qoidalar bor, lekin sahifa hali kerakli ko'rinishda emas: filmlar ustunda, vaqtlar bir qatorda turishi kerak. Har bir qoidadagi qiymatni qaytadan ko'rib chiqing.",
      'Оба правила есть, но страница ещё не такая: фильмы должны стоять столбиком, а время — в одном ряду. Посмотри на значение в каждом правиле.',
      'Both rules are there, but the page isn’t right yet: the films should stand in a column and the times in one row. Look at the value in each rule again.'),
    drill: L3("endi menyuni ham ustunga tering, qoidani o'zingiz yozing", 'теперь выстрой в столбик ссылки меню, правило пиши сам', 'now line up the menu links in a column, write the rule yourself'),
    drillNo: L3("Havolalarni a selektori tanlaydi, ustun qiladigan qiymat esa block. Hozir ular hali yonma-yon turibdi.",
      'Ссылки выбирает селектор a, а в столбик их ставит block. Пока они стоят рядом.',
      'The a selector picks the links, and block lines them up in a column. For now they’re still side by side.')
  },
  e1: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("To'rtta sahifa yana joyida! Esingizdami, reklama sahifadan butunlay o'chib ketdimi, deb so'ragandim? Yo'q, uni display kodi yashirib turgan ekan, endi o'sha kodni o'zingiz yozdingiz.",
        'Все четыре страницы снова на месте! Помнишь, я спрашивал, пропала ли реклама со страницы совсем? Нет, её прятал код display, и теперь этот код написал ты.',
        'All four pages are back in place! Remember, I asked whether the ad was gone from the page completely? No, the display code was hiding it, and now you wrote that code yourself.') },
      { k: 'a', text: L3("Reklamani none yashirdi. U elementni butunlay olib tashlaydi, o'rnida bo'sh joy ham qolmaydi.",
        'Рекламу спрятало значение none. Оно убирает элемент совсем, даже пустого места не остаётся.',
        'none hid the ad. It removes an element completely, without leaving any gap.') },
      { k: 'b', text: L3("Zaldagi joylarni inline bir qatorga tizdi: ular gapdagi so'zlardek yonma-yon turdi.",
        'Места в зале выстроило в один ряд значение inline: они встали рядом, как слова в предложении.',
        'inline lined the seats up in one row: they sat side by side like words in a sentence.') },
      { k: 'c', text: L3("Bufetda esa block har bir taomni o'z qatoriga tushirdi.",
        'А в буфете значение block поставило каждое блюдо на свою строку.',
        'And in the snack bar block put each item on its own line.') },
      { k: 'd', text: L3("Seanslar sahifasida ikkala qiymat ham kerak bo'ldi, shuning uchun ikkita qoida yozdingiz: biri filmlar, ikkinchisi vaqtlar uchun.",
        'На странице сеансов понадобились оба значения, поэтому ты написал два правила: одно для фильмов, другое для времени.',
        'The screenings page needed both values, so you wrote two rules: one for the films, another for the times.') },
      { k: null, text: L3("Menyu tugmalari bir xil o'lchamda bo'lsa, sayt yana ham chiroyli chiqadi. Buning uchun display xususiyatining yana bitta qiymati kerak. Keyingi darsda uni sinab ko'ramiz. Hozircha esa kinoga marhamat: premyera boshlanyapti!",
        'Если кнопки меню будут одного размера, сайт станет ещё красивее. Для этого нужно ещё одно значение display. На следующем уроке попробуем его. А пока добро пожаловать в кино: премьера начинается!',
        'If the menu buttons were the same size, the site would look even better. That takes one more display value. We’ll try it in the next lesson. For now, welcome to the cinema: the premiere is starting!') }
    ],
    roles: {
      a: L3("none — yashirin", 'none — спрятан', 'none — hidden'),
      b: L3("inline — so'zdek yonma-yon", 'inline — рядом, как слово', 'inline — side by side like a word'),
      c: L3("block — o'z qatorida", 'block — на своей строке', 'block — on its own line'),
      d: L3("ikkita qoida", 'два правила', 'two rules')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// E1 · ВЫВОД ЧАСТИ 1: четыре вкладки горят, на странице — сеансы ученика и его два правила; плашки загораются за речью.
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
