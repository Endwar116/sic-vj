/**
 * SIC-VJ core · 狀態面(typed token)與回讀
 * 錨點:A4 回讀律(宣告≠狀態,getComputedStyle 回讀才是真相)/ A5 狀態面註冊
 * © 2026 Andwar Cheng — MIT
 */

const hasDOM = typeof document !== 'undefined' && typeof window !== 'undefined';
const registered = new Set();

/**
 * 註冊 typed token。未註冊的 custom property 對 transition 是不透明字串,
 * 無法插值 —— 這是整條管線可動畫、可回讀的前提。
 */
export function registerToken(name, opts = {}) {
  const prop = name.startsWith('--') ? name : `--${name}`;
  if (registered.has(prop)) return prop;
  registered.add(prop);
  if (hasDOM && window.CSS && CSS.registerProperty) {
    try {
      CSS.registerProperty({
        name: prop,
        syntax: opts.syntax ?? '<number>',
        inherits: opts.inherits ?? true,
        initialValue: String(opts.initialValue ?? 0),
      });
    } catch (_) { /* 已註冊或不支援 → 降級為未註冊 custom property */ }
  }
  return prop;
}

/** 寫入狀態面(宣告)。注意:寫入不是狀態,回讀才是。 */
export function writeToken(el, name, value) {
  if (!hasDOM || !el) return;
  el.style.setProperty(name.startsWith('--') ? name : `--${name}`, String(value));
}

/** A4:computed 回讀 = 單一真相。消費端只准信這個值。 */
export function readToken(el, name) {
  if (!hasDOM || !el) return 0;
  const p = name.startsWith('--') ? name : `--${name}`;
  return parseFloat(getComputedStyle(el).getPropertyValue(p)) || 0;
}

export const isSupported = () =>
  hasDOM && !!(window.CSS && CSS.registerProperty);
