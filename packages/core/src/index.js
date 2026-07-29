/**
 * @sic-vj/core — 受治理視覺協定的物理與狀態層
 * A governed visual protocol: physics + state surface + readback.
 * © 2026 Andwar Cheng — MIT
 */
import { Spring, PERSONALITIES, zeta, settleSeconds } from './spring.js';
import { registerToken, writeToken, readToken, isSupported } from './tokens.js';
import { Stream, pipeReader } from './stream.js';

export { Spring, PERSONALITIES, zeta, settleSeconds };
export { registerToken, writeToken, readToken, isSupported };
export { Stream, pipeReader };

const hasDOM = typeof document !== 'undefined';

/**
 * 建立引擎:管線 = spring 積分 → setProperty 寫入 → computed 回讀 → 消費。
 *
 * @example
 * const sic = createEngine({ tokens:['morph','vel'], personality:'GLACIAL' });
 * sic.start();
 * sic.setGoal('morph', 1);   // 位能井移動 → 連續形變
 * sic.impulse('morph');      // 衝量 → 震盪後回井底(goal 不動)
 * sic.read('morph');         // 回讀 = 真相
 */
export function createEngine(opts = {}) {
  const target = opts.target || (hasDOM ? document.documentElement : null);
  const personality = opts.personality || 'SMOOTH';
  const springs = new Map();
  const names = opts.tokens || [];
  let raf = 0, running = false;
  const listeners = new Set();

  for (const n of names) {
    registerToken(n, { initialValue: opts.initial?.[n] ?? 0 });
    springs.set(n, new Spring({ personality, value: opts.initial?.[n] ?? 0 }));
  }

  const api = {
    spring: (n) => springs.get(n),
    setGoal(n, v) { springs.get(n)?.setGoal(v); return api; },
    impulse(n, j = 0.4) { springs.get(n)?.kick(j); return api; },
    /** A4:回讀為真相(無 DOM 時退回積分值) */
    read(n) {
      if (!hasDOM || !target) return springs.get(n)?.pos ?? 0;
      return readToken(target, n);
    },
    onFrame(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    /** 單步:積分 → 寫入 → 回讀 → 廣播 */
    tick() {
      const out = {};
      for (const [n, s] of springs) {
        s.step();
        writeToken(target, n, s.pos.toFixed(5));
      }
      for (const n of springs.keys()) out[n] = api.read(n);
      for (const fn of listeners) fn(out);
      return out;
    },
    start() {
      if (running || !hasDOM) return api;
      running = true;
      const loop = () => { if (!running) return; api.tick(); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
      return api;
    },
    stop() { running = false; if (raf) cancelAnimationFrame(raf); return api; },
    get running() { return running; },
  };
  return api;
}

/** 版本與 profile 字串 */
export const PROFILE = 'sic-vj/0.1';
