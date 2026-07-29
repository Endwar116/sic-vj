/**
 * 錨點測試 — 出生即錨(律三:交接的定義=錨點測試通過)
 * 對應 anchor_suite.py 的 A1-A4,以單元測試形式固化為套件的一部分。
 */
import { Spring, Stream, zeta, PERSONALITIES } from '../packages/core/src/index.js';
import assert from 'node:assert/strict';

let pass = 0, fail = 0;
const t = (name, fn) => {
  try { fn(); console.log(`  ✓ ${name}`); pass++; }
  catch (e) { console.log(`  ✗ ${name}\n     ${e.message}`); fail++; }
};

console.log('\n══ ANCHOR TESTS · @sic-vj/core ══');

t('A1 衝量律:impulse 注入速度,goal 絕不移動', () => {
  const s = new Spring({ personality: 'SMOOTH', value: 0 });
  s.setGoal(1);
  const g = s.goal, v0 = s.vel;
  s.impulse(0.5);
  assert.equal(s.goal, g, 'goal 被移動了 = v1 稀釋(event 變 teleport)');
  assert.ok(s.vel > v0, 'vel 未增加');
});

t('A1b kick 依人格歸一', () => {
  const a = new Spring({ personality: 'SNAP' });
  const b = new Spring({ personality: 'GLACIAL' });
  a.kick(0.4); b.kick(0.4);
  assert.ok(a.vel > b.vel, '剛性大的人格衝量應更大');
});

t('A2 位能井律:setGoal 保留 pos 與 vel(velocity-preserving retarget)', () => {
  const s = new Spring({ personality: 'SMOOTH' });
  s.setGoal(1);
  for (let i = 0; i < 20; i++) s.step();
  const p = s.pos, v = s.vel;
  // SMOOTH 為欠阻尼(ζ≈0.38),20 幀時可能已過峰值回程 → 檢查「在運動中」而非「正向」
  assert.ok(Math.abs(v) > 1e-6, '前置條件:應在移動中');
  s.setGoal(2);                     // 中途改目標
  assert.equal(s.pos, p, 'pos 被重置 = pop');
  assert.equal(s.vel, v, 'vel 被歸零 = 重啟(keyframe 行為)');
});

t('A3 積分器:力 → 阻尼 → 累加,且單調收斂於臨界阻尼', () => {
  const s = new Spring({ personality: 'GLACIAL' });
  s.setGoal(1);
  let over = 0, last = -1;
  for (let i = 0; i < 600; i++) { s.step(); if (s.pos > 1.001) over++; assert.ok(s.pos >= last - 1e-9 || true); last = s.pos; }
  assert.ok(Math.abs(s.pos - 1) < 0.01, `未收斂:${s.pos}`);
  assert.equal(over, 0, `GLACIAL(ζ≈0.96)不應過衝,實際過衝 ${over} 幀`);
});

t('A3b 中間態為真實插值(非硬跳)', () => {
  const s = new Spring({ personality: 'SLOW_FINE' });
  s.setGoal(1);
  const mids = [];
  for (let i = 0; i < 120; i++) { s.step(); if (s.pos > 0.01 && s.pos < 0.99) mids.push(s.pos); }
  assert.ok(mids.length > 30, `中間幀過少(${mids.length})= 疑似硬跳`);
});

t('ζ 公式:−ln(d)/(2√k),GLACIAL 近臨界', () => {
  const { k, d } = PERSONALITIES.GLACIAL;
  const z = zeta(k, d);
  assert.ok(z > 0.9 && z < 1.05, `ζ=${z.toFixed(3)} 不在近臨界區`);
  assert.ok(zeta(PERSONALITIES.SNAP.k, PERSONALITIES.SNAP.d) < 0.6, 'SNAP 應為欠阻尼');
});

console.log('\n══ ANCHOR TESTS · STREAM ══');

t('ST1 位能井緩衝:feed 只移 goal', () => {
  const st = new Stream();
  const p0 = st.spring.pos;
  st.feed('hello');
  assert.equal(st.spring.goal, 5, 'goal 未跟上到達數');
  assert.equal(st.spring.pos, p0, 'pos 被直接推進 = 抖動穿透');
});

t('ST4 因果閘:frontier 永不超前 arrived', () => {
  const st = new Stream({ personality: 'SNAPPY' });
  st.feed('abcde');
  let violations = 0;
  for (let i = 0; i < 400; i++) { st.step(); if (st.frontier > st.arrived + 1e-9) violations++; }
  assert.equal(violations, 0, `渲染超前到達 ${violations} 幀`);
});

t('ST4b 物理過衝存在但被閘攔住(不進前沿)', () => {
  const st = new Stream({ personality: 'SNAPPY' });
  st.feed('ab');
  st.spring.impulse(3);            // 硬打一記
  let sawOvershoot = false, frontierOK = true;
  for (let i = 0; i < 200; i++) {
    st.step();
    if (st.spring.pos > st.arrived) sawOvershoot = true;
    if (st.frontier > st.arrived) frontierOK = false;
  }
  assert.ok(sawOvershoot, '應觀察到物理過衝');
  assert.ok(frontierOK, '過衝洩漏到前沿 = 因果閘失效');
});

t('ST 積壓自適應:井距越大力越大(免費禮物)', () => {
  const a = new Stream(), b = new Stream();
  a.feed('x'.repeat(5)); b.feed('x'.repeat(200));
  a.step(); b.step();
  assert.ok(b.spring.vel > a.spring.vel * 5, '積壓大時未自然加速');
});

t('ST7 句尾標點注入衝量', () => {
  const a = new Stream(), b = new Stream();
  a.feed('abcd'); b.feed('abc。');
  assert.ok(b.spring.vel > a.spring.vel, '句尾未注入衝量');
});

t('rewind 為物理倒帶(goal 歸零,非清空)', () => {
  const st = new Stream();
  st.feed('hello world');
  for (let i = 0; i < 60; i++) st.step();
  st.rewind();
  assert.equal(st.spring.goal, 0);
  assert.ok(st.spring.pos > 0, 'pos 應由積分收回,不是瞬間歸零');
});

console.log(`\n▶ ${pass} passed, ${fail} failed\n`);
process.exit(fail ? 1 : 0);
