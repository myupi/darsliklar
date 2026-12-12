Редактор узбекского · Урок 4 «ИИ» «Как должен выглядеть сайт?» — шаг 2 «В0»
Запуск: 11.12.2026 · тексты к `01-metodist.md` v1. Ключи, которых нет ниже, — прежние (`tools/ai4/ai4.src.jsx`).

## 1. Ответы методисту
1. Оба оставить: термины новые, «ya'ni» — правило курса.
2. Разгадка — два примера вместо трёх и вывод: «O'yinchilarga neon, buvijonga iliq rang. Sun'iy intellekt faqat yozilganini tushunadi».

## 2. Замечания
1. Бабушка из s9 упоминается в разгадке fin — её сайта в уроке больше нет. Беру «kichkintoylar» (праздник детского сада в s3).
2. «Kibersport» — слово курса, оставляю.

## 3. Тексты

### s1
```
say   → L3("Salom! Kibersport turniridan buyurtma keldi. To'rtta qator tayyor, beshinchisiga «chiroyli bo'lsin» dedim. «Yuborish»ni bosing!",
           'Привет! Заказ от киберспортивного турнира. Четыре строки готовы, в пятой я написал «пусть будет красиво». Нажми «Отправить»!',
           'Hi! An order from an esports tournament. Four lines are ready, and in the fifth I wrote “make it pretty”. Tap “Send”!')
magic → L3("Voy, pushti rang, xuddi gul do'koni! «Taxmin» belgilariga qarang — chiroylini sun'iy intellekt o'zi hal qildi.",
           'Ого, розовый, как цветочный магазин! Посмотри на метки «Догадка» — что красиво, ИИ решил сам.',
           'Whoa, pink, like a flower shop! Look at the “Guess” labels: the AI decided what “pretty” means itself.')
done  → L3("«Chiroyli» desam, hamma bir xil tushunadi-ku! Siz nima deysiz? Bugun beshinchi savol: sayt qanday ko'rinadi?",
           'Скажу «красиво» — все поймут одинаково! Как думаешь? Сегодня пятый вопрос: как выглядит сайт?',
           'If I say “pretty”, everyone understands the same thing! What do you think? Today’s fifth question: how does the site look?')
```

### s2 (показ «настроение»)
```
say     → L3("Uslubdan, ya'ni saytning kayfiyatidan boshlaymiz. Kitob klubi uchun bu qator hozircha bo'sh.",
             'Начнём со стиля, то есть настроения сайта. У книжного клуба эта строка пока пустая.',
             'Let’s start with style, that is, the site’s mood. The book club’s line is still empty.')
says[0] → L3("«Minimalist» — hammasi oppoq va toza, ortiqcha bezak yo'q.", '«Минимализм» — всё белое и чистое, без лишних украшений.', '“Minimalist”: everything is white and clean, no extra decoration.')
says[1] → L3("«Quvnoq va yorqin» — sayt bayramga aylandi!", '«Весёлый и яркий» — сайт стал праздником!', '“Cheerful and bright”: the site turned into a party!')
done    → L3("«Ko'rinishi?»ga eng oldin saytning kayfiyatini yozamiz.", 'В «Как выглядит?» сначала пишем настроение сайта.', 'In “Look?” we write the site’s mood first.')
```

### s3
```
say → L3("Bog'chadan buyurtma: kichkintoylar bayrami. Buyurtmaga qarang-da, «Ko'rinishi?»ga kayfiyatni yozing.",
         'Заказ из детского сада: праздник малышей. Посмотри на заказ и напиши в «Как выглядит?» настроение.',
         'An order from a kindergarten: a party for little ones. Look at the order and write the mood in “Look?”.')
```

### s5 (показ «цвета»)
```
say     → L3("Endi ranglar. Futbol klubida faqat «zamonaviy» yozilgan — ranglarni sun'iy intellekt o'zi tanladi.",
             'Теперь цвета. У футбольного клуба написано только «современный» — цвета ИИ выбрал сам.',
             'Now colours. The football club only says “modern”, so the AI picked the colours itself.')
says[0] → L3("«Ko'k va oq» — sayt ko'k bo'ldi: birinchi yozilgan rang asosiy.", '«Синий и белый» — сайт стал синим: первый цвет главный.', '“Blue and white”: the site turned blue, because the first colour is the main one.')
says[1] → L3("Qizil va sariq — tepasi qizil, tugmalari sariq.", 'Красный и жёлтый — верх красный, кнопки жёлтые.', 'Red and yellow: a red top and yellow buttons.')
says[2] → L3("Qora va oltin — sayt jiddiy va qimmatbaho ko'rinadi!", 'Чёрный и золотой — сайт выглядит серьёзным и дорогим!', 'Black and gold: the site looks serious and fancy!')
done    → L3("Birinchi rang asosiy, ikkinchisi tugmalarga ketadi.", 'Первый цвет — главный, второй уходит на кнопки.', 'The first colour is the main one; the second goes to the buttons.')
```

### s6
```
say → L3("Pitsa do'koni o'z ranglarini aytibdi. Oldin uslubni, keyin ranglarni yozing — qaysi biri birinchi?",
         'Пиццерия назвала свои цвета. Сначала напиши стиль, потом цвета — какой первым?',
         'The pizza shop named its colours. Write the style first, then the colours: which one goes first?')
```

### qz
```
eyebrow → L3("Tezkor tekshiruv", 'Быстрая проверка', 'Quick check')
say     → L3("Tezkor tekshiruv! Qaysi qator aniqroq va qaysi uslub saytga mos?",
             'Быстрая проверка! Какая строка точнее и какой стиль подходит сайту?',
             'Quick check! Which line is more exact, and which style suits the site?')
```

### s8 (показ «форма и шрифт»)
```
say     → L3("Endi mayda narsalar: burchaklar, soyalar va shrift, ya'ni harflarning ko'rinishi.",
             'Теперь мелочи: углы, тени и шрифт — то есть вид букв.',
             'Now the small things: corners, shadows and font, that is, how the letters look.')
says[0] → L3("Yumaloq burchaklar — kartochkalar do'stona bo'ldi.", 'Скруглённые углы — карточки стали дружелюбными.', 'Rounded corners: the cards look friendly.')
says[1] → L3("Katta soyalar — kartochkalar havoda turgandek!", 'Большие тени — карточки будто парят!', 'Big shadows: the cards seem to float!')
says[2] → L3("To'g'ri burchak, soyasiz, kod shrifti — robotlarga mos texnik sayt!", 'Прямые углы, без теней, шрифт кода — технический сайт для роботов!', 'Sharp corners, no shadows, a code font: a techy site for robots!')
done    → L3("Saytning xarakteri shu mayda narsalardan yasaladi.", 'Характер сайта складывается из этих мелочей.', 'A site’s character is made of these small things.')
```

### s10
```
say → L3("Gul do'koniga o'xshagan kibersport saytini tuzatamiz! O'yinchilar nima xohlashini o'qing va «chiroyli bo'lsin» o'rniga aniq yozing.",
         'Чиним киберспорт, похожий на цветочный магазин! Прочитай, чего хотят игроки, и вместо «красиво» напиши точно.',
         'Let’s fix the esports site that looks like a flower shop! Read what the players want and write it exactly instead of “pretty”.')
```

### det
```
say → L3("Detektiv o'yini! Rang, burchak va harflarga qarang: qaysi «Ko'rinishi?» bu saytni yasagan?",
         'Игра в детектива! Посмотри на цвета, углы и буквы: какое «Как выглядит?» сделало сайт?',
         'Detective game! Look at the colours, corners and letters: which “Look?” made this site?')
```

### s14
```
say → L3("Endi o'z saytingiz! Beshala qatorni yozing, «Ko'rinishi?»ga kayfiyatga mos uslub va ranglarni tanlang.",
         'Теперь твой сайт! Напиши пять строк, а в «Как выглядит?» — стиль и цвета под настроение.',
         'Now it’s your site! Write all five lines, and in “Look?” pick a style and colours that fit the mood.')
```

### fin
```
says[0] → L3("Endi bilaman: o'yinchilarga chiroylisi neon, kichkintoylarga — rang-barang bayram. Sun'iy intellekt faqat yozilganini tushunadi!",
             'Теперь я знаю: игрокам красиво — неон, малышам — разноцветный праздник. ИИ понимает только написанное!',
             'Now I know: for players, pretty means neon; for little ones, a colourful party. The AI only understands what’s written!')
says[1] → L3("Mana besh qatorli promptingiz va saytingiz!", 'Вот твой промпт из пяти строк и сайт!', 'Here’s your five-line prompt and your site!')
says[2] → L3("«Ko'rinishi?» — uslub, ranglar, burchaklar, soyalar va shrift. Birinchi rang — asosiy.", '«Как выглядит?» — стиль, цвета, углы, тени и шрифт. Первый цвет — главный.', '“Look?”: style, colours, corners, shadows and font. The first colour is the main one.')
says[3] → L3("Uyga: promptni haqiqiy sun'iy intellektga yuboring. Keyingi dars — sayt qanday ishlaydi?",
             'Дома отправь промпт настоящему ИИ. На следующем уроке — как сайт работает?',
             'At home, send the prompt to a real AI. Next lesson: how does the site work?')
```

**Объём речи:** около 330 слов (было около 930).
