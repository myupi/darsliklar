// Урок 4 Bootstrap «Flex» двумя частями (tools/qism/build.mjs 04 bootstrap): сквозные уроки 7 и 8.
// Часть 1 «d-flex, justify-content и align-items» — s1, s2, x1, g1, t1 (главная ось), s6, g2, t2 (поперечная ось) + вывод E1
// (разгадка загадки: flex в Bootstrap — тот же CSS с короткими именами, карточка «внутри Bootstrap»; интрига — фото слиплись);
// часть 2 «gap и flex-wrap» — крючок H2 (шапка в порядке, а под ней три фото слиплись) + s9…w1 + итог s18.
// Разгадка — в E1 (riddleInE1): на материале части 1 хватает d-flex и justify-content; из итога части 2 первая реплика уходит,
// карточка «внутри Bootstrap» на итоге части 2 загорается на реплике про gap (textFixes).
// Страница вывода части 1 — шапка без карточек; в H2 — шапка и тесные фото; myJc / myGap пишутся и читаются в части 2
// (в S18 есть запасные значения), так что часть 2 не зависит от части 1.
const commonEdits = [
  ["  const store = useStore();\n  const jc = store.get('myJc') || 'justify-content-between', gp = store.get('myGap') || 'gap-5';\n  const cls = 'd-flex ' + jc + ' align-items-center ' + gp;\n", "  const cls = 'd-flex justify-content-between align-items-center';\n"],
  ["['flex', 'axes', 'gap', 'site']", "['flex', 'axes', 'site']"]
];
const BODY = "body={headH(pick, cls) + '<div style=\"height:10px\"></div>' + cardsH('d-flex ' + gp + ' flex-wrap')} vw={CARDS} title={pick(UI.mySite)}";

const textFixes = [
  // Часть 1: страница Gap — в части 2, здесь называем только то, что видели.
  ["joylashtirish so'zlari Utilities bo'limida turadi. Ular Justify content, Align items va Gap sahifalarida yozilgan.", "joylashtirish so'zlari Utilities bo'limida turadi, har birining o'z sahifasi bor."],
  ['слова расстановки — в разделе Utilities: Justify content, Align items и Gap.', 'слова расстановки — в разделе Utilities, у каждого своя страница.'],
  ['the arranging words are in Utilities: Justify content, Align items and Gap.', 'the arranging words are in Utilities, each on its own page.'],
  // H2 уже показал тесные фото: начало s9 не пересказывает его.
  ["Endi robotlarimizning rasmlarini ko'ramiz. d-flex ularni qatorga tizdi, lekin rasmlar bir-biriga yopishib qoldi. Ularga oraliq kerak. Qarang.", "Rasmlarga oraliq kerak. Uni gap so'zi beradi. Qarang."],
  ['Теперь фото наших роботов. d-flex выстроил их в ряд, но они слиплись. Нужно расстояние. Смотри.', 'Им нужно расстояние. Его даёт слово gap. Смотри.'],
  ['Now our robots’ photos. d-flex lined them up, but they’re stuck together. We need some space. Watch.', 'They need some space. The word gap gives it. Watch.'],
  // Итог части 2: карточка «внутри Bootstrap» горит и на gap (разгадка перенесена в E1).
  ["on={curK === 'riddle'}", "on={curK === 'riddle' || curK === 'gap'}"],
  ["Qarang, mana sizning shapkangiz!", "Mana, sizning shapkangiz!"],
  ['Смотри, вот твоя шапка!', 'Вот твоя шапка!'],
  ['Look, here’s your header!', 'Here’s your header!'],
  ["Siz to'rtinchi darsni tugatdingiz.", "Endi bloklarni qatorga tizib, joy-joyiga qo'ya olasiz."],
  ['Ты прошёл четвёртый урок.', 'Теперь ты умеешь выстраивать блоки в ряд и расставлять их.'],
  ['You finished the fourth lesson.', 'Now you can line blocks up and arrange them.']
];

export default {
  textFixes,
  course: 'bootstrap',
  dir: 'tools/bs4',
  src: 'bs4.src.jsx',
  screens: 'bs4-screens.jsx',
  lessonId: 'bootstrap-04-flex',
  slug: 'flex',
  riddleInE1: true,
  achievement: 'S18',
  lessonTitleParts: [
    { uz: '7-dars. d-flex, justify-content va align-items', ru: 'Урок 7. d-flex, justify-content и align-items', en: 'Lesson 7. d-flex, justify-content and align-items' },
    { uz: '8-dars. gap va flex-wrap', ru: 'Урок 8. gap и flex-wrap', en: 'Lesson 8. gap and flex-wrap' }
  ],
  parts: [
    { screens: `{ id: 's1', code: 'HOOK', Comp: S1 },
  { id: 's2', code: 'SHOW', Comp: S2 }, { id: 'x1', code: 'EXPERIMENT', Comp: X1 }, { id: 'g1', code: 'SHOW', Comp: G1 }, { id: 't1', code: 'LEVEL-1', Comp: T1 },
  { id: 's6', code: 'SHOW', Comp: S6 }, { id: 'g2', code: 'SHOW', Comp: G2 }, { id: 't2', code: 'LEVEL-2', Comp: T2 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }` },
    { screens: `{ id: 'h2', code: 'HOOK', Comp: H2 },
  { id: 's9', code: 'SHOW', Comp: S9 }, { id: 'g3', code: 'SHOW', Comp: G3 }, { id: 't3', code: 'LEVEL-2', Comp: T3 },
  { id: 's12', code: 'SHOW', Comp: S12 }, { id: 't4', code: 'LEVEL-2', Comp: T4 },
  { id: 'q1', code: 'CHECK', Comp: Q1 }, { id: 't6', code: 'CHECK', Comp: T6 },
  { id: 'w1', code: 'LEVEL-3', Comp: W1 },
  { id: 's18', code: 'ACHIEVEMENT', Comp: S18 }` }
  ],
  s1Done: null,
  e1: {
    eyebrow: { uz: 'Xulosa', ru: 'Итог', en: 'Summary' },
    ask: { uz: 'Shapkangizga qarang', ru: 'Посмотри на свою шапку', en: 'Look at your header' },
    next: { uz: 'Keyingi dars: gap va flex-wrap', ru: 'Следующий урок: gap и flex-wrap', en: 'Next lesson: gap and flex-wrap' },
    roles: true,
    say: [
      { k: 'riddle', text: { uz: "Topishmoqqa qaytamiz. Men Bootstrapda flex boshqacha deb o'ylagandim. Adashibman! d-flex bu display flex, Bootstrap unga qisqa nom bergan, xolos.", ru: "Вернёмся к загадке. Я думал, во Bootstrap flex другой. Ошибся! d-flex — это display flex, Bootstrap просто дал ему короткое имя.", en: "Back to the riddle. I thought flex in Bootstrap was different. I was wrong! d-flex is display flex; Bootstrap just gave it a short name." } },
      { k: 'flex', text: {
        uz: "d-flex bloklarni qatorga tizadi. U bo'lmasa, qolgan so'zlar ishlamaydi.",
        ru: 'd-flex выстраивает блоки в ряд. Без него остальные слова не работают.',
        en: 'd-flex lines blocks up in a row. Without it, the other words don’t work.' } },
      { k: 'axes', text: { uz: "justify-content asosiy o'q, align-items esa ko'ndalang o'q bo'ylab joylaydi.", ru: "justify-content расставляет по главной оси, align-items — по поперечной.", en: "justify-content places along the main axis, align-items along the cross axis." } },
      { k: 'site', text: { uz: "So'zlarning hammasi saytda, Utilities bo'limida.", ru: "Все слова — на сайте, в разделе Utilities.", en: "All the words are on the site, in Utilities." } },
      { k: null, text: { uz: "Shapka tayyor! Robotlar rasmlarini ham d-flex bilan tizsak, ular qanday turarkin?", ru: "Шапка готова! А если выстроить через d-flex и фото роботов — как они встанут?", en: "The header’s done! If we line up the robot photos with d-flex too, how will they sit?" } }
    ]
  },
  h2: {
    eyebrow: { uz: 'Tiqilinch', ru: 'Тесно', en: 'Crowded' },
    ask: { uz: 'Rasmlarga nima yetishmayapti?', ru: 'Чего не хватает фото?', en: 'What do the photos need?' },
    roles: true,
    say: [
      { k: null, text: {
        uz: "Shapkamiz endi haqiqiy saytdagidek bo'ldi: bloklar bir qatorda turibdi, chetlarga taqsimlangan va o'rtaga tekislangan. Uning ostiga robotlarimizning uchta rasmini ham qo'ydim va ularni ham d-flex bilan bir qatorga tizdim.",
        ru: 'Шапка теперь как на настоящем сайте: в ряд, по краям и по середине. Под ней я поставил три фото наших роботов и тоже выстроил их в ряд через d-flex.',
        en: 'The header now looks like a real site’s: in a row, spread to the edges and centered. Below it I put three photos of our robots and lined them up in a row with d-flex too.' } },
      { k: null, text: {
        uz: "Qarang, rasmlar bir-biriga yopishib qolibdi! Go'yo «Bizni bir-birimizdan ajrating!», deb so'rayotgandek. Sizningcha, ularga nima kerak?",
        ru: 'Смотри, фото слиплись! Как будто просят: «Раздвиньте нас!» Как думаешь, что им нужно?',
        en: 'Look, the photos are stuck together! As if they’re asking: “Move us apart!” What do you think they need?' } }
    ]
  },
  e1Edits: commonEdits.concat([
    [BODY, 'body={headH(pick, cls)} vw={WIDE} title={vwTitle(pick, WIDE)}']
  ]),
  h2Edits: commonEdits.concat([
    [BODY, "body={headH(pick, cls) + '<div style=\"height:10px\"></div>' + cardsH('d-flex')} vw={CARDS} title={pick(C.site.title)}"]
  ])
};
