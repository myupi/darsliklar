// =============================================================================
// ОБЩЕЕ ДЛЯ ВСЕХ ПРАКТИК КУРСА REACT (21.12.2026): L3, fillL, кнопки и подписи (UI), фразы проверки (FB) по тому, что
// показал движок курса (плашка Vite, белая страница, красное и жёлтое в консоли), дополнительная задача.
// Тексты — по /uzbekcha: «Siz», апостроф ASCII; в звучащих фразах нет символов и кусков кода — только слова.
// Слово ученика (имя, которое он набрал) — в невидимых метках U+2063…U+2064: на экране видно, в голос не идёт.
// =============================================================================
const L3 = (uz, ru, en) => ({ uz: uz, ru: ru, en: en });
// Строки кода практики: from и export default: по частям (сборщик урока принимает их за импорт урока).
const RP_FROM = 'fr' + 'om';
const RP_ED = 'export def' + 'ault ';
// Файл App.jsx: imports — строки до функции, decl — до return, body — внутри return (обёртка div — wrap: false убирает).
function rpApp(o) {
  const imp = o.imports || [];
  const head = imp.length ? imp.concat(['']) : [];
  const body = o.wrap === false ? o.body : ['<div>'].concat(o.body.map((x) => '  ' + x), ['</div>']);
  const ret = body.length === 1 ? ['  return ' + body[0] + ';'] : ['  return ('].concat(body.map((x) => '    ' + x), ['  );']);
  return head.concat(o.before || [], ['function ' + (o.name || 'App') + '(' + (o.params || '') + ') {'], (o.decl || []).map((x) => '  ' + x), ret, ['}'], o.after || [], o.noExport ? [] : ['', RP_ED + (o.name || 'App') + ';']);
}
const rpImp = (what, src) => 'import ' + what + ' ' + RP_FROM + ' "' + src + '";';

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
  save: L3("Saqlash", 'Сохранить', 'Save'),
  editor: L3("Kod muharriri", 'Редактор кода', 'Code editor'),
  keys: L3("Belgilar", 'Символы', 'Symbols'),
  drill: L3("Qo'shimcha", 'Ещё разок', 'Bonus'),
  sample: L3("Namuna", 'Образец', 'Example'),
  words: L3("Ruscha so'zlar:", 'Русские слова:', 'Russian words:'),
  workReady: L3("Ish tayyor", 'Работа готова', 'Work is ready'),
  nextLesson: L3("Keyingi dars", 'Следующий урок', 'Next lesson'),
  finish: L3("Amaliyotni tugatish", 'Завершить практику', 'Finish the practice'),
  writeHere: L3("Kodni shu yerga yozing", 'Пиши код здесь', 'Write the code here'),
  phCode: L3("kod", 'код', 'code'),
  runFirst: L3("Kodni ishga tushiring: sahifa shu yerda chiqadi", 'Запусти код: страница появится здесь', 'Run the code: the page will appear here'),
  autoActs: L3("Sinov:", 'Проверка:', 'Test:'),
  readOnly: L3("faqat o'qish uchun", 'только для чтения', 'read only'),
  hang: L3("Sahifa qotib qoldi", 'Страница зависла', 'The page froze'),
  wait: L3("{n} s kutamiz", 'ждём {n} с', 'wait {n} s'),
  netOff: L3("internet yo'q", 'нет интернета', 'no internet'),
  netSlow: L3("sekin internet", 'медленный интернет', 'slow internet'),
  netFast: L3("tez internet", 'быстрый интернет', 'fast internet'),
  sendForm: L3("formani yuborish", 'отправить форму', 'send the form'),
  erase: L3("o'chirish", 'стереть', 'erase'),
  term: L3("Terminal", 'Терминал', 'Terminal'),
  // Ключи, которых ждёт набор урока 1 (kollazh-kit, b16-chrome).
  up: L3("Yuqoriga", 'Вверх', 'Up'),
  down: L3("Pastga", 'Вниз', 'Down'),
  mySite: L3("Mening sahifam", 'Моя страница', 'My page'),
  hello: L3("Salom!", 'Привет!', 'Hello!'),
  play: L3("O'ynash", 'Играть', 'Play'),
  ready: L3("Tayyor", 'Готово', 'Done'),
  computer: L3("Kompyuter", 'Компьютер', 'Computer'),
  phone: L3("Telefon", 'Телефон', 'Phone'),
  expected: L3('Kerak', 'Нужно', 'Expected'),
  expectedPage: L3("Kerak, sahifada", 'Нужно на странице', 'Needed on the page')
};

// ─────────────────────────────────────────────────────────────────────────────
// ФРАЗЫ ПРОВЕРКИ — одна причина и что сделать. Без «xato», «noto'g'ri» про ученика. {w} — слово ученика (в метках).
// ─────────────────────────────────────────────────────────────────────────────
const FB = {
  empty: L3("Bu yer hali bo'm-bo'sh turibdi. Kodni shu yerga yozing.", 'Пока пусто. Пиши код здесь.', 'It’s empty so far. Write the code here.'),
  slotEmpty: L3("Ramka hali bo'sh turibdi. Kerakli so'zni shu ramkaning ichiga yozing.", 'Пока пусто: впиши нужное в рамку.', 'It’s empty so far: type what’s needed into the box.'),
  cyr: L3("Harflar kirillchada yozilganga o'xshaydi. Kodni faqat lotin harflarida yozamiz: klaviaturada EN tilini tanlang. Teglar orasidagi va qo'shtirnoq ichidagi matn esa har qanday tilda bo'lishi mumkin.",
    'Похоже, буквы кода набраны по-русски. Код пишут английскими буквами: переключи клавиатуру на EN. Текст между тегами и в кавычках может быть на любом языке.',
    'Looks like some code letters are Cyrillic. Code uses English letters: switch your keyboard to EN. Text between tags and in quotes can be in any language.'),
  overlay: L3("Sahifa ustida Vite oynasi chiqdi: u kodni o'qiy olmadi. Oynadagi qator raqamiga qarang: qavslar, qo'shtirnoqlar va teglar yopilganmi?",
    'Поверх страницы вышло окно Vite: он не смог прочитать код. Посмотри номер строки в окне: скобки, кавычки и теги закрыты?',
    'A Vite window appeared over the page: it couldn’t read the code. Check the line number in the window: are the brackets, quotes and tags closed?'),
  adjacent: L3("Vite oynasi: return bir nechta tegni yonma-yon qaytaryapti. Ularni bitta ota tegga o'rang, masalan div yoki bo'sh teg ichiga.",
    'Окно Vite: return отдаёт несколько тегов рядом. Оберни их в одного родителя, например в div или пустой тег.',
    'A Vite window: return gives back several tags side by side. Wrap them in one parent, like a div or an empty tag.'),
  closeTag: L3("Vite oynasi: teg yopilmay qolibdi. JSX'da har bir teg yopiladi, img va input kabilar esa oxirida qiya chiziq bilan.",
    'Окно Vite: тег не закрыт. В JSX закрывается каждый тег, а img и input — косой чертой в конце.',
    'A Vite window: a tag isn’t closed. In JSX every tag is closed, and ones like img and input end with a slash.'),
  noFile: L3("Vite bu yo'l bo'yicha faylni topmadi: ⁣{w}⁤. Papka va fayl nomini harfma-harf tekshiring, boshida nuqta va qiya chiziq bo'lsin.",
    'Vite не нашёл файл по этому пути: ⁣{w}⁤. Проверь папку и имя файла буква за буквой, в начале — точка и косая черта.',
    'Vite didn’t find a file at this path: ⁣{w}⁤. Check the folder and file name letter by letter; it starts with a dot and a slash.'),
  noPkg: L3("Vite bu paketni topmadi: ⁣{w}⁤. Paket nomini tekshiring yoki uni npm install bilan o'rnating.",
    'Vite не нашёл этот пакет: ⁣{w}⁤. Проверь имя пакета или поставь его через npm install.',
    'Vite didn’t find this package: ⁣{w}⁤. Check the package name or install it with npm install.'),
  quote: L3("Vite oynasi: qo'shtirnoq yopilmay qolibdi. Matn ikkita qo'shtirnoq orasida turadi.", 'Окно Vite: кавычка не закрыта. Текст стоит между двумя кавычками.', 'A Vite window: a quote isn’t closed. Text goes between two quotes.'),
  notDefined: L3("Sahifa oppoq bo'lib qoldi, konsolda qizil yozuv: React bu nomni topmadi: ⁣{w}⁤. Nomni harfma-harf tekshiring: katta va kichik harf ham muhim. Matn bo'lsa, qo'shtirnoqqa oling.",
    'Страница стала белой, в консоли красная строка: React не нашёл это имя: ⁣{w}⁤. Проверь имя буква за буквой, большие и маленькие буквы тоже важны. Если это текст — возьми в кавычки.',
    'The page went white with a red line in the console: React couldn’t find this name: ⁣{w}⁤. Check it letter by letter, capitals matter too. If it’s text, put it in quotes.'),
  objChild: L3("Sahifa oppoq: obyektni butunligicha sahifaga qo'yib bo'lmaydi. Undan bitta xususiyatni nuqta bilan oling.",
    'Страница белая: объект целиком на страницу не поставить. Возьми из него одно свойство через точку.',
    'The page is white: a whole object can’t go on the page. Take one property from it with a dot.'),
  notFn: L3("Sahifa oppoq, konsolda qizil yozuv: bu funksiya emas: ⁣{w}⁤. Nomini va qavslarini tekshiring.",
    'Страница белая, в консоли красная строка: это не функция: ⁣{w}⁤. Проверь имя и скобки.',
    'The page is white with a red line in the console: this isn’t a function: ⁣{w}⁤. Check the name and the brackets.'),
  undefProp: L3("Sahifa oppoq: bu yerda qiymat hali yo'q, undan hech narsani o'qib bo'lmaydi. Nom va xususiyatni tekshiring.",
    'Страница белая: здесь значения пока нет, из него ничего не прочитать. Проверь имя и свойство.',
    'The page is white: there’s no value here yet, so nothing can be read from it. Check the name and the property.'),
  noExport: L3("Sahifa oppoq: fayl bunday nomni eksport qilmagan. export bilan import bir xil bo'lsinmi, qavsli yoki qavssiz ekanini solishtiring.",
    'Страница белая: файл не экспортирует такое имя. Сверь export и import: одинаковы ли имена, со скобками или без.',
    'The page is white: the file doesn’t export that name. Compare export and import: same name, with or without braces.'),
  tooMany: L3("Sahifa oppoq: React cheksiz qayta chizyapti. onClick ichida funksiya qavs bilan chaqirilgan: nomini qavssiz yozing yoki strelka bilan o'rang.",
    'Страница белая: React перерисовывает без конца. В onClick функция вызвана со скобками: напиши имя без скобок или оберни стрелкой.',
    'The page is white: React keeps re-rendering forever. The function in onClick is called with brackets: write the name without them or wrap it in an arrow.'),
  hang: L3("Sahifa qotib qoldi: bola komponent chizilayotganda ota holatini o'zgartiryapti. Funksiyani bosilganda chaqiring, ya'ni strelka bilan o'rang.",
    'Страница зависла: ребёнок меняет состояние родителя прямо во время отрисовки. Вызывай функцию по нажатию, то есть оберни стрелкой.',
    'The page froze: the child changes the parent’s state while drawing. Call the function on click, that is, wrap it in an arrow.'),
  styleStr: L3("Sahifa oppoq: React'da style matn emas, obyekt bo'ladi: ikkita jingalak qavs ichida.",
    'Страница белая: в React style — не текст, а объект в двойных фигурных скобках.',
    'The page is white: in React, style isn’t text but an object in double curly braces.'),
  mapFn: L3("Sahifa oppoq: map faqat massivda ishlaydi. Holatga massivning o'zini yozing.",
    'Страница белая: map работает только у массива. Положи в состояние сам массив.',
    'The page is white: map only works on an array. Put the array itself into the state.'),
  constAssign: L3("Qizil yozuv: o'zgarmas qutiga yangi qiymat qo'yib bo'lmaydi. Bitta teng belgisi qiymat beradi, solishtirmaydi.", 'Красная строка: в постоянную коробку нельзя положить новое значение. Один знак равно присваивает, а не сравнивает.', 'A red line: you can’t put a new value into a constant box. A single equals sign assigns; it doesn’t compare.'),
  runtime: L3("Sahifa oppoq, konsolda qizil yozuv chiqdi. Uni o'qing: u qaysi faylning qaysi qatorida nima bo'lganini aytadi.",
    'Страница белая, в консоли красная строка. Прочитай её: там сказано, в каком файле и строке что случилось.',
    'The page is white and there’s a red line in the console. Read it: it says what happened, in which file and line.'),
  key: L3("Sahifa chiqdi, lekin konsolda ogohlantirish bor: ro'yxatdagi har bir elementga o'z key xususiyati kerak.",
    'Страница есть, но в консоли предупреждение: каждому элементу списка нужен свой key.',
    'The page is there, but the console has a warning: each item in a list needs its own key.'),
  dupKey: L3("Konsolda ogohlantirish: ikkita element bir xil key oldi. key har bir element uchun boshqacha bo'lsin.",
    'В консоли предупреждение: у двух элементов одинаковый key. Пусть key у каждого будет свой.',
    'The console warns: two items got the same key. Give each item a different key.'),
  className: L3("Konsolda ogohlantirish: JSX'da class emas, className yoziladi.", 'В консоли предупреждение: в JSX пишут не class, а className.', 'The console warns: in JSX you write className, not class.'),
  lowerTag: L3("Konsolda ogohlantirish: komponent nomi katta harf bilan boshlanadi, kichik harfli nomni React oddiy HTML teg deb o'ylaydi.",
    'В консоли предупреждение: имя компонента начинается с большой буквы, маленькую React считает обычным тегом HTML.',
    'The console warns: a component name starts with a capital letter; a lowercase name looks like a plain HTML tag to React.'),
  eventName: L3("Konsolda ogohlantirish: hodisa nomi React'da on bilan, keyingi so'z katta harf bilan yoziladi, masalan onClick.",
    'В консоли предупреждение: событие в React пишут с on, следующее слово с большой буквы, например onClick.',
    'The console warns: in React an event is written with on and the next word capitalized, like onClick.'),
  valueNoChange: L3("Konsolda ogohlantirish: value bor, lekin onChange yo'q, shuning uchun maydonga yozib bo'lmaydi.",
    'В консоли предупреждение: value есть, а onChange нет, поэтому в поле не напечатать.',
    'The console warns: there’s a value but no onChange, so you can’t type in the field.'),
  styleDash: L3("Konsolda ogohlantirish: style obyektida xususiyat bir so'z bo'ladi, chiziqchasiz, keyingi so'z katta harf bilan, masalan backgroundColor.",
    'В консоли предупреждение: в объекте style свойство пишут одним словом, без дефиса, следующее слово с большой буквы, например backgroundColor.',
    'The console warns: in a style object the property is one word, no hyphen, the next word capitalized, like backgroundColor.'),
  warn: L3("Sahifa chiqdi, lekin konsolda qizil yoki sariq yozuv bor. Uni o'qing: React nima yoqmaganini aytadi.",
    'Страница есть, но в консоли красная или жёлтая строка. Прочитай её: React пишет, что ему не понравилось.',
    'The page is there, but the console has a red or yellow line. Read it: React says what it didn’t like.'),
  notYet: L3("Kod ishladi, sahifa chiqdi. Lekin hali kerakli natija yo'q: vazifani yana bir o'qib chiqing-chi.", 'Код работает, страница есть. Но нужного пока нет. Перечитай задание.', 'The code runs and the page is there. But it’s not what’s needed yet. Read the task again.'),
  termUnknown: L3("Terminal bu buyruqni tanimadi: ⁣{w}⁤. Harflarini tekshiring.", 'Терминал не знает этой команды: ⁣{w}⁤. Проверь буквы.', 'The terminal doesn’t know this command: ⁣{w}⁤. Check the letters.'),
  termNoPkg: L3("Terminalda qizil yozuv: bu papkada package.json yo'q. Oldin loyiha papkasiga cd bilan kiring.", 'В терминале красная строка: в этой папке нет package.json. Сначала зайди в папку проекта через cd.', 'A red line in the terminal: there’s no package.json in this folder. First go into the project folder with cd.'),
  termNoVite: L3("Terminalda qizil yozuv: vite topilmadi. Loyihaning paketlari hali o'rnatilmagan: oldin npm install.", 'В терминале красная строка: vite не найден. Пакеты проекта ещё не поставлены: сначала npm install.', 'A red line in the terminal: vite wasn’t found. The project packages aren’t installed yet: first npm install.'),
  api404: L3("Server 404 qaytardi: bunday manzil yo'q. Manzil harflarini tekshiring.", 'Сервер вернул 404: такого адреса нет. Проверь буквы адреса.', 'The server returned 404: there’s no such address. Check the letters of the address.'),
  netErr: L3("Internet yo'q: so'rov serverga yetmadi, konsolda qizil yozuv. Bunday holatni catch ushlaydi.", 'Интернета нет: запрос не дошёл до сервера, в консоли красная строка. Такой случай ловит catch.', 'There’s no internet: the request didn’t reach the server, and the console shows a red line. catch handles this case.'),
  apiHost: L3("Bu API manzili emas: manzil jsonplaceholder saytining nomi bilan boshlanadi, bo'sh joysiz.", 'Это не адрес API: адрес начинается с имени сайта jsonplaceholder, без пробелов.', 'That’s not an API address: it starts with the jsonplaceholder site name, with no spaces.'),
  termNoDist: L3("Sayt hali yig'ilmagan: dist papkasi yo'q. Oldin npm run build.", 'Сайт ещё не собран: папки dist нет. Сначала npm run build.', 'The site isn’t built yet: there’s no dist folder. Run npm run build first.'),
  termScript: L3("package.json'da bunday buyruq yo'q: ⁣{w}⁤. dev, build yoki preview bo'ladi.", 'В package.json нет такой команды: ⁣{w}⁤. Бывают dev, build и preview.', 'package.json has no such script: ⁣{w}⁤. There are dev, build and preview.'),
  termNoGit: L3("Bu papka hali Git emas: oldin git init.", 'Эта папка ещё не Git: сначала git init.', 'This folder isn’t Git yet: run git init first.'),
  termNoAdd: L3("Commit uchun hech narsa tayyorlanmagan: oldin git add nuqta.", 'Для commit ничего не подготовлено: сначала git add точка.', 'Nothing is staged for the commit: run git add dot first.'),
  termNoMsg: L3("Git commit uchun izoh kutib qoldi: minus m va qo'shtirnoqda izoh yozing.", 'Git ждёт подпись к commit: напиши минус m и подпись в кавычках.', 'Git is waiting for a commit message: write minus m and a message in quotes.'),
  termNoRemote: L3("Push qayerga ketishini bilmaydi: oldin git remote add origin va GitHub manzili.", 'Push не знает, куда отправлять: сначала git remote add origin и адрес GitHub.', 'Push doesn’t know where to go: first git remote add origin and the GitHub address.'),
  termE404: L3("npm bunday paketni topmadi: ⁣{w}⁤. Paket nomini harfma-harf tekshiring.", 'npm не нашёл такой пакет: ⁣{w}⁤. Проверь имя пакета буква в букву.', 'npm didn’t find that package: ⁣{w}⁤. Check the package name letter by letter.'),
  termNoDir: L3("Terminalda qizil yozuv: bunday papka yo'q: ⁣{w}⁤. Papka nomini tekshiring.", 'В терминале красная строка: такой папки нет: ⁣{w}⁤. Проверь имя папки.', 'A red line in the terminal: there’s no such folder: ⁣{w}⁤. Check the folder name.')
};

// Дополнительная задача после образца третьей ступени.
const CP_DRILL = {
  say: L3("Endi qo'lingiz o'rganib olsin: yana bitta kichkina vazifa bor. Xuddi shu narsani boshqa holat uchun yozib ko'ring.", 'Здорово! А теперь ещё маленькая задача: то же самое для другого случая.', 'Great! Now one more small task: the same thing for another case.'),
  done: L3("Ajoyib, qo'lingiz o'rganib qoldi! Endi bemalol davom etamiz.", 'Отлично, теперь это точно твоё! Идём дальше.', 'Great, now you’ve really got it! Let’s move on.'),
  hint1: L3("Bu hozirgina yozgan kodingizga juda o'xshaydi. Bu safar faqat nomlar va qiymatlar boshqa.", 'Это почти тот же код, что ты только что написал. Другие только имена и значения.', 'This is almost the same code you just wrote. Only the names and values are different.'),
  hint3: L3("Namunaga yana bir qarang, u kod ostida turibdi. Xuddi shunday yozing-da, «Ishga tushirish»ni bosing.", 'Образец под кодом. Напиши так же и нажми «Запустить».', 'The example is under the code. Write it the same way and tap Run.')
};
