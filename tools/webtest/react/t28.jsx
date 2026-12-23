// ТЕСТЫ К ТЕМЕ 28 «Загрузка и ошибки» (урок 27 курса React, 19.12.2026) — 5 вопросов.
// Тема: три вида страницы — loading («Yuklanmoqda…»), ошибка (.catch → setError), список; без .catch при отключённом
// интернете «Yuklanmoqda…» висит вечно; .finally(() => setLoading(false)) — в любом исходе; «Qayta urinish» должна сбросить
// ошибку setError(null). Верные ответы: A, B, A, D, C. Проверка — движок курса с режимами сети (reactcheck.mjs 28).
const SLUG = 'zagruzka-i-oshibki';
const HEAD = 'import { useState, useEffect } from "react";\nimport axios from "axios";\n\nconst API = "https://jsonplaceholder.typicode.com/users";\n\nfunction Guests() {\n  const [users, setUsers] = useState([]);\n  const [loading, setLoading] = useState(true);\n  const [error, setError] = useState(null);\n\n';
const TAIL = (cond, errView) => '\n  if (' + (cond || 'loading') + ') return <p>Yuklanmoqda…</p>;\n  if (error) return ' + (errView || '<p>{error}</p>') + ';\n  return <ul>{users.map((u) => <li key={u.id}>{u.name}</li>)}</ul>;\n}\n\nfunction App() {\n  return <Guests />;\n}\n\nexport default App;';
const FX = (chain) => '  useEffect(() => {\n    axios.get(API)\n' + chain.map((c) => '      ' + c).join('\n') + ';\n  }, []);\n';
const THEN = '.then((res) => setUsers(res.data))';
const CATCH = '.catch(() => setError("Server javob bermadi"))';
const FIN = (v) => '.finally(() => setLoading(' + v + '))';
const PK = ['axios'];
const QS = [
  { id: 'react-27t1', target: 'react-27', ptype: 'React', tag: 'no-catch', correct: 0, pkgs: PK, net: 'off',
    code: HEAD + '  useEffect(() => {\n    axios.get(API).then((res) => {\n      setUsers(res.data);\n      setLoading(false);\n    });\n  }, []);\n' + TAIL(), hl: ['axios.get(API).then'], acts: ['W:4000'], page: 'hide',
    chk: { mode: 'map', map: ['p~Yuklanmoqda & n:li=0', 'n:li=10', 'white', 'p~Server javob bermadi'] },
    uz: { ctx: "Internet o'chiq. Kodda .catch yo'q, setLoading(false) faqat then ichida.", q: "Bir necha soniyadan keyin sahifada nima turadi?",
      opts: ["Yuklanmoqda… abadiy qoladi", "O'nta mehmon", "Oq ekran, sahifa ko'rinmaydi", 'Server javob bermadi'],
      ok: "To'g'ri! Javob kelmadi: then ham, setLoading(false) ham ishlamadi. React jim, qizil yozuv faqat konsolda. Buni .catch tutadi.", hint: "Internet bo'lmasa, then ishlaydimi? loading'ni kim false qiladi?", alt: "catch'siz so'rov" },
    ru: { ctx: 'Интернета нет. В коде нет .catch, setLoading(false) только внутри then.', q: 'Что будет на странице через несколько секунд?',
      opts: ['«Загрузка…» навсегда', 'Десять гостей', "Белый экран, страницы не видно", 'Сервер не ответил'],
      ok: 'Верно! Ответа нет: then не сработал, setLoading(false) тоже. React сам ничего не скажет, ошибка только в консоли. Её ловит .catch.', hint: 'Сработает ли then без интернета? Кто сделает loading false?', alt: 'Запрос без catch' },
    en: { ctx: 'The internet is off. The code has no .catch; setLoading(false) is only inside then.', q: 'What is on the page a few seconds later?',
      opts: ['“Loading…” forever', 'Ten guests', "A white screen, no page at all", 'The server didn’t answer'],
      ok: 'Right! No answer came: then and setLoading(false) never ran. React stays quiet; the error is only in the console. .catch catches it.', hint: 'Does then run without the internet? Who sets loading to false?', alt: 'A request without catch' } },
  { id: 'react-27t2', target: 'react-27', ptype: 'React', tag: 'catch', correct: 1, pkgs: PK, net: 'off',
    code: HEAD + FX([THEN, CATCH, FIN('false')]) + TAIL(), hl: ['.catch'], acts: ['W:4000'], page: 'hide',
    chk: { mode: 'map', map: ['p~Yuklanmoqda', 'p~Server javob bermadi', 'white', 'n:li=10'] },
    uz: { ctx: "Endi kodda .catch va .finally bor. Internet yana o'chiq.", q: "Javob kelmagach, sahifada nima chiqadi?",
      opts: ['Yuklanmoqda… qoladi', 'Server javob bermadi', "Oq ekran, sahifa ko'rinmaydi", "O'nta mehmon"],
      ok: "Ha! So'rov yiqildi, .catch uni tutdi va setError'ga matn yozdi. .finally loading'ni false qildi, if (error) esa xabarni ko'rsatdi.", hint: "Internet bo'lmasa, then va catch'dan qaysi biri ishlaydi? finally-chi?", alt: "catch va finally bilan so'rov" },
    ru: { ctx: 'Теперь в коде есть .catch и .finally. Интернета снова нет.', q: 'Что выйдет на странице, когда ответ не придёт?',
      opts: ['Останется «Загрузка…»', 'Сервер не ответил', "Белый экран, страницы не видно", 'Десять гостей'],
      ok: 'Да! Запрос упал, .catch поймал ошибку и записал текст в setError. .finally сделал loading false, а if (error) показал сообщение.', hint: 'Что сработает без интернета: then или catch? А finally?', alt: 'Запрос с catch и finally' },
    en: { ctx: 'Now the code has .catch and .finally. The internet is off again.', q: 'What shows on the page when no answer comes?',
      opts: ['“Loading…” stays', 'The server didn’t answer', "A white screen, no page at all", 'Ten guests'],
      ok: 'Yes! The request failed, .catch put text into setError, .finally set loading to false, and if (error) showed the message.', hint: 'Without the internet, which runs: then or catch? And finally?', alt: 'A request with catch and finally' } },
  { id: 'react-27t3', target: 'react-27', ptype: 'React', tag: 'if-loading', correct: 0, mono: true, pkgs: PK,
    code: HEAD + FX([THEN, CATCH, FIN('false')]) + TAIL('___'), hl: ['if (___)'], acts: ['W:1000'], page: 'none',
    chk: { mode: 'fill', want: 'n:li=10 & noerr' },
    opts: ['loading', '!loading', 'users', '"loading"'],
    uz: { ctx: "Yuklanish paytida «Yuklanmoqda…», javobdan keyin ro'yxat chiqishi kerak.", q: "Javob kelgach o'nta ism ko'rinishi uchun if'ga nima yoziladi?",
      ok: "Topdingiz! loading boshida true: yozuv chiqadi. finally uni false qiladi, if o'tib ketadi va ro'yxat chiziladi.", hint: "Qaysi holat yuklanish paytida true, javobdan keyin false bo'ladi? Massiv yoki matn doim true kabi hisoblanadimi?", alt: "Sharti bo'sh if" },
    ru: { ctx: 'Пока идёт загрузка — «Загрузка…», после ответа — список.', q: 'Что написать в if, чтобы после ответа были видны десять имён?',
      ok: 'Точно! Вначале loading — true: выходит надпись. finally делает его false, if пропускает, и рисуется список.', hint: 'Какое состояние true во время загрузки и false после ответа? Считаются ли массив или текст всегда как true?', alt: 'if с пустым условием' },
    en: { ctx: 'While loading it shows “Loading…”, after the answer — the list.', q: 'What goes in the if so the ten names show after the answer?',
      ok: 'Exactly! At first loading is true: the message shows. finally sets it to false, the if is skipped and the list is drawn.', hint: 'Which state is true while loading and false after the answer? Do an array or text always count as true?', alt: 'An if with an empty condition' } },
  { id: 'react-27t4', target: 'react-27', ptype: 'React', tag: 'finally-true', correct: 3, pkgs: PK,
    code: HEAD + FX([THEN, CATCH, FIN('true')]) + TAIL(), hl: ['.finally(() => setLoading(true))'], acts: ['W:1000'], page: 'hide',
    chk: { mode: 'map', map: ['n:li=10', 'p~Server javob bermadi', 'white', 'p~Yuklanmoqda & n:li=0'] },
    uz: { ctx: "Internet bor. Kodi finally'da adashdi: setLoading(true) yozdi.", q: "Javob kelgandan keyin sahifada nima turadi?",
      opts: ["O'nta mehmon", 'Server javob bermadi', 'Oq ekran', "Yuklanmoqda… qoladi"],
      ok: "Aynan! Ro'yxat keldi, lekin finally loading'ni yana true qildi. if (loading) har safar yozuvni ko'rsatadi: ro'yxatga navbat kelmaydi.", hint: "finally'dan keyin loading nimaga teng? if (loading) shunda nimani qaytaradi?", alt: "finally'da setLoading(true)" },
    ru: { ctx: 'Интернет есть. Коди ошибся в finally: написал setLoading(true).', q: 'Что будет на странице после ответа?',
      opts: ['Десять гостей', 'Сервер не ответил', 'Белый экран', 'Останется «Загрузка…»'],
      ok: 'Именно! Список пришёл, но finally снова сделал loading true. if (loading) каждый раз показывает надпись: до списка дело не доходит.', hint: 'Чему равен loading после finally? Что тогда вернёт if (loading)?', alt: 'setLoading(true) в finally' },
    en: { ctx: 'The internet is on. Kodi made a slip in finally: wrote setLoading(true).', q: 'What is on the page after the answer?',
      opts: ['Ten guests', 'The server didn’t answer', 'A white screen', '“Loading…” stays'],
      ok: 'That’s it! The list came, but finally set loading back to true. if (loading) shows the message every time: the list never shows.', hint: 'What is loading after finally? What does if (loading) return then?', alt: 'setLoading(true) in finally' } },
  { id: 'react-27t5', target: 'react-27', ptype: 'React', tag: 'retry', correct: 2, pkgs: PK, net: 'off',
    code: HEAD + '  function loadUsers() {\n    setLoading(true);\n    axios.get(API)\n      ' + THEN + '\n      ' + CATCH + '\n      ' + FIN('false') + ';\n  }\n\n  useEffect(() => {\n    loadUsers();\n  }, []);\n' + TAIL(null, '<div><p>{error}</p><button onClick={loadUsers}>Qayta urinish</button></div>'), hl: ['setLoading(true);'], acts: ['W:500', 'N:fast', 'B:Qayta urinish', 'W:1000'], page: 'hide',
    chk: { mode: 'map', map: ['n:li=10', 'p~Yuklanmoqda', 'p~Server javob bermadi & n:li=0', 'white'] },
    uz: { ctx: "Internet o'chiq edi: Server javob bermadi chiqdi. Internet yoqildi va Qayta urinish bosildi. loadUsers'da setError(null) yo'q.", q: "Qayta urinishdan keyin sahifada nima turadi?",
      opts: ["O'nta mehmon", 'Yuklanmoqda… qoladi', 'Yana Server javob bermadi', "Oq ekran, sahifa ko'rinmaydi"],
      ok: "Qoyil! Ro'yxat keldi, lekin error'da eski matn qoldi, if (error) esa ro'yxatdan oldin. Qayta urinishda setError(null) kerak.", hint: "Qayta urinishda error'ni kim tozalaydi? if (error) ro'yxatdan oldin turadimi?", alt: "setError(null)'siz qayta urinish" },
    ru: { ctx: 'Интернета не было: вышла ошибка. Интернет включили и нажали «Попробовать снова». В loadUsers нет setError(null).', q: 'Что будет на странице после повторной попытки?',
      opts: ['Десять гостей', 'Останется «Загрузка…»', 'Снова «Сервер не ответил»', "Белый экран, страницы не видно"],
      ok: 'Здорово! Список пришёл, но в error старый текст, а if (error) стоит раньше списка. При повторе нужен setError(null).', hint: 'Кто очищает error при повторе? Стоит ли if (error) раньше списка?', alt: 'Повторная попытка без setError(null)' },
    en: { ctx: 'The internet was off: an error showed. The internet was turned on and Try again was clicked. loadUsers has no setError(null).', q: 'What is on the page after trying again?',
      opts: ['Ten guests', '“Loading…” stays', '“The server didn’t answer” again', "A white screen, no page at all"],
      ok: 'Great! The list came, but error still holds the old text, and if (error) comes first. Retrying needs setError(null).', hint: 'Who clears error on a retry? Does if (error) come before the list?', alt: 'A retry without setError(null)' } }
];
