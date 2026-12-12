Редактор узбекского · Урок 7 «ИИ» «Как улучшить результат ИИ?» — шаг 2 «В0»
Запуск: 11.12.2026 · тексты к `01-metodist.md` v1. Ключи, которых нет ниже, — прежние (`tools/ai7/ai7.src.jsx`).

## 1. Ответы методисту
1. Оставить «hiyla» — живое слово, Коди хвастается. Звучит в s1 и в fin, в s2 — нет.
2. Порядком работы одной фразой: «Tekshiramiz, aniq tuzatamiz, yana tekshiramiz».

## 2. Замечания
1. «Qolganini o'zgartirma» — в речи в «ёлочках», как в поле.
2. Обращение к ИИ в промпте — на «sen» («o'zgartir», «qo'sh»): так пишут промпты, ученик видит это на экране.

## 3. Тексты

### s1
```
say   → L3("Salom! Shirinliklar do'koni sayti tayyor, faqat narxlar yo'q. Mening hiylam: «yaxshiroq qil» — va tamom! «Yuborish»ni bosing.",
           'Привет! Сайт кондитерской готов, только цен нет. Моя хитрость: «сделай лучше» — и всё! Нажми «Отправить».',
           'Hi! The sweet shop site is ready, only the prices are missing. My trick: “make it better”, and done! Tap “Send”.')
magic → L3("Voy, sayt boshqacha bo'lib qoldi: rang, sarlavha, tartib... Narxlar esa hali ham yo'q!",
           'Ой, сайт стал другим: цвет, заголовок, порядок... А цен всё ещё нет!',
           'Whoa, the site changed: colour, title, order... And there are still no prices!')
done  → L3("Baribir «yaxshiroq qil» desam, nima yomonligini o'zi tushunishi kerak-ku! Siz-chi?",
           'Всё равно: скажу «сделай лучше» — он сам должен понять, что плохо! А ты как думаешь?',
           'Still, if I say “make it better”, it should figure out what’s wrong itself! What do you think?')
```

### s2 (показ «проверка»)
```
say     → L3("Birinchi qadam — natijani tekshirish. Kitob klubining sayti chiroyli, lekin buyurtmaga mosmi?",
             'Первый шаг — проверить результат. Сайт книжного клуба красивый, но совпадает ли с заказом?',
             'Step one: check the result. The book club site is pretty, but does it match the order?')
says[0] → L3("Buyurtmani band-band solishtiramiz: nom bor, jadval bor...", 'Сверяем заказ по пунктам: название есть, расписание есть...', 'We compare the order point by point: name’s there, schedule’s there...')
says[1] → L3("Rang esa boshqa, narxlar yo'q — ikkita ✗.", 'А цвет другой и цен нет — два ✗.', 'But the colour is different and there are no prices: two ✗.')
done    → L3("Endi «yoqmadi» demaymiz — nimani tuzatishni aniq bilamiz.", 'Теперь не говорим «не понравилось» — точно знаем, что исправить.', 'Now we don’t say “I don’t like it”: we know exactly what to fix.')
```
`says[0]`, `says[1]` в голос уходят без значков ✓ ✗ (канон их вырезает); если вырезка оставляет пустую связку — заменить на «nom bor, bloklar bor» / «название есть, блоки есть» / «name’s there, blocks are there».

### s3
```
say → L3("Endi tekshiruvchi — siz. Rasm to'garagi buyurtmasini sayt bilan solishtiring: nima yetishmayapti?",
         'Теперь проверяешь ты. Сравни заказ кружка рисования с сайтом: чего не хватает?',
         'Now you’re the checker. Compare the art club order with the site: what’s missing?')
```

### s5 (показ «qolganini o'zgartirma»)
```
say     → L3("Ikkinchi qadam — ikkinchi prompt. Futbol klubi faqat narxlarni so'radi, qolgani yoqqan.",
             'Второй шаг — второй промпт. Футбольный клуб попросил только цены, остальное понравилось.',
             'Step two: the second prompt. The football club only asked for prices; they liked the rest.')
says[0] → L3("«Narxlarni qo'sh» — narxlar chiqdi, lekin rang va tartib ham o'zgardi!", '«Добавь цены» — цены появились, но поменялись и цвет, и порядок!', '“Add prices”: prices appeared, but the colour and order changed too!')
says[1] → L3("«Qolganini o'zgartirma» qo'shdik — faqat narxlar qo'shildi.", 'Дописали «остальное не меняй» — добавились только цены.', 'We added “don’t change the rest”, and only the prices were added.')
done    → L3("Oldin nimani o'zgartirishni yozamiz, oxirida — «qolganini o'zgartirma».", 'Сначала пишем, что поменять, в конце — «остальное не меняй».', 'First write what to change, and at the end, “don’t change the rest”.')
```

### s6
```
say → L3("Raqs to'garagi sharhlar blokini so'rayapti. Ikkinchi promptni yozing: nima qo'shilsin va qolgani o'zgarmasin.",
         'Танцевальный кружок просит блок отзывов. Напиши второй промпт: что добавить, а остальное не трогать.',
         'The dance club wants a reviews block. Write the second prompt: what to add, and keep the rest the same.')
```

### qz
```
eyebrow → L3("Tezkor tekshiruv", 'Быстрая проверка', 'Quick check')
say     → L3("Tezkor tekshiruv! Qaysi gap aniqroq va qaysi prompt faqat keraklisini o'zgartiradi?",
             'Быстрая проверка! Какая фраза точнее и какой промпт меняет только нужное?',
             'Quick check! Which sentence is more exact, and which prompt changes only what’s needed?')
```

### s8 (показ «что + как»)
```
say     → L3("Uchinchi qadam — nima va qanday. Muzqaymoq do'konida tugma juda kichkina.",
             'Третий шаг — что и как. У магазина мороженого кнопка слишком маленькая.',
             'Step three: what and how. The ice cream shop’s button is way too small.')
says[0] → L3("Faqat «tugmani o'zgartir» — sun'iy intellekt taxmin qildi, tugma baribir kichkina.", 'Только «поменяй кнопку» — ИИ угадывал, кнопка всё равно маленькая.', 'Just “change the button”: the AI guessed, and the button is still small.')
says[1] → L3("«Kattaroq va qizil qil» — endi aniq!", '«Сделай больше и красной» — теперь точно!', '“Make it bigger and red”: now it’s exact!')
says[2] → L3("Ikkinchi promptdan keyin yana tekshiramiz — yana bitta ✗ topildi.", 'После второго промпта снова проверяем — нашёлся ещё один ✗.', 'After the second prompt we check again, and there’s one more ✗.')
says[3] → L3("Uchinchi prompt — endi hammasi ✓.", 'Третий промпт — теперь всё ✓.', 'A third prompt, and now everything’s ✓.')
done    → L3("Tekshiramiz, aniq tuzatamiz, yana tekshiramiz.", 'Проверяем, точно исправляем, снова проверяем.', 'Check, fix it exactly, check again.')
```
В голос `says[2]` и `says[3]` — без значков: «yana bitta kamchilik topildi» / «ещё один недочёт», «hammasi joyida» / «всё на месте».

### s13
```
say → L3("Shirinliklar do'koni hali ham narx kutyapti! «Yaxshiroq qil» o'rniga aniq ikkinchi prompt yozing.",
         'Кондитерская всё ещё ждёт цены! Вместо «сделай лучше» напиши точный второй промпт.',
         'The sweet shop is still waiting for prices! Instead of “make it better”, write an exact second prompt.')
mid → L3("Narxlar chiqdi! Endi yana tekshiring: tugmaga qarang. Uchinchi promptni yozing.",
         'Цены появились! Теперь снова проверь: посмотри на кнопку. Напиши третий промпт.',
         'The prices are there! Now check again: look at the button. Write a third prompt.')
```

### det
```
say → L3("Detektiv o'yini! Saytga va belgilarga qarang: qaysi ikkinchi prompt yuborilgan?",
         'Игра в детектива! Посмотри на сайт и метки: какой второй промпт отправили?',
         'Detective game! Look at the site and the labels: which second prompt was sent?')
```

### s14
```
say → L3("Endi siz! Roblox klubi saytiga qarang: nimasi yoqmadi? Nimani va qanday o'zgartirishni yozing.",
         'Теперь ты! Посмотри на сайт Roblox-клуба: что не нравится? Напиши, что и как поменять.',
         'Your turn! Look at the Roblox club site: what don’t you like? Write what to change and how.')
```

### fin
```
says[0] → L3("Hiylam ishlamadi: «yaxshiroq qil» desam, u nima yomonligini bilmaydi. Nimani va qanday — biz aytamiz!",
             'Моя хитрость не сработала: на «сделай лучше» он не знает, что плохо. Что и как — говорим мы!',
             'My trick didn’t work: with “make it better”, it doesn’t know what’s wrong. We say what and how!')
says[1] → L3("Mana ikkinchi promptingiz va yangi sayt!", 'Вот твой второй промпт и новый сайт!', 'Here’s your second prompt and the new site!')
says[2] → L3("Ish tartibi: tekshiramiz, aniq tuzatamiz, «qolganini o'zgartirma», yana tekshiramiz.", 'Порядок работы: проверяем, точно исправляем, «остальное не меняй», снова проверяем.', 'The routine: check, fix exactly, “don’t change the rest”, check again.')
says[3] → L3("Uyga: haqiqiy sun'iy intellektga ikkinchi prompt yozing. Keyingi dars — yakuniy loyiha!",
             'Дома напиши настоящему ИИ второй промпт. На следующем уроке — финальный проект!',
             'At home, write a second prompt to a real AI. Next lesson: the final project!')
```

**Объём речи:** около 340 слов (было около 950).
