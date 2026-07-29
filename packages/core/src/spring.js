/**
 * SIC-VJ core · spring physics
 * 錨點:A1 衝量律(impulse 不動 goal)/ A2 位能井律(setGoal 保速)/ A3 積分器
 * © 2026 Andwar Cheng — MIT
 */

/** 運動人格(FROZEN:凍結常數,勿改)*/
export const PERSONALITIES = Object.freeze({
  // 形變人格
  SNAP:      { k: 0.070, d: 0.80 },
  SMOOTH:    { k: 0.034, d: 0.87 },
  BOUNCY:    { k: 0.045, d: 0.93 },
  HEAVY:     { k: 0.015, d: 0.90 },
  GLACIAL:   { k: 0.003, d: 0.90 },  // ζ≈0.96 近臨界:緩慢無過衝
  SLOW_FINE: { k: 0.010, d: 0.82 },  // ζ≈0.99
  // 串流人格(全臨界 ζ≈1,因果閘之故不過衝)
  SNAPPY:    { k: 0.050, d: 0.64 },
  STREAM:    { k: 0.018, d: 0.76 },
  CALM:      { k: 0.008, d: 0.84 },
});

/** 阻尼比 ζ = −ln(d)/(2√k)。ζ<1 欠阻尼(過衝);ζ≈1 臨界;ζ>1 過阻尼 */
export const zeta = (k, d) => -Math.log(d) / (2 * Math.sqrt(k));

/** 收斂時間(秒 @60fps 估計)*/
export const settleSeconds = (k, d) => {
  const w = Math.sqrt(k), z = zeta(k, d);
  return (z >= 1 ? 6.6 / w : 4.6 / (z * w)) / 60;
};

const resolve = (p) =>
  typeof p === 'string' ? (PERSONALITIES[p] || PERSONALITIES.SMOOTH) : p;

/**
 * 位能井 spring。
 * U(x)=½k(x−goal)² — 狀態改變移動井底,位置由積分產生,不由賦值產生。
 */
export class Spring {
  constructor(opts = {}) {
    const p = resolve(opts.personality || 'SMOOTH');
    this.k = opts.k ?? p.k;
    this.d = opts.d ?? p.d;
    this.pos = opts.value ?? 0;
    this.vel = 0;
    this.goal = opts.value ?? 0;
  }

  /** A2 位能井律:只移動 goal;pos 與 vel 原封帶走(velocity-preserving retarget) */
  setGoal(g) { this.goal = g; return this; }

  /** A1 衝量律:注入動量。goal 絕不移動 —— 這是 event ≠ teleport 的分界 */
  impulse(j) { this.vel += j; return this; }

  /** 依人格歸一的衝量(跨人格觀感一致) */
  kick(strength = 0.4) { this.vel += strength * Math.sqrt(this.k); return this; }

  /** A3 積分器:力 → 阻尼 → 累加(semi-implicit Euler) */
  step() {
    this.vel += (this.goal - this.pos) * this.k;
    this.vel *= this.d;
    this.pos += this.vel;
    return this.pos;
  }

  /** 是否已收斂 */
  settled(eps = 1e-4) {
    return Math.abs(this.goal - this.pos) < eps && Math.abs(this.vel) < eps;
  }

  /** 硬重置(僅供初始化/清場;執行期請用 setGoal) */
  reset(v = 0) { this.pos = this.goal = v; this.vel = 0; return this; }

  get zeta() { return zeta(this.k, this.d); }
  set personality(p) { const r = resolve(p); this.k = r.k; this.d = r.d; }
}
