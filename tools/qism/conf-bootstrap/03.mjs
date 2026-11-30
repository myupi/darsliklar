// Урок 3 Bootstrap «Загрузка и изображения» двумя частями (tools/qism/build.mjs 03 bootstrap): сквозные уроки 5 и 6.
// Часть 1 «Картинки: img-fluid и круглые углы» — s1, s2, x1, g1, t1 (img-fluid), s5, g2, t2 (rounded) + вывод E1
// (разгадка загадки: одно img-fluid подгоняет фото под любой экран; интрига — а если интернет медленный);
// часть 2 «Spinner и placeholder: сайт загружается» — крючок H2 (страница с фото, которая долго грузится) + s9…w1 + итог s18.
// Разгадка — в E1 (riddleInE1): она целиком на материале части 1, из итога части 2 первая реплика уходит.
// Часть 1 не знает про загрузку (s1.done правится), часть 2 не зависит от part 1: myRound / mySpin пишутся и читаются в части 2
// (в S18 есть запасные значения). Ссылки на номер урока и на «прошлый урок» убраны через textFixes.
const commonEdits = [
  ["  const store = useStore();\n  const ro = store.get('myRound') || 'rounded-circle', co = store.get('mySpin') || 'fg-success';\n", "  const ro = 'rounded-circle';\n"],
  [" + ' ' + spinH('spinner-border ' + co) + '</p>';", " + '</p>';"],
  [", hl('c', 0, '<div class=\"spinner-border ' + co + '\" role=\"status\">', { cls: curK === 'load' ? 'is-read' : '' })]", ']'],
  ["['img', 'round', 'load', 'site']", "['img', 'round', 'site']"]
];

const textFixes = [
  // «Как на прошлом уроке» — после деления прошлый урок для части 2 другой: цвет fg известен с урока про цвета.
  ["Rang so'zi fg bilan boshlanadi, xuddi o'tgan darsdagidek.", "Rang so'zi fg bilan boshlanadi, xuddi matn rangidek."],
  ['Цвет начинается с fg, как на прошлом уроке.', 'Цвет начинается с fg, как у цвета текста.'],
  ['Color starts with fg, just like last lesson.', 'Color starts with fg, just like text color.'],
  // H2 уже показал: страница с фото и вопрос про медленный интернет — начало s9 не пересказывает его.
  // Конец s9 («человек решит, что сайт сломан, и уйдёт») H2 уже сказал — в части 2 s9 сразу зовёт помочь человеку.
  ["Internet sekin bo'lsa, rasmlar darrov chiqmaydi. Qarang, sahifa bo'm-bo'sh turibdi. Odam «Sayt buzilibdi», deb o'ylaydi-da, chiqib ketadi.", "Mana, sekin internetda sahifa shunday bo'm-bo'sh turadi. Keling, odamga ozgina kutish kerakligini aytib qo'yamiz."],
  ['Если интернет медленный, фото появляются не сразу. Смотри: страница пустая. Человек думает: сайт сломан, — и уходит.', 'Вот как выглядит страница при медленном интернете: пустая. Давай подскажем человеку, что нужно чуть-чуть подождать.'],
  ['If the internet is slow, photos don’t appear right away. Look: the page is empty. A person thinks the site is broken and leaves.', 'Here’s how the page looks on slow internet: empty. Let’s tell the person they just need to wait a moment.'],
  // Итог части 2: связка с крючком, без номера урока.
  ["Qarang, mana sizning kartochkangiz!", "Rasmlar ham sig'di, yuklanish ham chiroyli. Qarang, mana sizning kartochkangiz!"],
  ['Смотри, вот твоя карточка!', 'Фото помещаются, а загрузка выглядит красиво. Смотри, вот твоя карточка!'],
  ['Look, here’s your card!', 'The photos fit, and the loading looks nice. Look, here’s your card!'],
  ["Siz uchinchi darsni tugatdingiz.", "Endi saytingiz sekin internetda ham chiroyli ko'rinadi."],
  ['Ты прошёл третий урок.', 'Теперь твой сайт красиво выглядит и при медленном интернете.'],
  ['You finished the third lesson.', 'Now your site looks nice even on slow internet.']
];

export default {
  textFixes,
  course: 'bootstrap',
  dir: 'tools/bs3',
  src: 'bs3.src.jsx',
  screens: 'bs3-screens.jsx',
  lessonId: 'bootstrap-03-zagruzka-i-izobrazheniya',
  slug: 'zagruzka-i-izobrazheniya',
  riddleInE1: true,
  achievement: 'S18',
  lessonTitleParts: [
    { uz: "5-dars. Rasmlar: img-fluid va yumaloq burchaklar", ru: 'Урок 5. Картинки: img-fluid и круглые углы', en: 'Lesson 5. Images: img-fluid and rounded corners' },
    { uz: "6-dars. Spinner va placeholder: sayt yuklanmoqda", ru: 'Урок 6. Spinner и placeholder: сайт загружается', en: 'Lesson 6. Spinner and placeholder: the site is loading' }
  ],
  parts: [
    { screens: `{ id: 's1', code: 'HOOK', Comp: S1 },
  { id: 's2', code: 'SHOW', Comp: S2 }, { id: 'x1', code: 'EXPERIMENT', Comp: X1 }, { id: 'g1', code: 'SHOW', Comp: G1 }, { id: 't1', code: 'LEVEL-1', Comp: T1 },
  { id: 's5', code: 'SHOW', Comp: S5 }, { id: 'g2', code: 'SHOW', Comp: G2 }, { id: 't2', code: 'LEVEL-2', Comp: T2 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }` },
    { screens: `{ id: 'h2', code: 'HOOK', Comp: H2 },
  { id: 's9', code: 'SHOW', Comp: S9 }, { id: 'g3', code: 'SHOW', Comp: G3 }, { id: 't3', code: 'LEVEL-2', Comp: T3 },
  { id: 's12', code: 'SHOW', Comp: S12 }, { id: 't4', code: 'LEVEL-2', Comp: T4 },
  { id: 'q1', code: 'CHECK', Comp: Q1 }, { id: 't6', code: 'CHECK', Comp: T6 },
  { id: 'w1', code: 'LEVEL-3', Comp: W1 },
  { id: 's18', code: 'ACHIEVEMENT', Comp: S18 }` }
  ],
  // Часть 1: в s1 загрузка названа среди тем урока, а она — в части 2.
  s1Done: {
    uz: [["Bugun rasmlar va yuklanish bilan ishlaymiz: rasmni ekranga sig'diramiz, burchaklarini yumaloq qilamiz, sayt yuklanayotganini ko'rsatamiz.", "Bugun rasmlar bilan ishlaymiz: rasmni ekranga sig'diramiz va burchaklarini yumaloq qilamiz."]],
    ru: [['Сегодня работаем с фото и загрузкой: впишем фото в экран, скруглим углы, покажем, что сайт загружается.', 'Сегодня работаем с фото: впишем фото в экран и скруглим углы.']],
    en: [['Today we work with photos and loading: we’ll fit photos to the screen, round their corners and show that the site is loading.', 'Today we work with photos: we’ll fit photos to the screen and round their corners.']]
  },
  e1: {
    eyebrow: { uz: 'Xulosa', ru: 'Итог', en: 'Summary' },
    ask: { uz: 'Rasmlarga qarang', ru: 'Посмотри на фото', en: 'Look at the photos' },
    next: { uz: 'Keyingi dars: spinner va placeholder', ru: 'Следующий урок: spinner и placeholder', en: 'Next lesson: spinner and placeholder' },
    roles: true,
    say: [
      { k: 'riddle', text: {
        uz: "Dars boshidagi topishmoqni eslaysizmi? Men har bir telefon uchun rasmning alohida kichik nusxasi kerak deb o'ylagandim. Mana javobi: adashibman! Qarang, rasm bitta, img-fluid ham bitta, lekin rasm telefonga ham, planshetga ham, noutbukka ham sig'yapti.",
        ru: 'Помнишь загадку в начале урока? Я думал, что для каждого телефона нужна своя маленькая копия фото. Вот и ответ: я ошибся! Смотри, фото одно, img-fluid один, а фото помещается и на телефон, и на планшет, и на ноутбук.',
        en: 'Remember the riddle from the start of the lesson? I thought every phone needed its own small copy of the photo. Here’s the answer: I was wrong! Look, one photo, one img-fluid, and the photo fits a phone, a tablet and a laptop.' } },
      { k: 'img', text: {
        uz: "img-fluid rasmni ekranga sig'diradi, lekin o'z o'lchamidan katta qilmaydi.",
        ru: 'img-fluid вписывает фото в экран, но не делает его больше своего размера.',
        en: 'img-fluid fits a photo to the screen but never makes it bigger than its own size.' } },
      { k: 'round', text: {
        uz: "rounded burchaklarni yumshatadi, rounded-circle doira qiladi, rounded-pill esa tabletka shakliga keltiradi.",
        ru: 'rounded скругляет углы, rounded-circle делает круг, а rounded-pill — форму таблетки.',
        en: 'rounded softens the corners, rounded-circle makes a circle, and rounded-pill makes a pill shape.' } },
      { k: 'site', text: {
        uz: "Bu so'zlarning hammasini saytdan topdik. Rasmlar haqidagi so'zlar Content bo'limida turadi, burchaklar haqidagilari esa Utilities bo'limida.",
        ru: 'Все эти слова мы нашли на сайте. Про картинки рассказывает раздел Content, а про углы — раздел Utilities.',
        en: 'We found all these words on the site: images are in Content, corners are in Utilities.' } },
      { k: null, text: {
        uz: "Rasmlar telefonga sig'di va burchaklari ham chiroyli. Lekin internet sekin bo'lsa-chi? Rasmlar yuklanguncha odam bo'm-bo'sh sahifaga qarab o'tiradi. Sizningcha, unga «Sayt ishlayapti, ozgina kuting», deb qanday aytsa bo'ladi?",
        ru: 'Фото помещаются на телефон, и углы красивые. Но что, если интернет медленный? Пока фото грузятся, человек смотрит на пустую страницу. Как думаешь, как убедить его, что сайт работает и нужно немного подождать?',
        en: 'The photos fit the phone and the corners look nice. But what if the internet is slow? While the photos load, a person stares at an empty page. How do you think we can convince them the site is working and they just need to wait?' } }
    ]
  },
  h2: {
    eyebrow: { uz: 'Yuklanish', ru: 'Загрузка', en: 'Loading' },
    ask: { uz: "Bo'sh sahifa o'rniga nima ko'rsatamiz?", ru: 'Что показать вместо пустой страницы?', en: 'What do we show instead of an empty page?' },
    roles: true,
    say: [
      { k: null, text: {
        uz: "Rasmlarimiz telefonga sig'adi, burchaklari ham yumaloq bo'ldi. Endi bir narsani o'ylab ko'ring. Telefonda internet sekin bo'lsa, rasmlar darrov chiqmaydi, sahifa bir necha soniya bo'm-bo'sh turadi.",
        ru: 'Наши фото помещаются на телефон, и углы у них круглые. А теперь представь: на телефоне медленный интернет, фото появляются не сразу, и страница несколько секунд стоит пустой.',
        en: 'Our photos fit the phone and have round corners. Now imagine this: on a phone the internet is slow, the photos don’t show up right away, and the page stays empty for a few seconds.' } },
      { k: null, text: {
        uz: "Odam bo'sh sahifani ko'rib, sayt buzilgan deb o'ylaydi-yu, chiqib ketadi. Sizningcha, Bootstrap bu holda nima ko'rsatsa, odam kutib turadi?",
        ru: 'Человек увидит пустую страницу, решит, что сайт сломан, и уйдёт. Как думаешь, что должен показать Bootstrap, чтобы человек подождал?',
        en: 'A person will see an empty page, decide the site is broken and leave. What do you think Bootstrap should show so that they wait?' } }
    ]
  },
  e1Edits: commonEdits,
  h2Edits: commonEdits
};
