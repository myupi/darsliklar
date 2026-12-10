// =============================================================================
// ОБЩЕЕ ДЛЯ ВСЕХ ПРАКТИК КУРСА JAVASCRIPT (09.12.2026): L3, fillL, кнопки и подписи (UI — и те, что читает движок
// tools/jsengine), фразы проверки (FB) по красным ошибкам консоли, дополнительная задача.
// Тексты — по /uzbekcha: «Siz», апостроф ASCII; в звучащих фразах нет символов и кусков кода — только слова.
// Слово ученика (имя, которое он набрал) — в невидимых метках U+2063…U+2064: на экране видно, в голос не идёт.
// =============================================================================
const L3 = (uz, ru, en) => ({ uz: uz, ru: ru, en: en });
const fillL = (node, vars) => {
  const out = {};
  LANGS.forEach((l) => {
    let s = node[l] !== undefined ? node[l] : node.ru;
    Object.keys(vars || {}).forEach((k) => {
      const v = vars[k];
      s = s.split('{' + k + '}').join(v && typeof v === 'object' ? (v[l] !== undefined ? v[l] : v.ru) : v);
    });
    out[l] = s;
  });
  return out;
};

const UI = {
  check: L3("Ishga tushirish", 'Запустить', 'Run'),
  run: L3("Ishga tushirish", 'Запустить', 'Run'),
  erase: L3("O'chirish", 'Стереть', 'Erase'),
  editor: L3("Kod muharriri", 'Редактор кода', 'Code editor'),
  keys: L3("Belgilar", 'Символы', 'Symbols'),
  drill: L3("Qo'shimcha", 'Ещё разок', 'Bonus'),
  sample: L3("Namuna", 'Образец', 'Example'),
  files: L3("Papkadagi fayllar", 'Файлы в папке', 'Files in the folder'),
  workReady: L3("Ish tayyor", 'Работа готова', 'Work is ready'),
  nextLesson: L3("Keyingi dars", 'Следующий урок', 'Next lesson'),
  finish: L3("Amaliyotni tugatish", 'Завершить практику', 'Finish the practice'),
  writeHere: L3("Kodni shu yerga yozing", 'Пиши код здесь', 'Write the code here'),
  phCode: L3("kod", 'код', 'code'),
  runFirst: L3("Konsol bo'sh. Kodni ishga tushiring", 'Консоль пуста. Запусти код', 'The console is empty. Run the code'),
  expectedPage: L3("Kerak, sahifada", 'Нужно на странице', 'Needed on the page'),
  autoActs: L3("Sinov:", 'Проверка:', 'Test:'),
  waitPage: L3("Kod tugadi. Sahifa bosishni kutyapti", 'Код закончился. Страница ждёт нажатий', 'The code is done. The page is waiting for clicks'),
  // Ключи, которых ждёт набор урока 1 (kollazh-kit, b16-chrome).
  up: L3("Yuqoriga", 'Вверх', 'Up'),
  down: L3("Pastga", 'Вниз', 'Down'),
  mySite: L3("Mening sahifam", 'Моя страница', 'My page'),
  hello: L3("Salom!", 'Привет!', 'Hello!'),
  play: L3("O'ynash", 'Играть', 'Play'),
  ready: L3("Tayyor", 'Готово', 'Done'),
  computer: L3("Kompyuter", 'Компьютер', 'Computer'),
  phone: L3("Telefon", 'Телефон', 'Phone'),
  // Ключи движка tools/jsengine (консоль, «Память», таблицы).
  err: L3('Xato', 'Ошибка', 'Error'),
  mem: L3('Xotira', 'Память', 'Memory'),
  memEmpty: L3("Hozircha quti yo'q", 'Пока нет ни одной коробки', 'No boxes yet'),
  conEmpty: L3("Konsol hozircha bo'sh", 'Консоль пока пуста', 'The console is empty for now'),
  unchecked: L3("so'ralmadi", 'не проверялось', 'not checked'),
  truthy: L3('true kabi', 'как true', 'counts as true'),
  falsy: L3('false kabi', 'как false', 'counts as false'),
  expected: L3('Kerak', 'Нужно', 'Expected'),
  got: L3('Chiqdi', 'Вышло', 'Got'),
  player: L3("{n}-o'yinchi", 'Игрок {n}', 'Player {n}'),
  colWho: L3("O'yinchi", 'Игрок', 'Player'),
  colLeft: L3('Chap tomon', 'Левая сторона', 'Left side'),
  colRight: L3("O'ng tomon", 'Правая сторона', 'Right side'),
  colRes: L3('Natija', 'Итог', 'Result'),
  colOut: L3('Konsol', 'Консоль', 'Console'),
  // Цикл без конца — в консоли (темы 19–20).
  more: L3("… yana {n} qator", '… ещё {n} строк', '… {n} more lines'),
  ivStop: L3("Interval to'xtatilmadi: kuzatishni biz to'xtatdik", 'Интервал не остановлен: наблюдение остановили мы', 'The interval wasn’t stopped: we stopped watching it'),
  loopStop: L3("Sikl to'xtatildi: u o'zi hech qachon tugamasdi", 'Цикл остановлен: сам он не закончился бы никогда', 'The loop was stopped: it would never end on its own')
};

// ─────────────────────────────────────────────────────────────────────────────
// ФРАЗЫ ПРОВЕРКИ — одна причина и что сделать. Без «xato», «noto'g'ri» про ученика. {w} — слово ученика (в метках).
// ─────────────────────────────────────────────────────────────────────────────
const FB = {
  empty: L3("Bu yer hali bo'm-bo'sh turibdi. Kodni shu yerga yozing.", 'Пока пусто. Пиши код здесь.', 'It’s empty so far. Write the code here.'),
  slotEmpty: L3("Ramka hali bo'sh turibdi. Kerakli so'zni shu ramkaning ichiga yozing.", 'Пока пусто: впиши нужное в рамку.', 'It’s empty so far: type what’s needed into the box.'),
  cyr: L3("Harflar kirillchada yozilganga o'xshaydi. JavaScript buyruqlarni faqat lotin harflarida tushunadi: klaviaturada EN tilini tanlang-da, qayta yozing. Qo'shtirnoq ichidagi matn esa har qanday tilda bo'lishi mumkin.",
    'Похоже, буквы набраны по-русски. Команды JavaScript пишут английскими буквами: переключи клавиатуру на EN. Текст в кавычках может быть на любом языке.',
    'Looks like some letters are Cyrillic. JavaScript commands use English letters: switch your keyboard to EN. Text in quotes can be in any language.'),
  notDefined: L3("JavaScript bu nomni tanimadi: ⁣{w}⁤. Agar bu matn bo'lsa, uni qo'shtirnoq ichiga oling. Agar quti bo'lsa, nomini harfma-harf tekshiring.",
    'JavaScript не знает этого имени: ⁣{w}⁤. Если это текст — возьми его в кавычки. Если коробка — проверь имя буква за буквой.',
    'JavaScript doesn’t know this name: ⁣{w}⁤. If it’s text, put it in quotes. If it’s a box, check the name letter by letter.'),
  consoleTypo: L3("console so'zi boshqacha yozilibdi: ⁣{w}⁤. Bu so'z doim kichik harflar bilan va aynan shunday yoziladi: console.",
    'Слово console написано иначе: ⁣{w}⁤. Его пишут маленькими буквами и только так: console.',
    'The word console is spelled differently: ⁣{w}⁤. It’s always lowercase and exactly like this: console.'),
  notFn: L3("Bunday buyruq yo'q: ⁣{w}⁤. Konsolga yozadigan buyruq console nuqta log bo'ladi, harflarini tekshiring.",
    'Такой команды нет: ⁣{w}⁤. Команда вывода в консоль — console точка log, проверь буквы.',
    'There’s no such command: ⁣{w}⁤. The console command is console dot log, check the letters.'),
  paren: L3("Qavs yopilmay qolibdi. Har bir ochuvchi qavsning yopuvchi jufti bo'lishi kerak.", 'Скобка не закрыта. У каждой открывающей скобки должна быть закрывающая.', 'A bracket isn’t closed. Every opening bracket needs a closing one.'),
  noQuote: L3("Matn qo'shtirnoqsiz yozilganga o'xshaydi, shuning uchun JavaScript uni buyruq deb o'qib, adashib qoldi. Matnni qo'shtirnoqlar orasiga oling.", 'Похоже, текст написан без кавычек, и JavaScript принял его за команду и запутался. Возьми текст в кавычки.', 'Looks like the text has no quotes, so JavaScript read it as a command and got confused. Put the text in quotes.'),
  quote: L3("Qo'shtirnoq yopilmay qolibdi. Matn ikkita qo'shtirnoq orasida turadi: boshida ham, oxirida ham.", 'Кавычка не закрыта. Текст стоит между двумя кавычками: в начале и в конце.', 'A quote isn’t closed. Text goes between two quotes: one at the start and one at the end.'),
  dupLet: L3("Bu quti allaqachon yaratilgan: ⁣{w}⁤. Ikkinchi marta let yozish shart emas, qiymatni almashtirish uchun let so'zisiz yozing.",
    'Эта коробка уже создана: ⁣{w}⁤. Второй раз let не пишут: чтобы поменять значение, пиши без let.',
    'This box already exists: ⁣{w}⁤. You don’t write let a second time: to change the value, write it without let.'),
  constSet: L3("const qutisini qulflangan: uning qiymatini o'zgartirib bo'lmaydi. O'zgaradigan narsaga let kerak.", 'Коробка const заперта: её значение менять нельзя. Для того, что меняется, нужен let.', 'A const box is locked: you can’t change its value. Things that change need let.'),
  constInit: L3("const qutisiga qiymat darhol, yaratilgan zahoti beriladi. Tenglik belgisi va qiymatni shu qatorning o'zida yozing.", 'Коробке const значение дают сразу, в той же строке: знак «равно» и значение.', 'A const box gets its value right away, on the same line: an equals sign and the value.'),
  braceClose: L3("Jingalak qavs ochildi-yu, yopilmadi. Blok oxiriga yopuvchi jingalak qavsni qo'ying.", 'Фигурная скобка открыта, но не закрыта. В конце блока поставь закрывающую.', 'A curly brace was opened but not closed. Put a closing one at the end of the block.'),
  elseNoIf: L3("else yolg'iz turibdi. U faqat if blokining yopuvchi qavsidan keyin keladi.", 'else стоит один. Он идёт только сразу после закрывающей скобки блока if.', 'else is on its own. It only comes right after the closing brace of the if block.'),
  ifParens: L3("if so'zidan keyin shart oddiy qavs ichida turishi kerak. Avval oddiy qavslar, ichida shart, keyin jingalak qavs.", 'После if условие ставят в круглые скобки. Сначала круглые скобки с условием, потом фигурная.', 'After if, the condition goes in round brackets. First round brackets with the condition, then a curly brace.'),
  ifCase: L3("if so'zi kichik harflar bilan yoziladi. Katta I bilan JavaScript uni tanimaydi.", 'if пишут маленькими буквами. С большой I JavaScript его не узнаёт.', 'if is written in lowercase. With a capital I, JavaScript doesn’t recognise it.'),
  elseCond: L3("else o'z shartiga ega emas: u if shartining javobi false bo'lganda ishlaydi. else so'zidan keyin darhol jingalak qavs keladi.", 'У else нет своего условия: он срабатывает, когда условие if ложно. После else сразу фигурная скобка.', 'else has no condition of its own: it runs when the if condition is false. A curly brace comes right after else.'),
  extraBrace: L3("Ortiqcha yopuvchi jingalak qavs bor. Har bir yopuvchi qavsning ochuvchi jufti bo'lishi kerak.", 'Лишняя закрывающая фигурная скобка. У каждой закрывающей должна быть открывающая.', 'There’s an extra closing curly brace. Every closing brace needs an opening one.'),
  comma: L3("Kasr son vergul bilan yozilibdi. JavaScript kasrni nuqta bilan yozadi, xuddi kalkulyatordagidek.", 'Дробь записана через запятую. В JavaScript дробь пишут через точку.', 'The decimal uses a comma. JavaScript writes decimals with a dot.'),
  times: L3("Ko'paytirish belgisi JavaScript'da yulduzcha bo'ladi. x harfi yoki boshqa belgi ishlamaydi.", 'Знак умножения в JavaScript — звёздочка. Буква x или другой значок не работает.', 'In JavaScript the multiplication sign is a star. The letter x or another sign won’t work.'),
  syntax: L3("Konsolda qizil yozuv: JavaScript bu qatorni tushunmadi. Qavslar, qo'shtirnoqlar va so'zlar tartibini qator raqami bo'yicha tekshiring.",
    'В консоли красная строка: JavaScript не понял эту строку. Проверь скобки, кавычки и порядок слов в строке с этим номером.',
    'There’s a red line in the console: JavaScript didn’t understand this line. Check brackets, quotes and word order on that line.'),
  runtime: L3("Konsolda qizil yozuv chiqdi va dastur shu qatorda to'xtadi. Qizil yozuvni o'qing: u qaysi qatorda nima yoqmaganini aytadi.",
    'В консоли красная строка, и программа остановилась на этой строке. Прочитай её: она говорит, что не так и где.',
    'There’s a red line in the console and the program stopped on that line. Read it: it says what’s wrong and where.'),
  noMethod: L3("Bunday buyruq topilmadi: ⁣{w}⁤. Nomini harfma-harf tekshiring: katta va kichik harf ham muhim, oxirida oddiy qavslar bo'lsin.",
    'Такая команда не нашлась: ⁣{w}⁤. Проверь имя буква за буквой: большие и маленькие буквы тоже важны.',
    'No such command was found: ⁣{w}⁤. Check the name letter by letter: capital and small letters matter too.'),
  undefProp: L3("Konsolda qizil yozuv: bu yerda qiymat undefined, ya'ni hech narsa yo'q. Undan hech narsani o'qib bo'lmaydi. Nom va raqamni tekshiring.",
    'В консоли красная строка: здесь значение undefined, то есть ничего нет. Из него ничего не прочитать. Проверь имя и номер.',
    'There’s a red line in the console: the value here is undefined, which means nothing is there. You can’t read anything from it. Check the name and the number.'),
  styleDash: L3("Konsolda qizil yozuv: JavaScript style ichidagi chiziqchani ayirish deb tushundi. CSS xossasini bir so'z qilib yozing: chiziqchasiz, keyingi so'z katta harf bilan, masalan backgroundColor.",
    'Красная строка в консоли: JavaScript понял дефис в style как минус. Напиши свойство CSS одним словом: без дефиса, следующее слово с большой буквы, например backgroundColor.',
    'A red line in the console: JavaScript read the hyphen in style as minus. Write the CSS property as one word: no hyphen, the next word capitalized, like backgroundColor.'),
  nullProp: L3("Konsolda qizil yozuv: bu yerda null, ya'ni querySelector sahifada hech narsa topmadi. Selektorni index.html bilan solishtiring: panjara, nuqta, harflar.",
    'В консоли красная строка: здесь null, то есть querySelector ничего не нашёл на странице. Сравни селектор с index.html: решётка, точка, буквы.',
    'There’s a red line in the console: it’s null here, which means querySelector found nothing on the page. Compare the selector with index.html: the hash, the dot, the letters.'),
  selQuote: L3("Konsolda qizil yozuv: selektor qo'shtirnoqsiz qoldi. Panjara va nomni qo'shtirnoq ichiga oling.",
    'В консоли красная строка: селектор остался без кавычек. Возьми решётку и имя в кавычки.',
    'There’s a red line in the console: the selector has no quotes. Put the hash and the name in quotes.'),
  badSel: L3("Konsolda qizil yozuv: brauzer bu selektorni tushunmadi. Qo'shtirnoq ichida faqat selektor bo'lsin: teg nomi, panjara va id yoki nuqta va class.",
    'В консоли красная строка: браузер не понял этот селектор. В кавычках — только селектор: имя тега, решётка и id или точка и class.',
    'There’s a red line in the console: the browser didn’t understand this selector. Only the selector goes in the quotes: a tag name, a hash and an id, or a dot and a class.'),
  inf: L3("Sikl hech qachon tugamasdi, shuning uchun uni to'xtatdik. Shartga qarang: aylanishlar sanalganda u qachondir false bo'lishi kerak. Qadam to'g'ri tomonga ketyaptimi?",
    'Цикл никогда бы не закончился, поэтому мы его остановили. Посмотри на условие: когда круги считаются, оно когда-то должно стать false. Шаг идёт в нужную сторону?',
    'The loop would never end, so we stopped it. Look at the condition: as the rounds are counted, it must become false at some point. Is the step going the right way?'),
  notYet: L3("Kod ishladi, qizil yozuv yo'q. Lekin konsolda hali kerakli narsa chiqmadi: vazifani yana bir o'qib chiqing-chi.", 'Код работает, красных строк нет. Но в консоли пока не то, что нужно. Перечитай задание.', 'The code runs with no red lines. But the console doesn’t show what’s needed yet. Read the task again.')
};

// Дополнительная задача после образца третьей ступени.
const CP_DRILL = {
  say: L3("Endi qo'lingiz o'rganib olsin: yana bitta kichkina vazifa bor. Xuddi shu narsani boshqa holat uchun yozib ko'ring.", 'Здорово! А теперь ещё маленькая задача: то же самое для другого случая.', 'Great! Now one more small task: the same thing for another case.'),
  done: L3("Ajoyib, qo'lingiz o'rganib qoldi! Endi bemalol davom etamiz.", 'Отлично, теперь это точно твоё! Идём дальше.', 'Great, now you’ve really got it! Let’s move on.'),
  hint1: L3("Bu hozirgina yozgan kodingizga juda o'xshaydi. O'sha kodingiz esingizdami? Bu safar faqat qiymatlar boshqa.", 'Это почти тот же код, что ты только что написал. Другие только значения.', 'This is almost the same code you just wrote. Only the values are different.'),
  hint3: L3("Namunaga yana bir qarang, u kod ostida turibdi. Xuddi shunday yozing-da, «Ishga tushirish»ni bosing.", 'Образец под кодом. Напиши так же и нажми «Запустить».', 'The example is under the code. Write it the same way and tap Run.')
};
