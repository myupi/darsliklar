# Урок 2 курса «Telegram-бот» «BotFather» — решение (15.12.2026)

Методист и редактор узбекского — одной рукой (без агентов). Две темы по 9 экранов: «Урок 3. BotFather: создаём своего бота»
(`lessons/telegram/02q1-botfather.jsx`) и «Урок 4. Внешний вид бота» (`02q2-botfather.jsx`). Сборка `node tools/tg2/build.mjs`.
Кода нет. BotFather — настоящий по словам: его сообщения по-английски, как в Telegram, под каждым — серый перевод на язык урока.
Ученик впервые печатает (имя и username бота, описание) — в голос введённое не попадает. Возраст: в настоящем Telegram
бота делают с 13 лет / с родителями; в уроке — симулятор. Termin: BotFather; token — «token, ya'ni botning kaliti»;
username; tavsif (description); «About» — «bot haqida»; buyruqlar ro'yxati.

Сверка слов BotFather (по памяти о настоящем, 2025): /start — список команд (/newbot, /mybots, /setname, /setdescription,
/setabouttext, /setuserpic, /setcommands…); /newbot → «Alright, a new bot. How are we going to call it? Please choose a name
for your bot.» → «Good. Now let's choose a username for your bot. It must end in `bot`…» → ошибки «Sorry, the username must
end in 'bot'…», «Sorry, this username is invalid.», «Sorry, this username is already taken…» → «Done! Congratulations on your
new bot… Use this token to access the HTTP API: … Keep your token secure…». Username: 5–32 знака, латиница, цифры, «_»,
конец — bot. Команды /setdescription, /setabouttext, /setuserpic, /setcommands: «Choose a bot…» → кнопки с ботами →
«OK. Send me…» → «Success! … updated.». Формат команд: `command - Description`, команда — латиница, цифры, «_».

## Урок 3. BotFather: создаём своего бота

Загадка (Коди ошибается): «свой бот — только для программистов, нужно долго писать код». Разгадка — E1: BotFather сделал бота
за минуту, ни строки кода.

| Экран | Вид | Что происходит |
|---|---|---|
| s1 | HOOK | Коди хочет бота для Робот-клуба, загадка. Ученик открывает BotFather и жмёт START — бот присылает список команд |
| s2 | SHOW | как найти настоящего BotFather: поиск, синяя галочка, username ровно @BotFather; поддельные крадут токен |
| s3 | LEVEL | «Какой BotFather настоящий?» — 3 раунда списков поиска |
| s4 | SHOW | /newbot целиком: имя, username без bot → ошибка, верный username → Done и токен (скрыт) |
| s5 | LEVEL | «Какой username BotFather примет?» — 3 раунда; выбранный уходит в чат, BotFather отвечает как настоящий |
| s6 | LEVEL | свой бот: ученик сам печатает имя и username; проверка по правилам BotFather (занятые имена — свои) |
| s7 | SHOW | токен — ключ от бота: кто знает токен, тот управляет ботом; прячем на снимках; утёк — /revoke даёт новый |
| s8 | CHECK | «Что делать с токеном?» — 3 случая, по 3 ответа |
| e1 | ACHIEVEMENT | разгадка; плашки BotFather, /newbot, username …bot, token; дальше — внешний вид бота |

## Урок 4. Внешний вид бота

Загадка (Коди ошибается): «бот работает — и ладно, внешний вид не важен». Разгадка — E2: человек сначала видит аватар,
описание и меню; пустой бот никто не запускает.

| Экран | Вид | Что происходит |
|---|---|---|
| h2 | HOOK | два бота рядом: пустой и оформленный — где нажмёшь START? Любой ответ засчитан, загадка |
| s1 | SHOW | где что видно: описание — в пустом чате, «About» — в профиле, аватар — в шапке, команды — в «Меню» |
| s2 | LEVEL | «Какая команда нужна?» — 4 раунда (/setuserpic, /setdescription, /setabouttext, /setcommands) |
| s3 | SHOW | /setdescription целиком: выбор бота кнопкой, текст, Success, чат бота показывает описание |
| s4 | LEVEL | ученик сам пишет описание бота Коди (в блоке «What can this bot do?»), превью меняется |
| s5 | LEVEL | /setuserpic: команда → бот → выбрать картинку из галереи → аватар в шапке |
| s6 | SHOW | /setcommands: формат `command - Описание`, без косой черты; «Меню» показывает список |
| s7 | LEVEL | «Какую строку примет BotFather?» — 3 раунда (нет «-», пробел в команде, апостроф в команде) |
| e2 | ACHIEVEMENT | разгадка; плашки описание, About, аватар, команды; дальше — конструктор |
