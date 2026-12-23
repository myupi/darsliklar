// Тест 5/5 к теме 26 курса React «Что такое API» — один вопрос в формате CRM «JSX savol / test» (19.12.2026).
// Собрано: node tools/webtest/build.mjs react 26 — вручную не править; исходник — tools/webtest/react/t26.jsx,
// набор — tools/aitest/kit.jsx, tools/webtest/web-kit.jsx и react-kit.jsx; страница и консоль — движок курса (tools/webtest/reactcheck.mjs).
import React, { useEffect, useRef, useState } from 'react';
// =============================================================================
// ТЕСТЫ МОДУЛЯ «ИИ» — НАБОР (13.11.2026). Формат — как тесты CRM «JSX savol / test» (образцы заказчика
// ij-d01-test-01…05), дизайн — экраны «Quiz» CoddyCamp LMS (PDF заказчика), фон — в точку, как в уроках.
// Один файл — один вопрос; к уроку — 5 файлов (lessons/ai/NNtK-<slug>.jsx, K = 1…5).
//
// Договор с платформой (как у образцов): props { lang, mode: 'answer' | 'review', initialAnswer, onReady(bool),
// registerCheck(fn), onSubmit(result) }. Тест сообщает, выбран ли ответ (onReady), отдаёт платформе проверку
// (registerCheck); по её кнопке «Tekshirish» — onSubmit({ correct, questionText, studentAnswer, correctAnswer,
// options, meta: { target, ptype, level, tag } }) и отклик в самом тесте: «Barakalla!» с пояснением или «Maslahat»
// с подсказкой (верный вариант при ошибке не подсвечивается). Одна попытка. В review — отправленный ответ, без выбора.
// Своей кнопки «Tekshirish» у теста нет, как у образцов (заказчик, 13.11.2026): её рисует платформа, в просмотрщике —
// эмуляция платформы src/player/QuizShell.jsx. Отклик — плашка под вариантами, как у образцов.
// Языки: uz, ru (как у образцов) и en для просмотрщика.
// Тот же набор — у тестов курсов HTML и CSS (16.11.2026, tools/webtest/): Q.ptype — 'HTML' / 'CSS', Q.mono — варианты-код.
// =============================================================================

const AQ_LETTERS = ['A', 'B', 'C', 'D'];
const AQ_UI = {
  uz: { chip: 'Eslaymiz', ok: 'Barakalla!', hint: 'Maslahat', review: 'Javob allaqachon yuborilgan.', art: 'Rasm' },
  ru: { chip: 'Вспоминаем', ok: 'Молодец!', hint: 'Подсказка', review: 'Ответ уже отправлен.', art: 'Рисунок' },
  en: { chip: 'Let’s recall', ok: 'Well done!', hint: 'Hint', review: 'The answer has already been sent.', art: 'Picture' }
};
// Метки вопросов формулы — те же цвета, что в уроках модуля.
const AQ_FORMULA = [
  { uz: 'Nima?', ru: 'Что?', en: 'What?', c: '#FA4F28', bg: '#FFF1EC' },
  { uz: 'Nega?', ru: 'Зачем?', en: 'Why?', c: '#7C3AED', bg: '#F3EEFF' },
  { uz: 'Kim uchun?', ru: 'Для кого?', en: 'For whom?', c: '#0D9488', bg: '#E6F7F5' },
  { uz: 'Ichida nima?', ru: 'Что внутри?', en: 'What’s inside?', c: '#DB2777', bg: '#FDECF4' },
  { uz: "Ko'rinishi?", ru: 'Как выглядит?', en: 'How it looks?', c: '#65A30D', bg: '#F0F8E4' },
  { uz: 'Qanday ishlaydi?', ru: 'Как ведёт себя?', en: 'How it behaves?', c: '#B45309', bg: '#FEF3E2' },
  { uz: 'Qoidalar?', ru: 'Какие правила?', en: 'What rules?', c: '#BE123C', bg: '#FDEBEF' }
];

// ── КАРТИНКИ ВОПРОСА (лёгкие, без движка уроков) ──
// Короткая запись текста на трёх языках в данных вопроса: const T = aqL(L); T('uz', 'ru', 'en').
const aqL = (L) => (uz, ru, en) => (L === 'ru' ? ru : L === 'en' ? en : uz);
// Поле промпта: rows — [{ q: номер вопроса формулы, t: текст | null (пустая строка «…») }]
// или своя метка { lab, c, bg, t } — например, «1-prompt», «2-prompt» урока 7.
function AqPrompt({ L, rows }) {
  return (
    <div className="aq-prompt">
      {rows.map((r, i) => {
        const f = r.lab ? { c: r.c || '#475569', bg: r.bg || '#F1F5F9' } : AQ_FORMULA[r.q];
        return (
          <div key={i} className="aq-pl">
            <span className="aq-pq" style={{ background: f.c }}>{r.lab || f[L] || f.ru}</span>
            {r.t ? <span className="aq-pv" style={{ background: f.bg, color: f.c }}>{r.t}</span> : <span className="aq-pe">…</span>}
          </div>
        );
      })}
    </div>
  );
}
// Окно браузера — как в уроках модуля (Chrome: вкладка с названием, кнопки окна, адресная строка index.html).
// Сайт внутри — того же вида, что собирает ИИ в уроках (aiSite, tools/ai1/ai1-kit.jsx): меню, баннер с градиентом,
// главная кнопка, карточки, раздел цели, подвал. Страница рисуется в ширину 800 px (на телефоне — 390 px, мобильная
// версия, 480 px) и уменьшается под окно, как в уроках; сайт виден целиком, без прокрутки внутри окна.
// site: { title, em, nav: [3], badge, sub, cta, cards: [{ ic, h, p }], goal: { h, fields: [], btn } | null, foot, noFoot, focus, c, c2, bg }
function AqBrowser({ title, children, phone, compact, innerRef, style, url }) {   // url — адрес строки (тесты React: localhost:5173); без него — index.html
  return (
    <div ref={innerRef} style={style} className={'aq-br' + (phone ? ' is-phone' : '') + (compact ? ' is-compact' : '')}>
      <div className="aq-br-bar">
        <span className="aq-br-tab"><i className="aq-br-fav" /><span className="aq-br-tt">{title}</span><i className="aq-br-x" /></span>
        <i className="aq-br-plus" />
        <span className="aq-br-win"><i className="aq-w-min" /><i className="aq-w-max" /><i className="aq-br-x" /></span>
      </div>
      <div className="aq-br-tool"><span className="aq-br-ar">‹ ›</span><span className="aq-br-url"><i className="aq-br-lock" />{url || 'index.html'}</span></div>
      <div className="aq-br-body">{children}</div>
    </div>
  );
}
// Расширения сайта для вопросов уроков 2–7 (всё необязательно):
//   font — свой шрифт; dark — тёмная страница; radius / shadow ('big' | 'none') — форма карточек; heroBg — свой фон баннера;
//   btn / btnFg — свой цвет кнопок (второй цвет «Ko'rinishi?»); oneBtn — одна кнопка (без кнопки в меню); mobile — телефон (390 px, ☰), bottomBtn — кнопка внизу экрана телефона;
//   info — строка сведений под баннером [{ t, guess }]; blocks — блоки [{ h, items: [{ t, p, guess }], mark }];
//   extras — что ИИ добавил сам { popup, sale, chat }; cursor — 'hover' | 'click' над главной кнопкой; ctaHot — вид
//   кнопки под мышкой { bg, scale }; ctaBig — кнопка всегда огромная; toast — сообщение после нажатия;
//   marks — метки { hero: { t, c }, cta: { t, c }, info: { t, c }, extras: { t, c } }; у блока — свой mark.
function AqPin({ m }) { return m ? <i className="pin" style={{ background: m.c || '#475569' }}>{m.t}</i> : null; }
function AqCursor({ click }) {
  return (
    <span className={'cur' + (click ? ' is-click' : '')} aria-hidden="true">
      {click ? <i className="ring" /> : null}
      <svg viewBox="0 0 24 24"><path d="M5 2.5v17.2l4.6-4.4 3 6.6 2.9-1.3-3-6.5h6.4z" fill="#fff" stroke="#111827" strokeWidth="1.6" strokeLinejoin="round" /></svg>
    </span>
  );
}
// Свободная высота под картинку вопроса: высота .aq-main без отступов и без всех остальных частей (заголовок, варианты,
// плашка). Экран теста не прокручивается (заказчик, 13.11.2026: «нигде не должен быть скрола»): картинка берёт, что осталось.
function aqFree(el) {
  const vis = el && el.closest('.aq-vis'); const main = el && el.closest('.aq-main');
  if (!vis || !main) return null;
  const px = (v) => parseFloat(v) || 0;
  const cs = getComputedStyle(main);
  let free = main.clientHeight - px(cs.paddingTop) - px(cs.paddingBottom);
  const vs = getComputedStyle(vis);
  free -= px(vs.marginTop) + px(vs.marginBottom);
  if (cs.display !== 'grid') {
    for (const ch of main.children) {
      if (ch === vis || ch.tagName === 'STYLE') continue;
      const c = getComputedStyle(ch);
      if (c.display === 'none' || c.position === 'absolute') continue;
      free -= ch.offsetHeight + px(c.marginTop) + px(c.marginBottom);
    }
  }
  return { free: Math.max(0, Math.floor(free)), width: vis.clientWidth, wide: cs.display === 'grid' };
}
// Пересчёт при смене размера окна и когда появляется плашка ответа.
function useAqFit(ref, deps) {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const main = ref.current && ref.current.closest('.aq-main');
    if (!main) return undefined;
    let raf = 0;
    const bump = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => setTick((t) => t + 1)); };
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(bump) : null;
    if (ro) { ro.observe(main); Array.prototype.forEach.call(main.children, (c) => ro.observe(c)); }
    const mo = typeof MutationObserver !== 'undefined' ? new MutationObserver(() => { if (ro) Array.prototype.forEach.call(main.children, (c) => ro.observe(c)); bump(); }) : null;
    if (mo) mo.observe(main, { childList: true });
    window.addEventListener('resize', bump);
    return () => { cancelAnimationFrame(raf); if (ro) ro.disconnect(); if (mo) mo.disconnect(); window.removeEventListener('resize', bump); };
  }, deps); // eslint-disable-line react-hooks/exhaustive-deps
  return tick;
}
// Сайт в окне. Масштаб — по ширине и по свободной высоте; если по высоте сайт стал бы мельче читаемого, окно показывает
// его часть — от элемента S.focus (селектор внутри страницы: '.blk', '.info', '.goal', '.cards' …), как в уроках на телефоне.
// @IKONKALAR-E@ — рисунки вместо эмодзи сайтов «ИИ» (09.12.2026); вставляет node tools/ikonkalar/build.mjs.
const EMO_SVG = {"asbob":"<path d=\"M14 50L38 26\" stroke=\"#64748B\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M36 14a10 10 0 0 0 14 14l-6-6 0-8z\" fill=\"#94A3B8\" stroke=\"#475569\" stroke-width=\"2\"/><path d=\"M48 50L24 26\" stroke=\"#FA4F28\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M14 14l8 2 4 8-6 2-8-4z\" fill=\"#475569\"/>","avatar":"<circle cx=\"32\" cy=\"32\" r=\"30\" fill=\"#FFCC80\"/><path d=\"M12 54c3-10 11-15 20-15s17 5 20 15a30 30 0 0 1-40 0z\" fill=\"#FA4F28\"/><circle cx=\"32\" cy=\"27\" r=\"12\" fill=\"#FDE3C8\"/><path d=\"M20 25c0-8 6-13 12-13s12 5 12 13c-3-4-8-6-12-6s-9 2-12 6z\" fill=\"#5B3A1E\"/><circle cx=\"27.5\" cy=\"28\" r=\"1.8\" fill=\"#3F2A16\"/><circle cx=\"36.5\" cy=\"28\" r=\"1.8\" fill=\"#3F2A16\"/><path d=\"M28 33c2 2 6 2 8 0\" stroke=\"#3F2A16\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>","belgi":"<circle cx=\"32\" cy=\"32\" r=\"27\" fill=\"#22C55E\"/><path d=\"M19 33l9 9 18-19\" fill=\"none\" stroke=\"#FFF\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>","chat":"<path d=\"M10 10h44a5 5 0 0 1 5 5v24a5 5 0 0 1-5 5H28l-12 10v-10h-6a5 5 0 0 1-5-5V15a5 5 0 0 1 5-5z\" fill=\"#FA4F28\"/><g fill=\"#FFF\"><circle cx=\"21\" cy=\"27\" r=\"3.5\"/><circle cx=\"32\" cy=\"27\" r=\"3.5\"/><circle cx=\"43\" cy=\"27\" r=\"3.5\"/></g>","gul":"<path d=\"M32 36v24\" stroke=\"#16A34A\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M32 50c-8-1-12-6-12-11 6 0 11 4 12 11zM32 46c7-1 11-6 11-10-5 0-10 4-11 10z\" fill=\"#22C55E\"/><g fill=\"#F472B6\"><circle cx=\"32\" cy=\"12\" r=\"8\"/><circle cx=\"43\" cy=\"20\" r=\"8\"/><circle cx=\"39\" cy=\"32\" r=\"8\"/><circle cx=\"25\" cy=\"32\" r=\"8\"/><circle cx=\"21\" cy=\"20\" r=\"8\"/></g><circle cx=\"32\" cy=\"23\" r=\"6\" fill=\"#FBBF24\"/>","joy":"<path d=\"M32 60C20 45 12 34 12 24a20 20 0 0 1 40 0c0 10-8 21-20 36z\" fill=\"#EF4444\" stroke=\"#B91C1C\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"32\" cy=\"24\" r=\"8\" fill=\"#FFF\"/>","kalendar":"<rect x=\"8\" y=\"12\" width=\"48\" height=\"44\" rx=\"6\" fill=\"#FFF\" stroke=\"#475569\" stroke-width=\"2.5\"/><path d=\"M8 18a6 6 0 0 1 6-6h36a6 6 0 0 1 6 6v8H8z\" fill=\"#EF4444\"/><path d=\"M20 6v12M44 6v12\" stroke=\"#475569\" stroke-width=\"4\" stroke-linecap=\"round\"/><g fill=\"#94A3B8\"><rect x=\"16\" y=\"32\" width=\"7\" height=\"6\" rx=\"1\"/><rect x=\"29\" y=\"32\" width=\"7\" height=\"6\" rx=\"1\"/><rect x=\"42\" y=\"32\" width=\"7\" height=\"6\" rx=\"1\"/><rect x=\"16\" y=\"43\" width=\"7\" height=\"6\" rx=\"1\"/><rect x=\"29\" y=\"43\" width=\"7\" height=\"6\" rx=\"1\"/></g><rect x=\"42\" y=\"43\" width=\"7\" height=\"6\" rx=\"1\" fill=\"#FA4F28\"/>","kitob":"<path d=\"M8 12c8-3 17-3 24 3v41c-7-6-16-6-24-3z\" fill=\"#3B82F6\"/><path d=\"M56 12c-8-3-17-3-24 3v41c7-6 16-6 24-3z\" fill=\"#60A5FA\"/><path d=\"M14 22c5-1 9-1 13 1M14 30c5-1 9-1 13 1M37 23c4-2 8-2 13-1M37 31c4-2 8-2 13-1\" stroke=\"#DBEAFE\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>","kompyuter":"<rect x=\"10\" y=\"10\" width=\"44\" height=\"30\" rx=\"3\" fill=\"#1E293B\"/><rect x=\"14\" y=\"14\" width=\"36\" height=\"22\" fill=\"#38BDF8\"/><path d=\"M4 46h56l-4 8H8z\" fill=\"#94A3B8\"/><path d=\"M26 50h12\" stroke=\"#475569\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>","kubok":"<path d=\"M20 10h24v14c0 9-5 16-12 16s-12-7-12-16z\" fill=\"#FBBF24\" stroke=\"#B45309\" stroke-width=\"2.5\"/><path d=\"M20 16h-8c0 8 4 12 9 13M44 16h8c0 8-4 12-9 13\" fill=\"none\" stroke=\"#B45309\" stroke-width=\"2.5\"/><rect x=\"28\" y=\"40\" width=\"8\" height=\"8\" fill=\"#D97706\"/><rect x=\"18\" y=\"48\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#92400E\"/><path d=\"M32 16l2 4 4 .5-3 3 1 4-4-2-4 2 1-4-3-3 4-.5z\" fill=\"#FFF\"/>","mold":"<path d=\"M32 6C17 6 6 17 6 30c0 12 9 19 17 17 5-1 5 4 3 7-2 4 2 6 7 6 15 0 25-13 25-28C58 18 47 6 32 6z\" fill=\"#FDE68A\" stroke=\"#B45309\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"20\" cy=\"26\" r=\"5\" fill=\"#EF4444\"/><circle cx=\"31\" cy=\"17\" r=\"5\" fill=\"#3B82F6\"/><circle cx=\"44\" cy=\"22\" r=\"5\" fill=\"#22C55E\"/><circle cx=\"46\" cy=\"37\" r=\"5\" fill=\"#A855F7\"/>","murabbiy":"<rect x=\"34\" y=\"8\" width=\"26\" height=\"18\" rx=\"2\" fill=\"#15803D\" stroke=\"#14532D\" stroke-width=\"2\"/><path d=\"M39 14h12M39 19h8\" stroke=\"#DCFCE7\" stroke-width=\"2\"/><circle cx=\"22\" cy=\"22\" r=\"10\" fill=\"#FDE3C8\"/><path d=\"M12 20c0-7 5-10 10-10s10 3 10 10c-3-3-6-4-10-4s-7 1-10 4z\" fill=\"#3F2A16\"/><path d=\"M6 58c0-12 7-20 16-20s16 8 16 20z\" fill=\"#3B82F6\"/><path d=\"M30 44l10-12\" stroke=\"#FDE3C8\" stroke-width=\"4\" stroke-linecap=\"round\"/>","oyin":"<path d=\"M18 18h28c8 0 13 8 14 20 1 9-3 14-8 14-4 0-6-4-9-8H21c-3 4-5 8-9 8-5 0-9-5-8-14 1-12 6-20 14-20z\" fill=\"#334155\"/><path d=\"M19 27v12M13 33h12\" stroke=\"#FFF\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"43\" cy=\"29\" r=\"3.5\" fill=\"#22C55E\"/><circle cx=\"49\" cy=\"35\" r=\"3.5\" fill=\"#EF4444\"/>","rasm":"<rect x=\"6\" y=\"10\" width=\"52\" height=\"44\" rx=\"5\" fill=\"#E0F2FE\" stroke=\"#475569\" stroke-width=\"2.5\"/><circle cx=\"44\" cy=\"23\" r=\"5\" fill=\"#FBBF24\"/><path d=\"M8 50l16-20 12 13 7-7 13 14v1a3 3 0 0 1-3 3H11a3 3 0 0 1-3-3z\" fill=\"#22C55E\"/>","robot":"<path d=\"M32 6v8\" stroke=\"#475569\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"6\" r=\"3.5\" fill=\"#FA4F28\"/><rect x=\"12\" y=\"14\" width=\"40\" height=\"30\" rx=\"8\" fill=\"#CBD5E1\" stroke=\"#475569\" stroke-width=\"2.5\"/><circle cx=\"24\" cy=\"28\" r=\"5\" fill=\"#38BDF8\"/><circle cx=\"40\" cy=\"28\" r=\"5\" fill=\"#38BDF8\"/><rect x=\"24\" y=\"36\" width=\"16\" height=\"3\" rx=\"1.5\" fill=\"#475569\"/><rect x=\"18\" y=\"46\" width=\"28\" height=\"14\" rx=\"4\" fill=\"#94A3B8\"/>","shaxmat":"<circle cx=\"32\" cy=\"14\" r=\"8\" fill=\"#1E293B\"/><path d=\"M26 22h12l3 20H23z\" fill=\"#1E293B\"/><rect x=\"16\" y=\"44\" width=\"32\" height=\"10\" rx=\"3\" fill=\"#334155\"/><path d=\"M21 42h22\" stroke=\"#475569\" stroke-width=\"4\" stroke-linecap=\"round\"/>","sovga":"<rect x=\"9\" y=\"26\" width=\"46\" height=\"30\" rx=\"3\" fill=\"#EF4444\"/><rect x=\"6\" y=\"18\" width=\"52\" height=\"11\" rx=\"3\" fill=\"#F87171\"/><rect x=\"28\" y=\"18\" width=\"8\" height=\"38\" fill=\"#FBBF24\"/><path d=\"M32 18c-4-9-14-11-14-5s10 5 14 5zM32 18c4-9 14-11 14-5s-10 5-14 5z\" fill=\"none\" stroke=\"#FBBF24\" stroke-width=\"4\" stroke-linejoin=\"round\"/>","suv":"<path d=\"M4 26c7-7 14-7 21 0s14 7 21 0 11-7 14-4v10c-3-3-7-3-14 4s-14 7-21 0-14-7-21 0z\" fill=\"#38BDF8\"/><path d=\"M4 42c7-7 14-7 21 0s14 7 21 0 11-7 14-4v14H4z\" fill=\"#0284C7\"/>","telefon":"<path d=\"M17 6c4-1 7 2 9 8l2 6c1 3-1 5-4 7 2 6 7 11 13 13 2-3 4-5 7-4l6 2c6 2 9 5 8 9-1 6-6 10-12 10C29 57 7 35 7 18 7 12 11 7 17 6z\" fill=\"#22C55E\" stroke=\"#15803D\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>","top":"<circle cx=\"32\" cy=\"32\" r=\"26\" fill=\"#FFF\" stroke=\"#111827\" stroke-width=\"2.5\"/><path d=\"M32 22l9.5 7-3.6 11.2H26.1L22.5 29z\" fill=\"#111827\"/><path d=\"M32 22v-8M41.5 29l7.6-2.5M37.9 40.2l4.7 6.5M26.1 40.2l-4.7 6.5M22.5 29l-7.6-2.5\" stroke=\"#111827\" stroke-width=\"2\"/><path d=\"M26 7.5l6 6.5 6-6.5a26 26 0 0 0-12 0zM49.1 26.5l8.3 3.6a26 26 0 0 0-3.7-11.4zM42.6 46.7l.4 9a26 26 0 0 0 9.7-7.2zM21.4 46.7l-10.1 1.8a26 26 0 0 0 9.7 7.2zM14.9 26.5L10.3 18.7a26 26 0 0 0-3.7 11.4z\" fill=\"#111827\"/>","xat":"<rect x=\"6\" y=\"14\" width=\"52\" height=\"36\" rx=\"5\" fill=\"#FFF\" stroke=\"#475569\" stroke-width=\"2.5\"/><path d=\"M8 17l24 19 24-19\" fill=\"none\" stroke=\"#FA4F28\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/>"};
const EMO_MAP = {"✅":"belgi","✔":"belgi","📞":"telefon","📱":"telefon","📍":"joy","🗺":"joy","🗓":"kalendar","📅":"kalendar","🖼":"rasm","📸":"rasm","🎬":"rasm","🏺":"rasm","🎁":"sovga","🧸":"sovga","📚":"kitob","📖":"kitob","📘":"kitob","📗":"kitob","📜":"kitob","📋":"kitob","📊":"kitob","🎮":"oyin","🕹":"oyin","👾":"oyin","🎨":"mold","🖌":"mold","✏":"mold","🏊":"suv","🌊":"suv","🏖":"suv","♟":"shaxmat","🌷":"gul","🌸":"gul","💐":"gul","💻":"kompyuter","📺":"kompyuter","✉":"xat","💬":"chat","⚽":"top","🏀":"top","🎾":"top","🛝":"top","🤖":"robot","🏆":"kubok","🏅":"kubok","🔧":"asbob","📐":"asbob","🧱":"asbob","👩‍🏫":"murabbiy","🧑‍🏫":"murabbiy","👨‍🏫":"murabbiy","🧑‍🍳":"avatar","👩‍🍳":"avatar","👧":"avatar","👥":"avatar","🦸":"avatar","👉":null};
// @/IKONKALAR-E@
// Эмодзи на сайтах «ИИ» → рисунки (09.12.2026: «давай уберем в целом и это и эмодзи»). \u2630 \u2713 \u2715 \u2717 — текст, не эмодзи.
const EMO_RE = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B50}\u{2B55}]\uFE0F?(?:\u200D[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]\uFE0F?)*/gu;
const emoSplit = (s) => {
  const str = String(s); const out = []; let last = 0; let hit = false;
  str.replace(EMO_RE, (m, off) => {
    const key = m.replace(/\uFE0F/g, '');
    if (/^[\u2630\u2713\u2715\u2717]$/.test(key)) return m;
    hit = true;
    let a = str.slice(last, off);
    const name = EMO_MAP[key] || EMO_MAP[key.split('\u200D')[0]] || null;
    if (!name && !a.trim() && out.length === 0) a = '';
    if (a) out.push(a);
    if (name) out.push({ emo: name });
    last = off + m.length;
    if (!name && str.charAt(last) === ' ' && (!a || /\s$/.test(a))) last += 1;
    return m;
  });
  if (!hit) return null;
  if (last < str.length) out.push(str.slice(last));
  return out;
};
const EMO_URI = {};
const emoSrc = (n) => EMO_URI[n] || (EMO_URI[n] = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">' + (EMO_SVG[n] || '') + '</svg>'));
const EMO_ST = { width: '1em', height: '1em', verticalAlign: '-0.15em', display: 'inline-block' };
const emoR = (s, key) => {
  if (typeof s !== 'string') return s;
  const p = emoSplit(s);
  if (!p) return s;
  return p.map((x, i) => (typeof x === 'string' ? x : React.createElement('img', { key: (key || 'e') + i, className: 'emo', src: emoSrc(x.emo), alt: '', draggable: false, style: EMO_ST })));
};

function AqSite({ site }) {
  const S = site;
  const frame = useRef(null);
  const docRef = useRef(null);
  const tick = useAqFit(frame, [site]);
  const [fit, setFit] = useState(null);
  useEffect(() => {
    const f = aqFree(frame.current); const doc = docRef.current;
    if (!f || !doc) return;
    const phone = !!S.mobile;
    const narrow = !f.wide && f.width < 560;
    const vw = phone ? 390 : narrow ? 480 : 800;
    const maxW = phone ? Math.min(f.width, 300) : Math.min(f.width, f.wide ? 640 : 520);
    // Высота полос Chrome — по самим полосам: у спрятанного окна высота 0, разность уходила в минус, и окно после ответа
    // мигало «спрятано — показано обрезанным» (тест 03t4 на 360×640; 16.11.2026).
    const barEl = frame.current.querySelector('.aq-br-bar'); const toolEl = frame.current.querySelector('.aq-br-tool');
    let chrome = ((barEl && barEl.offsetHeight) || 31) + ((toolEl && toolEl.offsetHeight) || 0);
    // Телефон и тесно (после ответа на маленьком экране): полоса вкладки прячется — всё место сайту (03t4, 16.11.2026).
    const compact = narrow && f.free - chrome < 90;
    if (compact) chrome = 0;
    const docH = doc.offsetHeight;
    const kW = maxW / vw, kH = (f.free - chrome) / docH;
    const kMin = Math.min(kW, phone ? 0.62 : narrow ? 0.6 : 0.42);   // мельче — текст сайта не прочитать
    const k = Math.max(Math.min(kW, kH), kMin);
    const fullH = Math.round(docH * k);
    const viewH = Math.max(0, Math.min(fullH, f.free - chrome));
    let off = 0;
    if (viewH < fullH && S.focus) {
      const el = doc.querySelector(S.focus);
      if (el) off = Math.min(fullH - viewH, Math.max(0, Math.round((el.offsetTop - 8) * k)));
    }
    const next = { vw, k, viewH, off, compact, hide: viewH < 56 };   // полоса от focus в 56+ px ещё читается (03t4 после ответа; 16.11.2026)
    setFit((p) => (p && p.vw === next.vw && Math.abs(p.k - next.k) < 0.002 && p.viewH === next.viewH && p.off === next.off && p.hide === next.hide && p.compact === next.compact ? p : next));
  }, [tick, site, fit && fit.vw]); // eslint-disable-line react-hooks/exhaustive-deps
  const vw = fit ? fit.vw : (S.mobile ? 390 : 800);
  const k = fit ? fit.k : 0;
  const vars = { '--c': S.c, '--c2': S.c2, '--bg': S.bg, '--rad': (S.radius != null ? S.radius : 16) + 'px' };
  if (S.font) vars.fontFamily = S.font;
  if (S.heroBg) vars['--hero'] = S.heroBg;
  if (S.btn) { vars['--btn'] = S.btn; vars['--btnfg'] = S.btnFg || '#1F2937'; }
  const M = S.marks || {};
  const cls = 'aq-doc' + (vw < 600 ? ' is-m' : '') + (S.dark ? ' is-dark' : '') + (S.shadow === 'big' ? ' sh-big' : S.shadow === 'none' ? ' sh-none' : '') + (S.heroBg ? ' has-hero' : '') + (S.btn ? ' has-btn' : '');
  const hot = S.cursor === 'hover' && S.ctaHot ? { background: S.ctaHot.bg || undefined, color: S.ctaHot.fg || undefined, transform: 'scale(' + (S.ctaHot.scale || 1) + ')' } : null;
  return (
    <AqBrowser title={S.title} phone={!!S.mobile} compact={!!(fit && fit.compact)} innerRef={frame} style={fit ? { width: Math.round(vw * k), visibility: fit.hide ? 'hidden' : 'visible', height: fit.hide ? 0 : undefined } : { visibility: 'hidden' }}>
      <div className="aq-page" style={{ height: fit ? fit.viewH : 1 }}>
        <div className="aq-scale" style={{ transform: fit ? 'translateY(' + -fit.off + 'px)' : undefined }}>
          <div ref={docRef} className={cls} style={Object.assign({ width: vw, transform: 'scale(' + (k || 1) + ')' }, vars)}>
            <div className="nav"><span className="logo">{emoR(S.em + ' ' + S.title.split(/\s+/).slice(0, 2).join(' '), 'lg')}</span>
              {S.mobile ? <span className="burger">☰</span> : <><div className="links">{S.nav.map((x, i) => <span key={i}>{emoR(x)}</span>)}</div>{S.oneBtn ? <span /> : <span className="navbtn">{emoR(S.cta)}</span>}</>}</div>
            <div className="hero">
              {S.badge ? <span className="badge">{emoR(S.badge)}</span> : null}<h1 className="title">{emoR(S.title)}</h1>{S.sub ? <p className="sub">{emoR(S.sub)}</p> : null}
              <span className="cta-w"><button type="button" tabIndex={-1} className={'cta' + (S.ctaBig ? ' is-big' : '')} style={hot || undefined}>{emoR(S.cta)}</button>{S.cursor ? <AqCursor click={S.cursor === 'click'} /> : null}<AqPin m={M.cta} /></span>
              {S.toast ? <div className="toast">{emoR(S.toast)}</div> : null}
              {S.extras && S.extras.sale ? <span className="sale">{emoR(S.extras.sale)}</span> : null}
              <AqPin m={M.hero} />
            </div>
            {S.info && S.info.length ? <div className="info">{S.info.map((x, i) => <span key={i} className={x.guess ? 'is-guess' : ''}>{emoR(x.t)}{x.guess ? <i className="tx">{x.guess}</i> : null}</span>)}<AqPin m={M.info} /></div> : null}
            {S.cards && S.cards.length ? <div className="cards">{S.cards.map((c, i) => <div key={i} className="card"><div className="ic">{emoR(c.ic)}</div><h3 className="ch">{emoR(c.h)}</h3><p className="cp">{emoR(c.p)}</p></div>)}</div> : null}
            {(S.blocks || []).map((b, i) => (
              <div key={i} className="blk"><h2 className="bh">{emoR(b.h)}</h2>
                <div className="row3">{b.items.map((x, j) => <div key={j} className={'it' + (x.wide ? ' wide' : '')}>{x.ic ? <div className="ic">{emoR(x.ic)}</div> : null}{emoR(x.t)}{x.p ? <p className="pr">{emoR(x.p)}{x.guess ? <i className="tx">{x.guess}</i> : null}</p> : x.guess ? <i className="tx">{x.guess}</i> : null}</div>)}</div>
                <AqPin m={b.mark} /></div>
            ))}
            {S.goal ? <div className="goal"><h2 className="gh">{emoR(S.goal.h)}</h2>{S.goal.fields.map((x, i) => <div key={i} className="inp">{emoR(x)}</div>)}<button type="button" tabIndex={-1} className="btn2">{emoR(S.goal.btn)}</button></div> : null}
            {S.bottomBtn ? <div className="bottom"><span>{emoR(S.bottomBtn)}</span></div> : null}
            {S.noFoot ? null : <div className="foot">{emoR('© 2026 ' + S.title + '. ' + S.foot, 'ft')}</div>}
            {S.extras && S.extras.popup ? <div className="popup"><b>{S.extras.popup}</b><span className="inp">{emoR('✉ email', 'em')}</span><AqPin m={M.extras} /></div> : null}
            {S.extras && S.extras.chat ? <span className="chat">{emoR('💬', 'ch')}</span> : null}
          </div>
        </div>
      </div>
    </AqBrowser>
  );
}
// Сообщение клиента — облачко.
function AqMsg({ who, text }) {
  return <div className="aq-msg"><b>{who}</b><span>{text}</span></div>;
}

// ── ВОПРОС ──
// Высота теста — по месту, которое платформа оставила (заказчик, 17.11.2026: «платформа сама ставит верхнюю и нижнюю часть,
// у меня в тестах появляется скролл»). В CRM над тестом — шапка платформы, под ним — её «Tekshirish»; «весь экран минус 80 px»
// оказывался выше свободного места. Тест меряет, где он начинается, оставляет снизу место кнопке и, если страница или
// прокручиваемый родитель всё равно выходят за экран, ужимается ровно на этот хвост. В просмотрщике высоту задаёт QuizShell
// (--aq-h) — там не трогаем.
const AQ_RESERVE = 80, AQ_MIN = 240;
// Сколько низа окна закрывает платформа: её панель «Tekshirish», а после ответа — «Noto'g'ri javob» / монеты + «Keyingisi»
// (на ноутбуке 130–250 px). Снизу вверх ищем первую точку, где под пальцем уже сам тест или его фон (LMS, 17.11.2026).
function aqCover(el) {
  const D = el.ownerDocument, W = D.defaultView;
  if (!D.elementFromPoint) return 0;
  const r = el.getBoundingClientRect();
  let cover = 0;
  for (const x of [r.left + r.width * 0.5, r.left + 30, r.right - 30]) {
    if (x < 1 || x > W.innerWidth - 1) continue;
    for (let y = W.innerHeight - 2; y > W.innerHeight * 0.3; y -= 4) {
      const hit = D.elementFromPoint(x, y);
      if (!hit) break;
      if (el.contains(hit) || hit.contains(el)) { cover = Math.max(cover, W.innerHeight - 2 - y); break; }
    }
  }
  return cover;
}
// Высота теста — от его верха до низа окна минус панель платформы; пересчёт при смене окна и после ответа (панель растёт).
// low — ноутбук с низким окном: раскладка плотнее (.aq.is-low). ver растёт, когда высота поменялась.
// Платформа может держать тест в окне (iframe), высоту которого подгоняет под его содержимое (страница ученика
// go.junior-it.uz, 01.12.2026): тогда «до низа окна минус 80 px» каждый раз отнимает 80 px, тест съёживается до 240 px,
// картинка прячется, а варианты C–D уходят за край — верный ответ не нажать. Признак такого окна: оно ровно по
// документу, а под тестом нет оставленного места. Тогда высота — по содержимому, а не по окну.
// И в любом окне тест не ниже вопроса, вариантов и плашки без картинки: варианты не обрезаются никогда.
function aqRest(el) {   // высота всего, кроме картинки: шапка, вопрос, варианты, плашка, отступы
  const m = el.querySelector('.aq-main');
  if (!m) return AQ_MIN;
  const W = el.ownerDocument.defaultView, cs = W.getComputedStyle(m);
  let h = (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0);
  Array.prototype.forEach.call(m.children, (c) => {
    if (c.classList.contains('aq-vis') || c.tagName === 'STYLE') return;
    const s = W.getComputedStyle(c);
    if (s.display === 'none') return;
    h += c.offsetHeight + (parseFloat(s.marginTop) || 0) + (parseFloat(s.marginBottom) || 0);
  });
  return Math.ceil(h) + 2;
}
function useAqHeight(ref, dep) {
  const [st, setSt] = useState({ low: false, ver: 0, auto: false });
  const fitRef = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const W = el.ownerDocument.defaultView, D = el.ownerDocument.documentElement;
    let ro = null, raf = 0;
    let inFrame = false;
    try { inFrame = W.parent !== W; } catch (e) { inFrame = true; }
    let lastH = -1, auto = false;
    const fit = () => {
      if (W.getComputedStyle(el).getPropertyValue('--aq-h').trim()) el.style.height = '';
      else {
        const rest = aqRest(el);
        const hasVis = !!el.querySelector('.aq-vis');
        const gap = W.innerHeight - el.getBoundingClientRect().bottom;
        if (!auto && inFrame && lastH > 0 && Math.abs(D.scrollHeight - W.innerHeight) <= 2 && gap < AQ_RESERVE - 10) {
          auto = true;
          setSt((p) => ({ ...p, auto: true, ver: p.ver + 1 }));
          const m = el.querySelector('.aq-main');   // высота по содержимому — пересчёт, когда меняется содержимое
          if (m && typeof ResizeObserver !== 'undefined') {
            ro = new ResizeObserver(() => { W.cancelAnimationFrame(raf); raf = W.requestAnimationFrame(fit); });
            Array.prototype.forEach.call(m.children, (c) => ro.observe(c));
            const vc = m.querySelector('.aq-vis > *'); if (vc) ro.observe(vc);
          }
        }
        if (auto) {   // окно растёт под тест: высота по содержимому, картинке — заметное место, но не выше экрана телефона
          const scr = (W.screen && W.screen.availHeight) || 800;
          const vis = el.querySelector('.aq-vis'), card = vis && vis.firstElementChild;
          let want = hasVis ? Math.min(420, Math.max(220, Math.round(el.clientWidth * 0.8))) : 0;
          if (card && card.matches('.aq-prompt, .aq-msg') && !card.style.zoom) want = Math.min(want, card.offsetHeight + (parseFloat(W.getComputedStyle(vis).marginTop) || 0) + 4);
          const cap = Math.max(rest + (hasVis ? 160 : 0), scr - 300);
          el.style.height = Math.max(rest, Math.min(rest + want, cap)) + 'px';
        } else {
          const res = Math.max(AQ_RESERVE, aqCover(el));
          const h = Math.max(AQ_MIN, rest, Math.round(W.innerHeight - el.getBoundingClientRect().top - res));
          el.style.height = h + 'px';
          let over = D.scrollHeight - W.innerHeight;
          for (let p = el.parentElement; p && p !== D && p !== el.ownerDocument.body; p = p.parentElement) {
            const oy = W.getComputedStyle(p).overflowY;
            if ((oy === 'auto' || oy === 'scroll') && p.scrollHeight > p.clientHeight + 1) { over = Math.max(over, p.scrollHeight - p.clientHeight); break; }
          }
          if (over > 1) el.style.height = Math.max(AQ_MIN, rest, h - Math.ceil(over)) + 'px';
        }
      }
      const hh = el.clientHeight;
      if (Math.abs(hh - lastH) > 1) {
        lastH = hh;
        const low = el.clientWidth >= 720 && hh < 600;
        setSt((p) => ({ ...p, low, ver: p.ver + 1 }));
      }
    };
    fitRef.current = fit;
    fit();
    const t1 = setTimeout(fit, 300), t2 = setTimeout(fit, 1200);
    W.addEventListener('resize', fit);
    return () => { clearTimeout(t1); clearTimeout(t2); W.removeEventListener('resize', fit); fitRef.current = null; if (ro) ro.disconnect(); W.cancelAnimationFrame(raf); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {   // после ответа панель платформы вырастает не сразу — меряем ещё несколько раз
    if (!dep) return undefined;
    const t = [60, 400, 1000, 2000].map((ms) => setTimeout(() => { if (fitRef.current) fitRef.current(); }, ms));
    return () => t.forEach(clearTimeout);
  }, [dep]);
  return st;
}
function AqTest({ Q, lang, mode = 'answer', initialAnswer = null, onReady, registerCheck, onSubmit }) {
  const rootRef = useRef(null);
  const L = lang === 'ru' ? 'ru' : lang === 'en' ? 'en' : 'uz';
  const T = Q[L] || Q.ru;
  const U = AQ_UI[L];
  const answering = mode === 'answer', review = mode === 'review';
  const fromAnswer = (a) => {
    const s = typeof a === 'string' ? a : a && typeof a.studentAnswer === 'string' ? a.studentAnswer : null;
    if (s === null) return null;
    for (const l of ['uz', 'ru', 'en']) { const i = Q[l] ? Q[l].opts.indexOf(s) : -1; if (i >= 0) return i; }
    return null;
  };
  const [sel, setSel] = useState(() => (review ? fromAnswer(initialAnswer) : null));
  const [checked, setChecked] = useState(false);
  const sent = useRef(false);
  const fbRef = useRef(null);
  const ok = checked && sel === Q.correct;
  const hgt = useAqHeight(rootRef, checked);
  const check = () => {
    if (!answering || sel === null || sent.current) return;
    sent.current = true; setChecked(true);
    if (onSubmit) onSubmit({ correct: sel === Q.correct, questionText: T.q, studentAnswer: T.opts[sel], correctAnswer: T.opts[Q.correct], options: T.opts.slice(), meta: { target: Q.target, ptype: Q.ptype || 'AI', level: 1, tag: Q.tag } });
  };
  useEffect(() => { if (onReady) onReady(answering && sel !== null && !checked); return () => { if (onReady) onReady(false); }; }, [sel, checked, answering, onReady]);
  useEffect(() => { if (!registerCheck) return undefined; registerCheck(check); return () => registerCheck(null); }); // eslint-disable-line react-hooks/exhaustive-deps
  // Экран не прокручивается: если вопрос с картинкой-промптом всё же не влез (очень низкий телефон), картинка прячется,
  // а вопрос, варианты и плашка остаются целиком. Окно сайта подгоняет себя само (AqSite).
  const mainRef = useRef(null);
  const [tight, setTight] = useState(false);
  // Ноутбук в LMS (is-low): после ответа сначала прячутся невыбранные варианты (slim), картинка остаётся; прячется она, только если и тогда тесно.
  const [slim, setSlim] = useState(false);
  const shrink = () => { if (hgt.auto) return; if (hgt.low && checked && !slim) setSlim(true); else setTight(true); };
  // Огрызок: после ответа картинку сжало до полоски (меньше двух строк кода), хотя до ответа она была заметно больше.
  // Короткий код в 1–2 строки сам по себе низкий — его не трогаем.
  const visMax = useRef(0);
  const aqStub = (v) => v.clientHeight < 72 && visMax.current - v.clientHeight > 12;
  // Картинку спрятали после ответа, а под плашкой осталось много пустого места (сжатие было мгновением перестройки) — вернуть.
  // В плотной раскладке ноутбука (is-low) не возвращаем: там спрятаны и варианты, место считается не так.
  const roomBack = (m) => {
    const last = m.lastElementChild; if (!last) return false;
    const pb = parseFloat(getComputedStyle(m).paddingBottom) || 0;
    return m.getBoundingClientRect().bottom - pb - last.getBoundingClientRect().bottom > 110;
  };
  const fitTick = useAqFit(mainRef, []);
  useEffect(() => { if (tight) setTight(false); if (slim) setSlim(false); }, [hgt.ver]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (!checked && slim) setSlim(false); }, [checked]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    const m = mainRef.current;
    if (!m) return;
    if (m.querySelector('.aq-br')) {   // окно сайта или страницы подгоняет себя само; после ответа от него осталась полоска — прячем
      const v = m.querySelector('.aq-vis');
      if (v && !checked) visMax.current = Math.max(visMax.current, v.clientHeight);
      if (tight && !checked) setTight(false);
      if (tight && checked && !hgt.low && roomBack(m)) { setTight(false); return undefined; }
      if (checked && v && !tight && aqStub(v)) {   // прячем, только если полоска держится (не мгновение перестройки после ответа)
        const t = setTimeout(() => { if (aqStub(v)) shrink(); }, 450);
        return () => clearTimeout(t);
      }
      return undefined;
    }
    // Карточка промпта или сообщение не влезли (после ответа на маленьком телефоне) — карточка уменьшается целиком,
    // а не срезается снизу; мельче 62% — прячется, как раньше (тесты 02t3, 03t1 на 360×640; 16.11.2026).
    const vis = m.querySelector('.aq-vis'); const card = vis && vis.firstElementChild;
    if (card && card.matches('.aq-prompt, .aq-msg')) {
      card.style.zoom = '';
      const need = card.offsetHeight, have = vis.clientHeight;
      if (need > have + 1) { const k = have / need; if (k >= 0.62) card.style.zoom = String(Math.floor(k * 1000) / 1000); else if (!tight) shrink(); }
    }
    if (!tight && m.scrollHeight > m.clientHeight + 1) shrink();
    // От картинки осталась полоска (ноутбук в LMS после верного ответа: панель с монетами ≈ 250 px) — прячем её целиком.
    if (vis && !checked) visMax.current = Math.max(visMax.current, vis.clientHeight);
    if (tight && checked && !hgt.low && vis && !(card && card.matches('.aq-prompt, .aq-msg')) && roomBack(m)) { setTight(false); return undefined; }
    if (!tight && vis && checked && aqStub(vis)) {
      const t = setTimeout(() => { if (aqStub(vis)) shrink(); }, 450);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [fitTick, checked, tight, slim]);
  const fb = checked ? (
    <div ref={fbRef} className={'aq-fb ' + (ok ? 'is-ok' : 'is-bad')} aria-live="polite">
      <div className="aq-fb-in">
        <span className="aq-fb-ic">{ok ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
          : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" /></svg>}</span>
        <div className="aq-fb-tx"><b>{ok ? U.ok : U.hint}</b><p>{ok ? T.ok : T.hint}</p></div>
      </div>
    </div>
  ) : null;
  return (
    <section ref={rootRef} className={'aq' + (tight ? ' is-tight' : '') + (slim || tight ? ' is-slim' : '') + (hgt.low ? ' is-low' : '') + (checked ? ' is-done' : '')} lang={L}>
      <style>{AQ_CSS}</style>
      <div className="aq-main" ref={mainRef}>
        <span className="aq-chip"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 7v13M3 18.5V5.5a1 1 0 0 1 1-1h5a3 3 0 0 1 3 3 3 3 0 0 1 3-3h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-5a3 3 0 0 0-3 1.5 3 3 0 0 0-3-1.5H4a1 1 0 0 1-1-1z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>{U.chip}</span>
        <div className="aq-head">
          <h1 className="aq-q">{T.q}</h1>
          {T.ctx ? <p className="aq-ctx">{T.ctx}</p> : null}
        </div>
        {Q.vis ? <div className="aq-vis" role="img" aria-label={T.alt || U.art}>{(typeof window !== 'undefined' && (window.__aqLang = L), Q.vis(L, T, ok))}</div> : null}
        <div className={'aq-opts' + (Q.mono ? ' is-mono' : '') + (T.opts.every((o) => String(o).length <= 14) ? ' is-short' : '') + (T.opts.every((o) => String(o).length <= 18) ? ' is-row' : '')} role="group" aria-label={T.q}>
          {T.opts.map((o, i) => {
            const on = sel === i;
            const st = checked && on ? (i === Q.correct ? ' is-ok' : ' is-bad') : on ? ' is-sel' : '';
            return (
              <button key={i} type="button" data-v={i} className={'aq-opt' + st} aria-pressed={on ? 'true' : 'false'} disabled={!answering || checked} onClick={() => setSel(i)}>
                <span className="aq-badge" aria-hidden="true">{AQ_LETTERS[i]}</span><span className="aq-txt">{o}</span>
              </button>
            );
          })}
        </div>
        {fb}
        {review ? <p className="aq-muted">{U.review}</p> : null}
      </div>
    </section>
  );
}

const AQ_CSS = `
.aq { box-sizing: border-box; display: flex; flex-direction: column; height: var(--aq-h, calc(100dvh - 80px)); overflow: hidden; width: 100%; color: #1E1B39; font-family: Inter, "Segoe UI", Roboto, system-ui, -apple-system, Arial, sans-serif; -webkit-text-size-adjust: 100%;
  background-color: #F4F5F7; background-image: radial-gradient(circle, #D5DAE1 1px, transparent 1.4px); background-size: 20px 20px; background-position: -10px -10px; }
.aq * { box-sizing: border-box; }
/* Экран теста — ровно в высоту окна, без прокрутки (заказчик, 13.11.2026). Картинка берёт оставшееся место. */
/* В CRM платформа рисует «Tekshirish» под тестом (≈ 80 px: отступы 12 + 24, кнопка 42) — тест оставляет ей место, иначе кнопка
   за краем и нужна прокрутка (валидатор IT, S07; 15.11.2026). В просмотрщике высоту задаёт QuizShell (--aq-h: 100%). */
.aq-main { display: flex; flex-direction: column; flex: 1 1 auto; min-height: 0; width: 100%; max-width: 760px; margin: 0 auto; padding: 16px 16px 12px; }
.aq-main > * { flex: none; }
.aq.is-tight .aq-vis { display: none; }
.aq-chip { align-self: flex-start; display: inline-flex; align-items: center; gap: 6px; height: 32px; padding: 0 14px; border-radius: 999px; background: #E1F5FF; color: #009BE7; font-size: 12px; font-weight: 600; white-space: nowrap; }
.aq-chip svg { width: 16px; height: 16px; flex: none; }
.aq-head { display: flex; flex-direction: column; margin-top: 16px; }
.aq-q { margin: 0; font-size: 22px; font-weight: 700; line-height: 1.3; color: #000; overflow-wrap: break-word; }
.aq-ctx { margin: 8px 0 0; font-size: 14px; font-weight: 500; line-height: 1.4; color: #6E6A85; overflow-wrap: break-word; }
/* Карточка промпта и сообщение — во всю ширину вариантов, по левому краю (заказчик, 14.11.2026). */
.aq-main > .aq-vis { flex: 0 1 auto; min-height: 0; overflow: hidden; display: flex; justify-content: center; align-items: flex-start; margin-top: 14px; }
.aq-opts { display: flex; flex-wrap: wrap; margin-top: 18px; }
.aq-opt { display: flex; align-items: center; width: 100%; min-height: 56px; margin: 5px 0; padding: 8px 16px; background: #fff; border: solid #E9E7EF; border-width: 2px 2px 4px; border-radius: 14px;
  font: inherit; font-size: 16px; font-weight: 500; line-height: 1.3; color: #1E1B39; text-align: left; cursor: pointer; -webkit-tap-highlight-color: transparent; touch-action: manipulation; }
.aq-opt:disabled { cursor: default; }
.aq-opt:not(:disabled):hover { border-color: #D5D2DE; }
.aq-badge { flex: 0 0 34px; width: 34px; height: 34px; margin-right: 14px; border-radius: 10px; background: #F4F4F7; color: #77738F; display: flex; align-items: center; justify-content: center; font-size: 15px; font-weight: 700; }
.aq-txt { min-width: 0; flex: 1 1 auto; overflow-wrap: break-word; }
/* Варианты-код (тесты HTML и CSS, Q.mono): моноширинный шрифт, как в редакторе. */
.aq-opts.is-mono .aq-txt { font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: .9em; font-weight: 600; white-space: pre-wrap; }
.aq-opt.is-sel { background: #FFF2ED; border-color: #FA4F28; }
.aq-opt.is-sel .aq-badge { background: #FA4F28; color: #fff; }
.aq-opt.is-ok { background: #ECFAF5; border-color: #09B163; }
.aq-opt.is-ok .aq-badge { background: #09B163; color: #fff; }
.aq-opt.is-bad { background: #FFF1F1; border-color: #D93A3A; }
.aq-opt.is-bad .aq-badge { background: #D93A3A; color: #fff; }
.aq-muted { margin: 14px 0 0; font-size: 14px; color: #6E6A85; }
/* Отклик: «Barakalla!» / «Maslahat» — плашка под вариантами, как в тестах CRM (заказчик, 13.11.2026). */
.aq-fb { margin-top: 18px; border: 2px solid; border-radius: 20px; }
.aq-fb.is-ok { background: linear-gradient(180deg, #E9FAF1, #F5FCF8); border-color: #3DBE7A; }
.aq-fb.is-bad { background: linear-gradient(180deg, #FDE8E8, #FFF5F5); border-color: #E05252; }
.aq-fb-in { display: flex; align-items: center; gap: 14px; max-width: 760px; margin: 0 auto; padding: 14px 16px; }
.aq-fb-ic { flex: 0 0 36px; width: 36px; height: 36px; border-radius: 50%; display: flex; align-items: center; justify-content: center; }
.aq-fb-ic svg { width: 20px; height: 20px; }
.aq-fb.is-ok .aq-fb-ic { background: #22A060; }
.aq-fb.is-bad .aq-fb-ic { background: #D32F2F; }
.aq-fb-tx { flex: 1 1 auto; min-width: 0; }
.aq-fb-tx b { display: block; font-size: 18px; font-weight: 700; line-height: 1.2; }
.aq-fb.is-ok .aq-fb-tx b { color: #1F9D57; }
.aq-fb.is-bad .aq-fb-tx b { color: #C62828; }
.aq-fb-tx p { margin: 4px 0 0; font-size: 14.5px; font-weight: 500; line-height: 1.45; color: #1E1B39; }
/* Картинки: поле промпта, сайт, сообщение клиента. */
.aq-prompt { display: flex; flex-direction: column; gap: 8px; width: 100%; box-sizing: border-box; padding: 14px 16px; border-radius: 18px; background: #fff; box-shadow: 0 0 0 1px #E2E8F0, 0 6px 18px rgba(15, 23, 42, .06); }
.aq-pl { display: flex; align-items: center; gap: 8px; min-width: 0; }
.aq-pq { flex: none; padding: 2px 10px; border-radius: 999px; color: #fff; font-size: 12px; font-weight: 700; white-space: nowrap; }
.aq-pv { min-width: 0; padding: 2px 8px; border-radius: 6px; font-size: 15px; font-weight: 600; overflow-wrap: anywhere; }
.aq-pe { display: inline-block; min-width: 72px; padding: 0 10px; border: 1.5px dashed #CBD5E1; border-radius: 6px; color: #94A3B8; text-align: center; font-weight: 700; }
/* Окно браузера — как в уроках (Chrome). */
.aq-br { width: min(100%, 480px); border-radius: 10px; overflow: hidden; background: #DEE1E6; box-shadow: inset 0 0 0 1px #C7CBD1, 0 10px 26px rgba(15, 23, 42, .10); }
.aq-br-bar { display: flex; align-items: flex-end; gap: 6px; height: 31px; padding: 0 0 0 10px; }
.aq-br-tab { display: flex; align-items: center; gap: 7px; max-width: 62%; height: 25px; padding: 0 10px; border-radius: 8px 8px 0 0; background: #fff; color: #202124; font-size: 12px; font-weight: 500; }
.aq-br-fav { flex: none; width: 11px; height: 11px; border-radius: 3px; background: #E44D26; }
.aq-br-tt { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.aq-br-x { flex: none; position: relative; width: 9px; height: 9px; opacity: .6; }
.aq-br-x::before, .aq-br-x::after { content: ''; position: absolute; left: 4px; top: -1px; width: 1.5px; height: 11px; background: #202124; rotate: 45deg; }
.aq-br-x::after { rotate: -45deg; }
.aq-br-plus { position: relative; flex: none; align-self: center; width: 12px; height: 12px; margin-top: 4px; }
.aq-br-plus::before, .aq-br-plus::after { content: ''; position: absolute; left: 5px; top: 0; width: 2px; height: 12px; background: #5F6368; }
.aq-br-plus::after { rotate: 90deg; }
.aq-br-win { margin-left: auto; align-self: center; display: flex; align-items: center; gap: 14px; padding-right: 12px; margin-top: 2px; }
.aq-w-min { width: 10px; height: 1.5px; background: #202124; opacity: .8; }
.aq-w-max { width: 9px; height: 9px; border: 1px solid #202124; border-radius: 1px; opacity: .8; }
.aq-br-tool { display: flex; align-items: center; gap: 10px; height: 30px; padding: 0 10px; background: #fff; box-shadow: inset 0 -1px 0 #DADCE0; }
.aq-br-ar { flex: none; color: #5F6368; font-size: 15px; letter-spacing: 6px; line-height: 1; }
.aq-br-url { flex: 1; display: flex; align-items: center; gap: 7px; height: 21px; padding: 0 12px; border-radius: 999px; background: #F1F3F4; color: #202124; font-size: 12px; }
.aq-br-lock { flex: none; width: 9px; height: 9px; border-radius: 50%; box-shadow: inset 0 0 0 1.6px #5F6368; }
.aq-br-body { background: #fff; }
.aq-page { overflow: hidden; background: #F8FAFC; } /* сайт виден целиком — без прокрутки внутри окна */
.aq-scale { position: relative; overflow: hidden; }
/* Сайт — те же правила, что у сайта ИИ в уроках (aiSite). */
.aq-doc { transform-origin: 0 0; background-color: #F8FAFC; font-family: Inter, system-ui, sans-serif; color: #0F172A; text-align: left; }
.aq-doc .nav { display: flex; justify-content: space-between; align-items: center; padding: 14px 32px; background-color: white; box-shadow: 0 1px 0 #E2E8F0; }
.aq-doc .logo { font-weight: 800; font-size: 18px; color: var(--c2); }
.aq-doc .links { display: flex; gap: 22px; font-size: 14px; color: #475569; }
.aq-doc .navbtn { background-color: var(--c); color: white; padding: 8px 14px; border-radius: 999px; font-size: 13px; font-weight: 700; }
.aq-doc .hero { padding: 34px 28px; background-image: linear-gradient(135deg, var(--c), var(--c2)); color: white; text-align: center; }
.aq-doc .badge { display: inline-block; padding: 5px 14px; border-radius: 999px; background-color: rgba(255, 255, 255, 0.2); font-size: 13px; font-weight: 600; }
.aq-doc .title { margin: 10px 0 8px; font-size: 38px; font-weight: 800; line-height: 1.1; }
.aq-doc .sub { margin: 0 0 16px; font-size: 17px; opacity: 0.92; }
.aq-doc .cta { background-color: white; color: var(--c2); padding: 12px 24px; border: none; border-radius: 12px; font: inherit; font-size: 17px; font-weight: 800; box-shadow: 0 8px 20px rgba(0, 0, 0, 0.18); }
.aq-doc .cards { display: flex; gap: 14px; padding: 18px 28px 6px; }
.aq-doc .card { flex: 1; background-color: white; border-radius: 16px; padding: 14px; box-shadow: 0 6px 18px rgba(15, 23, 42, 0.08); }
.aq-doc .ic { font-size: 28px; }
.aq-doc .ch { margin: 8px 0 4px; font-size: 18px; font-weight: 700; }
.aq-doc .cp { margin: 0; font-size: 14px; color: #64748B; }
.aq-doc .goal { margin: 14px 28px 6px; padding: 16px 18px; border-radius: 18px; background-color: var(--bg); }
.aq-doc .gh { margin: 0 0 12px; font-size: 22px; font-weight: 800; color: var(--c2); }
.aq-doc .inp { background-color: white; border: 1px solid #CBD5E1; border-radius: 10px; padding: 11px 14px; color: #94A3B8; margin: 0 0 10px; font-size: 15px; }
.aq-doc .btn2 { background-color: var(--c); color: white; padding: 12px 22px; border: none; border-radius: 10px; font: inherit; font-size: 15px; font-weight: 700; }
.aq-doc .foot { padding: 14px 28px; color: #64748B; font-size: 13px; text-align: center; }
.aq-br.is-phone { width: min(100%, 300px); }
.aq-br.is-compact .aq-br-bar { display: none; }   /* тесно на телефоне — без полосы вкладки, всё место сайту */
.aq-doc { position: relative; }
.aq-doc .cards .card, .aq-doc .it, .aq-doc .goal { border-radius: var(--rad); }
.aq-doc.sh-big .card, .aq-doc.sh-big .it { box-shadow: 0 18px 40px rgba(15, 23, 42, 0.22); }
.aq-doc.sh-none .card, .aq-doc.sh-none .it { box-shadow: none; border: 2px solid #CBD5E1; }
.aq-doc.has-hero .hero { background-image: var(--hero); }
.aq-doc.has-btn .navbtn, .aq-doc.has-btn .btn2, .aq-doc.has-btn .cta { background-color: var(--btn); color: var(--btnfg); }
.aq-doc.is-dark { background-color: #0B1020; color: #E2E8F0; }
.aq-doc.is-dark .nav { background-color: #0F172A; box-shadow: 0 1px 0 #1E293B; }
.aq-doc.is-dark .links { color: #94A3B8; }
.aq-doc.is-dark .card, .aq-doc.is-dark .it { background-color: #111827; color: #E2E8F0; }
.aq-doc.is-dark .foot { color: #64748B; }
.aq-doc .burger { font-size: 26px; color: var(--c2); }
.aq-doc.is-dark .burger { color: #E2E8F0; }
.aq-doc .cta-w { position: relative; display: inline-block; }
.aq-doc .cta.is-big { padding: 30px 64px; font-size: 30px; }
.aq-doc .cur { position: absolute; right: -34px; bottom: -34px; width: 40px; height: 40px; }
.aq-doc .cur svg { width: 40px; height: 40px; filter: drop-shadow(0 2px 3px rgba(0, 0, 0, .35)); }
.aq-doc .cur .ring { position: absolute; left: -14px; top: -14px; width: 36px; height: 36px; border-radius: 50%; border: 4px solid #FBBF24; }
.aq-doc .hero { position: relative; }
.aq-doc .sale { position: absolute; left: 24px; top: 20px; padding: 8px 16px; border-radius: 12px; background-color: #DC2626; color: white; font-size: 22px; font-weight: 800; rotate: -6deg; }
.aq-doc .info { position: relative; display: flex; flex-wrap: wrap; gap: 10px 22px; justify-content: center; padding: 14px 24px; background-color: white; box-shadow: 0 1px 0 #E2E8F0; font-size: 16px; font-weight: 600; color: #0F172A; }
.aq-doc .info .is-guess { color: #64748B; }
.aq-doc .blk { position: relative; margin: 14px 28px 4px; }
.aq-doc .bh { margin: 0 0 8px; font-size: 20px; font-weight: 800; color: var(--c2); }
.aq-doc.is-dark .bh { color: var(--c); }
.aq-doc .row3 { display: flex; flex-wrap: wrap; gap: 12px; }
.aq-doc .it { flex: 1; background-color: white; padding: 10px 14px; box-shadow: 0 4px 14px rgba(15, 23, 42, 0.07); font-size: 15px; font-weight: 600; }
.aq-doc .it .ic { font-size: 26px; margin-bottom: 2px; }
.aq-doc .wide { flex-basis: 100%; }
.aq-doc .pr { margin: 4px 0 0; font-size: 20px; font-weight: 800; color: var(--c2); }
.aq-doc .tx { display: inline-block; margin-left: 8px; padding: 2px 9px; border-radius: 999px; background-color: #475569; color: white; font-size: 13px; font-weight: 700; font-style: normal; vertical-align: middle; }
.aq-doc .pin { position: absolute; right: 10px; top: 10px; z-index: 3; padding: 4px 12px; border-radius: 999px; color: white; font-size: 16px; font-weight: 800; font-style: normal; white-space: nowrap; box-shadow: 0 3px 8px rgba(0, 0, 0, .2); }
.aq-doc .cta-w .pin { right: auto; left: calc(100% + 14px); top: 50%; translate: 0 -50%; }
.aq-doc .info .pin { top: 50%; translate: 0 -50%; }
.aq-doc .popup { position: absolute; left: 20px; bottom: 20px; z-index: 2; display: flex; flex-direction: column; gap: 8px; width: 250px; padding: 16px; border-radius: 16px; background-color: white; box-shadow: 0 16px 40px rgba(15, 23, 42, .3); font-size: 15px; }
.aq-doc .popup .pin { top: -16px; }
.aq-doc .popup .inp { margin: 0; }
.aq-doc .chat { position: absolute; right: 20px; bottom: 20px; z-index: 2; width: 62px; height: 62px; border-radius: 50%; background-color: #16A34A; display: flex; align-items: center; justify-content: center; font-size: 30px; box-shadow: 0 10px 24px rgba(0, 0, 0, .25); }
.aq-doc .toast { display: block; width: fit-content; margin: 16px auto 0; padding: 12px 22px; border-radius: 14px; background-color: #0F172A; color: white; font-size: 17px; font-weight: 700; white-space: nowrap; box-shadow: 0 12px 28px rgba(0, 0, 0, .3); }
.aq-doc .bottom { padding: 14px 18px; background-color: rgba(255, 255, 255, .95); box-shadow: 0 -1px 0 #E2E8F0; }
.aq-doc .bottom span { display: block; padding: 14px; border-radius: 12px; background-color: var(--c); color: white; text-align: center; font-size: 17px; font-weight: 800; }
.aq-doc.is-m .blk { margin: 12px 20px 4px; } .aq-doc.is-m .it { flex: 1 1 28%; padding: 12px 14px; }
.aq-doc.is-m .links { display: none; } .aq-doc.is-m .nav { padding: 12px 18px; } .aq-doc.is-m .hero { padding: 28px 20px; } .aq-doc.is-m .title { font-size: 32px; }
.aq-doc.is-m .cards { gap: 10px; padding: 14px 20px 4px; } .aq-doc.is-m .card { padding: 12px; } .aq-doc.is-m .ch { font-size: 16px; } .aq-doc.is-m .cp { font-size: 13px; } .aq-doc.is-m .goal { margin: 12px 20px 6px; } .aq-doc.is-m .btn2 { white-space: nowrap; }
.aq-msg { display: flex; flex-direction: column; gap: 4px; width: 100%; box-sizing: border-box; padding: 12px 16px; border-radius: 18px 18px 18px 4px; background: #fff; box-shadow: 0 0 0 1px #E2E8F0, 0 6px 18px rgba(15, 23, 42, .06); }
.aq-msg b { font-size: 11px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; color: #7C3AED; }
.aq-msg span { font-size: 15px; font-weight: 600; line-height: 1.4; color: #1E1B39; }
/* Ноутбук: варианты по два в ряд, вопрос крупнее, строка контекста — над вопросом (как в макете). */
@media (min-width: 720px) {
  .aq-main { padding: 28px 24px 20px; }
  .aq-chip { height: 34px; padding: 0 16px; font-size: 13px; }
  .aq-head { flex-direction: column-reverse; margin-top: 18px; }
  .aq-ctx { margin: 0 0 6px; font-size: 16px; }
  .aq-q { font-size: 28px; line-height: 1.3; letter-spacing: -.3px; color: #1E1B39; }
  .aq-main > .aq-vis { margin-top: 20px; }
  .aq-opts { margin: 18px -6px -6px; }
  .aq-opt { width: calc(50% - 12px); margin: 6px; min-height: 64px; font-size: 18px; border-radius: 16px; }
  .aq-fb-in { padding: 18px 24px; }
}
/* Телефон: плотнее, окно сайта — без адресной строки и кнопок окна (как в уроках модуля на телефоне). */
@media (max-width: 719px) {
  .aq-br-tool, .aq-br-win, .aq-br-plus { display: none; }
  .aq-chip { height: 28px; padding: 0 12px; font-size: 11.5px; }
  .aq-head { margin-top: 10px; }
  .aq-q { font-size: 19px; line-height: 1.28; }
  .aq-ctx { margin-top: 4px; font-size: 13.5px; line-height: 1.35; }
  .aq-main > .aq-vis { margin-top: 10px; }
  .aq-opts { margin-top: 10px; }
  .aq-opt { min-height: 46px; margin: 3px 0; padding: 6px 12px; font-size: 15px; border-radius: 12px; }
  .aq-badge { flex-basis: 28px; width: 28px; height: 28px; margin-right: 10px; font-size: 13px; border-radius: 8px; }
  /* Короткие варианты (до 14 знаков: теги, свойства — тесты HTML и CSS) — по два в ряд, чтобы картинке осталось место. */
  .aq-opts.is-short { gap: 0 8px; }
  .aq-opts.is-short .aq-opt { width: calc(50% - 4px); }
  .aq-fb { margin-top: 10px; border-radius: 16px; }
  .aq-fb-in { padding: 10px 12px; gap: 10px; }
  .aq-fb-ic { flex-basis: 30px; width: 30px; height: 30px; }
  .aq-fb-tx b { font-size: 16px; }
  .aq-fb-tx p { margin-top: 2px; font-size: 13.5px; line-height: 1.35; }
  .aq-prompt { padding: 10px 12px; gap: 6px; }
  .aq-msg { padding: 10px 14px; }
  .aq-msg span { font-size: 14px; }
}
@media (max-width: 719px) and (max-height: 680px) {
  .aq-main { padding-top: 12px; }
  .aq-q { font-size: 17.5px; }
  .aq-ctx { font-size: 13px; }
  .aq-opt { min-height: 42px; margin: 2px 0; padding: 5px 10px; font-size: 14px; }
  .aq-badge { flex-basis: 26px; width: 26px; height: 26px; margin-right: 9px; font-size: 12.5px; }
}

/* Ноутбук с низким окном (в LMS при 100%: шапка платформы сверху, её панель снизу; 17.11.2026) — плотнее, код не прячется. */
.aq.is-low .aq-main { padding: 12px 24px 10px; }
.aq.is-low .aq-chip { display: none; }
.aq.is-low .aq-head { margin-top: 0; }
.aq.is-low .aq-q { font-size: 24px; }
.aq.is-low .aq-ctx { margin-bottom: 4px; font-size: 15px; }
.aq.is-low .aq-main > .aq-vis { margin-top: 12px; }
.aq.is-low .aq-opts { margin-top: 8px; }
.aq.is-low .aq-opt { min-height: 50px; margin: 4px 6px; padding: 6px 14px; font-size: 17px; }
.aq.is-low .aq-opts.is-row .aq-opt { width: calc(25% - 12px); }
.aq.is-low .aq-fb { margin-top: 10px; border-radius: 16px; }
.aq.is-low .aq-fb-in { padding: 10px 18px; }
.aq.is-low.is-done .aq-ctx { display: none; }
.aq.is-low.is-done .aq-main { padding-bottom: 4px; }
.aq.is-low.is-done .aq-fb-in { padding: 8px 18px; }
.aq.is-low.is-done .aq-main > .aq-vis { margin-top: 8px; }
/* Совсем тесно (панель с монетами): картинка уже спрятана — из вариантов остаётся только выбранный. */
.aq.is-low.is-done.is-slim .aq-opt:not(.is-ok):not(.is-bad) { display: none; }
.aq.is-low.is-done.is-slim .aq-opt { width: calc(100% - 12px); }
`;

// =============================================================================
// ТЕСТЫ КУРСОВ HTML И CSS — КАРТИНКИ ВОПРОСА (16.11.2026). Поверх набора тестов «ИИ» (tools/aitest/kit.jsx: AqTest,
// AqBrowser, aqFree, useAqFit, AQ_CSS): формат CRM «JSX savol / test», облик Quiz CoddyCamp, экран без прокрутки.
// Картинка вопроса — то, что ученик видел в уроках: код в тёмном редакторе (как VS Code в облике «Редактор») и/или
// окно Chrome с настоящей страницей. Страница — честная: iframe srcdoc без скриптов, HTML и CSS рисует сам браузер
// (в том числе @media — по ширине страницы vw, :hover — нет, анимации идут).
//
//   <WqVis code="…" file="index.html" mark={[3]} />            — только код (строки mark подсвечены, ___ — пустое место «?»)
//   <WqVis html="…" css="…" />                                — только страница (название вкладки — из <title>)
//   <WqVis code="…" html="…" css="…" />                       — код и результат: на ноутбуке рядом, на телефоне друг под другом
//   параметры страницы: vw — ширина страницы в px (по умолчанию 360 на телефоне, 420 рядом с кодом, 560 одна на ноутбуке), focus — селектор,
//   с которого показывать страницу, если целиком она стала бы мельче читаемого; title — своё название вкладки.
//   bs={BS_CSS} — страница с настоящим CSS Bootstrap 6 (тесты модуля Bootstrap, 20.11.2026: строку BS_CSS кладёт сборщик;
//   тема всегда светлая — data-bs-theme="light"; без bs страница голая, как без строки link).
// Картинки и фоны: src="sher.png" / url(fon.png) с именем из WQ_FILES подменяются рисунком; другое имя — сломанная картинка
// (как в браузере: значок и alt).
// =============================================================================

// Рисунки-файлы для src и url(): простые цветные картинки.
// @IKONKALAR-W@ — рисунки картинок страниц вместо эмодзи (01.12.2026); вставляет node tools/ikonkalar/build.mjs.
const WQ_ICONS = {"sher":"<circle cx=\"32\" cy=\"32\" r=\"27\" fill=\"#D97706\"/><circle cx=\"32\" cy=\"34\" r=\"18\" fill=\"#FBBF24\"/><circle cx=\"18\" cy=\"20\" r=\"5\" fill=\"#FBBF24\"/><circle cx=\"46\" cy=\"20\" r=\"5\" fill=\"#FBBF24\"/><circle cx=\"25\" cy=\"31\" r=\"2.5\" fill=\"#3F2A16\"/><circle cx=\"39\" cy=\"31\" r=\"2.5\" fill=\"#3F2A16\"/><path d=\"M29 38h6l-3 3z\" fill=\"#7C2D12\"/><path d=\"M27 43c2 2 8 2 10 0\" stroke=\"#7C2D12\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>","mushuk":"<path d=\"M12 10l12 12h16l12-12v26c0 12-9 20-20 20S12 48 12 36z\" fill=\"#F9A8D4\" stroke=\"#BE185D\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><ellipse cx=\"24\" cy=\"34\" rx=\"3\" ry=\"4\" fill=\"#3F2A16\"/><ellipse cx=\"40\" cy=\"34\" rx=\"3\" ry=\"4\" fill=\"#3F2A16\"/><path d=\"M30 41h4l-2 2z\" fill=\"#BE185D\"/><path d=\"M8 40h12M8 45h12M44 40h12M44 45h12\" stroke=\"#BE185D\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>","it":"<ellipse cx=\"14\" cy=\"28\" rx=\"7\" ry=\"14\" fill=\"#92400E\"/><ellipse cx=\"50\" cy=\"28\" rx=\"7\" ry=\"14\" fill=\"#92400E\"/><circle cx=\"32\" cy=\"32\" r=\"20\" fill=\"#FDE68A\"/><circle cx=\"25\" cy=\"29\" r=\"2.8\" fill=\"#3F2A16\"/><circle cx=\"39\" cy=\"29\" r=\"2.8\" fill=\"#3F2A16\"/><ellipse cx=\"32\" cy=\"38\" rx=\"5\" ry=\"3.5\" fill=\"#3F2A16\"/><path d=\"M32 41v4M28 46c2 2 6 2 8 0\" stroke=\"#3F2A16\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>","pingvin":"<ellipse cx=\"32\" cy=\"36\" rx=\"20\" ry=\"24\" fill=\"#1E293B\"/><ellipse cx=\"32\" cy=\"40\" rx=\"13\" ry=\"18\" fill=\"#F8FAFC\"/><circle cx=\"26\" cy=\"24\" r=\"2.8\" fill=\"#FFF\"/><circle cx=\"38\" cy=\"24\" r=\"2.8\" fill=\"#FFF\"/><circle cx=\"26\" cy=\"24\" r=\"1.4\" fill=\"#1E293B\"/><circle cx=\"38\" cy=\"24\" r=\"1.4\" fill=\"#1E293B\"/><path d=\"M28 30h8l-4 5z\" fill=\"#F59E0B\"/><ellipse cx=\"24\" cy=\"60\" rx=\"6\" ry=\"3\" fill=\"#F59E0B\"/><ellipse cx=\"40\" cy=\"60\" rx=\"6\" ry=\"3\" fill=\"#F59E0B\"/>","robot":"<path d=\"M32 6v8\" stroke=\"#475569\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"6\" r=\"3.5\" fill=\"#FA4F28\"/><rect x=\"12\" y=\"14\" width=\"40\" height=\"30\" rx=\"8\" fill=\"#CBD5E1\" stroke=\"#475569\" stroke-width=\"2.5\"/><circle cx=\"24\" cy=\"28\" r=\"5\" fill=\"#38BDF8\"/><circle cx=\"40\" cy=\"28\" r=\"5\" fill=\"#38BDF8\"/><rect x=\"24\" y=\"36\" width=\"16\" height=\"3\" rx=\"1.5\" fill=\"#475569\"/><rect x=\"18\" y=\"46\" width=\"28\" height=\"14\" rx=\"4\" fill=\"#94A3B8\"/>","pitsa":"<path d=\"M32 58L6 12c16-8 36-8 52 0z\" fill=\"#FBBF24\" stroke=\"#D97706\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M8 14c15-7 33-7 48 0\" stroke=\"#B45309\" stroke-width=\"5\" fill=\"none\"/><circle cx=\"24\" cy=\"24\" r=\"4.5\" fill=\"#DC2626\"/><circle cx=\"38\" cy=\"26\" r=\"4.5\" fill=\"#DC2626\"/><circle cx=\"31\" cy=\"38\" r=\"4\" fill=\"#DC2626\"/><circle cx=\"32\" cy=\"22\" r=\"1.8\" fill=\"#15803D\"/><circle cx=\"27\" cy=\"32\" r=\"1.8\" fill=\"#15803D\"/>","tort":"<rect x=\"10\" y=\"30\" width=\"44\" height=\"24\" rx=\"4\" fill=\"#F9A8D4\" stroke=\"#BE185D\" stroke-width=\"2.5\"/><path d=\"M10 38c6 4 10-4 15 0s10-4 15 0 10-4 14 0\" stroke=\"#FFF\" stroke-width=\"3\" fill=\"none\"/><rect x=\"22\" y=\"18\" width=\"4\" height=\"12\" fill=\"#60A5FA\"/><rect x=\"38\" y=\"18\" width=\"4\" height=\"12\" fill=\"#60A5FA\"/><path d=\"M24 10c2 3 2 5 0 7-2-2-2-4 0-7zM40 10c2 3 2 5 0 7-2-2-2-4 0-7z\" fill=\"#F59E0B\"/><rect x=\"6\" y=\"54\" width=\"52\" height=\"4\" rx=\"2\" fill=\"#CBD5E1\"/>","top":"<circle cx=\"32\" cy=\"32\" r=\"26\" fill=\"#FFF\" stroke=\"#111827\" stroke-width=\"2.5\"/><path d=\"M32 22l9.5 7-3.6 11.2H26.1L22.5 29z\" fill=\"#111827\"/><path d=\"M32 22v-8M41.5 29l7.6-2.5M37.9 40.2l4.7 6.5M26.1 40.2l-4.7 6.5M22.5 29l-7.6-2.5\" stroke=\"#111827\" stroke-width=\"2\"/><path d=\"M26 7.5l6 6.5 6-6.5a26 26 0 0 0-12 0zM49.1 26.5l8.3 3.6a26 26 0 0 0-3.7-11.4zM42.6 46.7l.4 9a26 26 0 0 0 9.7-7.2zM21.4 46.7l-10.1 1.8a26 26 0 0 0 9.7 7.2zM14.9 26.5L10.3 18.7a26 26 0 0 0-3.7 11.4z\" fill=\"#111827\"/>","chodir":"<path d=\"M6 54L32 10l26 44z\" fill=\"#FA4F28\" stroke=\"#9A3412\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M32 10v44M24 54l8-16 8 16z\" fill=\"#7C2D12\"/><path d=\"M2 56h60\" stroke=\"#15803D\" stroke-width=\"4\" stroke-linecap=\"round\"/>","barg":"<path d=\"M10 54C8 30 22 10 54 8c2 30-14 46-40 46z\" fill=\"#22C55E\" stroke=\"#15803D\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M12 52C24 40 34 28 46 16\" stroke=\"#15803D\" stroke-width=\"2.5\" fill=\"none\" stroke-linecap=\"round\"/>","yulduz":"<path d=\"M32 4l8 17 18 2-13 13 4 19-17-9-17 9 4-19L6 23l18-2z\" fill=\"#FBBF24\" stroke=\"#F59E0B\" stroke-width=\"2\" stroke-linejoin=\"round\"/>","tog":"<path d=\"M2 54l20-32 10 14 8-10 22 28z\" fill=\"#64748B\"/><path d=\"M22 22l6 9-4-2-4 3-3-3z M40 26l5 7-3-1-3 2-2-2z\" fill=\"#FFF\"/><circle cx=\"50\" cy=\"14\" r=\"6\" fill=\"#FBBF24\"/><path d=\"M2 54h60v6H2z\" fill=\"#22C55E\"/>","qol":"<rect x=\"6\" y=\"44\" width=\"22\" height=\"12\" rx=\"3\" fill=\"#64748B\"/><path d=\"M17 44V30l16-14\" stroke=\"#94A3B8\" stroke-width=\"8\" stroke-linecap=\"round\" fill=\"none\"/><circle cx=\"17\" cy=\"30\" r=\"5\" fill=\"#475569\"/><circle cx=\"33\" cy=\"16\" r=\"5\" fill=\"#475569\"/><path d=\"M38 12l10-6M38 20l12 2\" stroke=\"#FA4F28\" stroke-width=\"4\" stroke-linecap=\"round\"/>","asbob":"<path d=\"M14 50L38 26\" stroke=\"#64748B\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M36 14a10 10 0 0 0 14 14l-6-6 0-8z\" fill=\"#94A3B8\" stroke=\"#475569\" stroke-width=\"2\"/><path d=\"M48 50L24 26\" stroke=\"#FA4F28\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M14 14l8 2 4 8-6 2-8-4z\" fill=\"#475569\"/>","kubok":"<path d=\"M20 10h24v14c0 9-5 16-12 16s-12-7-12-16z\" fill=\"#FBBF24\" stroke=\"#B45309\" stroke-width=\"2.5\"/><path d=\"M20 16h-8c0 8 4 12 9 13M44 16h8c0 8-4 12-9 13\" fill=\"none\" stroke=\"#B45309\" stroke-width=\"2.5\"/><rect x=\"28\" y=\"40\" width=\"8\" height=\"8\" fill=\"#D97706\"/><rect x=\"18\" y=\"48\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#92400E\"/><path d=\"M32 16l2 4 4 .5-3 3 1 4-4-2-4 2 1-4-3-3 4-.5z\" fill=\"#FFF\"/>","raketa":"<path d=\"M32 4c9 7 13 17 13 28v14H19V32C19 21 23 11 32 4z\" fill=\"#ECEFF4\"/><path d=\"M32 4c4 3 7 7 9 12H23c2-5 5-9 9-12z\" fill=\"#FA4F28\"/><circle cx=\"32\" cy=\"27\" r=\"6\" fill=\"#38BDF8\" stroke=\"#1E3A5F\" stroke-width=\"2.5\"/><path d=\"M19 34l-8 10v6l8-4zM45 34l8 10v6l-8-4z\" fill=\"#FA4F28\"/><rect x=\"26\" y=\"46\" width=\"12\" height=\"4\" rx=\"1\" fill=\"#94A3B8\"/><path d=\"M27 50h10l-2 8c-1 3-5 3-6 0z\" fill=\"#FBBF24\"/><path d=\"M30 50h4l-1 6c0 1-2 1-2 0z\" fill=\"#FA4F28\"/>","murabbiy":"<rect x=\"34\" y=\"8\" width=\"26\" height=\"18\" rx=\"2\" fill=\"#15803D\" stroke=\"#14532D\" stroke-width=\"2\"/><path d=\"M39 14h12M39 19h8\" stroke=\"#DCFCE7\" stroke-width=\"2\"/><circle cx=\"22\" cy=\"22\" r=\"10\" fill=\"#FDE3C8\"/><path d=\"M12 20c0-7 5-10 10-10s10 3 10 10c-3-3-6-4-10-4s-7 1-10 4z\" fill=\"#3F2A16\"/><path d=\"M6 58c0-12 7-20 16-20s16 8 16 20z\" fill=\"#3B82F6\"/><path d=\"M30 44l10-12\" stroke=\"#FDE3C8\" stroke-width=\"4\" stroke-linecap=\"round\"/>"};
// @/IKONKALAR-W@
// Картинка: цветной фон и рисунки по центру (01.12.2026: эмодзи нет — рисунки из tools/ikonkalar); ks — имя или список имён.
const wqSvg = (bg, ks, w = 160, h = 120) => { const list = [].concat(ks); const z = Math.round(Math.min(h * 0.62, w * 0.8 / list.length));
  const x0 = (w - z * list.length) / 2, y0 = (h - z) / 2;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none"><rect width="${w}" height="${h}" fill="${bg}"/>`
    + list.map((k, i) => `<svg x="${x0 + i * z}" y="${y0}" width="${z}" height="${z}" viewBox="0 0 64 64">${WQ_ICONS[k] || ''}</svg>`).join('') + '</svg>'); };
const WQ_FILES = {
  'sher.png': wqSvg('#FDE68A', 'sher'), 'mushuk.png': wqSvg('#FBCFE8', 'mushuk'), 'it.png': wqSvg('#BFDBFE', 'it'),
  'pingvin.png': wqSvg('#E0F2FE', 'pingvin'), 'robot.png': wqSvg('#DDD6FE', 'robot'), 'pitsa.png': wqSvg('#FED7AA', 'pitsa'),
  'tort.png': wqSvg('#FCE7F3', 'tort'), 'top.png': wqSvg('#DCFCE7', 'top'), 'logo.png': wqSvg('#FFEDD5', 'chodir', 90, 90),
  'fon.png': wqSvg('#A7F3D0', 'barg', 120, 120), 'yulduz.png': wqSvg('#1E1B4B', 'yulduz', 80, 80), 'tog.png': wqSvg('#BAE6FD', 'tog', 320, 180),
  'robot1.jpg': wqSvg('#BFE3FF', 'robot', 320, 200), 'robot2.jpg': wqSvg('#FDE7DC', 'qol', 320, 200), 'robot3.jpg': wqSvg('#DCFCE7', 'asbob', 320, 200),
  'slayd1.jpg': wqSvg('#FFEDD5', 'kubok', 480, 200), 'slayd2.jpg': wqSvg('#E0E7FF', 'raketa', 480, 200),
  'jamoa.jpg': wqSvg('#FEF3C7', ['robot', 'robot', 'robot'], 800, 300), 'murabbiy.jpg': wqSvg('#FDE7DC', 'murabbiy', 160, 160)
};
const wqFiles = (s) => s
  .replace(/(src\s*=\s*")([^"]+)(")/g, (m, a, n, b) => (WQ_FILES[n] ? a + WQ_FILES[n] + b : m))
  .replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/g, (m, q, n) => (WQ_FILES[n] ? 'url("' + WQ_FILES[n] + '")' : m));

// ── РЕДАКТОР: подсветка как в VS Code (тег — синий, атрибут — голубой, значение — терракота; в CSS — селектор жёлтый) ──
function wqHtmlLine(line, key) {
  const out = []; let i = 0; let n = 0;
  const re = /<!--.*?-->|<\/?[a-zA-Z!][\w-]*|\/?>|___/g;
  let m; let inTag = false;
  const text = (t) => {
    if (!t) return;
    if (!inTag) { out.push(<span key={key + '-' + n++} className="wq-tx">{t}</span>); return; }
    t.split(/(\s+|=|"[^"]*"|'[^']*')/).forEach((p) => {
      if (!p) return;
      const c = /^["']/.test(p) ? 'wq-str' : p === '=' ? 'wq-pn' : /^\s+$/.test(p) ? 'wq-tx' : 'wq-at';
      out.push(<span key={key + '-' + n++} className={c}>{p}</span>);
    });
  };
  while ((m = re.exec(line))) {
    text(line.slice(i, m.index));
    const t = m[0];
    if (t === '___') out.push(<span key={key + '-' + n++} className="wq-slot">?</span>);
    else if (t.startsWith('<!--')) out.push(<span key={key + '-' + n++} className="wq-cm">{t}</span>);
    else if (t === '>' || t === '/>') { out.push(<span key={key + '-' + n++} className="wq-pn">{t}</span>); inTag = false; }
    else { const sl = t[1] === '/' ? 2 : 1; out.push(<span key={key + '-' + n++} className="wq-pn">{t.slice(0, sl)}</span>, <span key={key + '-' + n++} className="wq-tg">{t.slice(sl)}</span>); inTag = true; }
    i = m.index + t.length;
  }
  text(line.slice(i));
  return out;
}
function wqCssLine(line, key) {
  const out = []; let n = 0;
  const push = (c, t) => { if (t) out.push(<span key={key + '-' + n++} className={c}>{t}</span>); };
  const slot = (c, t) => t.split(/(___)/).forEach((p) => (p === '___' ? out.push(<span key={key + '-' + n++} className="wq-slot">?</span>) : push(c, p)));
  if (/^\s*\/\*/.test(line)) { const k = line.search(/\S/); push('wq-tx', line.slice(0, k)); push('wq-cm', line.slice(k)); return out; }
  let rest = line;
  const lead = /^\s*/.exec(rest)[0]; push('wq-tx', lead); rest = rest.slice(lead.length);
  if (/^@/.test(rest)) { const a = /^@[\w-]+/.exec(rest)[0]; push('wq-kw', a); rest = rest.slice(a.length); const b = rest.indexOf('{'); slot('wq-str', b >= 0 ? rest.slice(0, b) : rest); if (b >= 0) push('wq-pn', rest.slice(b)); return out; }
  if (rest.includes('{') || (!rest.includes(':') && !rest.includes('}') && rest.trim())) {
    const b = rest.indexOf('{'); slot('wq-sel', b >= 0 ? rest.slice(0, b) : rest);
    if (b >= 0) { push('wq-pn', '{'); rest = rest.slice(b + 1); } else return out;
  }
  // свойства: prop: value;  (могут быть и в той же строке после «{»)
  const re = /([\w-]+|___)(\s*:\s*)([^;}]*)(;?)|(\})|(\s+)|([^\s])/g; let m;
  while ((m = re.exec(rest))) {
    if (m[1] !== undefined && m[2]) { slot('wq-at', m[1]); push('wq-pn', m[2]); slot(/^-?[\d.]/.test(m[3]) ? 'wq-num' : 'wq-str', m[3]); push('wq-pn', m[4]); }
    else if (m[5]) push('wq-pn', '}');
    else if (m[6]) push('wq-tx', m[6]);
    else slot('wq-tx', m[0]);
  }
  return out;
}
// JavaScript (тесты курса JavaScript, 10.12.2026): let/const и true/false — синие, if/for/return — сиреневые, строки — терракота,
// числа — зелёные, вызов — жёлтый, имена — голубые, комментарий — зелёный; ___ — пустое место «?» (и внутри строки).
function wqJsLine(line, key) {
  const out = []; let n = 0;
  const push = (c, t) => { if (t) out.push(<span key={key + '-' + n++} className={c}>{t}</span>); };
  const slot = (c, t) => t.split(/(___)/).forEach((p) => (p === '___' ? out.push(<span key={key + '-' + n++} className="wq-slot">?</span>) : push(c, p)));
  const re = /(\/\/.*$)|(`(?:\\.|[^`\\])*`?|"(?:\\.|[^"\\])*"?|'(?:\\.|[^'\\])*'?)|(___)|\b(let|const|var|function|true|false|null|undefined|typeof|new|this)\b|\b(if|else|for|while|of|in|return|break)\b|(\b\d+(?:\.\d+)?\b)|([A-Za-z_$][\w$]*)(?=\s*\()|([A-Za-z_$][\w$]*)|(\s+)|([\s\S])/g;
  let m;
  while ((m = re.exec(line))) {
    if (m[1]) push('wq-cm', m[1]);
    else if (m[2]) slot('wq-str', m[2]);
    else if (m[3]) out.push(<span key={key + '-' + n++} className="wq-slot">?</span>);
    else if (m[4]) push('wq-tg', m[4]);
    else if (m[5]) push('wq-kw', m[5]);
    else if (m[6]) push('wq-num', m[6]);
    else if (m[7]) push('wq-fn', m[7]);
    else if (m[8]) push('wq-at', m[8]);
    else if (m[9]) push('wq-tx', m[9]);
    else push('wq-pn', m[10]);
  }
  return out;
}
// Консоль Chrome под кодом: строки con — что вывел console.log; «!…» — красная ошибка; «___» — пустое место «?».
function WqCon({ lines, innerRef, fresh }) {
  return (
    <div className={'wq-con' + (fresh ? ' is-fresh' : '')} ref={innerRef} translate="no">
      <div className="wq-con-tabs"><span>Elements</span><b>Console</b></div>
      <div className="wq-con-list">
        {lines.map((t0, i) => {
          const err = /^!/.test(t0); const warn = /^~/.test(t0); const t1 = err || warn ? t0.slice(1) : t0;
          const cnt = /^\[(\d+)\] /.exec(t1); const t = cnt ? t1.slice(cnt[0].length) : t1;   // «~» — предупреждение, «[N] » — повторы (тесты React, 19.12.2026)
          return <div key={i} className={'wq-con-row' + (err ? ' is-err' : warn ? ' is-warn' : '')}>{cnt ? <b className="wq-con-n">{cnt[1]}</b> : err ? <i aria-hidden="true">×</i> : warn ? <i aria-hidden="true">!</i> : null}{t === '___' ? <span className="wq-slot is-light">?</span> : <span>{t.split(/(___)/).map((p, j) => (p === '___' ? <span key={j} className="wq-slot is-light">?</span> : p))}</span>}</div>;
        })}
        {!lines.length ? <div className="wq-con-row is-empty">&nbsp;</div> : null}
      </div>
    </div>
  );
}
// Код на весь экран (заказчик, 11.12.2026: «добавь в тесты тоже кнопку которая открывает код»): значок в шапке редактора;
// нажатие открывает весь код крупно поверх теста (обрезанный код — целиком), закрыть — значок, Esc или щелчок по затемнению.
const WQ_MAXL = { open: { uz: 'Kodni butun ekranda ochish', ru: 'Код на весь экран', en: 'Full-screen code' }, close: { uz: 'Kichraytirish', ru: 'Свернуть', en: 'Exit full screen' } };
const wqLang = () => { const l = typeof window !== 'undefined' && window.__aqLang; return l === 'ru' || l === 'en' ? l : 'uz'; };
const WqMaxIcon = ({ on }) => (
  <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d={on ? 'M8 3v5H3M12 3v5h5M8 17v-5H3M12 17v-5h5' : 'M3 8V3h5M17 8V3h-5M3 12v5h5M17 12v5h-5'} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
function WqCode({ code, file, mark, fs, cut, innerRef, w, wrap, from, full }) {
  // from / full (тесты React, 19.12.2026): в окне — кусок файла с настоящими номерами строк, на весь экран — файл целиком
  const lines = String(code).replace(/^\n+|\s+$/g, '').split('\n');
  const from0 = from || 1;
  const fullLines = full ? String(full).replace(/^\n+|\s+$/g, '').split('\n') : null;
  const css = /\.css$/.test(file || '');
  const isJs = /\.(jsx?|json)$/.test(file || '') || file === 'bash';   // тесты React (19.12.2026): .jsx, .json и терминал — тоже без переносов
  const isJsx = /\.jsx$/.test(file || '');
  const isTerm = file === 'bash';
  const marks = mark || [];
  const [max, setMax] = useState(false);
  const maxRef = useRef(null);
  const body = (style, all) => {
    let inStyle = false;
    const ls = all && fullLines ? fullLines : lines; const st = all && fullLines ? 1 : from0;
    return (
      <div className="wq-ed-body" style={style}>
        {ls.map((ln, i) => {
          let toks;
          if (isTerm && typeof wqTermLine === 'function') toks = wqTermLine(ln, i);
          else if (isJsx && typeof wqJsxLine === 'function') toks = wqJsxLine(ln, i);
          else if (isJs) toks = wqJsLine(ln, i);
          else if (css || inStyle) toks = /<\/style>/.test(ln) ? wqHtmlLine(ln, i) : wqCssLine(ln, i);
          else toks = wqHtmlLine(ln, i);
          if (!css) { if (/<style[\s>]/.test(ln) && !/<\/style>/.test(ln)) inStyle = true; else if (/<\/style>/.test(ln)) inStyle = false; }
          return <div key={i} className={'wq-ln' + (marks.indexOf(i + st) >= 0 ? ' is-mark' : '')}><span className="wq-no">{i + st}</span><span className="wq-code">{toks.length ? toks : ' '}</span></div>;
        })}
      </div>
    );
  };
  useEffect(() => {
    if (!max) return undefined;
    const k = (e) => { if (e.key === 'Escape') setMax(false); };
    document.addEventListener('keydown', k);
    // тест ужат (zoom у карточки) — окно и затемнение возвращаем к настоящему размеру
    const el = maxRef.current;
    if (el) { let z = 1; for (let e = el.parentElement; e; e = e.parentElement) z *= parseFloat(getComputedStyle(e).zoom) || 1; const zz = Math.abs(z - 1) > 0.001 ? String(+(1 / z).toFixed(4)) : ''; el.style.zoom = zz; if (el.previousSibling) el.previousSibling.style.zoom = zz; }
    return () => document.removeEventListener('keydown', k);
  }, [max]);
  const L = wqLang();
  const tab = (on) => (
    <div className="wq-ed-tabs">
      <span className={'wq-ed-tab ' + (css ? 'is-css' : isTerm ? 'is-term' : isJsx ? 'is-jsx' : isJs ? 'is-js' : 'is-html')}>{file || 'index.html'}</span>
      {on || lines.length >= 3 || cut ? <button type="button" className="wq-maxbtn" aria-label={(on ? WQ_MAXL.close : WQ_MAXL.open)[L]} title={(on ? WQ_MAXL.close : WQ_MAXL.open)[L]}
        onClick={(e) => { e.stopPropagation(); setMax(!on); }}><WqMaxIcon on={on} /></button> : null}
    </div>
  );
  return (
    <div className={'wq-ed' + (isJs ? ' is-js' : '') + (isTerm ? ' is-term' : '') + (wrap ? ' is-wrap' : '') + (cut ? ' is-cut' : '')} ref={innerRef} style={Object.assign({}, fs ? { fontSize: fs } : null, cut ? { maxHeight: cut.max } : null, w ? { flex: '0 0 ' + w + 'px' } : null)}>
      {tab(false)}
      {body(cut && cut.off ? { marginTop: -cut.off } : undefined)}
      {max ? <div className="wq-maxbg" onClick={() => setMax(false)} /> : null}
      {max ? <div ref={maxRef} className={'wq-ed wq-ed-max' + (isJs ? ' is-js' : '')} onClick={(e) => e.stopPropagation()}>{tab(true)}{body(undefined, true)}</div> : null}
    </div>
  );
}

// ── СТРАНИЦА: честный браузер ──
function wqDoc(html, css, bs) {
  if (bs) {   // Bootstrap: свой CSS сайта не мешает, отступ страницы — после сброса Bootstrap
    return '<!doctype html><html data-bs-theme="light"><head><meta charset="utf-8"><style>' + bs + '</style><style>body{padding:12px}' + (css ? wqFiles(css) : '') + '</style></head><body>' + wqFiles(html) + '</body></html>';
  }
  const body = /<html[\s>]/i.test(html) ? null : html;
  const base = '<style>html{font-family:Arial,Helvetica,sans-serif;color:#111;background:#fff}body{margin:12px}img{max-width:100%}</style>';
  const own = css ? '<style>' + wqFiles(css) + '</style>' : '';
  if (body === null) {
    const full = wqFiles(html);
    return /<head[\s>]/i.test(full) ? full.replace(/<head([^>]*)>/i, '<head$1>' + base).replace(/<\/head>/i, own + '</head>') : full.replace(/<html([^>]*)>/i, '<html$1>' + base + own);
  }
  return '<!doctype html><html><head><meta charset="utf-8">' + base + own + '</head><body>' + wqFiles(body) + '</body></html>';
}
function WqVis({ code, file, mark, html, css, bs, vw: vwOwn, focus, title, con, conFresh, url, from, full }) {
  const box = useRef(null);
  const edRef = useRef(null);
  const frame = useRef(null);
  const ifr = useRef(null);
  const conRef = useRef(null);
  const hasCon = Array.isArray(con);
  const tick = useAqFit(box, [code, html, css, bs, hasCon ? con.join('\n') : '']);
  const [docH, setDocH] = useState(0);
  const [docTitle, setDocTitle] = useState('');
  const [fit, setFit] = useState(null);
  const hasPage = html != null;
  const hasCode = code != null;
  const js = /\.(jsx?|json)$/.test(file || '') || file === 'bash';   // тесты React (19.12.2026)
  const rx = /\.jsx$/.test(file || '');   // тесты React: страница рядом с кодом чаще (строки JSX длинные), см. ниже
  const srcDoc = hasPage ? wqDoc(html, css, bs) : null;
  const tabTitle = title || docTitle || 'index.html';   // название вкладки — то, что прочитал сам браузер (document.title)
  const measure = () => {
    const f = ifr.current; const d = f && f.contentDocument;
    if (!d || !d.documentElement) return;
    const old = f.style.height; f.style.height = '10px';   // иначе высота документа не меньше высоты окна
    const h = Math.max(rx ? 64 : 120, d.documentElement.scrollHeight, d.body ? d.body.scrollHeight : 0);   // пустая страница — белое окно, а не полоска (React: страницы короткие — окно ниже, на 360×640 оно не прячется)
    f.style.height = old;
    if (d.title !== docTitle) setDocTitle(d.title);
    setDocH((p) => (Math.abs(p - h) > 1 ? h : p));
  };
  useEffect(() => { if (!hasPage) return undefined; const t = [setTimeout(measure, 60), setTimeout(measure, 400)]; return () => t.forEach(clearTimeout); }, [srcDoc]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    const f = aqFree(box.current);
    if (!f) return;
    const wide = f.width >= 600;
    const both = hasCode && hasPage;
    let row = both && wide;
    const wideDoc = vwOwn > 520;   // широкая страница (vw 800 — «компьютер» в @media): рядом с кодом ей — 60% ширины
    const gap = 12;
    // Тесты JavaScript (заказчик, 11.12.2026: «код странно переносится»): строки кода не переносятся. Окно кода берёт ширину
    // своей самой длинной строки (не меньше половины), странице — остаток, но не меньше 36%; не влезает рядом
    // и при 11.5 px — код во всю ширину над страницей; не влезает и так (телефон, длинная строка) — перенос только по пробелам.
    let codeW = null; let wrap = false; let fsW = null; let side = false;
    if (js && hasCode && edRef.current) {
      const ed = edRef.current; const b0 = wide ? 15 : 13;
      ed.style.fontSize = b0 + 'px'; ed.style.width = 'max-content'; ed.style.maxWidth = 'none'; ed.style.flex = 'none';
      const r = (ed.offsetWidth + 2) / b0;   // ширина окна кода на 1 px шрифта
      const h0b = ed.offsetHeight;   // высота кода без переносов при b0
      ed.style.width = ''; ed.style.maxWidth = ''; ed.style.flex = '';
      if (row) {
        const half = Math.floor((f.width - gap) / 2);
        const pageMinW = Math.max(rx ? 200 : 220, Math.round((f.width - gap) * (rx ? 0.3 : 0.36)));
        const fsRow = Math.min(b0, Math.floor((f.width - gap - pageMinW) / r * 10) / 10);
        if (fsRow >= (rx ? 10 : 11.5)) { fsW = fsRow; codeW = Math.max(half, Math.ceil(r * fsRow)); } else row = false;
      }
      // Код и консоль без страницы (11.12.2026: после ответа «Maslahat» съедал место — код сжимался до шапки): если под кодом
      // консоли тесно (код мельче 11.5 px не влез бы), на ноутбуке консоль встаёт справа от кода, как в уроках.
      if (!row && hasCon && !hasPage && wide && conRef.current) {
        conRef.current.style.maxHeight = '';
        const cH = conRef.current.offsetHeight + gap + 4;
        if (34 + (h0b - 34) * 11.5 / b0 + cH > f.free) side = true;
      }
      if (!row) { const fsCol = Math.floor((side ? (f.width - gap) * 0.62 : f.width) / r * 10) / 10; if (fsCol >= 11) fsW = Math.min(b0, fsCol); else { wrap = true; fsW = b0; } }   // телефон: мельче 11 px не ужимаем — лучше перенос по пробелам с отступом
    }
    // Код: шрифт уменьшается (не мельче 10 px), пока редактор не влезет в свою долю высоты; не влез и так — редактор
    // показывает часть кода от первой выделенной строки (как окно сайта в тестах «ИИ» — часть от focus).
    // Телефон, код и страница друг под другом: до ответа странице остаётся 90–170 px; после ответа, если обоим тесно,
    // окно страницы прячется, а код берёт всё место.
    const answered = !!(box.current && box.current.closest('.aq-main') && box.current.closest('.aq-main').querySelector('.aq-fb'));
    let fs = null; let codeH = 0; let cut = null; let dropPage = false; let conH = 0;
    if (hasCode && edRef.current) {
      const pageMin = Math.max(90, Math.min(170, Math.round(f.free * 0.42)));
      if (hasCon && conRef.current) conRef.current.style.maxHeight = '';   // мерить консоль без прошлого ужатия
      conH = hasCon && conRef.current && !side ? conRef.current.offsetHeight + gap + 4 : 0;   // +4 — рамка консоли (после ответа на 360×640 вылезала на 3 px)   // консоль под кодом (тесты JavaScript)
      // React (19.12.2026): код над страницей, а странице под полосами Chrome (~64 px) не осталось бы и 70 px — окно страницы
      // прячется сразу, код берёт всё место (раньше место под окно оставалось пустым, а код показывал 5–6 строк)
      if (rx && wide && both && !row && pageMin - 64 < 70) dropPage = true;   // только ноутбук: на телефоне окно страницы до ответа нужно
      let limit = (both && !row && !dropPage ? f.free - pageMin - gap : f.free) - conH;
      edRef.current.style.maxHeight = 'none'; const body0 = edRef.current.querySelector('.wq-ed-body'); if (body0) body0.style.marginTop = '0px';
      const base = fsW || (wide ? 15 : 13);
      edRef.current.style.fontSize = base + 'px';
      const h0 = edRef.current.offsetHeight;
      // код важнее консоли (11.12.2026: после «Maslahat» код сжимался до шапки): не влезает код хотя бы в 11 px — консоль под кодом
      // получает не больше трети места (не меньше 60 px), лишние её строки уходят под край
      const conCap = (n) => Math.min(n, Math.max(60, Math.round(f.free * 0.3)));
      if (js && conH && 34 + (h0 - 34) * 11 / base > limit) limit += conH - conCap(conH);
      fs = base;
      if (h0 > limit) fs = Math.max(10, Math.floor(base * (limit - 34) / Math.max(1, h0 - 34) * 10) / 10);
      edRef.current.style.fontSize = fs + 'px';
      while (fs > 10 && edRef.current.offsetHeight > limit - 2) { fs = Math.max(10, Math.round((fs - 0.3) * 10) / 10); edRef.current.style.fontSize = fs + 'px'; }   // точная подгонка
      // Тесты JavaScript (10.12.2026): на телефоне код + консоль + страница — если коду тесно (не влез или мельче 11.5 px),
      // окно страницы прячется сразу: вопрос о консоли, а код — главное (иначе видны две строки кода).
      if (both && !row && (answered || hasCon) && (edRef.current.offsetHeight > limit || (hasCon && fs < 11.5))) {   // после ответа — код важнее окна
        dropPage = true; limit = f.free - conH;
        if (js && conH && 34 + (h0 - 34) * 11 / base > limit) limit += conH - conCap(conH);
        fs = base; edRef.current.style.fontSize = fs + 'px';
        while (fs > 10 && edRef.current.offsetHeight > limit - 2) { fs = Math.max(10, Math.round((fs - 0.3) * 10) / 10); edRef.current.style.fontSize = fs + 'px'; }
      }
      codeH = edRef.current.offsetHeight;
      if (codeH > limit) {
        const max = Math.max(hasCon ? 30 : 60, limit - 2);   // с консолью редактор может стать ниже 60 px — консоль важнее (360×640 после ответа)
        const ln = edRef.current.querySelector('.wq-ln.is-mark') || null;
        const body = edRef.current.querySelector('.wq-ed-body');
        const head = body ? body.offsetTop : 0;
        const lineH = ln ? ln.offsetHeight : 16;
        let off = 0;
        if (ln && body) off = Math.max(0, Math.min(body.offsetHeight - (max - head), ln.offsetTop - body.offsetTop - lineH));
        cut = { max, off: Math.round(off) };
        codeH = max;
      }
      // Консоль не влезает даже при самом низком редакторе (после ответа, длинный вывод) — консоль ужимается, лишние строки уходят под край.
      if (hasCon && conRef.current && side) conRef.current.style.maxHeight = f.free + 'px';
      else if (hasCon && conRef.current) {
        const room = f.free - codeH - gap - 2;
        conRef.current.style.maxHeight = conH - gap - 4 > room ? Math.max(40, room) + 'px' : '';
      }
      // те же стили — сразу в DOM: если расчёт не изменился, React не перерисует, а сброс выше уже стёр их
      edRef.current.style.maxHeight = cut ? cut.max + 'px' : '';
      if (body0) body0.style.marginTop = cut && cut.off ? -cut.off + 'px' : '';
    }
    let pg = null;
    if (hasPage && frame.current && docH) {
      const big = bs && f.width >= 900;   // Bootstrap на широком ноутбуке: страница шире (блок теста там шире — CSS .is-bs)
      const maxW = row ? (codeW ? f.width - gap - codeW : Math.floor((f.width - gap) * (wideDoc ? 0.6 : 0.5))) : Math.min(f.width, wide ? (big ? 820 : 640) : 480);
      // JS рядом с широким кодом: страница уже (не меньше 280 px), чтобы её текст не мельчал (11.12.2026)
      const vw = vwOwn || (row && codeW ? Math.max(280, Math.min(420, Math.round(maxW / 0.72))) : row ? (big ? 480 : 420) : wide ? (big ? 720 : 560) : 360);   // текст страницы — почти в натуральную величину
      // высота полос Chrome — по самим полосам: у спрятанного окна высота 0, и разность ушла бы в минус (окно мигало бы)
      const chrome = Array.prototype.reduce.call(frame.current.querySelectorAll('.aq-br-bar, .aq-br-tool'), (n, el) => n + el.offsetHeight, 0);
      const freeH = (both && !row ? f.free - codeH - gap - conH : f.free) - chrome;   // на телефоне консоль тоже над окном страницы (тесты JS, 10.12.2026)
      const kW = maxW / vw; const kH = freeH / docH;
      const kMin = Math.min(kW, wide ? 0.5 : 0.55);
      const k = Math.max(Math.min(kW, kH), kMin);
      const fullH = Math.round(docH * k);
      const viewH = Math.max(0, Math.min(fullH, freeH));
      let off = 0;
      if (viewH < fullH && focus && ifr.current && ifr.current.contentDocument) {
        const el = ifr.current.contentDocument.querySelector(focus);
        if (el) off = Math.min(fullH - viewH, Math.max(0, Math.round((el.getBoundingClientRect().top - 8) * k)));
      }
      // Bootstrap (заказчик, 21.11.2026: «окна не вровень»): рядом с кодом окно страницы не ниже редактора — страница
      // белая до низа, как в настоящем браузере; редактор, если он ниже, тянется до низа окна (CSS .is-bs).
      const viewH2 = bs && row && codeH ? Math.max(viewH, Math.min(freeH, codeH - chrome)) : js && row && codeH ? Math.max(viewH, Math.min(freeH, codeH + (conH ? conH - 4 : 0) - chrome)) : viewH;   // JS: окно страницы вровень с колонкой «код + консоль» (11.12.2026)
      pg = { vw, k, viewH: viewH2, off, hide: dropPage || viewH < Math.min(70, fullH - 1) };   // короткая страница видна целиком — не прячем (тесты Bootstrap, 20.11.2026)   // места на окно нет (телефон после ответа) — окно прячется, как в тестах «ИИ»
    }
    const next = { row, wideDoc: row && wideDoc, fs, cut, pg, codeW: row ? codeW : null, wrap, side };
    setFit((p) => (JSON.stringify(p) === JSON.stringify(next) ? p : next));
  }, [tick, docH, code, html, css]); // eslint-disable-line react-hooks/exhaustive-deps
  const pg = fit && fit.pg;
  const vw = pg ? pg.vw : (vwOwn || 360);
  useEffect(() => { if (hasPage) measure(); }, [vw]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div ref={box} className={'wq-vis' + (bs ? ' is-bs' : '') + (js ? ' is-js' : '') + (fit && fit.row ? ' is-row' : '') + (fit && fit.wideDoc ? ' is-wide-doc' : '') + (hasCode && hasPage ? ' is-both' : '')}>
      {hasCode && hasCon ? (
        <div className={'wq-stack' + (fit && fit.side ? ' is-side' : '')} style={fit && fit.codeW ? { flex: '0 0 ' + fit.codeW + 'px' } : undefined}><WqCode code={code} file={file} mark={mark} fs={fit && fit.fs} cut={fit && fit.cut} innerRef={edRef} wrap={fit && fit.wrap} from={from} full={full} /><WqCon lines={con} innerRef={conRef} fresh={conFresh} /></div>
      ) : hasCode ? <WqCode code={code} file={file} mark={mark} fs={fit && fit.fs} cut={fit && fit.cut} innerRef={edRef} w={fit && fit.codeW} wrap={fit && fit.wrap} from={from} full={full} /> : null}
      {hasPage ? (
        <AqBrowser title={tabTitle} url={url} innerRef={frame} style={pg ? (pg.hide ? { width: Math.round(vw * pg.k), visibility: 'hidden', height: 0, position: 'absolute' } : { width: Math.round(vw * pg.k) }) : { visibility: 'hidden', width: 240 }}>
          <div className="wq-page" style={{ height: pg ? pg.viewH : 1 }}>
            <iframe ref={ifr} title={tabTitle} srcDoc={srcDoc} sandbox="allow-same-origin" scrolling="no" tabIndex={-1} onLoad={measure}
              style={{ width: vw, height: docH || 10, transform: 'translateY(' + -(pg ? pg.off : 0) + 'px) scale(' + (pg ? pg.k : 1) + ')' }} />
          </div>
        </AqBrowser>
      ) : null}
    </div>
  );
}

const WQ_CSS = `
.wq-vis { display: flex; flex-direction: column; align-items: center; gap: 12px; width: 100%; min-height: 0; }
.wq-vis.is-row { flex-direction: row; align-items: flex-start; justify-content: center; }
.wq-vis.is-row > .wq-ed { flex: 1 1 50%; min-width: 0; }
.wq-vis.is-row.is-wide-doc > .wq-ed { flex-basis: 38%; }
.wq-ed { flex: none; align-self: stretch; overflow: hidden; border-radius: 12px; background: #1E1E1E; box-shadow: 0 10px 26px rgba(15, 23, 42, .14); font: 600 13px/1.45 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: #D4D4D4; text-align: left; }
.wq-vis.is-row > .wq-ed { align-self: flex-start; }
.wq-ed-tabs { display: flex; background: #252526; }
.wq-ed-tab { display: flex; align-items: center; gap: 7px; padding: 6px 14px; background: #1E1E1E; border-top: 2px solid #FA4F28; color: #fff; font-family: Inter, system-ui, sans-serif; font-size: 12px; font-weight: 500; }
.wq-ed-tab::before { content: '<>'; color: #E44D26; font: 700 11px/1 'JetBrains Mono', monospace; }
.wq-ed-tab.is-css::before { content: '#'; color: #42A5F5; }
.wq-ed-body { padding: 8px 0 10px; }
.wq-ed.is-cut { position: relative; }
.wq-ed.is-cut::after { content: ''; pointer-events: none; position: absolute; left: 0; right: 0; bottom: 0; height: 18px; background: linear-gradient(rgba(30, 30, 30, 0), #1E1E1E); }
@media (max-width: 719px) { .wq-ed { line-height: 1.36; } .wq-ed-tab { padding: 4px 12px; font-size: 11.5px; } .wq-ed-body { padding: 5px 0 7px; } }
.wq-ln { display: flex; padding: 0 12px 0 0; white-space: pre; }
.wq-ln.is-mark { background: rgba(250, 79, 40, .16); box-shadow: inset 3px 0 0 #FA4F28; }
.wq-no { flex: 0 0 2.6em; padding-right: 1em; text-align: right; color: #6E7681; user-select: none; }
.wq-code { min-width: 0; white-space: pre-wrap; overflow-wrap: anywhere; }
.wq-fn { color: #DCDCAA; }
.wq-ed-tab.is-js::before { content: 'JS'; color: #1E1E1E; background: #F7DF1E; padding: 1px 3px; border-radius: 2px; font: 800 9px/1.2 Inter, sans-serif; }
.wq-ed.is-js .wq-code { white-space: pre; overflow-wrap: normal; }
.wq-ed.is-js.is-wrap .wq-code, .wq-ed.wq-ed-max.is-js .wq-code { white-space: pre-wrap; overflow-wrap: break-word; padding-left: 2ch; text-indent: -2ch; }
.wq-vis.is-row.is-js { align-items: stretch; }
.wq-stack.is-side { flex-direction: row; align-items: stretch; width: 100%; }
.wq-stack.is-side > .wq-ed { flex: 1 1 auto; min-width: 0; align-self: stretch; }
.wq-stack.is-side > .wq-con { flex: 0 0 calc(38% - 12px); min-width: 0; }
.wq-vis.is-row.is-js > .wq-stack > .wq-ed { flex-grow: 1; }
.wq-vis.is-row.is-js > .wq-ed { align-self: stretch; }
.wq-con.is-fresh .wq-con-row { animation: wqConIn .6s ease-out; }
@keyframes wqConIn { from { opacity: 0; background: rgba(34, 197, 94, .25); } 40% { opacity: 1; background: rgba(34, 197, 94, .25); } }
@media (prefers-reduced-motion: reduce) { .wq-con.is-fresh .wq-con-row { animation: none; } }
.wq-ed-tabs { align-items: center; }
.wq-maxbtn { all: unset; box-sizing: border-box; margin: 0 6px 0 auto; width: 26px; height: 22px; display: inline-flex; align-items: center; justify-content: center; position: relative;
  border-radius: 6px; color: #9CA3AF; cursor: pointer; transition: color .15s, background .15s; touch-action: manipulation; }
.wq-maxbtn::before { content: ''; position: absolute; inset: -10px -8px; }
.wq-maxbtn:hover, .wq-maxbtn:focus-visible { color: #fff; background: rgba(255, 255, 255, .1); }
.wq-maxbtn svg { display: block; pointer-events: none; }
.wq-maxbg { position: fixed; inset: 0; z-index: 2147483000; background: rgba(15, 23, 42, .55); animation: wqMaxIn .18s ease-out; }
.wq-ed.wq-ed-max { position: fixed; z-index: 2147483001; top: 16px; left: 0; right: 0; margin: 0 auto; width: min(1100px, calc(100vw - 32px)); max-height: calc(100dvh - 32px); overflow: hidden auto;
  font-size: 18px; line-height: 1.45; box-shadow: 0 24px 64px rgba(15, 23, 42, .45); animation: wqMaxIn .18s ease-out; }
.wq-ed.wq-ed-max .wq-ed-tabs { position: sticky; top: 0; z-index: 1; }
.wq-ed.wq-ed-max .wq-maxbtn { width: 32px; height: 28px; color: #E5E7EB; background: rgba(255, 255, 255, .12); }
@keyframes wqMaxIn { from { opacity: 0; } }
@media (max-width: 719px) { .wq-ed.wq-ed-max { top: 8px; width: calc(100vw - 16px); max-height: calc(100dvh - 16px); font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .wq-maxbg, .wq-ed.wq-ed-max { animation: none; } }
.wq-stack { display: flex; flex-direction: column; gap: 12px; align-self: stretch; min-width: 0; }
.wq-vis.is-row > .wq-stack { flex: 1 1 50%; }
.wq-con { flex: none; overflow: hidden; border-radius: 12px; background: #fff; border: 1px solid #D9DEE7; box-shadow: 0 10px 26px rgba(15, 23, 42, .10); text-align: left; }
.wq-con-tabs { display: flex; gap: 14px; padding: 5px 12px; background: #F1F3F4; border-bottom: 1px solid #DADCE0; font: 500 11.5px/1.3 Inter, system-ui, sans-serif; color: #5F6368; }
.wq-con-tabs b { color: #1A73E8; font-weight: 600; box-shadow: inset 0 -2px 0 #1A73E8; padding-bottom: 2px; }
.wq-con-list { padding: 2px 0; font: 500 13px/1.45 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: #202124; }
.wq-con-row { display: flex; align-items: baseline; gap: 6px; padding: 3px 12px; border-bottom: 1px solid #F1F3F4; white-space: pre-wrap; overflow-wrap: anywhere; }
.wq-con-row.is-err { background: #FCEBEB; color: #C5221F; border-bottom-color: #F8D3D1; }
.wq-con-row.is-err i { font-style: normal; font-weight: 800; }
.wq-con-row.is-empty { color: #9AA0A6; }
.wq-slot.is-light { color: #C2410C; background: #FFF4EE; }
@media (max-width: 719px) { .wq-con-list { font-size: 12px; } .wq-con-row { padding: 2px 10px; } }
.wq-tg { color: #569CD6; } .wq-at { color: #9CDCFE; } .wq-str { color: #CE9178; } .wq-num { color: #B5CEA8; }
.wq-pn { color: #808080; } .wq-tx { color: #D4D4D4; } .wq-cm { color: #6A9955; } .wq-sel { color: #D7BA7D; } .wq-kw { color: #C586C0; }
.wq-slot { display: inline-block; min-width: 2.2em; margin: 0 2px; padding: 0 6px; border: 1.5px dashed #FA4F28; border-radius: 5px; color: #FDBA74; text-align: center; line-height: 1.25; }
.wq-page { overflow: hidden; background: #fff; }
.wq-page iframe { display: block; border: 0; transform-origin: 0 0; background: #fff; pointer-events: none; }
.wq-vis .aq-br { flex: none; }
/* Тесты Bootstrap (заказчик, 21.11.2026: «узко, окна не вровень»): на широком ноутбуке блок теста шире; код и окно страницы
   рядом — одной высоты. */
.wq-vis.is-row.is-bs { align-items: stretch; }
.wq-vis.is-row.is-bs > .wq-ed { align-self: stretch; }
@media (min-width: 1100px) {
  .aq-main:has(.wq-vis.is-bs) { max-width: 1040px; }
  .aq:has(.wq-vis.is-bs) .aq-fb-in { max-width: 1040px; }
}
`;

// Тесты JavaScript (10.12.2026): вопрос задаёт картинку полями, без JSX (файл вопросов читает и проверка запуском — jscheck.mjs):
// code — script.js, con — консоль, html/css — страница, mark — выделенные строки; opts — общие варианты на всех языках.
// Страница вопросов JS — плотнее обычной: заголовок не больше 22 px, поля и кнопки крупнее для глаза.
const WQ_JS_PAGE = 'body{font:15px/1.35 Arial,sans-serif;margin:10px}h1{font-size:22px;margin:0 0 8px}h2{font-size:18px;margin:0 0 6px}p{margin:6px 0}ul,ol{margin:6px 0;padding-left:22px}button,input,select{font:inherit}';
function wqAutoVis(list) {
  list.forEach((q) => {
    ['uz', 'ru', 'en'].forEach((L) => { if (q[L] && !q[L].opts && q.opts) q[L].opts = q.opts; });
    if (!q.vis && (q.code != null || q.html != null)) {
      // после верного ответа консоль показывает настоящий вывод кода (conReal — снят запуском в Chrome, tools/webtest/jscheck.mjs; 11.12.2026)
    q.vis = (L, T, ok) => <WqVis file={q.file || 'script.js'} code={q.code} con={ok && q.conReal ? q.conReal : q.con} conFresh={!!(ok && q.conReal)} html={q.html} css={q.css != null ? q.css : WQ_JS_PAGE} mark={q.mark} vw={q.vw} title={q.title} />;
    }
  });
  return list;
}

// ── ТЕСТЫ КУРСА REACT (19.12.2026, заказчик: «давай теперь тесты создадим по реакту») ──
// Подключается после tools/webtest/web-kit.jsx. Картинка вопроса — тот же WqVis, что у тестов JavaScript: окно кода
// (App.jsx с подсветкой JSX, терминал «bash», JSON), страница в окне Chrome и консоль. Страницу, консоль, плашку Vite
// и код на языке теста не рисует сам тест: их снимает движок курса React (tools/rxengine/rx-engine.jsx) при проверке
// node tools/webtest/reactcheck.mjs и кладёт в tools/webtest/react/real.json; сборка вставляет снимок в файл теста (RQ_REAL).

// JSX: JS-части — как wqJsLine; <Tag …> и </Tag> — теги (компонент с большой буквы — бирюзовый, как в VS Code),
// атрибуты — голубые, строки — терракота, { … } в теге и в тексте — снова JS; текст между тегами — светлый.
function wqJsxLine(line, key) {
  const out = []; let n = 0; const L = line.length;
  const push = (c, t) => { if (t) out.push(<span key={key + '-' + n++} className={c}>{t}</span>); };
  const slot = (c, t) => t.split(/(___)/).forEach((p) => (p === '___' ? out.push(<span key={key + '-' + n++} className="wq-slot">?</span>) : push(c, p)));
  // Имя компонента в коде (function App, export default App, import HeroCard) — зелёным, как в уроках (заказчик, 21.12.2026).
  const js = (t) => { if (t) wqJsLine(t, key + '-j' + n++).forEach((x) => out.push(x && x.props && /^wq-(at|fn)$/.test(x.props.className) && /^[A-Z]/.test(String(x.props.children)) ? <span key={x.key} className="wq-cmp">{x.props.children}</span> : x)); };
  // «<» — тег, если перед ним не имя, число, «)» или «]» (a < b — сравнение); после текста и после return — всегда тег.
  const isTag = (j) => line[j] === '<' && /[A-Za-z/>]/.test(line[j + 1] || '') && (inText || line[j + 1] === '/' || /\breturn\s*$/.test(line.slice(0, j)) || !/[\w$)\]]\s*$/.test(line.slice(0, j)));
  const brace = (j) => {   // парная «}» от «{» на месте j (строки внутри пропускаются); нет пары — конец строки
    let d = 0;
    for (let k = j; k < L; k += 1) {
      const c = line[k];
      if (c === '"' || c === "'" || c === '`') { k += 1; while (k < L && line[k] !== c) { if (line[k] === '\\') k += 1; k += 1; } continue; }
      if (c === '{') d += 1;
      else if (c === '}') { d -= 1; if (d === 0) return k; }
    }
    return L;
  };
  // Строка, начатая не с кода, а с текста между тегами (продолжение JSX со строки выше): «  Kodi» внутри <h1> на своей строке.
  // Строка-текст целиком (между тегами на своей строке): «      Sotib olish» — светлым, не как имя компонента.
  if (/^\s{4,}\S/.test(line)) {
    const t = line.trim();
    if (!/[=(){};<>"`[\]]/.test(t) && !/,$/.test(t) && !/^\/\//.test(t) && !/^[\w$]+\s*:/.test(t)
      && !/^(import|export|from|return|const|let|var|function|if|else|for|while|async|await)\b/.test(t)) {
      const lead = /^\s*/.exec(line)[0]; push('wq-tx', lead); slot('wq-tx', line.slice(lead.length)); return out;
    }
  }
  let i = 0; let inText = false; let buf = '';
  const flush = () => { if (!buf) return; if (inText) slot('wq-tx', buf); else js(buf); buf = ''; };
  while (i < L) {
    if (isTag(i)) {
      flush();
      const m = /^<(\/?)([A-Za-z][\w.]*)?/.exec(line.slice(i));
      push('wq-pn', '<' + m[1]);
      if (m[2]) push(/^[A-Z]/.test(m[2]) ? 'wq-cmp' : 'wq-tg', m[2]);
      i += m[0].length;
      let closed = false;
      while (i < L) {
        const c = line[i];
        if (c === '>') { push('wq-pn', '>'); i += 1; inText = true; closed = true; break; }   // после </b> текст продолжается: «</b> yuguradi»
        if (c === '/' && line[i + 1] === '>') { push('wq-pn', '/>'); i += 2; inText = false; closed = true; break; }
        if (c === '"' || c === "'") { let k = i + 1; while (k < L && line[k] !== c) k += 1; slot('wq-str', line.slice(i, k + 1)); i = k + 1; continue; }
        if (c === '{') { const k = brace(i); push('wq-pn', '{'); js(line.slice(i + 1, k)); if (k < L) push('wq-pn', '}'); i = k + 1; continue; }
        if (line.slice(i, i + 3) === '___') { out.push(<span key={key + '-' + n++} className="wq-slot">?</span>); i += 3; continue; }
        const a = /^[A-Za-z_$][\w$:-]*/.exec(line.slice(i));
        if (a) { push('wq-at', a[0]); i += a[0].length; continue; }
        if (line.slice(i, i + 3) === '___') { out.push(<span key={key + '-' + n++} className="wq-slot">?</span>); i += 3; continue; }
        push(c === '=' ? 'wq-pn' : 'wq-tx', c); i += 1;
      }
      if (!closed) inText = false;
      continue;
    }
    const c = line[i];
    if (inText && c === '{') { flush(); const k = brace(i); push('wq-pn', '{'); js(line.slice(i + 1, k)); if (k < L) push('wq-pn', '}'); i = k + 1; continue; }
    if (inText && /[)};]/.test(c) && !buf.trim()) { flush(); inText = false; }
    buf += c; i += 1;
  }
  flush();
  return out;
}
// Терминал VS Code: «~/Desktop/kodi-run $ buyruq» — приглашение зелёное, команда светлая; ответы — серые, ошибки — красные.
function wqTermLine(line, key) {
  const out = []; let n = 0;
  const push = (c, t) => { if (t) out.push(<span key={key + '-' + n++} className={c}>{t}</span>); };
  const slot = (c, t) => t.split(/(___)/).forEach((p) => (p === '___' ? out.push(<span key={key + '-' + n++} className="wq-slot">?</span>) : push(c, p)));
  const m = /^(\S*\s?\$)(\s)(.*)$/.exec(line);
  if (m) { push('wq-tm-pr', m[1]); push('wq-tx', m[2]); slot('wq-tm-cmd', m[3]); return out; }
  if (/^\s*(npm (ERR!|error)|error|Error|fatal|\[ERROR\]|ERR!)/.test(line)) { slot('wq-tm-err', line); return out; }
  if (/^\s*(✓|➜|VITE|added|> )/.test(line)) { slot('wq-tm-ok', line); return out; }
  slot('wq-tm-out', line);
  return out;
}

// Картинка вопроса из снимка движка: q.files (имя → строки или текст), q.show (какие файлы в окне кода; другие файлы —
// строкой-заголовком «// components/HeroCard.jsx»), q.term (терминал), q.json; RQ_REAL[q.id][L] — код, страница, консоль
// на языке теста. q.page: 'real' — страница как есть; 'hide' — «?» до верного ответа, потом настоящая; 'none' — без окна.
// q.con: 'real' / 'hide' / 'none' — так же для консоли (по умолчанию — показать, если в ней что-то есть).
const RQ_HIDE_PAGE = '<div data-rq-hide style="font:700 40px/1 Arial,sans-serif;color:#C9CDD3;text-align:center;padding:10px 0">?</div>';   // data-rq-hide: заглушка — замер не считает её спрятанное окно ошибкой
const RQ_PAGE_CSS = 'body{font:15px/1.35 Arial,sans-serif;margin:10px;color:#111}h1{font-size:24px;margin:0 0 8px}h2{font-size:20px;margin:6px 0}h3{font-size:17px;margin:6px 0}p{margin:6px 0}ul,ol{margin:6px 0;padding-left:22px}button,input,select{font:inherit}button{margin:2px 4px 2px 0}input{padding:2px 4px}img{max-width:100%}a+a{margin-left:12px}';
function rqAutoVis(list) {
  list.forEach((q) => {
    ['uz', 'ru', 'en'].forEach((L) => {
      const R = (q.real && q.real[L]) || {};
      if (q[L] && !q[L].opts && (R.opts || q.opts)) q[L].opts = R.opts || q.opts;
    });
    if (q.vis) return;
    q.vis = (L, T, ok) => {
      const R = (q.real && (q.real[L] || q.real.uz)) || {};
      const code = R.code != null ? R.code : null;
      const pageMode = q.page || (R.html != null ? 'real' : 'none');
      const html = pageMode === 'none' || R.html == null ? null : pageMode === 'hide' && !ok ? RQ_HIDE_PAGE : R.html;
      const conMode = q.con || (R.con && R.con.length ? 'real' : 'none');
      const con = conMode === 'none' || !R.con ? null : conMode === 'hide' && !ok ? ['___'] : R.con;
      return <WqVis file={R.file || 'App.jsx'} code={code} con={con} conFresh={!!(ok && conMode === 'hide')} html={html} css={(R.css || '') ? RQ_PAGE_CSS + R.css : RQ_PAGE_CSS} mark={q.mark || R.mark} title={R.title || 'kodi-run'} url={R.url || 'localhost:5173'} from={R.from} full={R.full} />;
    };
  });
  return list;
}
const RQ_CSS = `
/* окно кода у выделенной строки (cut): шапка «App.jsx» поверх строк, а не под ними */
.wq-ed-tabs { position: relative; z-index: 1; }
/* терминал — без номеров строк, как в настоящем */
.wq-ed.is-term .wq-no { display: none; }
.wq-ed.is-term .wq-code { padding-left: 14px; }
.wq-cmp { color: #4EC9B0; }
.wq-tm-pr { color: #23D18B; } .wq-tm-cmd { color: #F3F3F3; } .wq-tm-out { color: #BDBDBD; } .wq-tm-err { color: #F14C4C; } .wq-tm-ok { color: #8BD18B; }
.wq-ed-tab.is-jsx::before { content: 'JSX'; color: #61DAFB; font: 800 9px/1.2 Inter, sans-serif; }
.wq-ed-tab.is-term::before { content: '>_'; color: #23D18B; font: 800 10px/1 'JetBrains Mono', monospace; }
.wq-con-row.is-warn { background: #FFFBE6; color: #5C3C00; border-color: #FFF0B3; }
.wq-con-row.is-warn i { color: #B48A00; }
.wq-con-n { display: inline-block; min-width: 16px; padding: 0 4px; margin-right: 6px; border-radius: 8px; background: #8E99A6; color: #fff; font: 600 10px/16px Arial, sans-serif; text-align: center; }
`;

// ТЕСТЫ К ТЕМЕ 26 «Что такое API» (урок 25 курса React, 19.12.2026) — 5 вопросов.
// Тема: браузер (клиент) шлёт запрос по адресу API, сервер отвечает JSON; /users — список, /users/1 — один; [ ] — массив,
// { } — объект, вложенное — через точку (user.address.city); 404 — такого адреса нет. Картинка — настоящий ответ учебной
// копии JSONPlaceholder (rx-api-data). Верные ответы: A, C, B, D, B. Проверка — reactcheck.mjs 26 (форма и картинки).
const SLUG = 'chto-takoe-api';
const QS = [
  { id: 'react-25t1', target: 'react-25', ptype: 'React', tag: 'list-address', correct: 0, mono: true,
    json: 'users/1', hl: ['"id": 1'],
    opts: ['https://jsonplaceholder.typicode.com/users', 'https://jsonplaceholder.typicode.com/users/0', 'https://jsonplaceholder.typicode.com/user', 'https://jsonplaceholder.typicode.com/users.html'],
    uz: { ctx: "Bu users/1 manzilining javobi: bitta foydalanuvchi.", q: "Qaysi manzil hamma foydalanuvchilar ro'yxatini beradi?",
      ok: "To'g'ri! /users butun ro'yxatni beradi, /users/1 esa faqat birinchisini. Raqam qo'shilsa, bitta foydalanuvchi keladi.", hint: "Manzil oxiridagi raqam nimani tanlaydi? Raqamsiz manzil nimani qaytaradi?", alt: "Bitta foydalanuvchining JSON javobi" },
    ru: { ctx: 'Это ответ по адресу users/1: один пользователь.', q: 'Какой адрес даст список всех пользователей?',
      ok: 'Верно! /users отдаёт весь список, а /users/1 — только первого. С числом на конце приходит один пользователь.', hint: 'Что выбирает число в конце адреса? Что вернёт адрес без числа?', alt: 'JSON-ответ с одним пользователем' },
    en: { ctx: 'This is the answer from users/1: one user.', q: 'Which address gives the list of all users?',
      ok: 'Right! /users gives the whole list, /users/1 only the first one. Add a number and one user comes back.', hint: 'What does the number at the end of the address choose? What does the address without a number return?', alt: 'A JSON answer with one user' } },
  { id: 'react-25t2', target: 'react-25', ptype: 'React', tag: 'nested', correct: 2, mono: true,
    json: 'users/1', hl: ['"city"'],
    opts: ['user.city', 'user.address', 'user.address.city', 'address.city'],
    uz: { ctx: "Javob user qutisiga tushdi deylik. Shahar address ichida turibdi.", q: "Foydalanuvchining shahrini qanday olamiz?",
      ok: "Ha! city address obyektining ichida: oldin address'ga, keyin city'ga nuqta bilan kiramiz.", hint: "city qaysi obyekt ichida? Ichma-ich xususiyatga nuqta bilan qanday yetib boriladi?", alt: "address ichidagi city" },
    ru: { ctx: 'Допустим, ответ лежит в коробке user. Город — внутри address.', q: 'Как достать город пользователя?',
      ok: 'Да! city лежит внутри объекта address: сначала через точку в address, потом в city.', hint: 'Внутри какого объекта city? Как через точку дойти до вложенного свойства?', alt: 'city внутри address' },
    en: { ctx: 'Say the answer is in a box called user. The city is inside address.', q: 'How do we get the user’s city?',
      ok: 'Yes! city is inside the address object: first into address with a dot, then into city.', hint: 'Which object is city inside? How do you reach a nested property with dots?', alt: 'city inside address' } },
  { id: 'react-25t3', target: 'react-25', ptype: 'React', tag: '404', correct: 1,
    json: 'userz',
    uz: { ctx: "Kodi manzilda adashdi: userz deb yozdi. Network'da 404, javob {}.", q: "404 kodi nima deydi?",
      opts: ["Server buzildi", "Serverda bunday manzil yo'q", "Internet o'chgan", "Ro'yxat bor, lekin hozir bo'sh"],
      ok: "Topdingiz! 404 bu «topilmadi»: server ishlayapti, lekin bunday manzilni bilmaydi. Manzilni tekshirish kerak.", hint: "Server javob berdimi? 404 qaysi so'z bilan tarjima qilinadi?", alt: "404 javobi" },
    ru: { ctx: 'Коди ошибся в адресе: написал userz. В Network — 404, ответ {}.', q: 'Что значит код 404?',
      opts: ['Сервер сломался', 'На сервере нет такого адреса', 'Нет интернета', "Список есть, но он пока пустой"],
      ok: 'Точно! 404 — «не найдено»: сервер работает, но такого адреса не знает. Нужно проверить адрес.', hint: 'Ответил ли сервер? Как переводится 404?', alt: 'Ответ 404' },
    en: { ctx: 'Kodi got the address wrong: wrote userz. Network shows 404, the answer is {}.', q: 'What does the code 404 mean?',
      opts: ['The server broke', 'The server has no such address', 'The internet is off', "The list exists but is empty now"],
      ok: 'Exactly! 404 means “not found”: the server works but doesn’t know that address. Check the address.', hint: 'Did the server answer? What does 404 stand for?', alt: 'A 404 answer' } },
  { id: 'react-25t4', target: 'react-25', ptype: 'React', tag: 'array', correct: 3,
    json: 'users', hl: ['['],
    uz: { ctx: "Bu /users javobining boshi.", q: "Javob [ belgisi bilan boshlansa, bu nimani bildiradi?",
      opts: ['Bitta obyekt keldi', 'Server adashdi', "Bu oddiy matn, ma'lumot emas", "Massiv: ichida ko'p obyekt"],
      ok: "Aynan! [ ] massiv, { } esa obyekt. /users massiv qaytaradi: ichida o'nta foydalanuvchi-obyekt.", hint: "JavaScript'da qaysi qavs massivni ochadi, qaysi biri obyektni?", alt: "users javobining boshi" },
    ru: { ctx: 'Это начало ответа /users.', q: 'Что значит, если ответ начинается со знака [ ?',
      opts: ['Пришёл один объект', 'Сервер ошибся', "Это обычный текст, без данных", 'Массив: внутри много объектов'],
      ok: 'Именно! [ ] — массив, { } — объект. /users возвращает массив: внутри десять объектов-пользователей.', hint: 'Какая скобка в JavaScript открывает массив, а какая — объект?', alt: 'Начало ответа users' },
    en: { ctx: 'This is the start of the /users answer.', q: 'What does it mean if the answer starts with [ ?',
      opts: ['One object arrived', 'The server made a mistake', "It’s plain text with no data", 'An array: many objects inside'],
      ok: 'That’s it! [ ] is an array, { } is an object. /users returns an array: ten user objects inside.', hint: 'Which bracket opens an array in JavaScript, and which opens an object?', alt: 'The start of the users answer' } },
  { id: 'react-25t5', target: 'react-25', ptype: 'React', tag: 'client', correct: 1,
    json: 'todos/1',
    uz: { ctx: "Sayt vazifalar ro'yxatini ko'rsatmoqchi. Ma'lumot serverda.", q: "Ma'lumot saytga qanday keladi?",
      opts: ["Server o'zi saytga yuborib turadi", "Brauzer so'raydi, server JSON yuboradi", "Ma'lumot oldindan kodga yozib qo'yiladi", "Vite uni internetdan o'zi topadi"],
      ok: "Qoyil! Brauzerdagi sayt, ya'ni klient, API manziliga so'rov yuboradi. Server javobni JSON qilib qaytaradi. API ofitsiantga o'xshaydi.", hint: "Ofitsiant misolini eslang: kim buyurtma beradi, kim olib keladi?", alt: "Vazifaning JSON javobi" },
    ru: { ctx: 'Сайт хочет показать список дел. Данные — на сервере.', q: 'Как данные попадают на сайт?',
      opts: ['Сервер сам присылает их сайту', "Браузер просит, сервер отвечает JSON", 'Данные заранее вписаны в код', 'Vite сам находит их в интернете'],
      ok: 'Здорово! Сайт в браузере, то есть клиент, шлёт запрос по адресу API. Сервер возвращает ответ в JSON. API похож на официанта.', hint: 'Вспомни официанта: кто делает заказ, а кто приносит?', alt: 'JSON-ответ с одним делом' },
    en: { ctx: 'The site wants to show a to-do list. The data is on a server.', q: 'How does the data get to the site?',
      opts: ['The server sends it to the site by itself', "The browser asks, the server answers with JSON", 'The data is written into the code in advance', 'Vite finds it online by itself'],
      ok: 'Great! The site in the browser, the client, sends a request to the API. The server answers with JSON. An API is like a waiter.', hint: 'Remember the waiter: who places the order and who brings it?', alt: 'A JSON answer with one to-do' } }
];

const RQ_REAL = {"react-25t1":{"uz":{"file":"users.json","code":"{\n  \"id\": 1,\n  \"name\": \"Leanne Graham\",\n  \"username\": \"Bret\",\n  \"email\": \"Sincere@april.biz\",\n  \"address\": {\n    \"street\": \"Kulas Light\",\n    \"suite\": \"Apt. 556\",\n    \"city\": \"Gwenborough\",\n    \"zipcode\": \"92998-3874\",\n    \"geo\": {\n      \"lat\": \"-37.3159\",\n      \"lng\": \"81.1496\"\n    }\n  },\n  \"phone\": \"1-770-736-8031 x56442\",\n  \"website\": \"hildegard.org\",\n  \"company\": {\n    \"name\": \"Romaguera-Crona\",\n    \"catchPhrase\": \"Multi-layered client-server neural-net\",\n    \"bs\": \"harness real-time e-markets\"\n  }\n}","mark":[2]},"ru":{"opts":["https://jsonplaceholder.typicode.com/users","https://jsonplaceholder.typicode.com/users/0","https://jsonplaceholder.typicode.com/user","https://jsonplaceholder.typicode.com/users.html"],"file":"users.json","code":"{\n  \"id\": 1,\n  \"name\": \"Leanne Graham\",\n  \"username\": \"Bret\",\n  \"email\": \"Sincere@april.biz\",\n  \"address\": {\n    \"street\": \"Kulas Light\",\n    \"suite\": \"Apt. 556\",\n    \"city\": \"Gwenborough\",\n    \"zipcode\": \"92998-3874\",\n    \"geo\": {\n      \"lat\": \"-37.3159\",\n      \"lng\": \"81.1496\"\n    }\n  },\n  \"phone\": \"1-770-736-8031 x56442\",\n  \"website\": \"hildegard.org\",\n  \"company\": {\n    \"name\": \"Romaguera-Crona\",\n    \"catchPhrase\": \"Multi-layered client-server neural-net\",\n    \"bs\": \"harness real-time e-markets\"\n  }\n}","mark":[2]},"en":{"opts":["https://jsonplaceholder.typicode.com/users","https://jsonplaceholder.typicode.com/users/0","https://jsonplaceholder.typicode.com/user","https://jsonplaceholder.typicode.com/users.html"],"file":"users.json","code":"{\n  \"id\": 1,\n  \"name\": \"Leanne Graham\",\n  \"username\": \"Bret\",\n  \"email\": \"Sincere@april.biz\",\n  \"address\": {\n    \"street\": \"Kulas Light\",\n    \"suite\": \"Apt. 556\",\n    \"city\": \"Gwenborough\",\n    \"zipcode\": \"92998-3874\",\n    \"geo\": {\n      \"lat\": \"-37.3159\",\n      \"lng\": \"81.1496\"\n    }\n  },\n  \"phone\": \"1-770-736-8031 x56442\",\n  \"website\": \"hildegard.org\",\n  \"company\": {\n    \"name\": \"Romaguera-Crona\",\n    \"catchPhrase\": \"Multi-layered client-server neural-net\",\n    \"bs\": \"harness real-time e-markets\"\n  }\n}","mark":[2]}},"react-25t2":{"uz":{"file":"users.json","code":"{\n  \"id\": 1,\n  \"name\": \"Leanne Graham\",\n  \"username\": \"Bret\",\n  \"email\": \"Sincere@april.biz\",\n  \"address\": {\n    \"street\": \"Kulas Light\",\n    \"suite\": \"Apt. 556\",\n    \"city\": \"Gwenborough\",\n    \"zipcode\": \"92998-3874\",\n    \"geo\": {\n      \"lat\": \"-37.3159\",\n      \"lng\": \"81.1496\"\n    }\n  },\n  \"phone\": \"1-770-736-8031 x56442\",\n  \"website\": \"hildegard.org\",\n  \"company\": {\n    \"name\": \"Romaguera-Crona\",\n    \"catchPhrase\": \"Multi-layered client-server neural-net\",\n    \"bs\": \"harness real-time e-markets\"\n  }\n}","mark":[9]},"ru":{"opts":["user.city","user.address","user.address.city","address.city"],"file":"users.json","code":"{\n  \"id\": 1,\n  \"name\": \"Leanne Graham\",\n  \"username\": \"Bret\",\n  \"email\": \"Sincere@april.biz\",\n  \"address\": {\n    \"street\": \"Kulas Light\",\n    \"suite\": \"Apt. 556\",\n    \"city\": \"Gwenborough\",\n    \"zipcode\": \"92998-3874\",\n    \"geo\": {\n      \"lat\": \"-37.3159\",\n      \"lng\": \"81.1496\"\n    }\n  },\n  \"phone\": \"1-770-736-8031 x56442\",\n  \"website\": \"hildegard.org\",\n  \"company\": {\n    \"name\": \"Romaguera-Crona\",\n    \"catchPhrase\": \"Multi-layered client-server neural-net\",\n    \"bs\": \"harness real-time e-markets\"\n  }\n}","mark":[9]},"en":{"opts":["user.city","user.address","user.address.city","address.city"],"file":"users.json","code":"{\n  \"id\": 1,\n  \"name\": \"Leanne Graham\",\n  \"username\": \"Bret\",\n  \"email\": \"Sincere@april.biz\",\n  \"address\": {\n    \"street\": \"Kulas Light\",\n    \"suite\": \"Apt. 556\",\n    \"city\": \"Gwenborough\",\n    \"zipcode\": \"92998-3874\",\n    \"geo\": {\n      \"lat\": \"-37.3159\",\n      \"lng\": \"81.1496\"\n    }\n  },\n  \"phone\": \"1-770-736-8031 x56442\",\n  \"website\": \"hildegard.org\",\n  \"company\": {\n    \"name\": \"Romaguera-Crona\",\n    \"catchPhrase\": \"Multi-layered client-server neural-net\",\n    \"bs\": \"harness real-time e-markets\"\n  }\n}","mark":[9]}},"react-25t3":{"uz":{"file":"userz.json","code":"{}"},"ru":{"file":"userz.json","code":"{}"},"en":{"file":"userz.json","code":"{}"}},"react-25t4":{"uz":{"file":"users.json","code":"[\n  {\n    \"id\": 1,\n    \"name\": \"Leanne Graham\",\n    \"username\": \"Bret\",\n    \"email\": \"Sincere@april.biz\",\n    \"address\": {\n      \"street\": \"Kulas Light\",\n      \"suite\": \"Apt. 556\",\n      \"city\": \"Gwenborough\",\n      \"zipcode\": \"92998-3874\",\n      \"geo\": {\n        \"lat\": \"-37.3159\",\n        \"lng\": \"81.1496\"\n      }\n    },\n    \"phone\": \"1-770-736-8031 x56442\",\n    \"website\": \"hildegard.org\",\n    \"company\": {\n      \"name\": \"Romaguera-Crona\",\n      \"catchPhrase\": \"Multi-layered client-server neural-net\",\n      \"bs\": \"harness real-time e-markets\"\n    }\n  },\n  {\n    \"id\": 2,\n    \"name\": \"Ervin Howell\",\n    \"username\": \"Antonette\",\n    \"email\": \"Shanna@melissa.tv\",\n    \"address\": {\n      \"street\": \"Victor Plains\",\n      \"suite\": \"Suite 879\",\n      \"city\": \"Wisokyburgh\",\n      \"zipcode\": \"90566-7771\",\n      \"geo\": {\n        \"lat\": \"-43.9509\",\n        \"lng\": \"-34.4618\"\n      }\n    },\n    \"phone\": \"010-692-6593 x09125\",\n    \"website\": \"anastasia.net\",\n    \"company\": {\n      \"name\": \"Deckow-Crist\",\n      \"catchPhrase\": \"Proactive didactic contingency\",\n      \"bs\": \"synergize scalable supply-chains\"\n    }\n  },\n  {\n    \"id\": 3,\n    \"name\": \"Clementine Bauch\",\n    \"username\": \"Samantha\",\n    \"email\": \"Nathan@yesenia.net\",\n    \"address\": {\n      \"street\": \"Douglas Extension\",\n      \"suite\": \"Suite 847\",\n      \"city\": \"McKenziehaven\",\n      \"zipcode\": \"59590-4157\",\n      \"geo\": {\n        \"lat\": \"-68.6102\",\n        \"lng\": \"-47.0653\"\n      }\n    },\n    \"phone\": \"1-463-123-4447\",\n    \"website\": \"ramiro.info\",\n    \"company\": {\n      \"name\": \"Romaguera-Jacobson\",\n      \"catchPhrase\": \"Face to face bifurcated interface\",\n      \"bs\": \"e-enable strategic applications\"\n    }\n  },\n  {\n    \"id\": 4,\n    \"name\": \"Patricia Lebsack\",\n    \"username\": \"Karianne\",\n    \"email\": \"Julianne.OConner@kory.org\",\n    \"address\": {\n      \"street\": \"Hoeger Mall\",\n      \"suite\": \"Apt. 692\",\n      \"city\": \"South Elvis\",\n      \"zipcode\": \"53919-4257\",\n      \"geo\": {\n        \"lat\": \"29.4572\",\n        \"lng\": \"-164.2990\"\n      }\n    },\n    \"phone\": \"493-170-9623 x156\",\n    \"website\": \"kale.biz\",\n    \"company\": {\n      \"name\": \"Robel-Corkery\",\n      \"catchPhrase\": \"Multi-tiered zero tolerance productivity\",\n      \"bs\": \"transition cutting-edge web services\"\n    }\n  },\n  {\n    \"id\": 5,\n    \"name\": \"Chelsey Dietrich\",\n    \"username\": \"Kamren\",\n    \"email\": \"Lucio_Hettinger@annie.ca\",\n    \"address\": {\n      \"street\": \"Skiles Walks\",\n      \"suite\": \"Suite 351\",\n      \"city\": \"Roscoeview\",\n      \"zipcode\": \"33263\",\n      \"geo\": {\n        \"lat\": \"-31.8129\",\n        \"lng\": \"62.5342\"\n      }\n    },\n    \"phone\": \"(254)954-1289\",\n    \"website\": \"demarco.info\",\n    \"company\": {\n      \"name\": \"Keebler LLC\",\n      \"catchPhrase\": \"User-centric fault-tolerant solution\",\n      \"bs\": \"revolutionize end-to-end systems\"\n    }\n  },\n  {\n    \"id\": 6,\n    \"name\": \"Mrs. Dennis Schulist\",\n    \"username\": \"Leopoldo_Corkery\",\n    \"email\": \"Karley_Dach@jasper.info\",\n    \"address\": {\n      \"street\": \"Norberto Crossing\",\n      \"suite\": \"Apt. 950\",\n      \"city\": \"South Christy\",\n      \"zipcode\": \"23505-1337\",\n      \"geo\": {\n        \"lat\": \"-71.4197\",\n        \"lng\": \"71.7478\"\n      }\n    },\n    \"phone\": \"1-477-935-8478 x6430\",\n    \"website\": \"ola.org\",\n    \"company\": {\n      \"name\": \"Considine-Lockman\",\n      \"catchPhrase\": \"Synchronised bottom-line interface\",\n      \"bs\": \"e-enable innovative applications\"\n    }\n  },\n  {\n    \"id\": 7,\n    \"name\": \"Kurtis Weissnat\",\n    \"username\": \"Elwyn.Skiles\",\n    \"email\": \"Telly.Hoeger@billy.biz\",\n    \"address\": {\n      \"street\": \"Rex Trail\",\n      \"suite\": \"Suite 280\",\n      \"city\": \"Howemouth\",\n      \"zipcode\": \"58804-1099\",\n      \"geo\": {\n        \"lat\": \"24.8918\",\n        \"lng\": \"21.8984\"\n      }\n    },\n    \"phone\": \"210.067.6132\",\n    \"website\": \"elvis.io\",\n    \"company\": {\n      \"name\": \"Johns Group\",\n      \"catchPhrase\": \"Configurable multimedia task-force\",\n      \"bs\": \"generate enterprise e-tailers\"\n    }\n  },\n  {\n    \"id\": 8,\n    \"name\": \"Nicholas Runolfsdottir V\",\n    \"username\": \"Maxime_Nienow\",\n    \"email\": \"Sherwood@rosamond.me\",\n    \"address\": {\n      \"street\": \"Ellsworth Summit\",\n      \"suite\": \"Suite 729\",\n      \"city\": \"Aliyaview\",\n      \"zipcode\": \"45169\",\n      \"geo\": {\n        \"lat\": \"-14.3990\",\n        \"lng\": \"-120.7677\"\n      }\n    },\n    \"phone\": \"586.493.6943 x140\",\n    \"website\": \"jacynthe.com\",\n    \"company\": {\n      \"name\": \"Abernathy Group\",\n      \"catchPhrase\": \"Implemented secondary concept\",\n      \"bs\": \"e-enable extensible e-tailers\"\n    }\n  },\n  {\n    \"id\": 9,\n    \"name\": \"Glenna Reichert\",\n    \"username\": \"Delphine\",\n    \"email\": \"Chaim_McDermott@dana.io\",\n    \"address\": {\n      \"street\": \"Dayna Park\",\n      \"suite\": \"Suite 449\",\n      \"city\": \"Bartholomebury\",\n      \"zipcode\": \"76495-3109\",\n      \"geo\": {\n        \"lat\": \"24.6463\",\n        \"lng\": \"-168.8889\"\n      }\n    },\n    \"phone\": \"(775)976-6794 x41206\",\n    \"website\": \"conrad.com\",\n    \"company\": {\n      \"name\": \"Yost and Sons\",\n      \"catchPhrase\": \"Switchable contextually-based project\",\n      \"bs\": \"aggregate real-time technologies\"\n    }\n  },\n  {\n    \"id\": 10,\n    \"name\": \"Clementina DuBuque\",\n    \"username\": \"Moriah.Stanton\",\n    \"email\": \"Rey.Padberg@karina.biz\",\n    \"address\": {\n      \"street\": \"Kattie Turnpike\",\n      \"suite\": \"Suite 198\",\n      \"city\": \"Lebsackbury\",\n      \"zipcode\": \"31428-2261\",\n      \"geo\": {\n        \"lat\": \"-38.2386\",\n        \"lng\": \"57.2232\"\n      }\n    },\n    \"phone\": \"024-648-3804\",\n    \"website\": \"ambrose.net\",\n    \"company\": {\n      \"name\": \"Hoeger LLC\",\n      \"catchPhrase\": \"Centralized empowering task-force\",\n      \"bs\": \"target end-to-end models\"\n    }\n  }\n]","mark":[1]},"ru":{"file":"users.json","code":"[\n  {\n    \"id\": 1,\n    \"name\": \"Leanne Graham\",\n    \"username\": \"Bret\",\n    \"email\": \"Sincere@april.biz\",\n    \"address\": {\n      \"street\": \"Kulas Light\",\n      \"suite\": \"Apt. 556\",\n      \"city\": \"Gwenborough\",\n      \"zipcode\": \"92998-3874\",\n      \"geo\": {\n        \"lat\": \"-37.3159\",\n        \"lng\": \"81.1496\"\n      }\n    },\n    \"phone\": \"1-770-736-8031 x56442\",\n    \"website\": \"hildegard.org\",\n    \"company\": {\n      \"name\": \"Romaguera-Crona\",\n      \"catchPhrase\": \"Multi-layered client-server neural-net\",\n      \"bs\": \"harness real-time e-markets\"\n    }\n  },\n  {\n    \"id\": 2,\n    \"name\": \"Ervin Howell\",\n    \"username\": \"Antonette\",\n    \"email\": \"Shanna@melissa.tv\",\n    \"address\": {\n      \"street\": \"Victor Plains\",\n      \"suite\": \"Suite 879\",\n      \"city\": \"Wisokyburgh\",\n      \"zipcode\": \"90566-7771\",\n      \"geo\": {\n        \"lat\": \"-43.9509\",\n        \"lng\": \"-34.4618\"\n      }\n    },\n    \"phone\": \"010-692-6593 x09125\",\n    \"website\": \"anastasia.net\",\n    \"company\": {\n      \"name\": \"Deckow-Crist\",\n      \"catchPhrase\": \"Proactive didactic contingency\",\n      \"bs\": \"synergize scalable supply-chains\"\n    }\n  },\n  {\n    \"id\": 3,\n    \"name\": \"Clementine Bauch\",\n    \"username\": \"Samantha\",\n    \"email\": \"Nathan@yesenia.net\",\n    \"address\": {\n      \"street\": \"Douglas Extension\",\n      \"suite\": \"Suite 847\",\n      \"city\": \"McKenziehaven\",\n      \"zipcode\": \"59590-4157\",\n      \"geo\": {\n        \"lat\": \"-68.6102\",\n        \"lng\": \"-47.0653\"\n      }\n    },\n    \"phone\": \"1-463-123-4447\",\n    \"website\": \"ramiro.info\",\n    \"company\": {\n      \"name\": \"Romaguera-Jacobson\",\n      \"catchPhrase\": \"Face to face bifurcated interface\",\n      \"bs\": \"e-enable strategic applications\"\n    }\n  },\n  {\n    \"id\": 4,\n    \"name\": \"Patricia Lebsack\",\n    \"username\": \"Karianne\",\n    \"email\": \"Julianne.OConner@kory.org\",\n    \"address\": {\n      \"street\": \"Hoeger Mall\",\n      \"suite\": \"Apt. 692\",\n      \"city\": \"South Elvis\",\n      \"zipcode\": \"53919-4257\",\n      \"geo\": {\n        \"lat\": \"29.4572\",\n        \"lng\": \"-164.2990\"\n      }\n    },\n    \"phone\": \"493-170-9623 x156\",\n    \"website\": \"kale.biz\",\n    \"company\": {\n      \"name\": \"Robel-Corkery\",\n      \"catchPhrase\": \"Multi-tiered zero tolerance productivity\",\n      \"bs\": \"transition cutting-edge web services\"\n    }\n  },\n  {\n    \"id\": 5,\n    \"name\": \"Chelsey Dietrich\",\n    \"username\": \"Kamren\",\n    \"email\": \"Lucio_Hettinger@annie.ca\",\n    \"address\": {\n      \"street\": \"Skiles Walks\",\n      \"suite\": \"Suite 351\",\n      \"city\": \"Roscoeview\",\n      \"zipcode\": \"33263\",\n      \"geo\": {\n        \"lat\": \"-31.8129\",\n        \"lng\": \"62.5342\"\n      }\n    },\n    \"phone\": \"(254)954-1289\",\n    \"website\": \"demarco.info\",\n    \"company\": {\n      \"name\": \"Keebler LLC\",\n      \"catchPhrase\": \"User-centric fault-tolerant solution\",\n      \"bs\": \"revolutionize end-to-end systems\"\n    }\n  },\n  {\n    \"id\": 6,\n    \"name\": \"Mrs. Dennis Schulist\",\n    \"username\": \"Leopoldo_Corkery\",\n    \"email\": \"Karley_Dach@jasper.info\",\n    \"address\": {\n      \"street\": \"Norberto Crossing\",\n      \"suite\": \"Apt. 950\",\n      \"city\": \"South Christy\",\n      \"zipcode\": \"23505-1337\",\n      \"geo\": {\n        \"lat\": \"-71.4197\",\n        \"lng\": \"71.7478\"\n      }\n    },\n    \"phone\": \"1-477-935-8478 x6430\",\n    \"website\": \"ola.org\",\n    \"company\": {\n      \"name\": \"Considine-Lockman\",\n      \"catchPhrase\": \"Synchronised bottom-line interface\",\n      \"bs\": \"e-enable innovative applications\"\n    }\n  },\n  {\n    \"id\": 7,\n    \"name\": \"Kurtis Weissnat\",\n    \"username\": \"Elwyn.Skiles\",\n    \"email\": \"Telly.Hoeger@billy.biz\",\n    \"address\": {\n      \"street\": \"Rex Trail\",\n      \"suite\": \"Suite 280\",\n      \"city\": \"Howemouth\",\n      \"zipcode\": \"58804-1099\",\n      \"geo\": {\n        \"lat\": \"24.8918\",\n        \"lng\": \"21.8984\"\n      }\n    },\n    \"phone\": \"210.067.6132\",\n    \"website\": \"elvis.io\",\n    \"company\": {\n      \"name\": \"Johns Group\",\n      \"catchPhrase\": \"Configurable multimedia task-force\",\n      \"bs\": \"generate enterprise e-tailers\"\n    }\n  },\n  {\n    \"id\": 8,\n    \"name\": \"Nicholas Runolfsdottir V\",\n    \"username\": \"Maxime_Nienow\",\n    \"email\": \"Sherwood@rosamond.me\",\n    \"address\": {\n      \"street\": \"Ellsworth Summit\",\n      \"suite\": \"Suite 729\",\n      \"city\": \"Aliyaview\",\n      \"zipcode\": \"45169\",\n      \"geo\": {\n        \"lat\": \"-14.3990\",\n        \"lng\": \"-120.7677\"\n      }\n    },\n    \"phone\": \"586.493.6943 x140\",\n    \"website\": \"jacynthe.com\",\n    \"company\": {\n      \"name\": \"Abernathy Group\",\n      \"catchPhrase\": \"Implemented secondary concept\",\n      \"bs\": \"e-enable extensible e-tailers\"\n    }\n  },\n  {\n    \"id\": 9,\n    \"name\": \"Glenna Reichert\",\n    \"username\": \"Delphine\",\n    \"email\": \"Chaim_McDermott@dana.io\",\n    \"address\": {\n      \"street\": \"Dayna Park\",\n      \"suite\": \"Suite 449\",\n      \"city\": \"Bartholomebury\",\n      \"zipcode\": \"76495-3109\",\n      \"geo\": {\n        \"lat\": \"24.6463\",\n        \"lng\": \"-168.8889\"\n      }\n    },\n    \"phone\": \"(775)976-6794 x41206\",\n    \"website\": \"conrad.com\",\n    \"company\": {\n      \"name\": \"Yost and Sons\",\n      \"catchPhrase\": \"Switchable contextually-based project\",\n      \"bs\": \"aggregate real-time technologies\"\n    }\n  },\n  {\n    \"id\": 10,\n    \"name\": \"Clementina DuBuque\",\n    \"username\": \"Moriah.Stanton\",\n    \"email\": \"Rey.Padberg@karina.biz\",\n    \"address\": {\n      \"street\": \"Kattie Turnpike\",\n      \"suite\": \"Suite 198\",\n      \"city\": \"Lebsackbury\",\n      \"zipcode\": \"31428-2261\",\n      \"geo\": {\n        \"lat\": \"-38.2386\",\n        \"lng\": \"57.2232\"\n      }\n    },\n    \"phone\": \"024-648-3804\",\n    \"website\": \"ambrose.net\",\n    \"company\": {\n      \"name\": \"Hoeger LLC\",\n      \"catchPhrase\": \"Centralized empowering task-force\",\n      \"bs\": \"target end-to-end models\"\n    }\n  }\n]","mark":[1]},"en":{"file":"users.json","code":"[\n  {\n    \"id\": 1,\n    \"name\": \"Leanne Graham\",\n    \"username\": \"Bret\",\n    \"email\": \"Sincere@april.biz\",\n    \"address\": {\n      \"street\": \"Kulas Light\",\n      \"suite\": \"Apt. 556\",\n      \"city\": \"Gwenborough\",\n      \"zipcode\": \"92998-3874\",\n      \"geo\": {\n        \"lat\": \"-37.3159\",\n        \"lng\": \"81.1496\"\n      }\n    },\n    \"phone\": \"1-770-736-8031 x56442\",\n    \"website\": \"hildegard.org\",\n    \"company\": {\n      \"name\": \"Romaguera-Crona\",\n      \"catchPhrase\": \"Multi-layered client-server neural-net\",\n      \"bs\": \"harness real-time e-markets\"\n    }\n  },\n  {\n    \"id\": 2,\n    \"name\": \"Ervin Howell\",\n    \"username\": \"Antonette\",\n    \"email\": \"Shanna@melissa.tv\",\n    \"address\": {\n      \"street\": \"Victor Plains\",\n      \"suite\": \"Suite 879\",\n      \"city\": \"Wisokyburgh\",\n      \"zipcode\": \"90566-7771\",\n      \"geo\": {\n        \"lat\": \"-43.9509\",\n        \"lng\": \"-34.4618\"\n      }\n    },\n    \"phone\": \"010-692-6593 x09125\",\n    \"website\": \"anastasia.net\",\n    \"company\": {\n      \"name\": \"Deckow-Crist\",\n      \"catchPhrase\": \"Proactive didactic contingency\",\n      \"bs\": \"synergize scalable supply-chains\"\n    }\n  },\n  {\n    \"id\": 3,\n    \"name\": \"Clementine Bauch\",\n    \"username\": \"Samantha\",\n    \"email\": \"Nathan@yesenia.net\",\n    \"address\": {\n      \"street\": \"Douglas Extension\",\n      \"suite\": \"Suite 847\",\n      \"city\": \"McKenziehaven\",\n      \"zipcode\": \"59590-4157\",\n      \"geo\": {\n        \"lat\": \"-68.6102\",\n        \"lng\": \"-47.0653\"\n      }\n    },\n    \"phone\": \"1-463-123-4447\",\n    \"website\": \"ramiro.info\",\n    \"company\": {\n      \"name\": \"Romaguera-Jacobson\",\n      \"catchPhrase\": \"Face to face bifurcated interface\",\n      \"bs\": \"e-enable strategic applications\"\n    }\n  },\n  {\n    \"id\": 4,\n    \"name\": \"Patricia Lebsack\",\n    \"username\": \"Karianne\",\n    \"email\": \"Julianne.OConner@kory.org\",\n    \"address\": {\n      \"street\": \"Hoeger Mall\",\n      \"suite\": \"Apt. 692\",\n      \"city\": \"South Elvis\",\n      \"zipcode\": \"53919-4257\",\n      \"geo\": {\n        \"lat\": \"29.4572\",\n        \"lng\": \"-164.2990\"\n      }\n    },\n    \"phone\": \"493-170-9623 x156\",\n    \"website\": \"kale.biz\",\n    \"company\": {\n      \"name\": \"Robel-Corkery\",\n      \"catchPhrase\": \"Multi-tiered zero tolerance productivity\",\n      \"bs\": \"transition cutting-edge web services\"\n    }\n  },\n  {\n    \"id\": 5,\n    \"name\": \"Chelsey Dietrich\",\n    \"username\": \"Kamren\",\n    \"email\": \"Lucio_Hettinger@annie.ca\",\n    \"address\": {\n      \"street\": \"Skiles Walks\",\n      \"suite\": \"Suite 351\",\n      \"city\": \"Roscoeview\",\n      \"zipcode\": \"33263\",\n      \"geo\": {\n        \"lat\": \"-31.8129\",\n        \"lng\": \"62.5342\"\n      }\n    },\n    \"phone\": \"(254)954-1289\",\n    \"website\": \"demarco.info\",\n    \"company\": {\n      \"name\": \"Keebler LLC\",\n      \"catchPhrase\": \"User-centric fault-tolerant solution\",\n      \"bs\": \"revolutionize end-to-end systems\"\n    }\n  },\n  {\n    \"id\": 6,\n    \"name\": \"Mrs. Dennis Schulist\",\n    \"username\": \"Leopoldo_Corkery\",\n    \"email\": \"Karley_Dach@jasper.info\",\n    \"address\": {\n      \"street\": \"Norberto Crossing\",\n      \"suite\": \"Apt. 950\",\n      \"city\": \"South Christy\",\n      \"zipcode\": \"23505-1337\",\n      \"geo\": {\n        \"lat\": \"-71.4197\",\n        \"lng\": \"71.7478\"\n      }\n    },\n    \"phone\": \"1-477-935-8478 x6430\",\n    \"website\": \"ola.org\",\n    \"company\": {\n      \"name\": \"Considine-Lockman\",\n      \"catchPhrase\": \"Synchronised bottom-line interface\",\n      \"bs\": \"e-enable innovative applications\"\n    }\n  },\n  {\n    \"id\": 7,\n    \"name\": \"Kurtis Weissnat\",\n    \"username\": \"Elwyn.Skiles\",\n    \"email\": \"Telly.Hoeger@billy.biz\",\n    \"address\": {\n      \"street\": \"Rex Trail\",\n      \"suite\": \"Suite 280\",\n      \"city\": \"Howemouth\",\n      \"zipcode\": \"58804-1099\",\n      \"geo\": {\n        \"lat\": \"24.8918\",\n        \"lng\": \"21.8984\"\n      }\n    },\n    \"phone\": \"210.067.6132\",\n    \"website\": \"elvis.io\",\n    \"company\": {\n      \"name\": \"Johns Group\",\n      \"catchPhrase\": \"Configurable multimedia task-force\",\n      \"bs\": \"generate enterprise e-tailers\"\n    }\n  },\n  {\n    \"id\": 8,\n    \"name\": \"Nicholas Runolfsdottir V\",\n    \"username\": \"Maxime_Nienow\",\n    \"email\": \"Sherwood@rosamond.me\",\n    \"address\": {\n      \"street\": \"Ellsworth Summit\",\n      \"suite\": \"Suite 729\",\n      \"city\": \"Aliyaview\",\n      \"zipcode\": \"45169\",\n      \"geo\": {\n        \"lat\": \"-14.3990\",\n        \"lng\": \"-120.7677\"\n      }\n    },\n    \"phone\": \"586.493.6943 x140\",\n    \"website\": \"jacynthe.com\",\n    \"company\": {\n      \"name\": \"Abernathy Group\",\n      \"catchPhrase\": \"Implemented secondary concept\",\n      \"bs\": \"e-enable extensible e-tailers\"\n    }\n  },\n  {\n    \"id\": 9,\n    \"name\": \"Glenna Reichert\",\n    \"username\": \"Delphine\",\n    \"email\": \"Chaim_McDermott@dana.io\",\n    \"address\": {\n      \"street\": \"Dayna Park\",\n      \"suite\": \"Suite 449\",\n      \"city\": \"Bartholomebury\",\n      \"zipcode\": \"76495-3109\",\n      \"geo\": {\n        \"lat\": \"24.6463\",\n        \"lng\": \"-168.8889\"\n      }\n    },\n    \"phone\": \"(775)976-6794 x41206\",\n    \"website\": \"conrad.com\",\n    \"company\": {\n      \"name\": \"Yost and Sons\",\n      \"catchPhrase\": \"Switchable contextually-based project\",\n      \"bs\": \"aggregate real-time technologies\"\n    }\n  },\n  {\n    \"id\": 10,\n    \"name\": \"Clementina DuBuque\",\n    \"username\": \"Moriah.Stanton\",\n    \"email\": \"Rey.Padberg@karina.biz\",\n    \"address\": {\n      \"street\": \"Kattie Turnpike\",\n      \"suite\": \"Suite 198\",\n      \"city\": \"Lebsackbury\",\n      \"zipcode\": \"31428-2261\",\n      \"geo\": {\n        \"lat\": \"-38.2386\",\n        \"lng\": \"57.2232\"\n      }\n    },\n    \"phone\": \"024-648-3804\",\n    \"website\": \"ambrose.net\",\n    \"company\": {\n      \"name\": \"Hoeger LLC\",\n      \"catchPhrase\": \"Centralized empowering task-force\",\n      \"bs\": \"target end-to-end models\"\n    }\n  }\n]","mark":[1]}},"react-25t5":{"uz":{"file":"todos.json","code":"{\n  \"userId\": 1,\n  \"id\": 1,\n  \"title\": \"delectus aut autem\",\n  \"completed\": false\n}"},"ru":{"file":"todos.json","code":"{\n  \"userId\": 1,\n  \"id\": 1,\n  \"title\": \"delectus aut autem\",\n  \"completed\": false\n}"},"en":{"file":"todos.json","code":"{\n  \"userId\": 1,\n  \"id\": 1,\n  \"title\": \"delectus aut autem\",\n  \"completed\": false\n}"}}};
QS.forEach((q) => { q.real = RQ_REAL[q.id]; });
rqAutoVis(QS);
export default function ReactTest25t5(props) { return <><style>{WQ_CSS + RQ_CSS}</style><AqTest Q={QS[4]} {...props} /></>; }
