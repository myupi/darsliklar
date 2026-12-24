// Показ: живой 3D-Коди внутри настоящего урока (урок открыт плеером в iframe, файл урока не меняется).
import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { createPortal } from 'react-dom';
import Kodi3D from './Kodi3D-mini.jsx';
const LESSON = 'html/02q1-zagolovki-i-tekst';
const css = `#k3d{position:fixed;z-index:40;pointer-events:none;transition:opacity .35s}body.k3-on .kodi-dot,body.k3-on .kodi-av{visibility:hidden!important}body.k3-on .kodi-av *{visibility:hidden!important}body.k3-man .kz-man{visibility:hidden}`;
function place(d) { // куда встаёт Коди на этом экране: null — экран не наш
  const R = (s) => { const e = d.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return r.width > 20 && r.height > 10 ? r : null; };
  const st = R('.stage-content'); if (!st) return null;
  const side = R('.kz-s15-side'), nx = R('.kz-next');
  if (side) { const b = Math.max(nx ? nx.bottom : 0, side.top) + 10, h = Math.min(300, st.bottom - b - 6); return h < 90 ? null : { h, x: side.left + side.width / 2, y: b + (st.bottom - 6 - b - h), turn: side.left > 300 ? -20 : -12, end: 1 }; }
  if (!/^1\//.test((d.body.innerText.match(/\d+\/8/) || [''])[0])) return null;
  const man = R('.kz-man'), br = R('.kz-br'); if (!br) return null;
  if (man && man.height > 150 && man.right < br.left) return { h: man.height * 1.12, x: man.left + man.width / 2, y: man.bottom - man.height * 1.12 + 14, turn: 18, man: 1 };
  const h = Math.min(170, br.top - st.top - 50); return h < 90 ? null : { h, x: br.left + br.width * .5, y: br.top - h + h * .075, turn: 0 };
}
function Device({ w, h, scale, start, name, go = true, onLesson }) { // go: урок грузится, когда готов предыдущий — вместе они забивают dev-сервер
  const fr = useRef(null), [host, setHost] = useState(null), [pos, setPos] = useState(null), [talk, setTalk] = useState(false), [m, setM] = useState(0);
  useEffect(() => {
    if (!go) return undefined;
    let el = null, told = false; setHost(null); setPos(null);
    const t = setInterval(() => {
      const d = fr.current?.contentDocument; if (!d?.body || !d.querySelector('.stage-content')) return;
      if (!told) { told = true; onLesson?.(); }
      if (!el || !el.isConnected) { const s = d.createElement('style'); s.textContent = css; d.head.append(s); el = d.createElement('div'); el.id = 'k3d'; d.body.append(el); setHost(el); }
      const p = place(d); d.body.classList.toggle('k3-on', !!p); d.body.classList.toggle('k3-man', !!p?.man);
      el.style.opacity = p ? 1 : 0; if (p) Object.assign(el.style, { left: p.x - p.h * .55 + 'px', top: p.y + 'px', width: p.h * 1.1 + 'px', height: p.h + 'px' });
      setPos((o) => (JSON.stringify(o) === JSON.stringify(p) ? o : p)); setTalk(!!d.querySelector('.kodi-av.is-talking'));
    }, 200);
    return () => { clearInterval(t); el?.remove(); };
  }, [start, go]);
  useEffect(() => { if (!talk) return undefined; const t = setInterval(() => setM((x) => x + 1), 190); return () => clearInterval(t); }, [talk]);
  const kind = pos ? (pos.end ? 2 : 1) : 0, [hi, setHi] = useState(true); // поздоровался или порадовался — дальше стоит спокойно
  useEffect(() => { if (!kind) return undefined; window.__k3 = (window.__k3 || 0) + 1; setHi(true); const t = setTimeout(() => setHi(false), kind === 2 ? 4800 : 8000); return () => clearTimeout(t); }, [kind]);
  const face = talk ? ['Talk', 'Smile', 'Talk2', 'Smile'][m % 4] : pos?.end ? 'Joy' : 'Smile';
  return <figure><div className={'dev ' + name} style={{ width: w * scale, height: h * scale }}>{go && <iframe ref={fr} title={name} key={start} src={`/player.html?file=${LESSON}&lang=uz&voice=simulate&start=${start}`} style={{ width: w, height: h, transform: `scale(${scale})` }} />}</div>
    {host && pos && createPortal(<Kodi3D face={face} move={hi ? (pos.end ? 'joy' : 'wave') : 'idle'} turn={pos.turn} height="100%" />, host)}</figure>;
}
function App() {
  const [s, setS] = useState(+(new URLSearchParams(location.search).get('start') || 0)), [v, setV] = useState([innerWidth, innerHeight]), [ok, setOk] = useState(-1);
  useEffect(() => { const f = () => setV([innerWidth, innerHeight]); addEventListener('resize', f); return () => removeEventListener('resize', f); }, []);
  const narrow = v[0] < 760, H = v[1] - 96, k = narrow ? Math.min(1, (v[0] - 40) / 390) : Math.min(H / 844, (v[0] - 100) / (390 + 1280 * 844 / 720 * .72), 1), kl = narrow ? (v[0] - 40) / 1280 : Math.min((v[0] - 100 - 390 * k) / 1280, H / 720, 1);
  return <><header><b>3D-Коди в уроке «Заголовки и абзацы»</b><nav>{[[0, 'Первый экран'], [7, 'Итог урока']].map(([n, t]) => <button key={n} className={s === n ? 'on' : ''} onClick={() => setS(n)}>{t}</button>)}</nav></header>
    <main className={narrow ? 'narrow' : ''}><Device w={390} h={844} scale={k} start={s} name="phone" onLesson={() => setOk(s)} /><Device w={1280} h={720} scale={kl} start={s} name="laptop" go={ok === s} /></main></>;
}
createRoot(document.getElementById('r')).render(<App />);
