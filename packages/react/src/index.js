/**
 * @sic-vj/react — React hooks for SIC-VJ
 * 零建置(無 JSX,createElement 直出)、零依賴(peer: react)
 * © 2026 Andwar Cheng — MIT
 */
import { useRef, useEffect, useState, useCallback, createElement } from 'react';
import { Spring, Stream, registerToken, writeToken, readToken, PERSONALITIES }
  from '@sic-vj/core';

/** 共用 rAF 迴圈:全站一條,不是每個 hook 一條 */
const subs = new Set();
let raf = 0;
function pump() {
  raf = requestAnimationFrame(pump);
  for (const fn of subs) fn();
}
function subscribe(fn) {
  subs.add(fn);
  if (!raf && typeof requestAnimationFrame !== 'undefined') raf = requestAnimationFrame(pump);
  return () => {
    subs.delete(fn);
    if (!subs.size && raf) { cancelAnimationFrame(raf); raf = 0; }
  };
}

/** prefers-reduced-motion 硬閘(E19:reduce ≠ none) */
export function useReducedMotion() {
  const [rm, setRM] = useState(() =>
    typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    if (typeof matchMedia === 'undefined') return;
    const q = matchMedia('(prefers-reduced-motion: reduce)');
    const h = (e) => setRM(e.matches);
    q.addEventListener('change', h);
    return () => q.removeEventListener('change', h);
  }, []);
  return rm;
}

/**
 * 單一 token 的位能井 spring。
 * 回傳 value 為每幀更新的物理值;setGoal 移井(保速),impulse 注入動量(goal 不動)。
 *
 * @example
 * const { value, setGoal, impulse } = useSicToken('morph', { personality:'GLACIAL' });
 */
export function useSicToken(name, opts = {}) {
  const {
    personality = 'SMOOTH', initial = 0,
    target = null, cssVar = true, live = true,
  } = opts;
  const rm = useReducedMotion();
  const springRef = useRef(null);
  if (!springRef.current) springRef.current = new Spring({ personality, value: initial });
  const [value, setValue] = useState(initial);
  const elRef = useRef(null);

  useEffect(() => { springRef.current.personality = personality; }, [personality]);

  useEffect(() => {
    if (!cssVar) return;
    registerToken(name, { initialValue: initial });
  }, [name, cssVar, initial]);

  useEffect(() => {
    if (!live) return;
    const s = springRef.current;
    return subscribe(() => {
      s.step();
      const el = target?.current || target || elRef.current ||
        (typeof document !== 'undefined' ? document.documentElement : null);
      if (cssVar && el) writeToken(el, name, s.pos.toFixed(5));
      // A4 回讀為真相;無 DOM 時退回積分值
      const v = (cssVar && el) ? readToken(el, name) : s.pos;
      setValue(v);
    });
  }, [name, cssVar, live, target]);

  const setGoal = useCallback((g) => { springRef.current.setGoal(g); }, []);
  const impulse = useCallback((j = 0.4) => {
    if (rm) return;                       // E19:震盪抑制
    springRef.current.kick(j);
  }, [rm]);

  return { value, setGoal, impulse, spring: springRef.current, ref: elRef, reducedMotion: rm };
}

/**
 * LLM 串流渲染。feed() 只移動位能井;前沿由物理積分產生 —— 抖動被阻尼濾除。
 *
 * @example
 * const { feed, chars, frontier, done } = useSicStream({ personality:'STREAM' });
 * // for await (const chunk of sse) feed(chunk);
 */
export function useSicStream(opts = {}) {
  const { personality = 'STREAM', onDone = null } = opts;
  const rm = useReducedMotion();
  const ref = useRef(null);
  if (!ref.current) ref.current = new Stream({ personality });
  const [state, setState] = useState({ frontier: 0, arrived: 0, backlog: 0, text: '', done: false });
  const doneRef = useRef(false);

  useEffect(() => {
    const st = ref.current;
    return subscribe(() => {
      st.step();
      const d = st.done;
      setState({
        frontier: st.frontier, arrived: st.arrived,
        backlog: st.backlog, text: st.text, done: d,
      });
      if (d && !doneRef.current && st.arrived > 0) { doneRef.current = true; onDone?.(st.text); }
      if (!d) doneRef.current = false;
    });
  }, [onDone]);

  const feed = useCallback((chunk) => { ref.current.feed(chunk); }, []);
  const reset = useCallback(() => { ref.current.reset(); doneRef.current = false; }, []);
  const rewind = useCallback(() => { ref.current.rewind(); }, []);
  /** 接 fetch 的 ReadableStream */
  const pipe = useCallback(async (reader) => {
    const dec = new TextDecoder();
    for (;;) {
      const { done, value } = await reader.read();
      if (done) return;
      ref.current.feed(dec.decode(value, { stream: true }));
    }
  }, []);

  const chars = state.text.split('').map((ch, i) => ({
    ch, i, reveal: rm ? (i < state.frontier ? 1 : 0) : Math.max(0, Math.min(1, state.frontier - i)),
  }));

  return { ...state, chars, feed, pipe, reset, rewind, stream: ref.current, reducedMotion: rm };
}

const BASE_STYLE = {
  display: 'inline-block', whiteSpace: 'pre-wrap',
  willChange: 'opacity, filter, transform',
};

/**
 * <SicText> — 鑄字顯現(blur 消散 + 字重成形 + 基線沉降),非 fade。
 * 傳入 useSicStream 的 chars。
 */
export function SicText({ chars, as = 'span', blur = 3.5, rise = 0.28,
                          weightFrom = 280, weightTo = 400, style, ...rest }) {
  return createElement(
    as, { style: { ...style }, ...rest },
    chars.map(({ ch, i, reveal: v }) =>
      createElement('span', {
        key: i,
        style: {
          ...BASE_STYLE,
          opacity: 0.05 + v * 0.95,
          filter: v < 1 ? `blur(${((1 - v) * blur).toFixed(2)}px)` : 'none',
          transform: v < 1 ? `translateY(${((1 - v) * rise).toFixed(3)}em)` : 'none',
          fontVariationSettings: `'wght' ${Math.round(weightFrom + v * (weightTo - weightFrom))}`,
        },
      }, ch)
    )
  );
}

export { PERSONALITIES };
