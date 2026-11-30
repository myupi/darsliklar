// Урок 5 курса CSS «Текст и шрифты» двумя частями (tools/qism/build.mjs <NN> css): сквозные уроки 9 и 10.
// Часть 1 «Размер и шрифт» — s1…s7 (font-size и px, font-family и запасной шрифт) + вывод E1 с разгадкой;
// часть 2 «Жирность, выравнивание и подчёркивание» — крючок H2 + s8…s15 (font-weight, text-decoration, text-align, поломки, свой блог).
// Загадка про «font-size: 40» без px разгадывается в E1: в s3 ученик сам вписывает 40px, а подсказка про голое число
// («браузер выбрасывает значение без px») звучит именно там. Проверено: в экранах s1–s7 нет font-weight, text-decoration и text-align.
//
// E1: начинается с хвалы за Courier New (ученик сам собрал «"Courier New", monospace» в s6), страница — блог с заголовком
// 40px и этим шрифтом; чипы ролей — только font-size и font-family; концовка — «осталось одно слово» (заголовок ещё слева).
// H2: воспоминание о Courier New, поворот — текст всё равно в беспорядке.

const STORE = ["  const store = useStore();\n  const ms = store.get('mySize') || '36px', mf = store.get('myFont') || 'sans-serif';\n", "  const ms = '40px', mf = '\"Courier New\", monospace';\n"];
const ELS = ["const els = riddle ? site(pick, { hl: 'h1' }) : [{ t: 'h1', text: pick(UI.mySite), k: 'h' }, { t: 'p', text: pick(C.site.p1), k: 'p1' }];", "const els = site(pick, { hl: riddle ? 'h1' : '' });"];
const BR = ["title={riddle ? pick(C.site.title) : pick(UI.mySite)} url={riddle ? 'index.html' : 'mening.html'}", 'title={pick(C.site.title)} url="index.html"'];
const ROLES = ["{['size', 'weight', 'align'].map((k) => (", "{['size'].map((k) => ("];

// E1: первая реплика (хвала) — улыбка, разгадка — смущение (признаёт, что проиграл спор).
const e1Edits = [
  STORE,
  ["i === 0 ? 'embarrassed' : 'point'", "i === 1 ? 'embarrassed' : i === 0 ? 'smile' : 'point'"],
  ELS,
  BR,
  ROLES
];
const h2Edits = [STORE, ELS, BR, ROLES];

// Крючок части 2 (H2) кончается «Yordam berasizmi?»: первая реплика S8 отвечает на просьбу (в целом уроке S8 идёт после игры про шрифты).
const textFixes = [
  ["Endi so'zlarni ajratib ko'rsatamiz: qalinlikni font-weight", "Rahmat, unda boshlaymiz! Qalinlikni font-weight"],
  ['Есть ещё два полезных свойства. font-weight задаёт', 'Спасибо, тогда начинаем! font-weight задаёт'],
  ['There are two more useful properties. font-weight sets', 'Thanks, let’s begin! font-weight sets'],
  // Итог части 2: возвращается к просьбе «Yordam berasizmi?» из H2 и называет темы части (в целом уроке просьбы нет).
  ["Blogim endi qoralamaga o'xshamaydi: harflari ham, joyi ham siz aytgandek! Matn tayyor,",
    "Rahmat, siz bo'lmasangiz shuncha ishni uddalay olmasdim! Abzaslar qalin, havolaning tagida chiziq yo'q, sarlavha esa qoq o'rtada. Matn tayyor,"],
  ['Ура! Теперь твой текст выглядит так, как ты хочешь.', 'Спасибо, без тебя я бы не справился! Абзацы жирные, под ссылкой нет черты, заголовок по центру.'],
  ['Hooray! Now your text looks the way you want.', 'Thanks, I couldn’t have done it without you! The paragraphs are bold, the link has no line, and the heading is in the center.']
];

export default {
  textFixes,
  course: 'css',
  dir: 'tools/css5',
  src: 'c5.src.jsx',
  screens: 'c5-screens.jsx',
  lessonId: 'css-05-tekst-i-shrifty',
  slug: 'tekst-i-shrifty',
  riddleInE1: true,
  lessonTitleParts: [
    { uz: "9-dars. O'lcham va shrift", ru: 'Урок 9. Размер и шрифт', en: 'Lesson 9. Size and font' },
    { uz: "10-dars. Qalinlik, tekislash va tagiga chiziq", ru: 'Урок 10. Жирность, выравнивание и подчёркивание', en: 'Lesson 10. Boldness, alignment and underline' }
  ],
  parts: [
    { screens: `{ id: 's1', code: 'HOOK', Comp: S1 },
  { id: 's2', code: 'SHOW', Comp: S2 }, { id: 's3', code: 'LEVEL-1', Comp: S3 }, { id: 's4', code: 'CHECK-1', Comp: S4 },
  { id: 's5', code: 'SHOW', Comp: S5 }, { id: 's6', code: 'LEVEL-2', Comp: S6 }, { id: 's7', code: 'CHECK-2', Comp: S7 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }` },
    { screens: `{ id: 'h2', code: 'HOOK', Comp: H2 },
  { id: 's8', code: 'SHOW', Comp: S8 }, { id: 's9', code: 'LEVEL-3', Comp: S9 }, { id: 's10', code: 'CHECK-3', Comp: S10 },
  { id: 's11', code: 'SHOW', Comp: S11 }, { id: 's12', code: 'LEVEL-4', Comp: S12 }, { id: 's13', code: 'CHECK-4', Comp: S13 },
  { id: 'w1', code: 'LEVEL-W', Comp: W1 },
  { id: 's14', code: 'LEVEL-5', Comp: S14 },
  { id: 'q1', code: 'QUIZ', Comp: Q1 },
  { id: 's15', code: 'ACHIEVEMENT', Comp: S15 }` }
  ],
  // Часть 1 учит двум свойствам из пяти: S1.done («пять свойств») обещал бы лишнее.
  s1Done: {
    uz: [["Bugun siz matnni bezaydigan beshta xususiyatni o'rganasiz.", "Bu darsda harflarning o'lchami bilan shriftini o'zgartirishni o'rganasiz, chiziq bilan matnning joyi esa keyingi darsga qoladi."]],
    ru: [['Сегодня ты узнаешь пять свойств для текста.', 'В этом уроке ты научишься менять размер букв и шрифт. Черту и положение текста оставим на следующий урок.']],
    en: [['Today you’ll learn five properties for text.', 'In this lesson you’ll learn to change the size of the letters and the font. The line and the position of the text will wait for the next lesson.']]
  },
  e1: {
    eyebrow: { uz: 'Xulosa', ru: 'Итог', en: 'Summary' },
    ask: { uz: "O'lcham va shrift tayyor", ru: 'Размер и шрифт готовы', en: 'Size and font are done' },
    next: { uz: 'Keyingi dars: qalinlik, tekislash va tagiga chiziq', ru: 'Следующий урок: жирность, выравнивание и подчёркивание', en: 'Next lesson: boldness, alignment and underline' },
    roles: true,
    say: [
      { k: null, text: {
        uz: "Mana, blogimga bir qarang-chi: sarlavhasi kattakon, harflari esa kod muharriridagidek. Buni siz qildingiz: o'lchamga px yozdingiz, shrift qatorini esa nom, vergul, zaxira tartibida yig'dingiz. Qoyil!",
        ru: 'Смотри, какой у меня теперь блог: заголовок крупный, а буквы как в редакторе кода. Это сделал ты: написал размер с px и собрал строку со шрифтом по порядку: имя, запятая, запасной шрифт. Круто!',
        en: 'Look at my blog now: the heading is big and the letters look like in a code editor. You did that: you wrote the size with px and put the font line together in order: the name, the comma, the backup font. Awesome!' } },
      { k: 'riddle', text: {
        uz: "Hiylam o'tmadi-ku! Sarlavhaga qirq deb yozib, yoniga px qo'ymagan edim, sarlavha esa kichkinaligicha qolibdi. Siz sonning yoniga px yozdingiz, shuning uchun sizniki kattalashdi. Demak, o'lchamga birlik kerak: birlik bo'lmasa, brauzer qoidani o'tkazib yuboradi. Brauzer men uchun o'ylab bermas ekan.",
        ru: 'Помнишь число сорок для заголовка? Я написал в font-size только число, думая, что браузер сам допишет px. Вот результат: заголовок остался маленьким! А у тебя рядом с числом стоял px, и заголовок вырос. Выходит, размеру нужна единица, и браузер сам её не добавляет: без неё он выбрасывает правило. Думать за меня он не стал.',
        en: 'Remember the number forty for the heading? I wrote only the number in font-size, thinking the browser would add px itself. Here’s the result: the heading stayed small! You had px next to the number, and your heading grew. So a size needs a unit, and the browser doesn’t add it: without it, it throws the rule away. It didn’t think for me.' } },
      { k: 'size', text: {
        uz: "Demak, harflar uchun ikkita asbobimiz bor: font-size o'lchamni o'zgartiradi, font-family esa shriftni. Birinchisiga son bilan px kerak, ikkinchisiga shrift nomi bilan zaxirasi.",
        ru: 'Мы научились двум вещам для букв: размеру и шрифту. Размер пишут числом и px, а шрифт задают именем и запасным шрифтом.',
        en: 'We learned two things for letters: the size and the font. A size is written as a number and px, and a font is given as a name and a backup font.' } },
      { k: null, text: {
        uz: "Lekin sarlavhamning joyi ko'zimga yoqmayapti: u hali ham chap chetga yopishib turibdi. Uni qoq o'rtaga olib chiqish uchun atigi bitta so'z qoldi. Qaysi so'z ekanini keyingi darsda bilib olasiz.",
        ru: 'Но посмотри на заголовок: он всё ещё прижат к левому краю. Чтобы поставить его по центру, осталось всего одно слово. Какое, узнаем на следующем уроке.',
        en: 'But look at the heading: it’s still pressed against the left edge. To put it in the center, just one word is left. Which one, we’ll find out in the next lesson.' } }
    ]
  },
  h2: {
    eyebrow: { uz: 'Matnni tartibga solamiz', ru: 'Наводим порядок в тексте', en: 'Tidying up the text' },
    ask: { uz: 'Matn hali tartibsiz', ru: 'Текст пока в беспорядке', en: 'The text still looks messy' },
    roles: true,
    say: [
      { k: 'size', text: {
        uz: "Blogim kod muharririga o'xshab qoldi-ku: Courier New shrifti, qirq piksellik sarlavha. Lekin u hali ham qoralamadek turibdi.",
        ru: 'Мой блог стал похож на редактор кода: шрифт Courier New, заголовок в сорок пикселей. Но он всё ещё похож на черновик.',
        en: 'My blog looks like a code editor now: the Courier New font, a forty-pixel heading. But it still looks like a draft.' } },
      { k: null, text: {
        uz: "Hali ishim ko'p: sarlavha hamon chap chetga yopishib turibdi, abzaslar oddiy, havolaning tagida esa chiziq bor.",
        ru: 'Работы ещё много: заголовок всё ещё прижат к левому краю, абзацы обычные, а под ссылкой черта.',
        en: 'There’s still a lot to do: the heading is still pressed to the left edge, the paragraphs are plain, and the link has a line under it.' } },
      { k: null, text: {
        uz: "Rejam shunday: oldin abzaslarni qalin qilaman, keyin havola tagidagi chiziqni olib tashlayman, oxirida esa sarlavhani qoq o'rtaga qo'yaman. Yordam berasizmi?",
        ru: 'Я сначала сделаю абзацы жирными, потом уберу черту под ссылкой, а в конце поставлю заголовок по центру. Поможешь?',
        en: 'First I’ll make the paragraphs bold, then I’ll remove the line under the link, and finally I’ll put the heading in the center. Will you help?' } }
    ]
  },
  e1Edits,
  h2Edits
};
