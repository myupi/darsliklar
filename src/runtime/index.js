// Эмуляция '@lesson/runtime' — того, что платформа даёт уроку.
// Уроки импортируют её так же, как на проде:
//   import { useAudio, useSfx, useAssets } from '@lesson/runtime';
//
// useAudio(segments) → { isPlaying, muted, waitingFor, error, pushOneOff(text, voice?), triggerEvent(type, target?),
//                        replay(), toggleMute(), stop() }
//   segments: [{ id, text, trigger: 'on_mount' | 'after_previous', waits_for?: { type, target? } }]
//   Сегменты звучат по очереди; сегмент с waits_for после реплики ждёт triggerEvent(type, target).
//   «Подготовленная озвучка JSX» (платформа, 04.11.2026): сегмент { speechId } без text — реплика из
//   export const LESSON_AUDIO урока ({ schema: 1, speeches: [{ id, lang, voiceId, text, required }] }).
//   Плеер передаёт объявление сюда (configureRuntime({ lessonAudio })); на платформе звучит принятая
//   запись, здесь — её текст тем же движком эмуляции. Нет такой реплики — пропуск с предупреждением.
// useSfx()   → { playCorrect(), playWrong(), playClick(), play(name) }
// useAssets() → { resolveUrl(key) } — ссылка из манифеста урока или null.
// useLessonPerf() → { markFirstScreenReady() }; useResources() → { loadFont, loadJson, loadStyle } — ниже.
//
// Правило: если урок не работает здесь — чинится урок, а не эта эмуляция.
// Сюда добавляется только то, что действительно умеет платформа.

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import * as engine from './engine.js';
import { config, emit } from './bridge.js';
import { SFX } from './sfx.js';

export { configureRuntime } from './bridge.js';

const segKey = (list) =>
  (Array.isArray(list) ? list : [])
    .filter(Boolean)
    .map((s) => (s.id || s.speechId || '') + '|' + (s.text || '') + '|' + (s.n || '') + '|' + (s.waits_for ? s.waits_for.type + ':' + (s.waits_for.target || '') : ''))
    .join('¶');

// { speechId } → { id, text } из объявления LESSON_AUDIO урока (язык урока, иначе любой с тем же id).
function resolveSpeech(s) {
  if (!s || s.text || !s.speechId) return s;
  const list = (config.lessonAudio && Array.isArray(config.lessonAudio.speeches)) ? config.lessonAudio.speeches : [];
  const hit = list.find((x) => x.id === s.speechId && x.lang === config.lang) || list.find((x) => x.id === s.speechId);
  if (!hit) { emit('error', { message: 'LESSON_AUDIO: нет реплики ' + s.speechId + ' — пропуск' }); return null; }
  return Object.assign({}, s, { id: s.speechId, text: hit.text });
}

const matches = (wf, type, target) =>
  wf && wf.type === type && (wf.target == null || target == null || wf.target === target);

function createRunner(list, onWait) {
  let alive = true;
  let waiter = null;
  const owner = {};

  async function start() {
    for (const seg of list) {
      if (!alive) return;
      await engine.whenIdle(); // реплика pushOneOff договаривается, сегмент её не перебивает
      if (!alive) return;
      const wf = seg.waits_for && seg.waits_for.type ? seg.waits_for : null;
      let early = false;
      // событие может прийти, пока реплика ещё звучит, — оно засчитывается
      waiter = wf ? { wf, hit: () => { early = true; } } : null;
      await engine.play(seg.text, { voice: seg.voice, kind: 'segment', id: seg.id, owner });
      if (!alive) return;
      if (wf && !early) {
        emit('wait', { id: seg.id || null, waits_for: wf });
        if (onWait) onWait(wf);
        await new Promise((res) => { waiter = { wf, hit: res }; });
        if (alive && onWait) onWait(null);
      }
      waiter = null;
    }
  }

  return {
    start,
    event(type, target) {
      if (waiter && matches(waiter.wf, type, target)) waiter.hit();
    },
    dispose() {
      alive = false;
      if (waiter) waiter.hit();
      engine.stopOwner(owner);
    },
  };
}

export function useAudio(segments) {
  const snap = useSyncExternalStore(engine.subscribe, engine.getState, engine.getState);
  const runner = useRef(null);
  const key = segKey(segments);
  const segRef = useRef(segments);
  segRef.current = segments;

  // waitingFor и error — как у платформы (контракт ZIP v2, 4.3): очередь стоит на фразе с waits_for → { type };
  // фразы нет в LESSON_AUDIO → error, очередь идёт дальше, будто фраза закончилась.
  const [waitingFor, setWaitingFor] = useState(null);
  const [error, setError] = useState(null);
  useEffect(() => {
    const raw = (Array.isArray(segRef.current) ? segRef.current : []).filter(Boolean);
    const resolved = raw.map(resolveSpeech);
    setWaitingFor(null);
    setError(resolved.some((s) => !s) ? 'speech_not_found' : null);
    const list = resolved.filter((s) => s && s.text);
    if (!list.length) {
      const last = raw[raw.length - 1];
      if (raw.length && last && last.waits_for && last.waits_for.type === 'finished') setWaitingFor(last.waits_for);
      return undefined;
    }
    const r = createRunner(list, setWaitingFor);
    runner.current = r;
    r.start();
    return () => {
      r.dispose();
      if (runner.current === r) runner.current = null;
    };
  }, [key]);

  const api = useMemo(() => ({
    pushOneOff: (text, voice) => { engine.oneOff(text, voice); },
    triggerEvent: (type, target) => {
      emit('event', { type, target: target == null ? null : target });
      if (runner.current) runner.current.event(type, target);
    },
    replay: () => engine.replay(),
    toggleMute: () => engine.toggleMute(),
    stop: () => engine.stop(),
  }), []);

  return useMemo(
    () => Object.assign({}, api, { isPlaying: snap.isPlaying, muted: snap.muted, playing: snap.isPlaying, waitingFor, error }),
    [api, snap.isPlaying, snap.muted, waitingFor, error]
  );
}

export function useSfx() {
  return SFX;
}

export function useAssets() {
  return useMemo(() => ({
    assets: config.assets,
    resolveUrl: (key) => (config.assets && config.assets[key]) || null,
  }), []);
}

// useLessonPerf() → { markFirstScreenReady() } — отметка «первый учебный экран готов» (платформа меряет
// first_screen_ms; IT-yoriqnoma JSX-AUTHOR-GUIDE §4). Здесь — строка в журнале со временем от загрузки.
export function useLessonPerf() {
  return useMemo(() => ({
    markFirstScreenReady: () => emit('perf', 'markFirstScreenReady · ' + Math.round(performance.now()) + ' мс от загрузки'),
  }), []);
}

// useResources() → { loadFont(key, family, descriptors?), loadJson(key), loadStyle(key) } — ресурсы урока
// по ключу (WOFF2 / JSON / CSS; IT-yoriqnoma JSX-AUTHOR-GUIDE §4). Файлы — из манифеста урока, как у useAssets.
// loadFont: третий аргумент уходит в FontFace (weight, unicodeRange…), font-display — swap, как на платформе.
const resUrl = (key) => {
  const u = config.assets && config.assets[key];
  if (!u) { emit('error', { message: 'useResources: нет ресурса ' + key }); throw new Error('resource not found: ' + key); }
  return u;
};
export function useResources() {
  return useMemo(() => ({
    loadFont: async (key, family, descriptors) => {
      const face = new FontFace(family, 'url(' + resUrl(key) + ')', Object.assign({ display: 'swap' }, descriptors || {}));
      await face.load();
      document.fonts.add(face);
      return face;
    },
    loadJson: async (key) => (await fetch(resUrl(key))).json(),
    loadStyle: async (key) => {
      const css = await (await fetch(resUrl(key))).text();
      const el = document.createElement('style');
      el.textContent = css;
      document.head.appendChild(el);
      return el;
    },
  }), []);
}
