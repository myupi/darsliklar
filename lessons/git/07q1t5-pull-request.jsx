// Тест 5/5 к теме 13 курса «Git и GitHub» «Pull Request: ветка на GitHub и слияние» — один вопрос в формате CRM «JSX savol / test» (13.12.2026).
// Собрано: node tools/webtest/build.mjs git 13 — вручную не править; исходник — tools/webtest/git/t13.jsx,
// набор — tools/aitest/kit.jsx и tools/webtest/git-kit.jsx; ответы терминала — учебный Git (tools/webtest/gitcheck.mjs).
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

// ── КАРТИНКА ВОПРОСА ТЕСТОВ КУРСА «GIT И GITHUB» (13.12.2026) ──
// Как в уроках курса (tools/gitkit): терминал Git Bash в VS Code, граф коммитов (main — нижняя полоса), две папки
// «Kompyuter» и «GitHub», файл в редакторе (конфликт), окно сайта (GitHub, Vercel, GitHub Pages).
// Ответы Git в терминале — настоящие: их снимает учебный Git (tools/gitkit/gk-engine.jsx) в проверке
// node tools/webtest/gitcheck.mjs и кладёт в git/real.json; сборка подставляет их в вопрос (q.term, q.graph, q.sides, q.file).
// Строка-ответ, о которой спрашивают, закрыта «?»; после верного ответа терминал показывает настоящий вывод (q.reveal).
// Картинка ужимается целиком (zoom) по свободному месту теста; на ноутбуке части стоят рядом, на телефоне — друг под другом.
const gqL = (x, L) => (x && typeof x === 'object' && !Array.isArray(x) ? (x[L] != null ? x[L] : x.uz) : x);
const GqSlot = () => <span className="gq-slot">?</span>;
const gqSlots = (t) => String(t).split(/(___)/).map((p, j) => (p === '___' ? <GqSlot key={j} /> : p));
function GqPrompt({ p }) {
  if (p === '___') return <span className="gq-pr"><GqSlot /><i> $</i></span>;
  const m = String(p).match(/^(\S+)(?: (\([^)]+\)))? \$$/);
  if (!m) return <span className="gq-pr">{p}</span>;
  return <span className="gq-pr"><b className="gq-pr-w">{m[1]}</b>{m[2] ? <b className="gq-pr-b"> {m[2]}</b> : null}<i> $</i></span>;
}
function GqOut({ o, L }) {
  if (o.c === 'ls' && o.items) return <span className="gq-o gq-ls">{o.items.map((x, i) => <span key={i} className={/\/$/.test(x) ? 'is-dir' : ''}>{x}</span>)}</span>;
  if (o.hash && o.msg !== undefined) return <span className="gq-o"><b className="gq-y">{o.hash}</b>{o.lab ? <b className="gq-cy">{o.lab}</b> : null} {o.msg}</span>;
  const t = gqL(o.t, L);
  return <span className={'gq-o' + (o.c ? ' is-' + o.c : '')}>{t === '___' ? <GqSlot /> : t ? gqSlots(t) : ' '}</span>;
}
// hl — куски текста строк, о которых спрашивает вопрос: такие строки подсвечены (не ответ, а место, куда смотреть).
const gqHit = (t, hl) => !!(hl && hl.length && t && hl.some((x) => String(t).indexOf(x) >= 0));
function GqTerm({ lines, L, fresh, hl }) {
  return (
    <div className={'gq-term' + (fresh ? ' is-fresh' : '')}>
      <div className="gq-term-h"><span>TERMINAL</span><span className="gq-term-sh">bash</span></div>
      <div className="gq-term-b">
        {lines.map((h, i) => (h.k === 'cmd'
          ? <div key={i} className={'gq-line' + (gqHit(h.t, hl) ? ' is-mark' : '')}><GqPrompt p={h.p} />{h.t ? ' ' : ''}{h.t ? gqSlots(h.t) : null}</div>
          : <div key={i} className={'gq-line' + (gqHit(h.items ? h.items.join(' ') : h.msg !== undefined ? h.msg : gqL(h.t, L), hl) ? ' is-mark' : '')}><GqOut o={h} L={L} /></div>))}
      </div>
    </div>
  );
}
// Граф: { c: [{ m, lane, par: [номер] }], br: [{ n, at, lane }], head } — main (полоса 0) внизу, старые коммиты слева.
function GqGraph({ g, L, title, hl }) {
  const lanes = Math.max(1, ...g.c.map((x) => x.lane + 1));
  const W = g.c.length > 4 ? 90 : 98, H = 50, padX = g.c.length > 4 ? 46 : 52, top = 30; // пять commit — плотнее: на телефоне 360 px граф был мельче 0.6
  const w = padX * 2 + Math.max(0, g.c.length - 1) * W + 40;
  const h = top + lanes * H + 4;
  const X = (i) => padX + i * W; const Y = (lane) => top + (lanes - 1 - lane) * H + 10;
  const tipOf = {}; g.br.forEach((b) => { (tipOf[b.at] = tipOf[b.at] || []).push(b); });
  const cut = (s) => (s.length > 15 ? s.slice(0, 14) + '…' : s);
  return (
    <div className="gq-card gq-graph">
      <div className="gq-card-h">{gqL(title, L) || gqL({ uz: 'Tarix', ru: 'История', en: 'History' }, L)}</div>
      <svg viewBox={'0 0 ' + w + ' ' + h} width={w} height={h} aria-hidden="true">
        {g.c.map((x, i) => x.par.map((p, j) => {
          const a = g.c[p]; const x1 = X(p), y1 = Y(a.lane), x2 = X(i), y2 = Y(x.lane);
          return <path key={i + '-' + j} d={y1 === y2 ? 'M' + x1 + ' ' + y1 + 'H' + x2 : 'M' + x1 + ' ' + y1 + 'C' + (x1 + W * 0.6) + ' ' + y1 + ' ' + (x2 - W * 0.6) + ' ' + y2 + ' ' + x2 + ' ' + y2} fill="none" stroke={x.lane === 0 && a.lane === 0 ? '#FA4F28' : '#7C3AED'} strokeWidth="3" />;
        }))}
        {g.c.map((x, i) => (
          <g key={i}>
            {hl && gqL(x.m, L) === hl ? <circle cx={X(i)} cy={Y(x.lane)} r="17" fill="rgba(250, 79, 40, .18)" stroke="#FA4F28" strokeWidth="1.5" strokeDasharray="3 3" /> : null}
            <circle cx={X(i)} cy={Y(x.lane)} r="9" fill="#fff" stroke={x.lane === 0 ? '#FA4F28' : '#7C3AED'} strokeWidth="3" />
            {x.q ? <text x={X(i)} y={Y(x.lane) + 4} textAnchor="middle" className="gq-g-q">?</text> : null}
            <text x={X(i)} y={Y(x.lane) + 25} textAnchor="middle" className="gq-g-m">{cut(gqL(x.m, L))}</text>
          </g>
        ))}
        {Object.keys(tipOf).map((k) => tipOf[k].map((b, j) => {
          const i = +k; const head = g.head === b.n;
          const tw = b.n.length * 7 + 14 + (head ? 12 : 0);
          return (
            <g key={b.n}>
              <rect x={X(i) + 14} y={Y(b.lane) - 22 - j * 18} width={tw} height="16" rx="8" fill={b.lane === 0 ? '#FFF1EC' : '#F3EEFF'} stroke={b.lane === 0 ? '#FA4F28' : '#7C3AED'} />
              <text x={X(i) + 21} y={Y(b.lane) - 10.5 - j * 18} className="gq-g-b" fill={b.lane === 0 ? '#C2410C' : '#6D28D9'}>{(head ? '● ' : '') + b.n}</text>
            </g>
          );
        }))}
      </svg>
    </div>
  );
}
// Две папки: { pc: [сообщения], hub: [сообщения] | null } — кружки commit по порядку, новые справа.
function GqSides({ s, L }) {
  const col = (lab, list, cls) => (
    <div className={'gq-side ' + cls}>
      <div className="gq-side-h">{gqL(lab, L)}</div>
      <div className="gq-side-b">
        {list === null ? <span className="gq-side-empty">{gqL({ uz: "repozitoriy yo'q", ru: 'репозитория нет', en: 'no repository' }, L)}</span>
          : !list.length ? <span className="gq-side-empty">{gqL({ uz: "bo'sh", ru: 'пусто', en: 'empty' }, L)}</span>
          : list.map((m, i) => <span key={i} className="gq-side-c"><i />{gqL(m, L)}</span>)}
      </div>
    </div>
  );
  return (
    <div className="gq-card gq-sides">
      {col({ uz: 'Kompyuter', ru: 'Компьютер', en: 'Computer' }, s.pc, 'is-pc')}
      {col('GitHub', s.hub, 'is-hub')}
    </div>
  );
}
// Файл в редакторе VS Code (конфликт): { name, lines, mark: [номера] }.
function GqFile({ f }) {
  return (
    <div className="gq-ed">
      <div className="gq-ed-h"><span className="gq-ed-tab">{f.name}</span></div>
      <div className="gq-ed-b">
        {f.lines.map((t, i) => {
          const k = /^<<<<<<< /.test(t) ? ' is-ours' : /^=======$/.test(t) ? ' is-mid' : /^>>>>>>> /.test(t) ? ' is-theirs' : '';
          const no = (f.from || 1) + i;
          return <div key={i} className={'gq-ln' + k + ((f.mark || []).indexOf(no) >= 0 ? ' is-mark' : '')}><span className="gq-no">{no}</span><span>{t === '___' ? <GqSlot /> : t || ' '}</span></div>;
        })}
      </div>
    </div>
  );
}
// Окно сайта: { url, tab, rows: [[вид, …]] } — простые строки страницы GitHub, Vercel, Pages.
// Виды: ['h', текст] заголовок · ['sub', текст] серый · ['tabs', [имена], активная] · ['file', имя, commit] · ['dir', имя, commit]
// · ['btn', текст, 'g'|'o'|'w'] · ['banner', текст, кнопка] · ['pill', текст, цвет] · ['dep', метка, состояние, ветка, commit]
// · ['field', подпись, значение] · ['site', заголовок, текст] · ['err', текст] · ['note', текст] · ['row', текст, правое].
function GqPage({ p, L, hl }) {
  const T = (x) => { const v = gqL(x, L); return v === '___' ? <GqSlot /> : v; };
  const row = (r, i) => {
    const [k, a, b, c, d] = r;
    if (k === 'h') return <div key={i} className="gq-p-h">{T(a)}</div>;
    if (k === 'sub') return <div key={i} className="gq-p-sub">{T(a)}</div>;
    if (k === 'tabs') return <div key={i} className="gq-p-tabs">{a.map((t, j) => <span key={j} className={j === b ? 'is-on' : ''}>{T(t)}</span>)}</div>;
    if (k === 'file' || k === 'dir') return <div key={i} className="gq-p-file"><i className={k === 'dir' ? 'is-dir' : ''} /><b>{T(a)}</b><span>{T(b)}</span></div>;
    if (k === 'btn') return <div key={i} className="gq-p-btnrow"><span className={'gq-p-btn is-' + (b || 'w')}>{T(a)}</span></div>;
    if (k === 'banner') return <div key={i} className="gq-p-banner"><span>{T(a)}</span>{b ? <span className="gq-p-btn is-g">{T(b)}</span> : null}</div>;
    if (k === 'pill') return <div key={i} className="gq-p-btnrow"><span className={'gq-p-pill is-' + (b || 'g')}>{T(a)}</span>{c ? <span className="gq-p-pt">{T(c)}</span> : null}</div>;
    if (k === 'dep') return <div key={i} className="gq-p-dep"><span className={'gq-p-tag is-' + (/Prod/.test(a) ? 'prod' : 'pv')}>{T(a)}</span><span className={'gq-p-st is-' + (/Ready/.test(b) ? 'ok' : /Build/.test(b) ? 'wait' : 'q')}><i />{T(b) === '___' ? <GqSlot /> : T(b)}</span><span className="gq-p-br">{T(c)}</span><span className="gq-p-msg">{T(d)}</span></div>;
    if (k === 'field') return <div key={i} className="gq-p-field"><span>{T(a)}</span><b>{T(b) === '___' ? <GqSlot /> : T(b)}</b></div>;
    if (k === 'site') return <div key={i} className="gq-p-site"><b>{T(a)}</b><span>{T(b)}</span></div>;
    if (k === 'err') return <div key={i} className="gq-p-err">{T(a)}</div>;
    if (k === 'row') return <div key={i} className="gq-p-row"><span>{T(a)}</span><b>{T(b)}</b></div>;
    return <div key={i} className="gq-p-note">{T(a)}</div>;
  };
  return (
    <div className="gq-br">
      <div className="gq-br-bar"><span className="gq-br-tab"><i />{T(p.tab) || 'GitHub'}</span></div>
      <div className="gq-br-tool"><span className="gq-br-url">{T(p.url) === '___' ? <GqSlot /> : T(p.url)}</span></div>
      <div className="gq-br-b">{p.rows.map((r, i) => ((hl || []).indexOf(i) >= 0 ? <div key={i} className="gq-p-mark">{row(r, i)}</div> : row(r, i)))}</div>
    </div>
  );
}
function GqVis({ q, L, ok }) {
  const box = useRef(null); const inner = useRef(null);
  const tick = useAqFit(box, [ok]);
  const fresh = !!(ok && q.reveal);
  const term = fresh ? q.reveal : q.term;
  useEffect(() => {
    const f = aqFree(box.current); const el = inner.current;
    if (!f || !el) return;
    const parts = el.children.length;
    el.style.zoom = '1'; el.style.setProperty('--gqz', '1'); el.removeAttribute('data-row'); el.removeAttribute('data-solo'); el.removeAttribute('data-tight');
    el.querySelectorAll('.gq-term-b, .gq-ed-b, .gq-br-b').forEach((b) => { b.style.maxHeight = ''; b.scrollTop = 0; });
    if (parts > 1 && f.width >= 600) el.setAttribute('data-row', '');
    const fit = () => Math.min((f.free - 4) / Math.max(1, el.scrollHeight), f.width / Math.max(1, el.scrollWidth));
    let z = fit();
    // телефон, после ответа тесно: второстепенная часть (граф, окно) прячется — главное (терминал) остаётся читаемым
    if (z < 0.62 && parts > 1 && !el.hasAttribute('data-row')) { el.setAttribute('data-solo', ''); z = fit(); }
    // тесно — прячем заголовок карточки («История»): граф остаётся читаемым (23.12.2026)
    if (z < 0.64) { el.setAttribute('data-tight', ''); z = fit(); }
    // Не мельче 0.6 (после ответа на телефоне картинка ужималась до 0.45): вместо этого самая высокая часть показывает
    // свой кусок — терминал конец (там ответ), файл — помеченную строку, окно сайта — верх.
    if (z < 0.6) {
      z = 0.6;
      const need = el.scrollHeight - (f.free - 4) / z;
      const bodies = Array.prototype.filter.call(el.querySelectorAll('.gq-term-b, .gq-ed-b, .gq-br-b'), (b) => b.offsetParent);
      const b = bodies.sort((x, y) => y.offsetHeight - x.offsetHeight)[0];
      if (b && need > 0) {
        b.style.maxHeight = Math.max(44, b.offsetHeight - need - 2) + 'px';
        const mk = b.querySelector('.is-mark');
        b.scrollTop = b.classList.contains('gq-term-b') ? b.scrollHeight : mk ? Math.max(0, mk.offsetTop - b.offsetTop - 20) : 0;
      }
      z = Math.min(z, fit());
    }
    // места много — картинка крупнее (до 1.45): граф и короткий терминал не должны быть мелкими
    const zz = Math.max(0.45, Math.min(1.45, Math.floor(z * 100) / 100));
    el.style.zoom = String(zz); el.style.setProperty('--gqz', String(zz));
  }, [tick, ok]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div ref={box} className="gq-vis">
      <div ref={inner} className="gq-in">
        {term ? <GqTerm lines={term} L={L} fresh={fresh} hl={q.hl && q.hl.t} /> : null}
        {q.file ? <GqFile f={q.file} /> : null}
        {q.graph ? <GqGraph g={q.graph} L={L} title={q.graphTitle} hl={q.hl && q.hl.c} /> : null}
        {q.sides ? <GqSides s={q.sides} L={L} /> : null}
        {q.page ? <GqPage p={q.page} L={L} hl={q.hl && q.hl.p} /> : null}
      </div>
    </div>
  );
}
function gqAutoVis(list) {
  list.forEach((q) => {
    ['uz', 'ru', 'en'].forEach((L) => { if (q[L] && !q[L].opts && q.opts) q[L].opts = q.opts; });
    if (!q.vis && (q.term || q.graph || q.sides || q.page || q.file)) q.vis = (L, T, ok) => <GqVis q={q} L={L} ok={ok} />;
  });
  return list;
}
const GQ_CSS = `
.gq-vis { width: 100%; display: flex; justify-content: center; min-height: 0; }
.gq-in { display: flex; flex-direction: column; align-items: stretch; gap: 12px; width: max-content; padding: 8px 10px 12px; --gqr: calc(12px / var(--gqz, 1)); }
/* тесное место на телефоне: карточка графа без заголовка */
.gq-in[data-tight] .gq-graph .gq-card-h { display: none; }
.gq-in[data-tight] .gq-graph { padding-top: 4px; padding-bottom: 4px; }
/* углы окон на экране всегда 12 px, как у вариантов (картинка ужимается zoom'ом); тень короткая — её не обрезает рамка картинки теста (17.12.2026) */
.gq-term, .gq-card, .gq-ed, .gq-br { border-radius: var(--gqr) !important; box-shadow: 0 3px 10px rgba(15, 23, 42, .10) !important; }
.gq-in > .gq-term, .gq-in > .gq-br, .gq-in > .gq-ed { max-width: 540px; }
.gq-in[data-row] { flex-direction: row; align-items: stretch; }
.gq-in[data-row] > * { flex: 0 1 auto; min-width: 0; }
.gq-in[data-row] > .gq-term, .gq-in[data-row] > .gq-ed { flex: 0 1 auto; max-width: 480px; }
.gq-in[data-solo] > :not(:first-child) { display: none; }
.gq-slot { display: inline-flex; align-items: center; justify-content: center; min-width: 26px; height: 1.3em; padding: 0 6px; margin: 0 2px; border-radius: 6px; background: #FA4F28; color: #fff; font-weight: 800; vertical-align: middle; }
.gq-term { background: #1E1E1E; border-radius: 12px; overflow: hidden; box-shadow: 0 10px 26px rgba(15, 23, 42, .14); text-align: left; min-width: 280px; }
.gq-term-h { display: flex; justify-content: space-between; padding: 0 12px; background: #252526; box-shadow: inset 0 -1px 0 #333; font: 600 10.5px/26px Inter, system-ui, sans-serif; letter-spacing: .06em; color: #CCCCCC; }
.gq-term-sh { color: #8B949E; letter-spacing: 0; font-weight: 500; }
.gq-term-b { overflow: hidden; padding: 8px 12px 10px; font: 500 14px/1.5 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: #D4D4D4; }
.gq-line { white-space: pre-wrap; overflow-wrap: anywhere; min-height: 1.5em; }
.gq-pr-w { color: #E5C07B; font-weight: 600; } .gq-pr-b { color: #56B6C2; font-weight: 600; } .gq-pr i { font-style: normal; color: #D4D4D4; }
.gq-o.is-r { color: #F48771; } .gq-o.is-g { color: #89D185; } .gq-o.is-y { color: #E5C07B; } .gq-o.is-d { color: #8B949E; }
.gq-o.is-e { color: #F48771; } .gq-o.is-cy { color: #56B6C2; } .gq-o.is-b { color: #fff; font-weight: 700; } .gq-o.is-f, .gq-o.is-s { color: #D4D4D4; }
.gq-y { color: #E5C07B; font-weight: 600; } .gq-cy { color: #56B6C2; font-weight: 600; }
.gq-ls { display: inline-flex; flex-wrap: wrap; gap: 0 16px; } .gq-ls .is-dir { color: #6CB6FF; font-weight: 600; }
.gq-term.is-fresh .gq-line { animation: gqIn .5s ease-out; }
@keyframes gqIn { from { opacity: .2; } to { opacity: 1; } }
@media (prefers-reduced-motion: reduce) { .gq-term.is-fresh .gq-line { animation: none; } }
.gq-card { background: #fff; border: 1px solid #E2E8F0; border-radius: 12px; box-shadow: 0 10px 26px rgba(15, 23, 42, .10); overflow: hidden; text-align: left; }
.gq-card-h { padding: 6px 12px; font: 700 11px/1.3 Inter, system-ui, sans-serif; letter-spacing: .05em; text-transform: uppercase; color: #64748B; border-bottom: 1px solid #F1F5F9; }
.gq-graph svg { display: block; margin: 2px 8px 6px; max-width: none; }
.gq-g-m { font: 500 10.5px Inter, system-ui, sans-serif; fill: #334155; }
.gq-g-b { font: 700 10.5px Inter, system-ui, sans-serif; }
.gq-g-q { font: 800 11px Inter, system-ui, sans-serif; fill: #FA4F28; }
.gq-sides { display: grid; grid-template-columns: 1fr 1fr; }
.gq-side + .gq-side { border-left: 1px solid #E2E8F0; }
.gq-side-h { padding: 7px 12px; font: 700 12.5px/1.3 Inter, system-ui, sans-serif; color: #0F172A; background: #F8FAFC; border-bottom: 1px solid #E2E8F0; }
.gq-side.is-hub .gq-side-h { background: #F6F8FA; }
.gq-side-b { display: flex; flex-direction: column; gap: 4px; padding: 8px 12px 10px; min-width: 150px; }
.gq-side-c { display: flex; align-items: center; gap: 8px; font: 500 12.5px/1.35 Inter, system-ui, sans-serif; color: #1E293B; }
.gq-side-c i { flex: none; width: 11px; height: 11px; border-radius: 50%; border: 2.5px solid #FA4F28; background: #fff; }
.gq-side.is-hub .gq-side-c i { border-color: #1F2328; }
.gq-side-empty { font: 500 12.5px/1.35 Inter, system-ui, sans-serif; color: #94A3B8; }
.gq-ed { background: #1E1E1E; border-radius: 12px; overflow: hidden; box-shadow: 0 10px 26px rgba(15, 23, 42, .14); text-align: left; }
.gq-ed-h { background: #252526; padding: 0 8px; }
.gq-ed-tab { display: inline-block; padding: 0 12px; font: 500 11.5px/28px Inter, system-ui, sans-serif; color: #fff; background: #1E1E1E; border-top: 2px solid #FA4F28; }
.gq-ed-b { overflow: hidden; padding: 6px 0 8px; font: 500 13.5px/1.5 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: #D4D4D4; }
.gq-ln { display: flex; gap: 12px; padding: 0 12px 0 0; white-space: pre; }
.gq-no { flex: none; width: 30px; text-align: right; color: #6E7681; }
.gq-ln.is-ours { background: rgba(64, 200, 174, .22); } .gq-ln.is-theirs { background: rgba(64, 166, 255, .22); } .gq-ln.is-mid { background: rgba(255, 255, 255, .06); }
.gq-ln.is-mark { box-shadow: inset 3px 0 0 #FA4F28; background: rgba(250, 79, 40, .16); }
.gq-line.is-mark { margin: 0 -12px; padding: 0 12px 0 9px; border-left: 3px solid #FA4F28; background: rgba(250, 79, 40, .22); }
.gq-p-mark { display: flex; flex-direction: column; border-radius: 8px; outline: 2px dashed #FA4F28; outline-offset: 3px; background: rgba(250, 79, 40, .08); }
.gq-br { background: #fff; border: 1px solid #D9DEE7; border-radius: 12px; overflow: hidden; box-shadow: 0 10px 26px rgba(15, 23, 42, .10); text-align: left; min-width: 280px; }
.gq-br-bar { display: flex; padding: 6px 8px 0; background: #DEE1E6; }
.gq-br-tab { display: inline-flex; align-items: center; gap: 6px; max-width: 220px; padding: 5px 12px; border-radius: 8px 8px 0 0; background: #fff; font: 500 11.5px/1.2 Inter, system-ui, sans-serif; color: #202124; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.gq-br-tab i { flex: none; width: 10px; height: 10px; border-radius: 50%; background: #1F2328; }
.gq-br-tool { padding: 5px 10px; background: #fff; border-bottom: 1px solid #E5E7EB; }
.gq-br-url { display: block; padding: 4px 12px; border-radius: 14px; background: #F1F3F4; font: 500 12px/1.3 Inter, system-ui, sans-serif; color: #3C4043; }
.gq-br-b { overflow: hidden; padding: 10px 14px 12px; display: flex; flex-direction: column; gap: 7px; font: 500 13px/1.35 Inter, system-ui, sans-serif; color: #1F2328; }
.gq-p-h { font-weight: 700; font-size: 15px; }
.gq-p-sub { color: #59636E; font-size: 12px; }
.gq-p-tabs { display: flex; gap: 14px; border-bottom: 1px solid #D1D9E0; font-size: 12px; color: #59636E; }
.gq-p-tabs span { padding: 3px 0 6px; } .gq-p-tabs .is-on { color: #1F2328; font-weight: 600; box-shadow: inset 0 -2px 0 #FD8C73; }
.gq-p-file { display: flex; align-items: center; gap: 8px; padding: 4px 8px; border: 1px solid #D1D9E0; border-radius: 6px; font-size: 12.5px; }
.gq-p-file i { flex: none; width: 11px; height: 13px; border: 1.5px solid #59636E; border-radius: 2px; } .gq-p-file i.is-dir { height: 10px; border-radius: 2px 2px 2px 2px; background: #54AEFF; border-color: #54AEFF; }
.gq-p-file b { font-weight: 600; } .gq-p-file span { margin-left: auto; color: #59636E; font-size: 11.5px; }
.gq-p-btnrow { display: flex; align-items: center; gap: 8px; }
.gq-p-btn { display: inline-block; padding: 5px 12px; border-radius: 6px; font-weight: 600; font-size: 12.5px; border: 1px solid #D1D9E0; background: #F6F8FA; color: #1F2328; }
.gq-p-btn.is-g { background: #1F883D; border-color: #1A7F37; color: #fff; } .gq-p-btn.is-o { background: #FA4F28; border-color: #E2401C; color: #fff; } .gq-p-btn.is-k { background: #111; border-color: #111; color: #fff; }
.gq-p-banner { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 7px 10px; border: 1px solid #D4A72C66; background: #FFF8C5; border-radius: 6px; font-size: 12.5px; }
.gq-p-pill { display: inline-block; padding: 3px 10px; border-radius: 12px; font-weight: 600; font-size: 12px; color: #fff; background: #1F883D; }
.gq-p-pill.is-p { background: #8250DF; } .gq-p-pill.is-y { background: #BF8700; } .gq-p-pill.is-r { background: #CF222E; }
.gq-p-pt { color: #59636E; font-size: 12px; }
.gq-p-dep { display: grid; grid-template-columns: auto auto auto 1fr; align-items: center; gap: 10px; padding: 6px 8px; border: 1px solid #EAEAEA; border-radius: 8px; font-size: 12px; }
.gq-p-tag { padding: 1px 7px; border-radius: 10px; font-weight: 600; font-size: 11px; } .gq-p-tag.is-prod { background: #E6F4EA; color: #137333; } .gq-p-tag.is-pv { background: #E8F0FE; color: #1A56DB; }
.gq-p-st { display: inline-flex; align-items: center; gap: 5px; font-weight: 600; } .gq-p-st i { width: 8px; height: 8px; border-radius: 50%; background: #9CA3AF; }
.gq-p-st.is-ok i { background: #16A34A; } .gq-p-st.is-wait i { background: #F59E0B; }
.gq-p-br { font-family: 'JetBrains Mono', ui-monospace, Menlo, monospace; color: #475569; } .gq-p-msg { color: #475569; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.gq-p-field { display: flex; justify-content: space-between; gap: 10px; padding: 6px 8px; border: 1px solid #D1D9E0; border-radius: 6px; font-size: 12.5px; } .gq-p-field span { color: #59636E; }
.gq-p-site { display: flex; flex-direction: column; gap: 4px; padding: 12px; border-radius: 8px; background: #FFF7F2; } .gq-p-site b { color: #FA4F28; font-size: 18px; } .gq-p-site span { font-size: 12.5px; }
.gq-p-err { padding: 14px 10px; text-align: center; font-weight: 700; font-size: 15px; color: #59636E; background: #F6F8FA; border-radius: 8px; }
.gq-p-note { font-size: 12px; color: #59636E; padding: 6px 8px; border-left: 3px solid #D1D9E0; background: #F6F8FA; border-radius: 0 6px 6px 0; }
.gq-p-row { display: flex; justify-content: space-between; gap: 10px; font-size: 12.5px; } .gq-p-row b { font-weight: 600; }
@media (max-width: 719px) { .gq-in { padding: 4px 3px 7px; } .gq-term-b { font-size: 13px; } .gq-ed-b { font-size: 12.5px; } }
`;

// ТЕСТЫ К ТЕМЕ 13 «Pull Request: ветка на GitHub и слияние» (урок 7, часть 1 курса «Git и GitHub», 13.12.2026) — 5 вопросов.
// Тема: git push -u origin ветка — ветка появляется на GitHub, main не меняется; Compare & pull request открывает запрос;
// Pull Request — просьба слить ветку в main, друзья смотрят и пишут комментарии; после Merge на GitHub — git pull дома.
// Верные ответы: C, B, D, A, C. Ответы терминала — настоящие (node tools/webtest/gitcheck.mjs 13).
const SLUG = 'pull-request';
const GQ_URL = 'https://github.com/kodi/sayt.git';
const GQ_BR = ['#hub:sayt', 'git remote add origin ' + GQ_URL, 'git push -u origin main', 'git switch -c aloqa', '#ed:aloqa', 'git add .', 'git commit -m "Add contacts"'];
const QS = [
  { id: 'git-07q1t1', target: 'git-07q1', ptype: 'Git', tag: 'push-branch', correct: 2,
    w: ['menu'], pre: GQ_BR, run: ['git push -u origin aloqa'],
    uz: { ctx: "Kodi aloqa branchida ishladi va uni GitHub'ga yubordi.", q: "GitHub'da nima o'zgaradi?",
      opts: ["main'ga darrov aloqa bo'limi qo'shiladi", "Hech narsa: branchlar GitHub'ga bormaydi", "aloqa branchi paydo bo'ladi, main o'zgarmaydi", "Eski main o'chib, o'rniga aloqa keladi"],
      ok: "To'g'ri! «new branch» — GitHub'da yangi branch. main'ga u faqat Pull Request va Merge orqali qo'shiladi.", hint: "Terminal javobini o'qing: «[new branch] aloqa -> aloqa». Qaysi branch yuborildi?", alt: "aloqa branchini yuborish" },
    ru: { ctx: 'Коди поработал в ветке aloqa и отправил её на GitHub.', q: 'Что изменится на GitHub?',
      opts: ["В main сразу добавятся контакты", "Ничего: ветки на GitHub не отправляются", "Появится ветка aloqa, main не изменится", "Старый main удалится, вместо него aloqa"],
      ok: 'Верно! «new branch» — новая ветка на GitHub. В main она попадёт только через Pull Request и Merge.', hint: 'Прочитай ответ: «[new branch] aloqa -> aloqa». Какая ветка отправлена?', alt: 'Отправка ветки aloqa' },
    en: { ctx: 'Kodi worked on the aloqa branch and pushed it to GitHub.', q: 'What changes on GitHub?',
      opts: ["The contacts get added to main right away", "Nothing: branches don’t go to GitHub", "An aloqa branch appears; main stays the same", "The old main is deleted; aloqa replaces it"],
      ok: 'Right! “new branch” means a new branch on GitHub. It gets into main only through a Pull Request and Merge.', hint: 'Read the answer: “[new branch] aloqa -> aloqa”. Which branch was pushed?', alt: 'Pushing the aloqa branch' } },
  { id: 'git-07q1t2', target: 'git-07q1', ptype: 'Git', hl: { p: [2] }, tag: 'compare', correct: 1,
    page: { url: 'github.com/kodi/sayt', tab: 'kodi/sayt', rows: [['h', 'kodi / sayt'], ['tabs', ['Code', 'Pull requests', 'Settings'], 0], ['banner', 'aloqa had recent pushes 1 minute ago', 'Compare & pull request'], ['file', 'index.html', 'Add menu']] },
    uz: { ctx: "Push'dan keyin GitHub'da sariq qator chiqdi.", q: "Compare & pull request tugmasi nima qiladi?",
      opts: ["aloqa branchini GitHub'dan butunlay o'chiradi", "aloqa'ni main'ga qo'shish so'rovini ochadi", "Saytni darrov internetga chiqarib qo'yadi", "Kompyuterdagi faylni o'zi yangilab qo'yadi"],
      ok: "Ha! Bu tugma so'rov ochadi: «aloqadagi o'zgarishni main'ga qo'shaylik». Unga nom yozib, Create bosiladi.", hint: "Tugma nomida «pull request» bor. Pull Request — kimdan nima so'rash?", alt: "Sariq «recent pushes» qatori" },
    ru: { ctx: 'После push на GitHub появилась жёлтая строка.', q: 'Что делает кнопка Compare & pull request?',
      opts: ["Совсем удаляет ветку aloqa с GitHub", "Открывает просьбу слить aloqa в main", "Сразу выкладывает сайт в интернет", "Сам обновляет файл на компьютере Коди"],
      ok: 'Да! Кнопка открывает запрос: «давайте добавим изменения из aloqa в main». Пишешь название и жмёшь Create.', hint: 'В названии кнопки есть «pull request». Pull Request — о чём просьба?', alt: 'Жёлтая строка «recent pushes»' },
    en: { ctx: 'After the push a yellow bar appeared on GitHub.', q: 'What does the Compare & pull request button do?',
      opts: ["Deletes the aloqa branch from GitHub for good", "Opens a request to merge aloqa into main", "Puts the site online right away", "Updates the file on the computer by itself"],
      ok: 'Yes! The button opens a request: “let’s add the changes from aloqa to main”. You write a title and press Create.', hint: 'The button name says “pull request”. What does a Pull Request ask for?', alt: 'The yellow “recent pushes” bar' } },
  { id: 'git-07q1t3', target: 'git-07q1', ptype: 'Git', tag: 'review', correct: 3,
    page: { url: 'github.com/kodi/sayt/pull/1', tab: 'Add contacts #1', rows: [['h', 'Add contacts #1'], ['pill', 'Open', 'g', 'kodi wants to merge 1 commit into main from aloqa'], ['tabs', ['Conversation', 'Commits', 'Files changed'], 2], ['note', '+  <p>Aloqa: kodi@example.com</p>'], ['btn', 'Merge pull request', 'g']] },
    uz: { ctx: "Kodi Pull Request ochdi. Do'stlari uni ko'ryapti.", q: "Merge'dan oldin do'stlar nima qila oladi?",
      opts: ["Kodining kompyuteridagi faylni o'zgartira oladi", "Hech narsa: so'rovni faqat Kodi ko'ra oladi", "Butun saytni GitHub'dan o'chira oladi", "O'zgarishni ko'rib, izoh yoza oladi"],
      ok: "To'g'ri! Files changed'da nima o'zgargani ko'rinadi, Conversation'da izoh yoziladi. Hammasi yoqsa — Merge.", hint: "Files changed yorlig'ida nima ko'rinyapti? Conversation nimaga kerak?", alt: "Pull Request sahifasi" },
    ru: { ctx: 'Коди открыл Pull Request. Друзья его смотрят.', q: 'Что могут сделать друзья до Merge?',
      opts: ["Поменять файл прямо на компьютере Коди", "Ничего: запрос видит только Коди", "Удалить с GitHub весь сайт", "Посмотреть правки и написать комментарий"],
      ok: 'Верно! В Files changed видно, что поменялось, в Conversation пишут комментарии. Всё нравится — Merge.', hint: 'Что видно на вкладке Files changed? Зачем вкладка Conversation?', alt: 'Страница Pull Request' },
    en: { ctx: 'Kodi opened a Pull Request. His friends are looking at it.', q: 'What can friends do before the Merge?',
      opts: ["Change the file on Kodi’s computer", "Nothing: only Kodi can see the request", "Delete the whole site from GitHub", "Look at the changes and write a comment"],
      ok: 'Right! Files changed shows what changed, and Conversation is for comments. If all is good — Merge.', hint: 'What does the Files changed tab show? What is Conversation for?', alt: 'The Pull Request page' } },
  { id: 'git-07q1t4', target: 'git-07q1', ptype: 'Git', tag: 'pull-after', correct: 0, mono: true,
    w: ['menu'], pre: GQ_BR.concat(['git push -u origin aloqa', '#hubmerge:aloqa', 'git switch main']), run: ['git log --oneline', 'git ___'], blank: 'git ___',
    chk: { mode: 'cmd', want: { log: 'Add contacts', on: 'main' } },
    opts: ['pull', 'push', 'merge', 'status'],
    uz: { ctx: "GitHub'da Merge bosildi. Kodining kompyuterida main hali eski.", q: "main'ni GitHub'dagidek qilish uchun nima yoziladi?",
      ok: "To'g'ri! Merge GitHub'da bo'ldi — uni kompyuterga git pull olib keladi.", hint: "O'zgarish hozir qayerda: GitHub'da yoki kompyuterda? Uni olib kelish uchun qaysi buyruq kerak?", alt: "Merge'dan keyingi eski main" },
    ru: { ctx: 'На GitHub нажали Merge. На компьютере Коди main ещё старый.', q: 'Что написать, чтобы main стал как на GitHub?',
      ok: 'Верно! Merge был на GitHub — на компьютер его приносит git pull.', hint: 'Где сейчас изменение: на GitHub или на компьютере? Какая команда его забирает?', alt: 'Старый main после Merge' },
    en: { ctx: 'Merge was pressed on GitHub. On Kodi’s computer main is still old.', q: 'What do you type to make main match GitHub?',
      ok: 'Right! The merge happened on GitHub — git pull brings it to the computer.', hint: 'Where is the change now: on GitHub or on the computer? Which command fetches it?', alt: 'The old main after the Merge' } },
  { id: 'git-07q1t5', target: 'git-07q1', ptype: 'Git', tag: 'why-pr', correct: 2,
    w: ['menu'], pre: GQ_BR, graph: true,
    uz: { ctx: "Kodi jamoada ishlaydi va o'zgarishni Pull Request orqali qo'shadi.", q: "Pull Request nimaga kerak?",
      opts: ["Sayt brauzerda tezroq ochilishi uchun", "Kompyuterda yangi branch ochish uchun", "main'dan oldin boshqalar ko'rib chiqishi uchun", "Eski commitlarni tarixdan o'chirish uchun"],
      ok: "Ha! Kamchilik main'ga tushishidan oldin topiladi.", hint: "So'rov kimga va nimaga? main'ga xato kirsa, nima bo'ladi?", alt: "aloqa branchli graf" },
    ru: { ctx: 'Коди работает в команде и добавляет правки через Pull Request.', q: 'Зачем нужен Pull Request?',
      opts: ["Чтобы сайт быстрее открывался в браузере", "Чтобы создать на компьютере новую ветку", "Чтобы другие посмотрели правку до main", "Чтобы стереть из истории старые версии"],
      ok: 'Да! Ошибку ловят до того, как она попадёт в main.', hint: 'Кому этот запрос и зачем? Что будет, если ошибка попадёт в main?', alt: 'Граф с веткой aloqa' },
    en: { ctx: 'Kodi works in a team. He wants to add his change to main through a Pull Request, not directly.', q: 'Why use a Pull Request?',
      opts: ["So the site opens faster in the browser", "To make a new branch on the computer", "So others can review it before main", "To delete old commits from the history"],
      ok: 'Yes! A Pull Request means “review it, then we add it”. A mistake is caught before it reaches main.', hint: 'Who is the request for, and why? What if a mistake gets into main?', alt: 'A graph with the aloqa branch' } }
];

const GQ_REAL = {"git-07q1t1":{"term":[{"k":"cmd","p":"~/Desktop/sayt (aloqa) $","t":"git push -u origin aloqa"},{"k":"out","t":"Enumerating objects: 9, done.","c":"d"},{"k":"out","t":"Writing objects: 100% (9/9), done.","c":"d"},{"k":"out","t":"To https://github.com/kodi/sayt.git","c":""},{"k":"out","t":" * [new branch]      aloqa -> aloqa","c":""},{"k":"out","t":"branch 'aloqa' set up to track 'origin/aloqa'.","c":""}]},"git-07q1t2":{},"git-07q1t3":{},"git-07q1t4":{"term":[{"k":"cmd","p":"~/Desktop/sayt (main) $","t":"git log --oneline"},{"k":"out","t":"38b95f1 (HEAD -> main) Add menu","c":"","hash":"38b95f1","lab":" (HEAD -> main)","msg":"Add menu"},{"k":"out","t":"6824da4 Add first version","c":"","hash":"6824da4","lab":"","msg":"Add first version"},{"k":"cmd","p":"~/Desktop/sayt (main) $","t":"git ___"}],"reveal":[{"k":"cmd","p":"~/Desktop/sayt (main) $","t":"git log --oneline"},{"k":"out","t":"38b95f1 (HEAD -> main) Add menu","c":"","hash":"38b95f1","lab":" (HEAD -> main)","msg":"Add menu"},{"k":"out","t":"6824da4 Add first version","c":"","hash":"6824da4","lab":"","msg":"Add first version"},{"k":"cmd","p":"~/Desktop/sayt (main) $","t":"git pull"},{"k":"out","t":"From https://github.com/kodi/sayt","c":""},{"k":"out","t":"   38b95f1..cbab956  main     -> origin/main","c":"d"},{"k":"out","t":"Updating 38b95f1..cbab956","c":""},{"k":"out","t":"Fast-forward","c":""},{"k":"out","t":" index.html | 1 +","c":"d"},{"k":"out","t":" 1 file changed, 1 insertion(+)","c":"d"}]},"git-07q1t5":{"graph":{"c":[{"m":"Add first version","lane":0,"par":[]},{"m":"Add menu","lane":0,"par":[0]},{"m":"Add contacts","lane":1,"par":[1]}],"br":[{"n":"main","at":1,"lane":0},{"n":"aloqa","at":2,"lane":1}],"head":"aloqa"}}};
QS.forEach((q) => Object.assign(q, GQ_REAL[q.id]));
gqAutoVis(QS);
export default function GitTest07Q1t5(props) { return <><style>{GQ_CSS}</style><AqTest Q={QS[4]} {...props} /></>; }
