// @jsp-dom
// =============================================================================
// ===== ПРАКТИКА 28 · «Ism maydoni» · к теме 28 «Ввод: .value и событие input» =====
// ЗАМЫСЕЛ (10.12.2026). Игра здоровается с игроком по имени из поля. Коди читает nameInp.textContent — у поля его нет, приветствие
// пустое «Salom, !». Ученик: свойство value (рамка; полоса «Sinov» сама печатает «Ali») → событие input (рамка; на каждую букву)
// → почини value, прочитанное вне функции (доп. — опечатка lenght в счётчике букв) → своё поле «Laqab»: карточка героя
// повторяет каждую букву (скрытая серия с другим именем).
// =============================================================================
const META = {
  lessonId: 'javascript-16p1-vvod-i-vybor',
  module: 'javascript-m1-osnovy',
  lessonTitle: { uz: "28-amaliyot. Ism maydoni", ru: 'Практика 28. Поле имени', en: 'Practice 28. The name field' }
};
const P28 = {
  label: L3("Ismingiz:", 'Твоё имя:', 'Your name:'),
  ph: L3("Ism yozing", 'Напиши имя', 'Type a name'),
  hi: L3("Salom, ", 'Привет, ', 'Hi, '),
  letters: L3("Harflar: ", 'Букв: ', 'Letters: '),
  nick: L3("Laqab:", 'Ник:', 'Nickname:'),
  hero: L3("Qahramon: ", 'Герой: ', 'Hero: ')
};
const FORM = (pk) => ['<h1>Kodi Run</h1>', '<label>' + pk(P28.label) + '</label>', '<input id="name" placeholder="' + pk(P28.ph) + '">', '<p id="hello">' + pk(P28.hi) + '?</p>', '<p id="count">' + pk(P28.letters) + '0</p>'];
const CARD = (pk) => ['<h1>Kodi Run</h1>', '<label>' + pk(P28.nick) + '</label>', '<input id="nick" placeholder="' + pk(P28.ph) + '">', '<p id="card">' + pk(P28.hero) + '?</p>'];
const Q = (n, s) => 'let ' + n + ' = document.querySelector("' + s + '");';
const TYPE = (t, at) => [{ type: t, at: at || '#name' }];

const PR = {
  file: 'script.js',
  run: jpDomRun,
  pages: {
    form: { title: 'Kodi Run', html: FORM },
    card: { title: 'Kodi Run', html: CARD }
  },
  page: 'form',
  ownPage: 'card',
  ownSeries: TYPE('Zara', '#nick'),
  next: L3("Tanlash: change hodisasi", 'Выбор: событие change', 'Choosing: the change event'),
  tabs: [
    { ico: 'doc', c: '#7C5CFA', name: L3("value", 'value', 'value') },
    { ico: 'mail', c: '#F59E0B', name: L3("input", 'input', 'input') },
    { ico: 'key', c: '#0FA38E', name: L3("Tuzatish", 'Починка', 'Fix') },
    { ico: 'star', c: '#FA4F28', name: L3("Laqab", 'Ник', 'Nickname') }
  ],
  hook: {
    code: (pk) => [Q('nameInp', '#name'), Q('hello', '#hello'), 'function show() {', '  hello.textContent = "' + pk(P28.hi) + '" + nameInp.textContent + "!";', '}', 'nameInp.addEventListener("input", show);'],
    series: TYPE('Ali')
  },
  ownDefault: (pk) => [Q('nick', '#nick'), Q('card', '#card'), 'function show() {', '  card.textContent = "' + pk(P28.hero) + '" + nick.value;', '}', 'nick.addEventListener("input", show);'].join('\n'),
  tasks: [
    // З1 · свойство value: «Salom, Ali!» после ввода «Ali».
    (pk) => {
      const code = (v) => [Q('nameInp', '#name'), Q('hello', '#hello'), 'function show() {', '  hello.textContent = "' + pk(P28.hi) + '" + nameInp.' + v + ' + "!";', '}', 'nameInp.addEventListener("input", show);'].join('\n');
      const want = pk(P28.hi) + 'Ali!';
      return jpTask(1, {
        kind: 'slot-value', code0: code(''), answer: code('value'), ph: L3("xossa", 'свойство', 'property'),
        series: TYPE('Ali'),
        wantPage: [{ sel: '#hello', text: want }],
        goal: (R) => (!R.err && R.txt('#hello') === want && R.act(TYPE('Bek')).txt('#hello') === pk(P28.hi) + 'Bek!' ? null : false),
        why: (R) => {
          if (R.err) return null;
          const t = String(R.txt('#hello'));
          if (t === pk(P28.hi) + '!') return C.t1.textC;
          if (/undefined/.test(t)) return /Value/.test(R.code) ? C.t1.caseV : C.t1.undef;
          return C.t1.no;
        },
        sample: ['  hello.textContent = "' + pk(P28.hi) + '" + nameInp.value + "!";'],
        drill: (() => {
          const dc = (v) => [Q('nameInp', '#name'), Q('count', '#count'), 'function countLetters() {', '  count.textContent = "' + pk(P28.letters) + '" + nameInp.value.' + v + ';', '}', 'nameInp.addEventListener("input", countLetters);'].join('\n');
          return { code0: dc(''), answer: dc('length'), series: TYPE('Kodi'),
            goal: (R) => (!R.err && R.txt('#count') === pk(P28.letters) + '4' ? null : C.t1.drillNo) };
        })()
      });
    },
    // З2 · событие input: функция на каждую букву. Проверка после каждой буквы.
    (pk) => {
      const code = (v) => [Q('nameInp', '#name'), Q('hello', '#hello'), 'function show() {', '  hello.textContent = "' + pk(P28.hi) + '" + nameInp.value + "!";', '}', 'nameInp.addEventListener("' + v + '", show);'].join('\n');
      const want = pk(P28.hi) + 'Ali!';
      return jpTask(2, {
        kind: 'slot-input-event', code0: code(''), answer: code('input'), ph: L3("hodisa", 'событие', 'event'),
        series: TYPE('Ali'),
        wantPage: [{ sel: '#hello', text: want }],
        goal: (R) => (!R.err && R.txt('#hello') === want && R.txtAt(0, '#hello') === pk(P28.hi) + 'A!' ? null : false),
        why: (R) => {
          if (R.err) return null;
          const t = String(((R.ls || [])[0] || {}).type || '');
          if (t === 'change') return C.t2.change;
          if (t === 'keydown' || t === 'keypress') return C.t2.keydown;
          if (t === 'click') return C.t2.click;
          if (/^input$/i.test(t)) return C.t2.caseE;
          return C.t2.no;
        },
        sample: ['nameInp.addEventListener("input", show);'],
        drill: (() => {
          const dc = (v) => [Q('nameInp', '#name'), Q('hello', '#hello'), 'function show() {', '  hello.textContent = "' + pk(P28.hi) + '" + nameInp.value + "!";', '}', v + '.addEventListener("input", show);'].join('\n');
          return { code0: dc(''), answer: dc('nameInp'), series: TYPE('Ali'),
            goal: (R) => (!R.err && R.txt('#hello') === want ? null : C.t2.drillNo) };
        })()
      });
    },
    // З3 · почини value, прочитанное один раз при запуске (поле тогда пустое).
    (pk) => {
      const fnL = '  hello.textContent = "' + pk(P28.hi) + '" + name + "!";';
      const bad = [Q('nameInp', '#name'), Q('hello', '#hello'), 'let name = nameInp.value;', 'function show() {', fnL, '}', 'nameInp.addEventListener("input", show);'].join('\n');
      const good = [Q('nameInp', '#name'), Q('hello', '#hello'), 'function show() {', '  let name = nameInp.value;', fnL, '}', 'nameInp.addEventListener("input", show);'].join('\n');
      const want = pk(P28.hi) + 'Ali!';
      return jpTask(3, {
        kind: 'fix-value-outside', show0: true, code0: bad, answer: good,
        series: TYPE('Ali'),
        wantPage: [{ sel: '#hello', text: want }],
        goal: (R) => (!R.err && R.txt('#hello') === want && R.act(TYPE('Bek')).txt('#hello') === pk(P28.hi) + 'Bek!' ? null : false),
        why: (R) => {
          if (R.err) return null;
          if (!/\.value\b/.test(R.src)) return C.t1.textC;
          if (R.txt('#hello') === pk(P28.hi) + '!') return C.t3.outside;
          return C.t3.no;
        },
        sample: ['function show() {', '  let name = nameInp.value;', fnL, '}'],
        drill: (() => {
          const b = (w) => [Q('nameInp', '#name'), Q('count', '#count'), 'function countLetters() {', '  count.textContent = "' + pk(P28.letters) + '" + nameInp.value.' + w + ';', '}', 'nameInp.addEventListener("input", countLetters);'].join('\n');
          return { show0: true, code0: b('lenght'), answer: b('length'), series: TYPE('Kodi'),
            goal: (R) => (!R.err && R.txt('#count') === pk(P28.letters) + '4' ? null : C.t3.drillNo) };
        })()
      });
    },
    // З4 · своё поле «Laqab»: карточка повторяет каждую букву. Скрытая серия — другое имя.
    (pk, store) => {
      const has = (R, s) => String(R.txt('#card') || '').indexOf(s) >= 0;
      return jpTask(4, {
        kind: 'own-input', big: true, page: 'card', series: TYPE('Zara', '#nick'), code0: '', answer: PR.ownDefault(pk),
        list: [
          { t: L3("maydonda input tinglovchisi", 'на поле слушатель input', 'an input listener on the field'), ok: (R) => !R.err && (R.ls || []).some((l) => l.type === 'input' || l.type === 'keyup') },
          { t: L3("kartochkada yozilgan ism", 'на карточке набранное имя', 'the typed name on the card'), ok: (R) => !R.err && has(R, 'Zara') },
          { t: L3("har bir harfda yangilanadi", 'обновляется на каждой букве', 'updates on every letter'), ok: (R) => !R.err && String(R.txtAt(0, '#card') || '').indexOf('Z') >= 0 },
          { t: L3("boshqa ism ham chiqadi", 'другое имя тоже выходит', 'another name works too'), ok: (R) => !R.err && has(R.act(TYPE('Bek', '#nick')), 'Bek') }
        ],
        goal: (R) => {
          if (R.err) return false;
          const L = R.ls || [];
          if (!L.length) return /addEventListener/.test(R.src) ? C.t4.called : C.t4.noListen;
          if (L.some((l) => l.type === 'change')) return C.t4.change;
          if (!L.some((l) => l.type === 'input' || l.type === 'keyup')) return C.t4.event;
          if (!has(R, 'Zara')) return /textContent/.test(R.src) ? (/\.value/.test(R.src) ? C.t4.outside : C.t4.noValue) : C.t4.noText;
          if (String(R.txtAt(0, '#card') || '').indexOf('Z') < 0) return C.t4.event;
          if (!has(R.act(TYPE('Bek', '#nick')), 'Bek')) return C.t4.byHand;
          return null;
        },
        sample: ['function show() {', '  card.textContent = "' + pk(P28.hero) + '" + nick.value;', '}', 'nick.addEventListener("input", show);'],
        onSolved: (st) => store.set('myCode', st.code.trim())
      });
    }
  ]
};

const C = {
  s1: {
    eyebrow: L3("Ism", 'Имя', 'Name'),
    say: L3("Salom! O'yin endi o'yinchi bilan ismi orqali salomlashadi. Maydonga yozilgan ismni olib, Salom degan yozuvga qo'yaman. Ishga tushiring, men Ali deb yozaman!",
      'Привет! Теперь игра здоровается с игроком по имени. Беру имя из поля и ставлю в надпись «Привет». Запусти, а я напишу Ali!',
      'Hi! Now the game greets the player by name. I take the name from the field and put it into the “Hi” text. Run it, and I’ll type Ali!'),
    broke: L3("Ism chiqmadi! Faqat «Salom, !».", 'Имя не вышло! Только «Привет, !».', 'The name didn’t show! Only “Hi, !”.'),
    done: L3("Tushundim: maydonning textContent i bo'sh bo'ladi. Maydonga yozilgan matn value xossasida turadi. input hodisasi esa har bir harf yozilganda ishlaydi. value ni funksiya ichida o'qiymiz, shunda u har safar yangi bo'ladi. To'rtta topshiriqda sinaymiz.",
      'Понял: у поля textContent пустой. То, что вписано в поле, лежит в свойстве value. А событие input срабатывает на каждую набранную букву. value читаем внутри функции, тогда оно каждый раз свежее. Проверим в четырёх заданиях.',
      'Got it: a field’s textContent is empty. What’s typed in a field lives in the value property. And the input event fires on every letter typed. We read value inside the function, so it’s fresh every time. Let’s try it in four tasks.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Maydonni o'qiymiz", 'Читаем поле', 'Let’s read the field')
  },
  t1: {
    eyebrow: L3("value", 'value', 'value'),
    say: L3("Boshlaymiz! Maydonga yozilgan matn qaysi xossada turadi? Ramkaga yozing. Keyin men Ali deb yozaman: «Salom, Ali!» chiqishi kerak.",
      'Начнём! В каком свойстве лежит то, что вписано в поле? Впиши в рамку. Потом я напишу Ali: должно выйти «Привет, Ali!».',
      'Let’s start! Which property holds what’s typed in a field? Type it in the box. Then I’ll type Ali: it should show “Hi, Ali!”.'),
    ask: L3("Ramkaga xossa nomini yozing", 'Впиши в рамку имя свойства', 'Type the property name in the box'),
    ok: L3("Zo'r! O'yin sizni taniydi!", 'Отлично! Игра тебя узнаёт!', 'Great! The game knows you!'),
    hints: [
      L3("Maydonning qiymati inglizcha qanday?", 'Как по-английски «значение» поля?', 'What is a field’s “value” in English?'),
      L3("Besh harf: value.", 'Пять букв: value.', 'Five letters: value.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    textC: L3("Maydonda textContent bo'sh, shuning uchun ism chiqmadi. Yozilgan matn value da turadi.", 'У поля textContent пустой, поэтому имя не вышло. Вписанный текст лежит в value.', 'A field’s textContent is empty, so the name didn’t show. The typed text lives in value.'),
    caseV: L3("undefined chiqdi: harflar aniq shunday bo'lsin, kichik harflar bilan value.", 'Вышло undefined: буквы должны быть точно такими, value маленькими буквами.', 'It printed undefined: the letters must be exact, value in lowercase.'),
    undef: L3("undefined chiqdi: maydonda bunday xossa yo'q.", 'Вышло undefined: у поля нет такого свойства.', 'It printed undefined: the field has no such property.'),
    no: L3("Hali emas: «Salom, Ali!» chiqsin.", 'Пока нет: должно выйти «Привет, Ali!».', 'Not yet: it should show “Hi, Ali!”.'),
    drill: L3("ismdagi harflar sonini chiqaring", 'выведи число букв в имени', 'show the number of letters in the name'),
    drillNo: L3("Hali emas: matn uzunligi, length.", 'Пока нет: длина текста, length.', 'Not yet: the text length, length.')
  },
  t2: {
    eyebrow: L3("input", 'input', 'input'),
    say: L3("Ism chiqyapti! Endi hodisa nomi yo'q. Qaysi hodisa har bir harf yozilganda ishlaydi? Ramkaga yozing. Men birinchi harfdan keyin ham qarayman.",
      'Имя выходит! Теперь нет имени события. Какое событие срабатывает на каждую букву? Впиши в рамку. Я посмотрю и после первой буквы.',
      'The name shows! Now the event name is missing. Which event fires on every letter? Type it in the box. I’ll check after the first letter too.'),
    ask: L3("Ramkaga hodisa nomini yozing", 'Впиши в рамку имя события', 'Type the event name in the box'),
    ok: L3("Ajoyib! Har harf darrov chiqyapti!", 'Класс! Каждая буква выходит сразу!', 'Awesome! Every letter shows right away!'),
    hints: [
      L3("Maydonga matn kiritish inglizcha qanday?", 'Как по-английски «ввод» в поле?', 'What is “entering” text in a field called in English?'),
      L3("Besh harf: input.", 'Пять букв: input.', 'Five letters: input.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    change: L3("change yozib bo'lgach, maydondan chiqqanda ishlaydi. Har harf uchun input kerak.", 'change срабатывает, когда закончили и вышли из поля. Для каждой буквы нужен input.', 'change fires when you finish and leave the field. For every letter you need input.'),
    keydown: L3("Bu hodisa harf maydonga tushishidan oldin ishlaydi, shuning uchun oxirgi harf kechikadi. input kerak.", 'Это событие срабатывает до того, как буква попала в поле, поэтому последняя буква опаздывает. Нужен input.', 'This event fires before the letter gets into the field, so the last letter lags. You need input.'),
    click: L3("click bosishda ishlaydi, yozishda emas. Har harf uchun input.", 'click срабатывает при нажатии, а не при вводе. Для каждой буквы — input.', 'click fires on a click, not on typing. For every letter, input.'),
    caseE: L3("Hodisa nomi faqat kichik harflar bilan: input.", 'Имя события только маленькими буквами: input.', 'The event name is lowercase only: input.'),
    no: L3("Hali emas: har harfda yozuv yangilansin.", 'Пока нет: надпись должна обновляться на каждой букве.', 'Not yet: the text should update on every letter.'),
    drill: L3("tinglovchini qaysi elementga qo'yamiz?", 'на какой элемент ставим слушателя?', 'which element gets the listener?'),
    drillNo: L3("Hali emas: tinglovchi maydonga, nameInp ga.", 'Пока нет: слушатель — на поле, на nameInp.', 'Not yet: the listener goes on the field, nameInp.')
  },
  t3: {
    eyebrow: L3("Tuzatish", 'Починка', 'Fix'),
    say: L3("Ikkita qism tayyor! Bu kodda hodisa ham, value ham bor, lekin Ali deb yozsam ham «Salom, !» chiqadi. value qachon o'qilyapti? Tuzating.",
      'Две части готовы! В этом коде есть и событие, и value, но я пишу Ali, а выходит «Привет, !». Когда читается value? Почини.',
      'Two parts done! This code has both the event and value, but I type Ali and get “Hi, !”. When is value read? Fix it.'),
    ask: L3("Ism har safar yangi o'qilsin", 'Пусть имя читается каждый раз заново', 'Let the name be read fresh every time'),
    ok: L3("Mana bu ish! Endi value har harfda yangi!", 'Вот это да! Теперь value свежий на каждой букве!', 'That’s it! Now value is fresh on every letter!'),
    hints: [
      L3("Uchinchi qator qachon bajariladi: bir marta, kod boshlanganda. O'shanda maydon bo'sh edi.", 'Когда выполняется третья строка: один раз, при запуске. Тогда поле было пустым.', 'When does line three run: once, at the start. The field was empty then.'),
      L3("nameInp.value o'qiladigan qatorni funksiya ichiga ko'chiring.", 'Перенеси строку let name = nameInp.value внутрь функции.', 'Move the line let name = nameInp.value inside the function.'),
      L3("Namunada funksiya to'liq yozilgan.", 'В образце функция целиком.', 'The example shows the whole function.')
    ],
    outside: L3("Hamon «Salom, !»: value bir marta, maydon bo'sh paytda o'qildi. Uni funksiya ichida o'qing.", 'Всё ещё «Привет, !»: value прочитали один раз, когда поле было пустым. Читай его внутри функции.', 'Still “Hi, !”: value was read once, while the field was empty. Read it inside the function.'),
    no: L3("Hali emas: «Salom, Ali!» chiqsin.", 'Пока нет: должно выйти «Привет, Ali!».', 'Not yet: it should show “Hi, Ali!”.'),
    drill: L3("harflar soni undefined bo'lyapti", 'число букв выходит undefined', 'the letter count shows undefined'),
    drillNo: L3("Hali emas: length so'zining harflarini solishtiring.", 'Пока нет: сверь буквы слова length.', 'Not yet: check the letters of the word length.')
  },
  t4: {
    eyebrow: L3("Laqab", 'Ник', 'Nickname'),
    say: L3("Hammasi ishlayapti! Endi o'z maydoningiz: «Laqab». Qahramon kartochkasi yozilayotgan laqabni har bir harfda takrorlasin. Men Zara deb, keyin boshqa ism bilan sinayman.",
      'Всё работает! Теперь своё поле: «Ник». Пусть карточка героя повторяет ник на каждой букве. Проверю с Zara, а потом с другим именем.',
      'Everything works! Now your own field: “Nickname”. Let the hero card repeat the nickname on every letter. I’ll test with Zara, then with another name.'),
    ask: L3("Laqab maydonini jonlantiring", 'Оживи поле ника', 'Bring the nickname field to life'),
    ok: L3("Ura! Kartochka har harfni takrorlaydi!", 'Ура! Карточка повторяет каждую букву!', 'Hooray! The card repeats every letter!'),
    hints: [
      L3("Kerak: maydon va kartochkani topish, funksiya va input tinglovchisi.", 'Нужно: найти поле и карточку, функция и слушатель input.', 'You need: find the field and the card, a function and an input listener.'),
      L3("Funksiya ichida card nuqta textContent teng matn plyus nick nuqta value. Oxirida nick.addEventListener, input va funksiya nomi.", 'Внутри функции card точка textContent равно текст плюс nick точка value. В конце nick.addEventListener с input и именем функции.', 'Inside the function, card dot textContent equals text plus nick dot value. At the end, nick.addEventListener with input and the function name.'),
      L3("Namunani to'ldiring.", 'Дополни образец.', 'Fill in the example.')
    ],
    noListen: L3("Maydonda hali tinglovchi yo'q: addEventListener.", 'На поле ещё нет слушателя: addEventListener.', 'There’s no listener on the field yet: addEventListener.'),
    called: L3("Tinglovchi qo'yilmadi: funksiya nomi qavssiz bo'lsin.", 'Слушатель не поставлен: имя функции — без скобок.', 'The listener wasn’t set: the function name goes without brackets.'),
    change: L3("change maydondan chiqqanda ishlaydi. Har harf uchun input.", 'change срабатывает при выходе из поля. Для каждой буквы — input.', 'change fires when you leave the field. For every letter, input.'),
    event: L3("Kartochka har harfda yangilanmayapti: hodisa nomi input.", 'Карточка не обновляется на каждой букве: имя события — input.', 'The card doesn’t update on every letter: the event name is input.'),
    noText: L3("Kartochka o'zgarmayapti: funksiya ichida textContent ga yozing.", 'Карточка не меняется: внутри функции пиши в textContent.', 'The card doesn’t change: write into textContent inside the function.'),
    noValue: L3("Kartochkada ism yo'q: maydon matnini value dan oling.", 'На карточке нет имени: бери текст поля из value.', 'The name isn’t on the card: take the field’s text from value.'),
    outside: L3("Ism chiqmadi: value ni funksiya ichida o'qing.", 'Имя не вышло: читай value внутри функции.', 'The name didn’t show: read value inside the function.'),
    byHand: L3("Boshqa ism bilan kartochka o'zgarmadi: ism qo'lda yozilgan. value dan oling.", 'С другим именем карточка не изменилась: имя написано руками. Бери из value.', 'With another name the card didn’t change: the name was typed by hand. Take it from value.'),
    no: L3("Maydon hali tayyor emas: ro'yxatga qarang.", 'Поле пока не готово: посмотри на чек-лист.', 'The field isn’t ready yet: check the checklist.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Endi o'yin o'yinchi yozganini o'qiydi!", 'Теперь игра читает то, что пишет игрок!', 'Now the game reads what the player types!') },
      { k: 'a', text: L3("Maydondagi matn value da turadi.", 'Текст поля лежит в value.', 'A field’s text lives in value.') },
      { k: 'b', text: L3("input hodisasi har bir harfda ishlaydi.", 'Событие input срабатывает на каждую букву.', 'The input event fires on every letter.') },
      { k: 'c', text: L3("value ni funksiya ichida o'qiymiz, shunda u yangi bo'ladi.", 'value читаем внутри функции, тогда оно свежее.', 'We read value inside the function, so it’s fresh.') },
      { k: null, text: L3("Keyingi darsda ro'yxatdan tanlash bilan ishlaymiz: change. Ko'rishguncha!", 'На следующем уроке поработаем с выбором из списка: change. До встречи!', 'Next lesson we’ll work with picking from a list: change. See you!') }
    ],
    roles: {
      a: L3("nameInp.value", 'nameInp.value', 'nameInp.value'),
      b: L3("\"input\"", '"input"', '"input"'),
      c: L3("function show() { … value … }", 'function show() { … value … }', 'function show() { … value … }')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
