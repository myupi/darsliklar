// Урок 3 курса CSS «Цвета» двумя частями (tools/qism/build.mjs <NN> css): сквозные уроки 5 и 6.
// Часть 1 «Цвет текста: названия и hex» — s1…s7 + вывод E1 (разгадка про большие и маленькие буквы в hex);
// часть 2 «rgb, hsl и своя палитра» — крючок H2 + s8…s15.
// Часть 2: после крючка H2 (там уже названы три луча и задан вопрос про красный и зелёный) s8 не начинает объяснение заново,
// а sayYellow отвечает на вопрос из H2. В целом уроке тексты остаются прежними (на каждый язык своя пара).
const textFixes = [
  ["Hex kodni bildik, endi uchinchi usulga o'tamiz, uning nomi rgb. Ekran har bir rangni uchta nurdan yig'adi: qizil, yashil va ko'k nurdan.",
    "Endi shu uchta nur bilan ishlaymiz: bu uchinchi usul, uning nomi rgb."],
  ['Цвет можно записать ещё одним способом. Экран собирает каждый цвет из трёх лучей: красного, зелёного и синего.',
    'Цвет можно записать ещё одним способом. Теперь возьмём те же три луча: он называется rgb.'],
  ['There’s one more way to write a color. A screen builds every color from three lights: red, green and blue.',
    'There’s one more way to write a color. Now we’ll use the same three lights: it’s called rgb.'],
  ["Qarang-chi, ikkalasi qo'shilib, sariq rang berdi!", "Mana, savolimizning javobi: ikkalasi qo'shilib, sariq rang berdi!"],
  ['Интересно: вместе они дали жёлтый!', 'Вот и ответ на мой вопрос: вместе они дали жёлтый!'],
  ['Interesting: together they make yellow!', 'There’s the answer to my question: together they make yellow!'],
  // Итог части 2: брат и логотип остались в части 1 (там же e1), здесь — про лучи.
  ["Logotip ham, sarlavha ham endi bir xil rangda, ukamning savoliga ham javob topdik! Siz esa nomi yo'q rangni ham yoza olasiz.",
    "Endi nurlarni o'zingiz yoqib, nomi yo'q rangni ham yig'a olasiz!"],
  ['Ура! Логотип и заголовок теперь одного цвета, и на вопрос брата мы ответили. Ты можешь записать любой цвет, даже тот, у которого нет названия.',
    'Теперь ты сам зажигаешь лучи и можешь собрать даже тот цвет, у которого нет названия!'],
  ['Hooray! The logo and the heading are now the same color, and we answered my brother’s question. You can write any color, even one with no name.',
    'Now you light the lights yourself and can build even a color that has no name!']
];

const pageEdits = [
  ["  const store = useStore();\n  const mc = store.get('myColor') || '#7C3AED', mb = store.get('myBg') || 'hsl(260, 100%, 95%)';\n", ''],
  ["const rows = riddle ? ['h1 { color: #fa4f28; }'] : ['h1 { color: ' + mc + '; }', 'body { background-color: ' + mb + '; }'];",
    "const rows = riddle ? ['h1 { color: #fa4f28; }'] : ['h1 { color: #FA4F28; }'];"],
  ["const els = riddle ? site(pick, { hl: true, short: true }) : [{ t: 'h1', text: pick(UI.mySite), k: 'h' }, { t: 'p', text: pick(C.site.hello), k: 'p1' }];",
    "const els = site(pick, { hl: true, short: true });"],
  ["title={riddle ? pick(C.site.title) : pick(UI.mySite)} url={riddle ? 'index.html' : 'mening.html'}", 'title={pick(C.site.title)} url="index.html"'],
  ['{riddle ? <LogoMatch color="#fa4f28" /> : null}', "<LogoMatch color={riddle ? '#fa4f28' : '#FA4F28'} />"],
  ["{['name', 'hex', 'rgb', 'hsl'].map((k) => (", "{['name', 'hex', 'rgb'].map((k) => ("]
];

export default {
  textFixes,
  course: 'css',
  dir: 'tools/css3',
  src: 'c3.src.jsx',
  screens: 'c3-screens.jsx',
  lessonId: 'css-03-cveta',
  slug: 'cveta',
  riddleInE1: true,
  // В итоге части 2 названия и hex уже были в выводе части 1 и в крючке — остаётся про rgb.
  s15Drop: ['name', 'hex'],
  lessonTitleParts: [
    { uz: "5-dars. Matn rangi: nomlar va hex", ru: 'Урок 5. Цвет текста: названия и hex', en: 'Lesson 5. Text color: names and hex' },
    { uz: "6-dars. rgb, hsl va o'z ranglaringiz", ru: 'Урок 6. rgb, hsl и своя палитра', en: 'Lesson 6. rgb, hsl and your own palette' }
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
  // Часть 1: в этом уроке — два способа записи цвета (названия и hex); rgb — в следующем.
  s1Done: {
    uz: [["Bugun siz rangni uch xil usulda yozishni o'rganasiz: nomi bilan, hex kod bilan va rgb bilan.", "Bu darsda siz rangni ikki xil usulda yozishni o'rganasiz: nomi bilan va hex kod bilan."]],
    ru: [['Сегодня ты научишься записывать цвет тремя способами: названием, hex-кодом и через rgb.', 'В этом уроке ты научишься записывать цвет двумя способами: названием и hex-кодом.']],
    en: [['Today you’ll learn three ways to write a color: by name, with a hex code and with rgb.', 'In this lesson you’ll learn two ways to write a color: by name and with a hex code.']]
  },
  e1: {
    eyebrow: { uz: 'Xulosa', ru: 'Итог', en: 'Summary' },
    ask: { uz: 'Logotip rangi mos tushdi', ru: 'Цвет логотипа совпал', en: 'The logo color matched' },
    next: { uz: "Keyingi dars: rgb, hsl va o'z ranglaringiz", ru: 'Следующий урок: rgb, hsl и свои цвета', en: 'Next lesson: rgb, hsl and your own colors' },
    roles: true,
    say: [
      { k: 'riddle', text: {
        uz: "Ukam kod haqida so'ragan edi-ku, endi unga nima deyishimni bilaman! Mana, kichik harflar bilan yozilgan o'sha kod, logotip yonida esa «Bir xil!» degan yozuv turibdi. Demak, «rang buziladi» deganim bekor ekan: hex kodda harf katta bo'ladimi, kichikmi, brauzer uchun baribir. Faqat oldidagi panjara belgisi albatta tursin: usiz brauzer kodni umuman tanimaydi. Uyga borib, ukamdan uzr so'rayman.",
        ru: 'Помнишь, брат спрашивал про код? Теперь я знаю, что ему сказать! Вот этот код маленькими буквами, а рядом с логотипом написано «Совпадает!». Выходит, зря я сказал, что цвет сломается: в hex-коде большие и маленькие буквы значат одно и то же. Только решётка впереди обязательна: без неё браузер код вообще не узнает. Приду домой и извинюсь перед братом.',
        en: 'Remember, my brother asked about the code? Now I know what to tell him! Here’s that code in small letters, and next to the logo it says “A match!”. So I was wrong to say the color would break: in a hex code, big and small letters mean the same thing. Only the hash sign in front is a must: without it the browser won’t recognize the code at all. I’ll go home and say sorry to him.' } },
      { k: 'name', text: {
        uz: "Bugun rangni ikki usulda yozdik. Birinchisi: nomi bilan, masalan, red, blue, green. Bu oson, lekin hamma rangga ham nom topilavermaydi.",
        ru: 'Мы научились записывать цвет двумя способами. Первый — названием: red, blue, green. Просто, но не у каждого цвета есть название.',
        en: 'We learned two ways to write a color. The first is by name: red, blue, green. Simple, but not every color has a name.' } },
      { k: 'hex', text: {
        uz: "Ikkinchisi hex kod bo'ldi: panjara belgisi va oltita belgi. Aynan shu kod logotipdagi rangni bizga aniq berdi.",
        ru: 'Второй — hex-код: решётка и шесть знаков. Именно им мы точно попали в цвет логотипа.',
        en: 'The second is a hex code: a hash sign and six symbols. That’s how we hit the logo color exactly.' } },
      { k: 'rgb', text: {
        uz: "Lekin bitta savol menga tinchlik bermayapti: hex kodda nega aynan oltita belgi bor? Aslida ular uchta juft, har bir juft bitta nurning kuchini aytadi. Qaysi nurlar ekan? Buni keyingi darsda bilib olamiz!",
        ru: 'Но меня мучает один вопрос: почему в hex-коде именно шесть знаков? На самом деле это три пары, и каждая пара говорит о силе одного луча. Какие это лучи? Узнаем на следующем уроке!',
        en: 'But one question keeps bugging me: why are there exactly six symbols in a hex code? They are really three pairs, and each pair tells the strength of one light. Which lights? We’ll find out in the next lesson!' } }
    ]
  },
  h2: {
    eyebrow: { uz: 'Davom etamiz', ru: 'Продолжаем', en: 'Let’s continue' },
    ask: { uz: 'Rang uchta nurdan', ru: 'Цвет из трёх лучей', en: 'A color from three lights' },
    roles: true,
    say: [
      { k: null, text: {
        uz: "Esingizdami, o'tgan darsda logotip rangini hex kod bilan topgan edik? Bugun o'sha kodning ichiga mo'ralaymiz!",
        ru: 'Помнишь, на прошлом уроке мы попали в цвет логотипа с помощью hex-кода? Сегодня заглянем внутрь этого кода!',
        en: 'Remember, in the last lesson we matched the logo color with a hex code? Today we’ll peek inside that code!' } },
      { k: 'hex', text: {
        uz: "Hex kodning oltita belgisini ikkitadan ajratsak, uchta juft chiqadi: har bir juft bitta nurning kuchini aytadi. Qaysi uchta nur ekanini topdingizmi?",
        ru: 'Шесть знаков hex-кода — это три пары, и каждая пара говорит о силе одного луча. Знаешь, какие это три луча?',
        en: 'The six symbols of a hex code make three pairs, and each pair tells the strength of one light. Do you know which three lights?' } },
      { k: 'rgb', text: {
        uz: "Qizil, yashil va ko'k. Nima deb o'ylaysiz, qizil bilan yashil nurni to'liq yoqsak, qanday rang chiqadi? Keling, o'zimiz yoqib ko'ramiz!",
        ru: 'Красный, зелёный и синий. Как думаешь, какой цвет получится, если красный и зелёный включить на полную? Давай проверим!',
        en: 'Red, green and blue. What do you think, which color will we get if we turn red and green on fully? Let’s check!' } }
    ]
  },
  e1Edits: pageEdits,
  h2Edits: pageEdits
};
