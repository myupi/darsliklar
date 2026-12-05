Редактор узбекского · Урок 13, тексты к правкам после оценки · 04.12.2026 · файлы не менял

Все новые тексты и принятые правки ниже. Апостроф только ASCII. Знаков `+ = ( ) { } ;` в речи нет.

## 1. Новые тексты (раздел 3 решения)

```
C.s3.msgs.quoted → L3("Qo'shtirnoq ichidagi narsa shunchaki matn bo'ladi, u funksiyani chaqirmaydi. Funksiya nomi va qavslar bilan chaqiriladi.", 'В кавычках — просто текст, это не вызов. Функцию вызывают её именем со скобками.', 'Anything in quotes is just text, not a call. You call a function by its name with brackets.')
C.cm.halfParens → L3("Bitta nom qavssiz turibdi: u funksiyani chaqirmaydi. Har bir chaqirishda qavslar bo'lishi kerak.", 'Одно имя стоит без скобок — оно функцию не вызывает. У каждого вызова должны быть скобки.', 'One name has no brackets, so it doesn’t call the function. Every call needs brackets.')
C.s9.msgs.log → L3("console.log o'zi yozyapti, funksiyangiz esa ishlamayapti. O'z funksiyangizni chaqiring: u kamida ikki marta ishlashi kerak.", 'console.log пишет сам, а функция тут не работает. Вызови свою функцию — она должна сработать не меньше двух раз.', 'console.log is writing on its own, and your function isn’t running. Call your function: it has to run at least twice.')
C.s5.say → L3("Endi siz JavaScript bo'lasiz! Kodni qatorma-qator o'qing-da, konsolda nima chiqishini taxmin qiling. Birinchi kodda funksiya tepada turibdi. Men uning xabari birinchi chiqadi, degandim. Qani, o'zingiz o'ylab ko'ring: to'g'ri aytganmidim?", 'Теперь JavaScript — это ты! Прочитай код строка за строкой и угадай, что появится в консоли. В первом коде функция стоит вверху. Я говорил, что её сообщение выйдет первым. Подумай сам: прав ли я был?', 'Now you’re JavaScript! Read the code line by line and guess what the console will show. In the first code, the function is at the top. I said its message would come out first. Think it through yourself: was I right?')
```
- Новый текст пишется в `C.s5.say`: реплика первого раунда сейчас лежит там. Если исполнитель заводит `rounds[0].say`, текст тот же.
- Прежние `s3.halfParens` и `s9.halfParens` удалить: их заменяет общий `C.cm.halfParens`.

### `C.s6.litWhy` — сверено с `S6_ORDER` в `tools/js7/j7.data.jsx`
Места по порядку: 0 — A `function bonus() {`, 1 — B «Daraja tugadi!», 2 — C «+20 tanga», 3 — D `}`.
```
[0] → L3("Funksiya sarlavhadan boshlanadi: function so'zi, nom, qavslar va ochuvchi jingalak qavs.", 'Функция начинается с заголовка: слово function, имя, скобки и открывающая фигурная скобка.', 'A function starts with its header: the word function, the name, brackets and an opening curly brace.')
[1] → L3("Blokda birinchi bo'lib «Daraja tugadi!» xabari turadi: «Kerak» kartochkasida ham u birinchi.", 'Первым в блоке стоит «Уровень пройден!» — на карточке «Нужно» он тоже первый.', 'Level complete! goes first in the block — it’s first on the Goal card too.')
[2] → L3("Keyin sovrin tangalar haqidagi xabar keladi: u blokning ikkinchi qatori bo'ladi.", 'Потом сообщение о призовых монетах — это вторая строка блока.', 'Next comes the message about the prize coins: it’s the block’s second line.')
[3] → L3("Yopuvchi jingalak qavs blokni yopadi, shuning uchun u eng oxirida turadi.", 'Закрывающая фигурная скобка закрывает блок, поэтому она стоит в самом конце.', 'The closing curly brace closes the block, so it goes at the very end.')
```
- В `[2]` нет «+20»: в речи знака «+» быть не должно, поэтому место 2 названо «sovrin tangalar haqidagi xabar» (сообщение о призовых монетах).

### `C.s9.ok` и `okMany`
- `ok` годится для 2–5 вызовов:
  - uz «{n} marta» — без согласования;
  - en «{n} times» — верно при n ≥ 2;
  - ru «Вызовов было {n}» — на слух «вызовов было три», допустимо.
- `okMany` при n > 5 тоже звучит верно. Тексты не меняю.

## 2. Правки из `05-ocenka-uzbek.md`

**Обязательные (1, 5, 6, 7):**
- **1** — `C.s9.say`, последняя фраза: L3("Funksiya sizniki: nomini o'zingiz o'ylab toping!", 'Функция твоя: имя придумай сам!', 'The function is yours: make up its name!')
- **5** — `C.s5.rounds[1].why`: «To'rtinchi qator «Salom!» xabarini chiqardi, beshinchisi o'yin haqidagi xabarni, oltinchisi yana «Salom!» xabarini chiqardi.» RU и EN без изменений.
- **6** — `C.s5.rounds[0].why`: L3("Oldin «1-daraja» chiqdi, keyin chaqirish «Daraja tugadi!» xabarini chiqardi, oxirida «2-daraja» chiqdi.", 'Сначала вышел «Уровень 1», потом вызов вывел «Уровень пройден!», в конце — «Уровень 2».', 'First Level 1 came out, then the call printed Level complete!, and Level 2 came last.')
- **7** — `C.s5.rounds[2].why`: «Faqat «1-daraja» xabari chiqdi: qavssiz nom funksiyani chaqirmaydi.» RU и EN без изменений.

**Беру ещё:**
- **2** — `C.s6.ok`, начало: L3("Mana, funksiya tayyor!", 'Вот и функция готова!', 'There, the function is ready!'). Хвост реплики прежний.
- **3** — `C.e1.say[6]` принимаю с поправкой: начало «Zo'r!», а не «Qoyil!». После правки 12 урок 12 уже начинает итог словом «Qoyil!».
  - Начало: L3("Zo'r!", 'Супер!', 'Awesome!').
  - Конец: L3("Buni keyingi darsda ko'ramiz!", 'Это увидим на следующем уроке!', 'We’ll see that next lesson!').
- **4** — `C.s8.ok`, начало: L3("Hammasi joyiga tushdi!", 'Всё встало на места!', 'Everything’s back in place!')
- **8** — `C.s8.rounds[1].why`: «… ikki xil nom bo'ladi.»
- **9** — `C.s2.help[1]`: «Funksiya aslida nom berilgan blok bo'ladi.» RU и EN не трогал (не читал).
- **10** — `C.s8.fnOk`: «Funksiya to'g'ri yozilgan. Muammo uni chaqiradigan joyda ekan.»
- **11** — `C.s2.steps[1]`: «… xuddi do'stingizni ismini aytib chaqirgandek.»
- **12** — `C.s8.say`: «Voy, ikkinchi darajadan keyin bayram bo'lmadi! Qizil xabar esa yo'q. Buzuq qatorni toping-da, tuzating.»

**Не беру мелочь «Strelkalarga»** в `C.s4.say`. «Ko'rsatkich» ребёнок поймёт как «показатель» или «счёт». «O'q» путается с «осью» и «пулей». «Strelka» в разговорной речи понятна всем.

**Риски длины:** нет, новые строки не длиннее соседних.

**Не проверено:** живое звучание голоса.