Редактор узбекского · Урок 8 «ИИ» «Финальный ИИ-проект» — шаг 2 «В0»
Запуск: 11.12.2026 · тексты к `01-metodist.md` v1. Ключи, которых нет ниже, — прежние (`tools/ai8/ai8.src.jsx`).

## 1. Ответы методисту
1. Оставить: чай — в s1 и в big, коротко. Это смешно и держит загадку.
2. Нужна: без неё ученик не поймёт, что экран продолжается. 3–5 слов, со словом новой станции.

## 2. Замечания
1. Названия вопросов формулы — в «ёлочках», как на метках.
2. В fin модуль закрывается, следующий модуль — Bootstrap (план курса); называем его одним словом.

## 3. Тексты

### s1
```
say   → L3("Salom! Bugun yakuniy loyiha, men esa choy ichib dam olaman! Robotlar festivaliga bitta qator yozdim. «Yuborish»ni bosing.",
           'Привет! Сегодня финальный проект, а я отдыхаю с чаем! Для фестиваля роботов я написал одну строку. Нажми «Отправить».',
           'Hi! Today’s the final project, and I’m relaxing with tea! I wrote one line for the robot festival. Tap “Send”.')
magic → L3("Voy, bu qaysi festival? Robotlar yo'q, ro'yxatdan o'tish yo'q!",
           'Ой, это какой фестиваль? Ни роботов, ни записи!',
           'Whoa, which festival is this? No robots, no sign-up!')
done  → L3("Baribir asosiy ishni u qiladi, menga tugmani bosish qoladi! Siz-chi, nima deysiz?",
           'Всё равно главную работу делает он, мне только нажать! А ты как думаешь?',
           'Still, it does the main work; I just press the button! What do you think?')
```

### map
```
say  → L3("Yaxshi promptda yettita savol bor. Qani, eslaymiz!", 'В хорошем промпте семь вопросов. Давай вспомним!', 'A good prompt has seven questions. Let’s remember them!')
done → L3("Yo'lda yettita bekat — har birida bitta savol. Ketdik!", 'На пути семь станций — на каждой один вопрос. Поехали!', 'Seven stops on the way, one question at each. Let’s go!')
```

### stA
```
say → L3("Birinchi bekatlar: «Nima?» va «Nega?». Mijozning xabarini o'qing: qanaqa festival?",
         'Первые станции: «Что?» и «Зачем?». Прочитай сообщение клиента: какой фестиваль?',
         'First stops: “What?” and “Why?”. Read the client’s message: what kind of festival?')
mid → L3("Endi «Nega?» — sayt nima qilsin?", 'Теперь «Зачем?» — что должен делать сайт?', 'Now “Why?”: what should the site do?')
```

### stB
```
say → L3("«Kim uchun?» — xabardan yoshini va kimligini toping.", '«Для кого?» — найди в сообщении возраст и кто они.', '“Who for?”: find the age and who they are in the message.')
mid → L3("Endi «Ichida nima?» — bloklarni xabardagi tartibda yozing.", 'Теперь «Что внутри?» — блоки в порядке из сообщения.', 'Now “What’s inside?”: write the blocks in the message’s order.')
```

### stC
```
say → L3("Sayt kiyinadi: «Ko'rinishi?». Qaysi qator mijozga mos?", 'Сайт одевается: «Как выглядит?». Какая строка подходит клиенту?', 'The site gets dressed: “Look?”. Which line suits the client?')
mid → L3("Endi «Qanday ishlaydi?» — qachon, nima va nima bo'ladi.", 'Теперь «Как работает?» — когда, что и что происходит.', 'Now “How does it work?”: when, what and what happens.')
```

### stD
```
say → L3("Oxirgi bekat — «Qoidalar?». Nima majburiy, nima mumkin emas? Xabardan toping.",
         'Последняя станция — «Правила?». Что обязательно, что нельзя? Найди в сообщении.',
         'Last stop: “Rules?”. What’s required, what’s not allowed? Find it in the message.')
```

### big (показ «рост сайта»)
```
say  → L3("Choyim hali sovimadi! Mening bitta qatorimdan boshlab, qatorlaringizni bittalab qo'shamiz.",
          'Мой чай ещё не остыл! Начинаем с моей одной строки и добавляем твои по одной.',
          'My tea isn’t even cold! We start from my single line and add yours one by one.')
done → L3("Har bir savol saytga o'z bo'lagini qo'shadi. Tashlab ketsangiz — sun'iy intellekt taxmin qiladi.",
          'Каждый вопрос добавляет сайту свою часть. Пропустишь — ИИ будет гадать.',
          'Each question adds its own piece to the site. Skip one, and the AI guesses.')
```
Шаги показа — по строкам, отдельных реплик на шаг нет (как в прежнем `big`); если были — каждая не длиннее 6 слов.

### st8
```
say → L3("Maktabga sayt yoqdi, bitta narsa yetishmayapti. Ikkinchi promptni yozing: nima qo'shilsin, qolgani o'zgarmasin.",
         'Школе сайт понравился, не хватает одного. Напиши второй промпт: что добавить, остальное не менять.',
         'The school liked the site, but one thing’s missing. Write a second prompt: what to add, keep the rest.')
```

### det
```
say → L3("Detektiv o'yini! Har bir promptdan bitta qator tushib qolgan. Qaysi biri?",
         'Игра в детектива! Из каждого промпта выпала одна строка. Какая?',
         'Detective game! One line fell out of each prompt. Which one?')
```

### own
```
say → L3("Endi o'z saytingiz — yakuniy loyiha! Xohlagan saytni tanlang va yettita qator yozing.",
         'Теперь твой сайт — финальный проект! Выбери любой сайт и напиши семь строк.',
         'Now your own site, the final project! Pick any site and write all seven lines.')
```

### fin
```
says[0] → L3("Choyni ichib bo'ldim va tushundim: bitta qator — chala sayt. Yettita savol — sizning saytingiz!",
             'Я допил чай и понял: одна строка — недоделанный сайт. Семь вопросов — твой сайт!',
             'I finished my tea and got it: one line makes a half-done site. Seven questions make your site!')
says[1] → L3("Mana yakuniy promptingiz va saytingiz!", 'Вот твой финальный промпт и сайт!', 'Here’s your final prompt and your site!')
says[2] → L3("Siz endi sun'iy intellektga aniq topshiriq yozasiz va natijani yaxshilay olasiz.", 'Теперь ты пишешь ИИ точное задание и умеешь улучшать результат.', 'Now you can write the AI an exact task and improve the result.')
says[3] → L3("Modul tugadi, barakalla! Keyingi modul — Bootstrap.", 'Модуль закончен, молодец! Следующий модуль — Bootstrap.', 'The module is done, well done! Next module: Bootstrap.')
```

**Объём речи:** около 330 слов (было около 900).
