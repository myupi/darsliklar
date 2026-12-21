// Курс «Telegram-бот» — план уроков (заказчик, 15.12.2026: раздел «Telegram bot» в Figma «Junior Program»,
// «делаем так же» — без кода, через BotFather и конструктор; «тут не будет финального проекта»).
// Разбор Figma и решения — docs/plan-telegram-bot.md.
//
// 8 тем: 4 урока по две части (файлы lessons/telegram/<NN>q1-<slug>.jsx и <NN>q2-<slug>.jsx), тема — 8–10 экранов.
// Финального проекта нет. Кода нет ни строки. Место — после Git, перед React (order 8.5): кнопка меню бота открывает
// сайт ученика на GitHub Pages / Vercel.
// Делаем видимым: симулятор Telegram (чат с ботом, BotFather, Manybot), как GitHub и Vercel в курсе Git; рядом с чатом —
// карточка «правила бота» («если… → ответ…»); сначала предсказание ответа, потом сообщение. Токен всегда частично скрыт.
// Мы — Junior (не CoddyCamp): бот из практики Figma «CoddyCamp Student» у нас — «Junior Student».
// Открыто: жив ли Manybot в декабре 2026 (проверить перед уроками 3–4); возраст (Telegram — с 13 лет, в уроках только
// симулятор); практики, тренажёр, задания компилятора — не решены; тесты — с 16.12.2026. Урок делают методист и редактор узбекского вместе.

export default {
  title: 'Telegram-бот',
  subtitle: 'Свой бот без кода',
  short: 'TG',
  color: '#26A5E4',
  order: 8.5,
  tests: true,      // 16.12.2026: 5 тестов к каждой теме 1–8 (tools/webtest/telegram/tNN.jsx), формат CRM «JSX savol»
  lessons: [
    { n: 1, slug: 'chto-takoe-bot', title: 'Что такое Telegram-бот', topics: ['бот', 'команды', 'кнопки', 'правила бота'], testParts: true,
      parts: [
        { k: 1, title: 'Что такое бот и какие боты бывают', topics: ['бот — программа в Telegram', 'Quiz, конвертер, стикеры, QR, английский, ИИ', 'бот, человек и канал'] },
        { k: 2, title: 'Как бот понимает: команды и кнопки', topics: ['/start и /help', 'кнопки под сообщением', 'меню', 'написали X → ответ Y'] },
      ] },
    { n: 2, slug: 'botfather', title: 'BotFather', topics: ['BotFather', '/newbot', 'токен', 'описание', 'аватар', 'команды'], testParts: true,
      parts: [
        { k: 1, title: 'BotFather: создаём своего бота', topics: ['BotFather', '/newbot', 'имя и username на …bot', 'токен — ключ от бота'] },
        { k: 2, title: 'Внешний вид бота', topics: ['/setdescription', '/setabouttext', '/setuserpic', '/setcommands'] },
      ] },
    { n: 3, slug: 'konstruktor', title: 'Конструктор ботов', topics: ['конструктор', 'Manybot', '/addbot', 'свои команды'], testParts: true,
      parts: [
        { k: 1, title: 'Конструктор: подключаем бота', topics: ['что такое конструктор', 'Manybot', '/addbot', 'токен от BotFather', 'панель управления'] },
        { k: 2, title: 'Свои команды', topics: ['Custom Commands', 'Create Command', 'ответ текстом, картинкой, ссылкой'] },
      ] },
    { n: 4, slug: 'menyu-bota', title: 'Меню бота', topics: ['кнопка с сайтом', 'кнопки меню', 'ключевые слова', 'пост подписчикам'], testParts: true,
      parts: [
        { k: 1, title: 'Кнопка, которая открывает свой сайт', topics: ['/setmenubutton', 'свой сайт внутри Telegram'] },
        { k: 2, title: 'Кнопки меню и ключевые слова', topics: ['Config. Main Menu', 'Add Menu Item', 'кнопка к готовой команде', 'Send New Post'] },
      ] },
  ],
}
