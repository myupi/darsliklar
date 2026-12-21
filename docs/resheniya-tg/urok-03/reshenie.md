# Урок 3 курса «Telegram-бот» «Конструктор ботов» — решение (15.12.2026)

Методист и редактор узбекского — одной рукой (без агентов). Две темы по 9 экранов: «Урок 5. Конструктор: подключаем бота»
(`lessons/telegram/03q1-konstruktor.jsx`) и «Урок 6. Свои команды» (`03q2-konstruktor.jsx`). Сборка `node tools/tg3/build.mjs`.
Кода нет. Конструктор — Manybot, как в Figma; его сообщения по-английски, под ними перевод (как BotFather в уроке 2).
**Manybot вживую не сверен** (поиск 15.12.2026 ничего не дал) — слова кнопок и ответов взяты из Figma и примерные;
перед выпуском сверить с настоящим @Manybot. Термины: konstruktor («ya'ni tayyor dastur»), boshqaruv paneli,
egasi (владелец), obunachi, buyruq, javob, rasm, havola.

## Урок 5. Конструктор: подключаем бота

Загадка (Коди ошибается): «подключим конструктор — бот станет не нашим, а конструктора». Разгадка — E1: бот тот же
(имя, username, картинка), панель видит только хозяин, конструктор работает через токен — его можно отключить revoke.

| Экран | Вид | Что происходит |
|---|---|---|
| s1 | HOOK | красивый бот Коди молчит на START; тело есть, «мозга» нет; загадка |
| s2 | SHOW | цепочка «odam → bot → konstruktor», ключ-токен между ботом и конструктором |
| s3 | LEVEL | «BotFather или конструктор?» — 4 раунда |
| s4 | SHOW | Manybot: START, /addbot, токен из BotFather, «Congratulations! connected» |
| s5 | LEVEL | что отправить Manybot: username, имя или токен — 1 раунд, ответ Manybot |
| s6 | SHOW | панель хозяина в своём боте (Custom commands, Send post, Config Main Menu, Settings); друг панели не видит |
| s7 | LEVEL | «какая кнопка панели?» — 3 раунда |
| s8 | CHECK | верно или нет — 4 утверждения |
| e1 | ACHIEVEMENT | разгадка; плашки; дальше — свои команды |

## Урок 6. Свои команды

Загадка (Коди ошибается): «конструктор умеет отвечать только текстом». Разгадка — E2: в ответе текст, картинка, ссылка.

| Экран | Вид | Что происходит |
|---|---|---|
| h2 | HOOK | угадай: что конструктор может положить в ответ? любой ответ; загадка |
| s1 | SHOW | Custom commands → Create command → /narx → текст → сохранено; строка правила; друг пишет /narx — ответ |
| s2 | LEVEL | «какое имя команды примут?» — 3 раунда |
| s3 | LEVEL | ученик сам создаёт /jadval: кнопки, имя вводом, ответ вводом; друг проверяет |
| s4 | SHOW | ответ картинкой (/manzil — карта) и ссылкой (/sayt) |
| s5 | LEVEL | «текст, картинка или ссылка?» — 3 раунда |
| s6 | LEVEL | /robot с картинкой: имя вводом, картинка из галереи; друг проверяет |
| s7 | LEVEL | «почему бот не ответил?» — 3 раунда (опечатка, без /, не сохранили) |
| e2 | ACHIEVEMENT | разгадка; плашки; дальше — кнопка-сайт и меню |

## Сверка с настоящим Manybot (15.12.2026)

Вживую (Telegram Web заказчика): @Manybot работает. `/start` → «Welcome! Please choose your language.» с кнопками English · Español · Italiano · עברית; после English — «Hello …! Manybot can help you create your own bots. With Manybot you can send out posts to your users, create custom commands and beautiful menus. Use /addbot command to create your first bot.», кнопки Create a New Bot · Help · Tutorials. Это перенесено в Урок 5 дословно (имя в приветствии не показываем).

Дальше без своего бота и токена не пройти, поэтому по инструкциям (Dignited — https://www.dignited.com/25296/how-to-create-telegram-bot-for-telegram-channel/ ; Medium 2021 — https://medium.com/@geethaniharikasabbella/how-to-create-and-use-chatbot-in-telegram-4f9ef6ab2cdb ): /addbot → кнопка «I've copied the API token» → токен → короткое описание или Skip → «Your bot is now ready!»; панель — Custom Commands, Send New Post, Config. Main Menu, Settings; команда — Custom Commands → Create Command → имя с / → ответ → Save. Урок 5 (S4, S5) и Урок 6 (S1, S3, S4, S6) переделаны так; точные слова ответов — примерные.
