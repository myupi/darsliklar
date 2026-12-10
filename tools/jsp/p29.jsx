// @jsp-dom
// =============================================================================
// ===== ПРАКТИКА 29 · «O'yin sozlamalari» · к теме 29 «Выбор: событие change» =====
// ЗАМЫСЕЛ (10.12.2026). Меню настроек: список «Qiyinlik» и флажок «Ovoz». Коди слушает список событием click — выбор молчит.
// Ученик: событие change (рамка; полоса «Sinov» выбирает «Qiyin») → свойство checked у флажка (рамка) → почини условие
// по value флажка (оно всегда "on") вместо checked (доп. — сравнение с надписью варианта вместо его value) → своя настройка:
// тема из списка и музыка флажком (скрытые серии: другой выбор, флажок дважды).
// =============================================================================
const META = {
  lessonId: 'javascript-16p2-vvod-i-vybor',
  module: 'javascript-m1-osnovy',
  lessonTitle: { uz: "29-amaliyot. O'yin sozlamalari", ru: 'Практика 29. Настройки игры', en: 'Practice 29. Game settings' }
};
const P29 = {
  title: L3("Sozlamalar", 'Настройки', 'Settings'),
  lvl: L3("Qiyinlik:", 'Сложность:', 'Difficulty:'),
  easy: L3("Oson", 'Легко', 'Easy'),
  normal: L3("O'rtacha", 'Средне', 'Normal'),
  hard: L3("Qiyin", 'Сложно', 'Hard'),
  sound: L3("Ovoz", 'Звук', 'Sound'),
  info: L3("Tanlandi: ", 'Выбрано: ', 'Chosen: '),
  snd: L3("Ovoz: ", 'Звук: ', 'Sound: '),
  on: L3("Ovoz yoqildi", 'Звук включён', 'Sound on'),
  off: L3("Ovoz o'chirildi", 'Звук выключен', 'Sound off'),
  theme: L3("Mavzu:", 'Тема:', 'Theme:'),
  light: L3("Yorug'", 'Светлая', 'Light'),
  dark: L3("Qorong'i", 'Тёмная', 'Dark'),
  music: L3("Musiqa", 'Музыка', 'Music'),
  careful: L3("Ehtiyot bo'ling!", 'Осторожно!', 'Be careful!')
};
const SETS = (pk) => ['<h1>' + pk(P29.title) + '</h1>', '<label>' + pk(P29.lvl) + '</label>', '<select id="level">', '  <option value="easy">' + pk(P29.easy) + '</option>', '  <option value="normal">' + pk(P29.normal) + '</option>', '  <option value="hard">' + pk(P29.hard) + '</option>', '</select>', '<p id="info">' + pk(P29.info) + 'easy</p>', '<label><input type="checkbox" id="sound"> ' + pk(P29.sound) + '</label>', '<p id="snd">' + pk(P29.snd) + '?</p>'];
const OWN = (pk) => ['<h1>' + pk(P29.title) + '</h1>', '<label>' + pk(P29.theme) + '</label>', '<select id="theme">', '  <option value="light">' + pk(P29.light) + '</option>', '  <option value="dark">' + pk(P29.dark) + '</option>', '</select>', '<p id="themeOut">?</p>', '<label><input type="checkbox" id="music"> ' + pk(P29.music) + '</label>', '<p id="musicOut">?</p>'];
const Q = (n, s) => 'let ' + n + ' = document.querySelector("' + s + '");';
const PICK = (v, at) => ({ pick: v, at: at || '#level' });
const TICK = (at) => ({ tick: at || '#sound' });

const PR = {
  file: 'script.js',
  run: jpDomRun,
  pages: {
    sets: { title: P29.title, html: SETS },
    own: { title: P29.title, html: OWN }
  },
  page: 'sets',
  ownPage: 'own',
  ownSeries: [PICK('dark', '#theme'), TICK('#music')],
  next: L3("Formalar: submit", 'Формы: submit', 'Forms: submit'),
  tabs: [
    { ico: 'game', c: '#7C5CFA', name: L3("change", 'change', 'change') },
    { ico: 'star', c: '#F59E0B', name: L3("checked", 'checked', 'checked') },
    { ico: 'key', c: '#0FA38E', name: L3("Tuzatish", 'Починка', 'Fix') },
    { ico: 'save', c: '#FA4F28', name: L3("Sozlama", 'Настройка', 'Setting') }
  ],
  hook: {
    code: (pk) => [Q('level', '#level'), Q('info', '#info'), 'function show() {', '  if (level.value === "' + pk(P29.hard) + '") {', '    info.textContent = "' + pk(P29.careful) + '";', '  }', '}', 'level.addEventListener("change", show);'],
    series: [PICK('hard')]
  },
  ownDefault: (pk) => [Q('theme', '#theme'), Q('music', '#music'), Q('themeOut', '#themeOut'), Q('musicOut', '#musicOut'), 'function showTheme() {', '  themeOut.textContent = "' + pk(P29.theme) + ' " + theme.value;', '}', 'function showMusic() {', '  musicOut.textContent = "' + pk(P29.music) + ': " + music.checked;', '}', 'theme.addEventListener("change", showTheme);', 'music.addEventListener("change", showMusic);'].join('\n'),
  tasks: [
    // З1 · событие change у списка.
    (pk) => {
      const code = (v) => [Q('level', '#level'), Q('info', '#info'), 'function show() {', '  info.textContent = "' + pk(P29.info) + '" + level.value;', '}', 'level.addEventListener("' + v + '", show);'].join('\n');
      const want = pk(P29.info) + 'hard';
      return jpTask(1, {
        kind: 'slot-change', code0: code(''), answer: code('change'), ph: L3("hodisa", 'событие', 'event'),
        series: [PICK('hard')],
        wantPage: [{ sel: '#info', text: want }],
        goal: (R) => (!R.err && R.txt('#info') === want && R.act([PICK('normal')]).txt('#info') === pk(P29.info) + 'normal' ? null : false),
        why: (R) => {
          if (R.err) return null;
          const t = String(((R.ls || [])[0] || {}).type || '');
          if (/^change$/i.test(t)) return C.t1.caseE;
          if (t === 'click') return C.t1.click;
          return C.t1.noEvent;
        },
        sample: ['level.addEventListener("change", show);'],
        drill: (() => {
          const dc = (v) => [Q('level', '#level'), Q('info', '#info'), 'function show() {', '  info.textContent = "' + pk(P29.info) + '" + level.' + v + ';', '}', 'level.addEventListener("change", show);'].join('\n');
          return { code0: dc(''), answer: dc('value'), series: [PICK('normal')],
            goal: (R) => (!R.err && R.txt('#info') === pk(P29.info) + 'normal' ? null : C.t1.drillNo) };
        })()
      });
    },
    // З2 · свойство checked у флажка: «Ovoz: true».
    (pk) => {
      const code = (v) => [Q('sound', '#sound'), Q('snd', '#snd'), 'function show() {', '  snd.textContent = "' + pk(P29.snd) + '" + sound.' + v + ';', '}', 'sound.addEventListener("change", show);'].join('\n');
      const want = pk(P29.snd) + 'true';
      return jpTask(2, {
        kind: 'slot-checked', code0: code(''), answer: code('checked'), ph: L3("xossa", 'свойство', 'property'),
        series: [TICK()],
        wantPage: [{ sel: '#snd', text: want }],
        goal: (R) => (!R.err && R.txt('#snd') === want && R.act([TICK(), TICK()]).txt('#snd') === pk(P29.snd) + 'false' ? null : false),
        why: (R) => {
          if (R.err) return null;
          const t = String(R.txt('#snd'));
          if (/on$/.test(t)) return C.t2.value;
          if (/undefined$/.test(t)) return /Checked|CHECKED/.test(R.code) ? C.t2.caseP : C.t2.undef;
          return C.t2.no;
        },
        sample: ['  snd.textContent = "' + pk(P29.snd) + '" + sound.checked;'],
        drill: (() => {
          const dc = (v) => [Q('sound', '#sound'), Q('snd', '#snd'), 'function show() {', '  snd.textContent = "' + pk(P29.snd) + '" + sound.checked;', '}', 'sound.addEventListener("' + v + '", show);'].join('\n');
          return { code0: dc(''), answer: dc('change'), series: [TICK()],
            goal: (R) => (!R.err && R.txt('#snd') === want ? null : C.t2.drillNo) };
        })()
      });
    },
    // З3 · почини условие по value флажка: value всегда "on", нужен checked.
    (pk) => {
      const body = (p) => [Q('sound', '#sound'), Q('snd', '#snd'), 'function show() {', '  if (sound.' + p + ') {', '    snd.textContent = "' + pk(P29.on) + '";', '  } else {', '    snd.textContent = "' + pk(P29.off) + '";', '  }', '}', 'sound.addEventListener("change", show);'].join('\n');
      return jpTask(3, {
        kind: 'fix-checked', show0: true, code0: body('value'), answer: body('checked'),
        series: [TICK(), TICK()],
        wantPage: [{ sel: '#snd', text: pk(P29.off) }],
        goal: (R) => (!R.err && R.txt('#snd') === pk(P29.off) && R.act([TICK()]).txt('#snd') === pk(P29.on) ? null : false),
        why: (R) => {
          if (R.err) return null;
          if (R.txt('#snd') === pk(P29.on)) return /\.value/.test(R.src) ? C.t3.value : C.t3.always;
          if (R.act([TICK()]).txt('#snd') === pk(P29.off)) return C.t3.never;
          return C.t3.no;
        },
        sample: ['  if (sound.checked) {'],
        drill: (() => {
          const b = (w) => [Q('sound', '#sound'), Q('snd', '#snd'), 'function show() {', '  if (sound.checked === ' + w + ') {', '    snd.textContent = "' + pk(P29.on) + '";', '  }', '}', 'sound.addEventListener("change", show);'].join('\n');
          return { show0: true, code0: b('"true"'), answer: b('true'), series: [TICK()],
            goal: (R) => (!R.err && R.txt('#snd') === pk(P29.on) ? null : C.t3.drillNo) };
        })()
      });
    },
    // З4 · своя настройка: тема из списка и музыка флажком. Скрытые серии: другой выбор, флажок дважды.
    (pk, store) => {
      const has = (R, sel, s) => String(R.txt(sel) || '').indexOf(s) >= 0;
      const mus = (R, n) => String(R.act(Array.from({ length: n }, () => TICK('#music'))).txt('#musicOut') || '');
      return jpTask(4, {
        kind: 'own-change', big: true, page: 'own', series: [PICK('dark', '#theme'), TICK('#music')], code0: '', answer: PR.ownDefault(pk),
        list: [
          { t: L3("ro'yxatda change tinglovchisi", 'на списке слушатель change', 'a change listener on the list'), ok: (R) => !R.err && (R.ls || []).some((l) => l.type === 'change' || l.type === 'input') },
          { t: L3("tanlangan mavzu sahifada", 'выбранная тема на странице', 'the chosen theme on the page'), ok: (R) => !R.err && has(R, '#themeOut', 'dark') && has(R.act([PICK('dark', '#theme'), PICK('light', '#theme')]), '#themeOut', 'light') },
          { t: L3("musiqa yoqiladi va o'chadi", 'музыка включается и выключается', 'music turns on and off'), ok: (R) => !R.err && mus(R, 1) !== '' && mus(R, 1) !== '?' && mus(R, 1) !== mus(R, 2) },
          { t: L3("checked bilan", 'через checked', 'using checked'), ok: (R) => !R.err && /\.checked\b/.test(R.src) }
        ],
        goal: (R) => {
          if (R.err) return false;
          if (!has(R, '#themeOut', 'dark')) {
            if ((R.ls || []).some((l) => l.type === 'click')) return C.t4.click;
            return /\.value/.test(R.src) ? C.t4.noTheme : C.t4.noValue;
          }
          if (!has(R.act([PICK('dark', '#theme'), PICK('light', '#theme')]), '#themeOut', 'light')) return C.t4.byHand;
          const m1 = mus(R, 1), m2 = mus(R, 2);
          if (m1 === '' || m1 === '?') return C.t4.noMusic;
          if (m1 === m2) return /music\.value/.test(R.src) ? C.t4.value : C.t4.same;
          if (!/\.checked\b/.test(R.src)) return C.t4.noChecked;
          return null;
        },
        sample: ['function showMusic() {', '  musicOut.textContent = "' + pk(P29.music) + ': " + music.checked;', '}', 'music.addEventListener("change", showMusic);'],
        onSolved: (st) => store.set('myCode', st.code.trim())
      });
    }
  ]
};

const C = {
  s1: {
    eyebrow: L3("Sozlamalar", 'Настройки', 'Settings'),
    say: L3("Salom! O'yinga sozlamalar qo'shdim: qiyinlik ro'yxati va ovoz belgisi. Qiyin tanlansa, o'yin ogohlantirsin. Ishga tushiring, men Qiyin ni tanlayman!",
      'Привет! Я добавил в игру настройки: список сложности и флажок звука. Если выбрали «Сложно», игра должна предупредить. Запусти, а я выберу «Сложно»!',
      'Hi! I added settings to the game: a difficulty list and a sound checkbox. If “Hard” is chosen, the game should warn the player. Run it, and I’ll pick “Hard”!'),
    broke: L3("Tanladim, lekin ogohlantirish chiqmadi!", 'Я выбрал, но предупреждения нет!', 'I picked it, but there’s no warning!'),
    done: L3("Topdim: ro'yxatning value si variantning yozuvi emas. index.html fayliga qarang: Qiyin yozuvli variantning value si hard. Yozuv o'yinchi uchun, value esa kod uchun. Tanlov o'zgarganda change hodisasi ishlaydi. Belgida esa checked bor: true yoki false. To'rtta topshiriqda sinaymiz.",
      'Нашёл: value списка — это не надпись варианта. Посмотри в index.html: у варианта с надписью «Сложно» value — hard. Надпись для игрока, а value для кода. Когда выбор меняется, срабатывает событие change. А у флажка есть checked: true или false. Проверим в четырёх заданиях.',
      'Found it: a list’s value isn’t the option’s label. Look at index.html: the option labelled “Hard” has the value hard. The label is for the player, the value is for code. When the choice changes, the change event fires. And a checkbox has checked: true or false. Let’s try it in four tasks.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Tanlovni eshitamiz", 'Слушаем выбор', 'Let’s listen to the choice')
  },
  t1: {
    eyebrow: L3("change", 'change', 'change'),
    say: L3("Boshlaymiz! Ro'yxatdan boshqa variant tanlanganda qaysi hodisa ishlaydi? Ramkaga yozing. Men Qiyin ni tanlayman: sahifada hard chiqishi kerak.",
      'Начнём! Какое событие срабатывает, когда в списке выбрали другой вариант? Впиши в рамку. Я выберу «Сложно»: на странице должно выйти hard.',
      'Let’s start! Which event fires when another option is picked in a list? Type it in the box. I’ll pick “Hard”: the page should show hard.'),
    ask: L3("Ramkaga hodisa nomini yozing", 'Впиши в рамку имя события', 'Type the event name in the box'),
    ok: L3("Zo'r! Tanlov sahifada!", 'Отлично! Выбор на странице!', 'Great! The choice is on the page!'),
    hints: [
      L3("Tanlov o'zgarishi inglizcha qanday?", 'Как по-английски «изменение»?', 'What is a “change” in English?'),
      L3("Olti harf: change.", 'Шесть букв: change.', 'Six letters: change.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    caseE: L3("Hodisa nomi faqat kichik harflar bilan: change.", 'Имя события только маленькими буквами: change.', 'The event name is lowercase only: change.'),
    click: L3("click ro'yxat ochilganda ishlaydi, tanlovni bildirmaydi. Tanlov uchun change.", 'click срабатывает, когда список открывают, о выборе он не сообщает. Для выбора — change.', 'click fires when the list opens; it doesn’t report the choice. For the choice, change.'),
    noEvent: L3("Brauzerda bunday hodisa yo'q, shuning uchun tanlov ishlamadi.", 'В браузере нет такого события, поэтому выбор не сработал.', 'The browser has no such event, so the choice didn’t work.'),
    drill: L3("tanlangan variantni o'qing", 'прочитай выбранный вариант', 'read the chosen option'),
    drillNo: L3("Hali emas: ro'yxatning qiymati, value.", 'Пока нет: значение списка, value.', 'Not yet: the list’s value.')
  },
  t2: {
    eyebrow: L3("checked", 'checked', 'checked'),
    say: L3("Ro'yxat ishlayapti! Endi ovoz belgisi. Belgi qo'yilgan yoki yo'qligini qaysi xossa aytadi? Ramkaga yozing. Men belgini qo'yaman: «Ovoz: true» chiqishi kerak.",
      'Список работает! Теперь флажок звука. Какое свойство говорит, стоит галочка или нет? Впиши в рамку. Я поставлю галочку: должно выйти «Звук: true».',
      'The list works! Now the sound checkbox. Which property tells whether it’s ticked? Type it in the box. I’ll tick it: it should show “Sound: true”.'),
    ask: L3("Ramkaga xossa nomini yozing", 'Впиши в рамку имя свойства', 'Type the property name in the box'),
    ok: L3("Ajoyib! Belgi true va false deydi!", 'Класс! Флажок говорит true и false!', 'Awesome! The checkbox says true and false!'),
    hints: [
      L3("«Belgilangan» inglizcha qanday?", 'Как по-английски «отмечен»?', 'What is “ticked” in English?'),
      L3("Yetti harf: checked.", 'Семь букв: checked.', 'Seven letters: checked.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    value: L3("on chiqdi: belgining value si doim on. Belgi qo'yilganmi, buni checked aytadi.", 'Вышло on: value флажка всегда on. Стоит ли галочка — это говорит checked.', 'It shows on: a checkbox’s value is always on. Whether it’s ticked is told by checked.'),
    caseP: L3("undefined chiqdi: hammasi kichik harflar bilan, checked.", 'Вышло undefined: всё маленькими буквами, checked.', 'It printed undefined: all lowercase, checked.'),
    undef: L3("undefined chiqdi: belgida bunday xossa yo'q.", 'Вышло undefined: у флажка нет такого свойства.', 'It printed undefined: the checkbox has no such property.'),
    no: L3("Hali emas: «Ovoz: true» chiqsin.", 'Пока нет: должно выйти «Звук: true».', 'Not yet: it should show “Sound: true”.'),
    drill: L3("belgi qaysi hodisada xabar beradi?", 'о каком событии сообщает флажок?', 'which event does the checkbox report?'),
    drillNo: L3("Hali emas: belgi ham change bilan xabar beradi.", 'Пока нет: флажок тоже сообщает через change.', 'Not yet: the checkbox also reports through change.')
  },
  t3: {
    eyebrow: L3("Tuzatish", 'Починка', 'Fix'),
    say: L3("Ikkalasi tayyor! Bu kod ovoz yoqildi yoki o'chirildi deb yozishi kerak. Men belgini qo'yib, keyin olib tashlayman, lekin doim «Ovoz yoqildi» chiqadi. Shartni tuzating.",
      'Оба готовы! Этот код должен писать «звук включён» или «выключен». Я ставлю галочку и снимаю, а выходит всегда «Звук включён». Почини условие.',
      'Both done! This code should write “sound on” or “sound off”. I tick and untick, but it always says “Sound on”. Fix the condition.'),
    ask: L3("Shartni tuzating", 'Почини условие', 'Fix the condition'),
    ok: L3("Mana bu ish! Ovoz yoqiladi ham, o'chadi ham!", 'Вот это да! Звук и включается, и выключается!', 'That’s it! The sound turns on and off!'),
    hints: [
      L3("sound.value nima beradi? Doim bir xil narsa.", 'Что даёт sound.value? Всегда одно и то же.', 'What does sound.value give? Always the same thing.'),
      L3("Shartda value o'rniga checked yozing.", 'В условии вместо value напиши checked.', 'In the condition, write checked instead of value.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    value: L3("Hamon doim yoqildi: value doim on, on esa shartda true kabi. checked kerak.", 'Всё ещё всегда включён: value всегда on, а on в условии — как true. Нужен checked.', 'Still always on: value is always on, and on acts like true in a condition. You need checked.'),
    always: L3("Hamon doim yoqildi: shartda belgi qo'yilganini tekshiring.", 'Всё ещё всегда включён: проверь в условии, стоит ли галочка.', 'Still always on: check in the condition whether the box is ticked.'),
    never: L3("Endi doim o'chirildi: belgi qo'yilganda ham.", 'Теперь всегда выключен: даже с галочкой.', 'Now it’s always off: even when ticked.'),
    no: L3("Hali emas: belgi bilan yoqildi, belgisiz o'chirildi.", 'Пока нет: с галочкой — включён, без неё — выключен.', 'Not yet: ticked means on, unticked means off.'),
    drill: L3("belgi qo'yilgan, lekin yozuv chiqmayapti", 'галочка стоит, а надписи нет', 'the box is ticked, but no text shows'),
    drillNo: L3("Hali emas: checked bu matn emas, true. Qo'shtirnoqni olib tashlang.", 'Пока нет: checked — это не текст, а true. Убери кавычки.', 'Not yet: checked is not text, it’s true. Remove the quotes.')
  },
  t4: {
    eyebrow: L3("Sozlama", 'Настройка', 'Setting'),
    say: L3("Hammasi ishlayapti! Endi o'z sozlamangiz: mavzu ro'yxati va musiqa belgisi. Tanlangan mavzu sahifada yozilsin, musiqa esa yoqilgan yoki o'chirilganini ko'rsatsin. Men boshqa mavzu bilan va belgini ikki marta bosib ham sinayman.",
      'Всё работает! Теперь своя настройка: список темы и флажок музыки. Пусть выбранная тема пишется на странице, а музыка показывает, включена она или нет. Проверю с другой темой и щёлкну флажком дважды.',
      'Everything works! Now your own setting: a theme list and a music checkbox. Let the chosen theme show on the page, and music show whether it’s on or off. I’ll test with another theme and tick the box twice.'),
    ask: L3("Sozlamalarni jonlantiring", 'Оживи настройки', 'Bring the settings to life'),
    ok: L3("Ura! Sozlamalar ishlayapti!", 'Ура! Настройки работают!', 'Hooray! The settings work!'),
    hints: [
      L3("Ikki element, ikki funksiya, ikki change tinglovchisi.", 'Два элемента, две функции, два слушателя change.', 'Two elements, two functions, two change listeners.'),
      L3("Mavzu uchun theme.value, musiqa uchun music.checked. Ularni themeOut va musicOut ning textContent iga yozing.", 'Для темы — theme.value, для музыки — music.checked. Пиши их в textContent у themeOut и musicOut.', 'For the theme, theme.value; for music, music.checked. Write them into the textContent of themeOut and musicOut.'),
      L3("Namunani davom ettiring.", 'Продолжи образец.', 'Continue the example.')
    ],
    click: L3("click tanlovni bildirmaydi. Ro'yxatga change tinglovchisini qo'ying.", 'click не сообщает о выборе. Поставь на список слушателя change.', 'click doesn’t report the choice. Put a change listener on the list.'),
    noTheme: L3("Tanlangan mavzu sahifada chiqmadi: change tinglovchisi va textContent ni tekshiring.", 'Выбранная тема не вышла на странице: проверь слушателя change и textContent.', 'The chosen theme didn’t show: check the change listener and textContent.'),
    noValue: L3("Mavzuni ro'yxatning value sidan oling.", 'Бери тему из value списка.', 'Take the theme from the list’s value.'),
    byHand: L3("Boshqa mavzu tanlanganda yozuv o'zgarmadi: qiymat qo'lda yozilgan. value dan oling.", 'С другой темой надпись не изменилась: значение написано руками. Бери из value.', 'With another theme the text didn’t change: the value was typed by hand. Take it from value.'),
    noMusic: L3("Musiqa belgisi hali hech narsa yozmayapti: unga ham change tinglovchisi kerak.", 'Флажок музыки пока ничего не пишет: ему тоже нужен слушатель change.', 'The music checkbox doesn’t write anything yet: it needs a change listener too.'),
    value: L3("Musiqa doim bir xil: belgining value si doim on. checked dan oling.", 'Музыка всегда одинаковая: value флажка всегда on. Бери из checked.', 'Music is always the same: a checkbox’s value is always on. Use checked.'),
    same: L3("Belgi bosilganda yozuv o'zgarmayapti: checked ni o'qing.", 'При щелчке флажка надпись не меняется: читай checked.', 'The text doesn’t change when the box is ticked: read checked.'),
    noChecked: L3("Belgi uchun checked xossasidan foydalaning.", 'Для флажка используй свойство checked.', 'Use the checked property for the checkbox.'),
    no: L3("Sozlamalar hali tayyor emas: ro'yxatga qarang.", 'Настройки пока не готовы: посмотри на чек-лист.', 'The settings aren’t ready yet: check the checklist.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Endi o'yin o'yinchining tanlovini eshitadi!", 'Теперь игра слышит выбор игрока!', 'Now the game hears the player’s choice!') },
      { k: 'a', text: L3("Ro'yxat va belgi tanlovni change bilan bildiradi.", 'Список и флажок сообщают о выборе через change.', 'A list and a checkbox report the choice with change.') },
      { k: 'b', text: L3("Ro'yxatning value si tanlangan variantning value si.", 'value списка — value выбранного варианта.', 'A list’s value is the chosen option’s value.') },
      { k: 'c', text: L3("Belgi qo'yilganini checked aytadi: true yoki false.", 'Стоит ли галочка, говорит checked: true или false.', 'checked tells whether the box is ticked: true or false.') },
      { k: null, text: L3("Keyingi darsda butun anketani yuboramiz: submit. Ko'rishguncha!", 'На следующем уроке отправим целую анкету: submit. До встречи!', 'Next lesson we’ll send a whole form: submit. See you!') }
    ],
    roles: {
      a: L3("\"change\"", '"change"', '"change"'),
      b: L3("level.value", 'level.value', 'level.value'),
      c: L3("sound.checked", 'sound.checked', 'sound.checked')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
