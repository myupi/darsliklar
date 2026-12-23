import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ClipboardCheck, Download, ExternalLink, FileCode, Eye, Sparkles } from 'lucide-react';
import { exportSlide } from './slideExport.js';
import CopyButton from './CopyButton.jsx';
import { MenuButton } from './Toolbar.jsx';

// Режим «Компилятор» просмотрщика (14.11.2026): одно задание — как его видит ученик (слайд «Amaliy vazifa»: условия и результат
// справа) и промпт, по которому работу проверяет ИИ платформы. Данные — docs/kompilyator-amaliy-<модуль>.txt.
// Модули без результата на слайде и без примера решения (заказчик, 16.11.2026, «ИИ»: «результат не показывать, а только дать задания»).
// Tilda (25.11.2026): задания из Figma — сайт делается в настоящей Tilda, сдаётся снимок или ссылка; кода и страницы-примера нет.
const NO_RESULT = new Set(['ai', 'tilda', 'git']);   // Git (14.12.2026): работа в настоящем Git и на GitHub — скриншот или ссылка
// Результат — картинкой со слайда заказчика (Tilda, 25.11.2026: «в слайдах есть фотки того как оно должно выглядеть»):
// public/kompilyator/<модуль>/<NN>.png, снята со слайда «Amaliy vazifa» в Figma. Нет файла — слайд только с текстом.
const IMG_RESULT = new Set(['tilda']);
const imageUrl = (it) => '/kompilyator/' + it.module + '/' + String(it.n).padStart(2, '0') + '.png';
// Ширина картинки в карточке (доля ширины кадра, cqw), где длинному тексту нужно больше места (по замеру на трёх языках).
// Вкладка браузера над страницей-результатом (30.11.2026): в задании HTML 1 страница — только <title>, без вкладки слайд
// показал бы пустой белый квадрат; вкладка показывает название страницы, как в браузере.
const TAB_BAR = new Set(['html:1']);
const IMG_MAX_W = { 'tilda:18': 12, 'tilda:19': 19 };
// Широкий слайд (заказчик, 23.12.2026, Bootstrap: «убираем челика справа, и задание с результатом делаем в одной фотке»):
// персонажа нет, карточка во всю ширину кадра — слева условия, справа сайт целиком в ширину ноутбука (RES_W).
const WIDE = new Set(['bootstrap']);
const RES_W = 1000;   // раскладка ноутбука (md) и крупный текст сайта
const WIDE_RES = { w: 58, h: 36 };   // место под сайт в карточке, cqw
// Открытое на слайде результата (страница без скриптов — открывает просмотрщик): задание → селектор <dialog> или меню .menu.
// Номера — по темам курса (23.12.2026: 21 задание): меню гаража — 19, окно пиццерии — 20.
const RES_OPEN = { 'bootstrap:19': '#modellar', 'bootstrap:20': '#buyurtma' };
const RES_MIN_H = 600;   // высота страницы с открытым окном — чтобы окно встало на фоне страницы
// «Было — стало» в рамке результата (заказчик, 09.12.2026, CSS 32: «прям показать как было до и как будет после»):
// две страницы-примера рядом в ширину телефона (PAGE_W): слева та же страница без блоков @media (как до задания),
// справа — как есть. Блоки @media вырезаются из текста <style>, чтобы и выгрузка PNG/PDF рисовала страницу «до».
const DUO = new Set(['css:32']);
const DUO_LABEL = { uz: ['Oldin', 'Keyin'], ru: ['Было', 'Стало'], en: ['Before', 'After'] };
function stripMedia(css) {
  let out = '', i = 0;
  for (let at = css.indexOf('@media', i); at >= 0; at = css.indexOf('@media', i)) {
    const open = css.indexOf('{', at);
    if (open < 0) break;
    let depth = 1, j = open + 1;
    for (; j < css.length && depth; j++) depth += css[j] === '{' ? 1 : css[j] === '}' ? -1 : 0;
    out += css.slice(i, at); i = j;
  }
  return out + css.slice(i);
}
function DuoPage({ url, before, label }) {
  const frame = useRef(null);
  const view = useRef(null);
  const [fit, setFit] = useState(null);   // { s, ch, x }
  const measure = () => {
    const f = frame.current, v = view.current;
    const d = f && f.contentDocument;
    if (!d || !d.body || d.readyState !== 'complete' || !v) return;
    d.documentElement.style.overflow = 'hidden';
    if (before && !d.documentElement.dataset.noMedia) {
      d.documentElement.dataset.noMedia = '1';
      d.querySelectorAll('style').forEach((st) => { st.textContent = stripMedia(st.textContent); });
    }
    const ch = Math.ceil(d.documentElement.getBoundingClientRect().height);
    const slide = v.closest('.cmp-slide');
    const maxH = (slide ? slide.clientWidth : 1000) * 0.3;
    const w = v.parentElement.clientWidth;
    const s = Math.min(w / PAGE_W, maxH / ch);
    setFit({ s, ch, x: Math.max(0, Math.round((w - PAGE_W * s) / 2)) });
  };
  useEffect(() => { setFit(null); }, [url]);
  useEffect(() => { const onResize = () => measure(); window.addEventListener('resize', onResize); return () => window.removeEventListener('resize', onResize); }, []);
  return (
    <div className="cmp-duo-col">
      <div className={'cmp-duo-label' + (before ? ' is-before' : '')}>{label}</div>
      <div className="cmp-slide-res">
        <div ref={view} className="cmp-slide-view" style={fit ? { height: Math.ceil(fit.ch * fit.s) } : undefined}>
          <iframe ref={frame} title={label} src={url} sandbox="allow-same-origin" scrolling="no" onLoad={() => requestAnimationFrame(measure)}
            style={fit ? { width: PAGE_W, height: fit.ch, left: fit.x, transform: 'scale(' + fit.s + ')' } : { width: PAGE_W }} />
        </div>
      </div>
    </div>
  );
}

// Страница-пример на языке слайда (16.11.2026: «результат везде узбекский, сделай соответствующими языками»):
// узбекская — <NN>/index.html, русская и английская — <NN>/ru/index.html и <NN>/en/index.html (картинки рядом, те же имена).
const exampleUrl = (it, lang) => '/kompilyator/' + it.module + '/' + String(it.n).padStart(2, '0') + '/' + (lang && lang !== 'uz' ? lang + '/' : '') + 'index.html';
// JavaScript (14.12.2026): страница-пример запускает свой код, под ней — консоль Chrome (public/kompilyator/js/_konsol.js):
// до тем DOM результат задания — консоль. На слайде — режим «slide»: случайность постоянная, таймеры по виртуальным часам,
// действия demo.json рядом с примером (нажать, напечатать, выбрать, отправить) выполняются до замера; в примере решения — живая страница.
const JS_RUN = new Set(['js']);
const JS_SANDBOX = 'allow-same-origin allow-scripts';
function useJsDoc(it, url, mode) {
  const on = JS_RUN.has(it.module);
  const [doc, setDoc] = useState(null);   // { url, html, demo }
  useEffect(() => {
    if (!on) return undefined;
    let dead = false;
    const dir = url.replace(/index\.html$/, '');
    const demo = mode === 'slide' ? fetch(dir + 'demo.json').then((r) => (r.ok ? r.json() : [])).catch(() => []) : Promise.resolve([]);
    Promise.all([fetch(url).then((r) => (r.ok ? r.text() : '')).catch(() => ''), demo]).then(([html, acts]) => {
      if (dead) return;
      if (!html || html.indexOf('@vite/client') >= 0) { setDoc({ url, html: '', demo: [] }); return; }
      const head = '<base href="' + dir + '"><script>window.__JSK_MODE=' + JSON.stringify(mode) + '</scr' + 'ipt><script src="/kompilyator/js/_konsol.js"></scr' + 'ipt>';
      setDoc({ url, html: html.replace(/<head>/i, '<head>' + head), demo: Array.isArray(acts) ? acts : [] });
    });
    return () => { dead = true; };
  }, [on, url, mode]);
  if (!on) return null;
  return doc && doc.url === url ? doc : { url, html: null, demo: [] };
}
// Свойства iframe страницы-примера: обычная страница без скриптов или (JavaScript) страница с кодом и консолью.
const frameProps = (js, url) => (js ? { srcDoc: js.html || '', sandbox: JS_SANDBOX } : { src: url, sandbox: 'allow-same-origin' });

// Теги и атрибуты в условии — красным, как на прежних слайдах «Amaliy vazifa».
// Свойства CSS в тексте задания отмечены обратными кавычками: `width` (кавычки не показываются).
function hl(text) {
  return String(text).split(/(`[^`]+`|<\/?!?[A-Za-z][^<>]*>|\b[a-z]+="")/g)
    .map((x, i) => (i % 2 ? <span key={i} className="cmp-tag">{x.replace(/^`|`$/g, '')}</span> : x));
}
// То же для широкого слайда: имя класса или атрибут не рвётся по дефису посреди слова.
const noBreak = (nodes) => nodes.map((x, i) => (typeof x === 'string' ? x : (
  <span key={i} className="cmp-tag">{String(x.props.children).split(/(\s+)/).map((w, k) => (/\S/.test(w) ? <span key={k} className="cmp-nb">{w}</span> : w))}</span>
)));
// Русский перевод: «Тема: условие; условие; условие.» → тема и пункты.
function ruParts(ru) {
  const s = String(ru || '').replace(/\.\s*$/, '');
  const at = s.indexOf(': ');
  return at < 0 ? { intro: s, steps: [] } : { intro: s.slice(0, at) + '.', steps: s.slice(at + 2).split(/;\s*/).filter(Boolean).map((x) => x.charAt(0).toUpperCase() + x.slice(1)) };
}

// Как задание видит ученик — слайд «Amaliy vazifa» точь-в-точь как прежние слайды заказчика (14.11.2026):
// кадр 16:9 одного размера (все размеры — доли ширины кадра, cqw), оранжевый фон и серый круг справа, «— HTML»,
// «Amaliy vazifa», «● JUNIOR», персонаж справа; в белой карточке — тема и условия (теги красным) и в красной рамке
// результат: страница-пример целиком, уменьшенная, без вкладки браузера и без прокрутки.
const PAGE_W = 340;   // ширина страницы-примера до уменьшения, px: меньше — крупнее текст в рамке (заказчик, 14.11.2026)
// Заголовок слайда на языке слайда (16.11.2026: «Как видит ученик» — на трёх языках).
const SLIDE_TITLE = { uz: 'Amaliy vazifa', ru: 'Практика', en: 'Practice task' };   // ru — «Практика» (заказчик, 16.11.2026)
const SLIDE_LANGS = [['uz', "O'zbekcha"], ['ru', 'Русский'], ['en', 'English']];
const KICKER = {
  uz: (n, m) => `Kompilyator uchun topshiriq ${n} / ${m}`,
  ru: (n, m) => `Задание для компилятора ${n} из ${m}`,
  en: (n, m) => `Compiler task ${n} of ${m}`,
};
function StudentView({ it, lang }) {
  const [fit, setFit] = useState(null);   // { s: масштаб, ch: высота страницы }
  const frame = useRef(null);
  const view = useRef(null);
  const tries = useRef(0);
  const sFloor = useRef(Infinity);
  const slideRef = useRef(null);
  const [busy, setBusy] = useState('');
  const url = exampleUrl(it, lang);
  const js = useJsDoc(it, url, 'slide');
  const imgMode = IMG_RESULT.has(it.module);
  const [imgBad, setImgBad] = useState(false);
  useEffect(() => { setImgBad(false); }, [it.module, it.n]);
  const withImg = imgMode && !imgBad;
  const noRes = NO_RESULT.has(it.module) && !withImg;
  const tabBar = TAB_BAR.has(it.module + ':' + it.n);
  const duo = DUO.has(it.module + ':' + it.n);
  const [tabTitle, setTabTitle] = useState('');
  const measure = () => {
    const f = frame.current, v = view.current;
    const d = f && f.contentDocument;
    if (!d || !d.body || d.readyState !== 'complete' || !v) return;
    d.documentElement.style.overflow = 'hidden';
    // Высота <html> — по содержимому, с полями body и заголовков (scrollHeight не меньше окна iframe).
    const ch = Math.ceil(d.documentElement.getBoundingClientRect().height);
    const slide = v.closest('.cmp-slide');
    const maxH = (slide ? slide.clientWidth : 1000) * 0.3;   // рамка помещается в карточку кадра
    let s = Math.min(v.clientWidth / PAGE_W, maxH / ch);
    // Уменьшили — страница шире и короче: меряем ещё раз в следующем кадре, пока масштаб не устоится.
    // Не больше 8 пересчётов на страницу — чтобы масштаб и высота не раскачивали друг друга.
    // С 4-го пересчёта масштаб только уменьшается: у страницы с @media ширина пересекает порог туда-обратно
    // (раскладка и высота прыгают) — так она пересечёт его один раз и устоится, ничего не обрежется.
    tries.current += 1;
    if (tries.current > 8) return;
    if (tries.current > 3) s = Math.min(s, sFloor.current);
    sFloor.current = s;
    setFit((o) => (o && Math.abs(o.s - s) < 0.004 && o.ch === ch ? o : { s, ch }));
  };
  useEffect(() => { setFit(null); tries.current = 0; }, [url]);
  useEffect(() => { const t = requestAnimationFrame(measure); return () => cancelAnimationFrame(t); }, [fit && fit.s, fit && fit.ch]);
  useEffect(() => { const onResize = () => { tries.current = 0; measure(); }; window.addEventListener('resize', onResize); return () => window.removeEventListener('resize', onResize); }, []);
  const T = lang === 'uz' ? { intro: it.intro.join(' '), steps: it.steps } : ruParts(lang === 'en' ? it.en : it.ru);
  // Скачать слайд картинкой PNG или файлом PDF (1920×1080).
  const save = async (kind) => {
    if (busy || !slideRef.current) return;
    setBusy(kind);
    try { await exportSlide(slideRef.current, kind, 'amaliy-vazifa-' + it.module + '-' + String(it.n).padStart(2, '0') + '-' + lang); }
    catch (e) { console.error('[slide] ' + kind, e); }
    finally { setBusy(''); }
  };
  return (
    <>
    <div ref={slideRef} className="cmp-slide" aria-label="Как задание видит ученик">
      <div className="cmp-slide-circle" aria-hidden="true" />
      <img className="cmp-slide-hero" src="/kompilyator/bola.webp" alt="" aria-hidden="true" />
      <div className="cmp-slide-top">{String(it.module).toUpperCase()}</div>
      <div className="cmp-slide-junior">JUNIOR</div>
      <div className="cmp-slide-title">{SLIDE_TITLE[lang] || SLIDE_TITLE.uz}</div>
      <div className={'cmp-slide-card' + (noRes ? ' is-text' : withImg ? ' has-img' : duo ? ' is-duo' : js ? ' is-js' : '')}>
        <div className="cmp-slide-text">
          <p className="cmp-slide-intro">{hl(T.intro)}</p>
          {T.steps.length ? <ol className="cmp-slide-list">{T.steps.map((x, i) => <li key={i}>{hl(x)}</li>)}</ol> : null}
        </div>
        {noRes ? null : withImg ? (
          <div className="cmp-slide-res is-img">
            <img src={imageUrl(it)} alt="" onError={() => setImgBad(true)}
              style={IMG_MAX_W[it.module + ':' + it.n] ? { maxWidth: IMG_MAX_W[it.module + ':' + it.n] + 'cqw' } : undefined} />
          </div>
        ) : duo ? (
          <div className="cmp-duo">
            <DuoPage url={url} before label={(DUO_LABEL[lang] || DUO_LABEL.uz)[0]} />
            <DuoPage url={url} label={(DUO_LABEL[lang] || DUO_LABEL.uz)[1]} />
          </div>
        ) : <div className="cmp-slide-res">
          {tabBar ? <div className="cmp-slide-tabbar"><span className="cmp-slide-tab"><i aria-hidden="true" />{tabTitle}</span></div> : null}
          <div ref={view} className="cmp-slide-view" style={fit ? { height: Math.ceil(fit.ch * fit.s) } : undefined}>
            {js && js.html === null ? null : <iframe key={url} ref={frame} title={'Результат ' + it.n} {...frameProps(js, url)} scrolling="no" onLoad={() => { tries.current = 0; if (js) { try { const w = frame.current.contentWindow; if (w.__demo) w.__demo(js.demo); } catch (e) { console.error('[js demo]', e); } } if (tabBar) { try { setTabTitle(frame.current.contentDocument.title || ''); } catch (e) { /* no-op */ } } measure(); }}
              style={fit ? { width: (100 / fit.s) + '%', height: fit.ch, transform: 'scale(' + fit.s + ')' } : undefined} />}
          </div>
        </div>}
      </div>
    </div>
    <div className="cmp-slide-dl">
      {[['png', 'Скачать PNG'], ['pdf', 'Скачать PDF']].map(([k, t]) => (
        <button key={k} type="button" className="cmp-dl-btn" disabled={!!busy || (!fit && !noRes && !withImg && !duo)} onClick={() => save(k)}>
          <Download size={15} aria-hidden="true" /> {busy === k ? 'Готовлю…' : t}
        </button>
      ))}
    </div>
    <TaskText T={T} />
    </>
  );
}

// Широкий слайд: условия и сайт-пример целиком в одной карточке (WIDE).
function WideSlide({ it, lang }) {
  const [fit, setFit] = useState(null);   // { s, ch }
  const frame = useRef(null);
  const slideRef = useRef(null);
  const textRef = useRef(null);
  const tries = useRef(0);
  const [busy, setBusy] = useState('');
  const url = exampleUrl(it, lang);
  const T = lang === 'uz' ? { intro: it.intro.join(' '), steps: it.steps } : ruParts(lang === 'en' ? it.en : it.ru);
  const measure = () => {
    const f = frame.current, slide = slideRef.current;
    const d = f && f.contentDocument;
    if (!d || !d.body || d.readyState !== 'complete' || !slide) return;
    d.documentElement.style.overflow = 'hidden';
    // Слайд — картинка: анимации стоят, у spinner-grow первый кадр прозрачный — показываем его целиком.
    if (!d.getElementById('cmp-still')) {
      const st = d.createElement('style'); st.id = 'cmp-still';
      st.textContent = '*,*::before,*::after{animation:none!important;transition:none!important}.spinner-grow{opacity:1!important}';
      d.head.appendChild(st);
    }
    const sel = RES_OPEN[it.module + ':' + it.n];
    const dlg = sel && d.querySelector(sel);
    const isDlg = dlg && dlg.tagName === 'DIALOG';
    if (dlg && !isDlg) { dlg.classList.add('show'); dlg.style.position = 'absolute'; dlg.style.zIndex = 5; }
    if (isDlg && !dlg.open) { try { dlg.showModal(); } catch (e) { dlg.setAttribute('open', ''); } }
    const ch = Math.max(Math.ceil(d.documentElement.getBoundingClientRect().height), isDlg ? RES_MIN_H : 0);
    const sw = slide.clientWidth;
    const s = Math.min(sw * WIDE_RES.w / 100 / RES_W, sw * WIDE_RES.h / 100 / ch);
    tries.current += 1;
    if (tries.current > 6) return;
    setFit((o) => (o && Math.abs(o.s - s) < 0.002 && o.ch === ch ? o : { s, ch }));
  };
  useEffect(() => { setFit(null); tries.current = 0; }, [url]);
  useEffect(() => { const t = requestAnimationFrame(measure); return () => cancelAnimationFrame(t); }, [fit && fit.s, fit && fit.ch]);
  useEffect(() => { const onResize = () => { tries.current = 0; measure(); }; window.addEventListener('resize', onResize); return () => window.removeEventListener('resize', onResize); }, []);
  // Текст — самым крупным шрифтом, при котором он помещается по высоте места под сайт.
  useEffect(() => {
    const el = textRef.current, slide = slideRef.current;
    if (!el || !slide || !fit) return undefined;
    let dead = false;
    const run = () => {
      if (dead) return;
      const max = slide.clientWidth * WIDE_RES.h / 100;
      for (let z = 1.75; z >= 1; z -= 0.05) { el.style.setProperty('--z', z.toFixed(2) + 'cqw'); if (el.scrollHeight <= max && el.scrollWidth <= el.clientWidth + 1) break; }
    };
    run();
    if (document.fonts) document.fonts.ready.then(run);
    return () => { dead = true; };
  }, [fit, T.intro, T.steps.length, lang]);
  const save = async (kind) => {
    if (busy || !slideRef.current) return;
    setBusy(kind);
    try { await exportSlide(slideRef.current, kind, 'amaliy-vazifa-' + it.module + '-' + String(it.n).padStart(2, '0') + '-' + lang); }
    catch (e) { console.error('[slide] ' + kind, e); }
    finally { setBusy(''); }
  };
  return (
    <>
    <div ref={slideRef} className="cmp-slide is-wide" aria-label="Как задание видит ученик">
      <div className="cmp-slide-circle" aria-hidden="true" />
      <div className="cmp-slide-top">{String(it.module).toUpperCase()}</div>
      <div className="cmp-slide-junior">JUNIOR</div>
      <div className="cmp-slide-title">{SLIDE_TITLE[lang] || SLIDE_TITLE.uz}</div>
      <div className="cmp-slide-card">
        <div ref={textRef} className="cmp-slide-text">
          <p className="cmp-slide-intro">{noBreak(hl(T.intro))}</p>
          {T.steps.length ? <ol className="cmp-slide-list">{T.steps.map((x, i) => <li key={i}>{noBreak(hl(x))}</li>)}</ol> : null}
        </div>
        <div className="cmp-slide-res" style={fit ? { width: Math.round(RES_W * fit.s) } : undefined}>
          <div className="cmp-slide-view" style={fit ? { height: Math.ceil(fit.ch * fit.s) } : undefined}>
            <iframe ref={frame} title={'Результат ' + it.n} src={url} sandbox="allow-same-origin" scrolling="no" onLoad={() => { tries.current = 0; measure(); }}
              style={fit ? { width: RES_W, height: fit.ch, transform: 'scale(' + fit.s + ')' } : { width: RES_W }} />
          </div>
        </div>
      </div>
    </div>
    <div className="cmp-slide-dl">
      {[['png', 'Скачать PNG'], ['pdf', 'Скачать PDF']].map(([k, t]) => (
        <button key={k} type="button" className="cmp-dl-btn" disabled={!!busy || !fit} onClick={() => save(k)}>
          <Download size={15} aria-hidden="true" /> {busy === k ? 'Готовлю…' : t}
        </button>
      ))}
    </div>
    <TaskText T={T} />
    </>
  );
}

// Текст задания слайда — строками, у каждой своя «Скопировать» (заказчик, 18.11.2026: «отдельно отдельно написать, чтобы я мог скопировать»).
// Копируется простой текст: без обратных кавычек-пометок свойств CSS.
const plain = (x) => String(x).replace(/`([^`]+)`/g, '$1');
function TaskText({ T }) {
  const rows = [{ k: 'intro', n: null, t: plain(T.intro) }].concat(T.steps.map((x, i) => ({ k: 's' + i, n: i + 1, t: plain(x) })));
  const all = rows.map((r) => (r.n ? r.n + '. ' : '') + r.t).join('\n');
  return (
    <div className="cmp-text">
      <div className="cmp-text-head">Текст задания <CopyButton text={all} label="Скопировать весь текст" /></div>
      {rows.map((r) => (
        <div key={r.k} className={'cmp-text-row' + (r.n ? '' : ' is-intro')}>
          <span className="cmp-text-n">{r.n ? r.n + '.' : ''}</span>
          <span className="cmp-text-t">{r.t}</span>
          <CopyButton text={r.t} label="Скопировать строку" />
        </div>
      ))}
    </div>
  );
}

// Пример решения — готовая страница public/kompilyator/<модуль>/<NN>/index.html, рядом её картинки и страницы ссылок
// (её можно открыть ученику во весь экран). На трёх языках — переключатель над кодом (16.11.2026).
const RES_LABEL = { uz: 'Natija', ru: 'Результат', en: 'Result' };
function Example({ it }) {
  const [lang, setLang] = useState('uz');
  const url = exampleUrl(it, lang);
  const js = useJsDoc(it, url, 'live');
  const [code, setCode] = useState(null);
  useEffect(() => {
    let dead = false;
    // Смена языка — прежний код остаётся, пока не придёт новый (без прыжка раздела).
    // Нет файла — сервер отдаёт страницу просмотрщика (в ней @vite/client и /src/): это не пример.
    fetch(url).then((r) => (r.ok ? r.text() : null)).then((t) => { if (!dead) setCode(t && t.indexOf('@vite/client') < 0 && t.indexOf('/src/') < 0 ? t : ''); }).catch(() => { if (!dead) setCode(''); });
    return () => { dead = true; };
  }, [url]);
  if (code === null) return null;
  if (!code) return <p className="cmp-src">Примера пока нет: положите <code>public{url}</code>.</p>;
  const lines = code.replace(/\n$/, '').split('\n');
  return (
    <section>
      <div className="cmp-label"><Sparkles size={14} aria-hidden="true" /> Пример решения — можно показать ученику
        <span className="cmp-langs" role="tablist" aria-label="Язык примера">
          {SLIDE_LANGS.map(([l, name]) => (
            <button key={l} type="button" role="tab" aria-selected={lang === l} className={'cmp-lang' + (lang === l ? ' is-on' : '')} onClick={() => setLang(l)}>{name}</button>
          ))}
        </span>
        <CopyButton text={code} label="Скопировать код примера" />
        <a className="icon-btn sm" href={url} target="_blank" rel="noreferrer" title="Открыть результат во весь экран" aria-label="Открыть результат во весь экран"><ExternalLink size={14} /></a>
      </div>
      <div className="cmp-example">
        <div className="cmp-editor">
          <div className="cmp-tabbar"><span className="cmp-tab"><FileCode size={12} aria-hidden="true" /> index.html</span></div>
          <div className="cmp-code is-full">
            {lines.map((l, i) => <React.Fragment key={i}><span className="cmp-ln">{i + 1}</span><span className="cmp-src-line">{l || ' '}</span></React.Fragment>)}
          </div>
        </div>
        <div className="cmp-result">
          <div className="cmp-result-bar"><i /><i /><i /><span>{RES_LABEL[lang]}</span></div>
          {js && js.html === null ? null : <iframe key={url} title={'Пример ' + it.n} {...frameProps(js, url)} />}
        </div>
      </div>
    </section>
  );
}

export default function CompilerTask({ item, items, course, onPick, onMenu }) {
  if (!item) return <div className="cmp-page"><MenuButton onClick={onMenu} /> Заданий пока нет: положите docs/kompilyator-amaliy-&lt;модуль&gt;.txt</div>;
  const list = items.filter((x) => x.module === item.module);
  const tasks = list.filter((x) => x.n != null);
  const i = list.findIndex((x) => x.key === item.key);
  const prev = list[i - 1], next = list[i + 1];
  return (
    <div className="cmp-page">
      <header className="cmp-head">
        <MenuButton onClick={onMenu} />
        {course ? <span className="course-chip" style={{ '--chip': course.color }}>{course.short}</span> : null}
        {item.n != null && item.titles ? (
          // Шапка на трёх языках (заказчик, 18.11.2026): строка «Задание для компилятора N из M» и название — uz, ru, en, у названия — «Скопировать».
          <div className="cmp-head-langs">
            {SLIDE_LANGS.map(([l]) => (item.titles[l] ? (
              <div key={l} className="cmp-head-lang">
                <span className="cmp-lang">{l.toUpperCase()}</span>
                <div className="cmp-head-text">
                  <p className="cmp-kicker">{KICKER[l](item.n, tasks.length)}</p>
                  <h1>{item.titles[l]} <CopyButton text={item.titles[l]} label="Скопировать название" /></h1>
                </div>
              </div>
            ) : null))}
          </div>
        ) : (
          <div className="cmp-head-text">
            <p className="cmp-kicker">{item.n != null ? `Задание для компилятора ${item.n} из ${tasks.length}` : 'Задания для компилятора'}</p>
            <h1>{item.title}</h1>
          </div>
        )}
        <div className="cmp-head-act">
          <button type="button" className="icon-btn" disabled={!prev} onClick={() => prev && onPick(prev.key)} title="Предыдущее задание" aria-label="Предыдущее задание"><ChevronLeft size={17} /></button>
          <button type="button" className="icon-btn" disabled={!next} onClick={() => next && onPick(next.key)} title="Следующее задание" aria-label="Следующее задание"><ChevronRight size={17} /></button>
        </div>
      </header>

      {item.n != null ? (
        <div className="cmp-one">
          {/* Слайд ученика на трёх языках, у каждого свои «Скачать PNG / PDF» (заказчик, 16.11.2026). */}
          {SLIDE_LANGS.map(([l, name]) => (
            <section key={l}>
              <div className="cmp-label"><Eye size={14} aria-hidden="true" /> Как видит ученик — {name}</div>
              {WIDE.has(item.module) ? <WideSlide it={item} lang={l} /> : <StudentView it={item} lang={l} />}
            </section>
          ))}
          {item.check ? (
            <section>
              <div className="cmp-label"><ClipboardCheck size={14} aria-hidden="true" /> Промпт проверки <CopyButton text={item.check} label="Скопировать промпт" /></div>
              <pre className="cmp-prompt">{item.check}</pre>
            </section>
          ) : null}
          {NO_RESULT.has(item.module) ? null : <Example it={item} />}
          <p className="cmp-src">Источник: <code>{item.file}</code> — правка там сразу видна здесь.</p>
        </div>
      ) : (
        <div className="cmp-one">
          <pre className="cmp-prompt is-notes">{String(item.notes || '').replace(/^СВЕРКА[^\n]*\n/, '')}</pre>
        </div>
      )}
    </div>
  );
}
