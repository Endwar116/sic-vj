# SIC-VJflow · A Governed Visual Protocol

> Discrete semantics → continuous physical trajectory.
> **Not an animation library** — state lives in the protocol, not in the renderer.

[![anchors](https://github.com/Endwar116/SIC-VJflow/actions/workflows/ci.yml/badge.svg)](https://github.com/Endwar116/SIC-VJflow/actions/workflows/ci.yml) [![deps](https://img.shields.io/badge/dependencies-0-blue)](packages/core/package.json) [![license](https://img.shields.io/badge/license-BSL_1.1-orange)](LICENSE)

> 🔴 **Live demo → [sic-sit.onrender.com/sic-VJflow](https://sic-sit.onrender.com/sic-VJflow)**
> STREAM v2 — traditional typewriter vs. physics buffering, side by side. 21 text styles, live network-jitter simulation.

> ⚖️ **License in one line**: free for personal, non-commercial, evaluation, research, and educational use. Any commercial use requires a paid license. See [LICENSE](LICENSE).

---

## Why it exists

Conventional animation makes **time** the protagonist: give it a duration, and a value travels from A to B.

The trouble is what that costs you — **retarget mid-flight and it pops, events have no channel of their own, and upstream jitter passes straight through into visual jitter.**

SIC-VJ makes **physics** the protagonist: a state change relocates the bottom of a potential well, and position is produced by frame-by-frame spring integration — never by direct assignment.

Three properties come free:

- **Interruption continuity** — retargeting carries velocity with it. No restart, no pop.
- **An event channel** — `impulse` injects momentum while the goal stays put: a wobble that settles back into the well. Keyframe systems cannot express this.
- **Jitter filtering** — network jitter in an LLM stream becomes a smooth velocity curve.

## Install

```bash
npm i @sic-vj/core            # zero-dependency engine
npm i @sic-vj/react react     # React hooks
```

> **ESM only** (`"type":"module"`, no CommonJS build). Requires an ESM-capable bundler — Vite, webpack 5+, and Next.js all work. CRA or pure-CJS projects need to handle ESM interop themselves.

## 60 seconds in

### Vanilla JS

```js
import { createEngine } from '@sic-vj/core';

const sic = createEngine({ tokens: ['morph'], personality: 'GLACIAL' }).start();
sic.setGoal('morph', 1);   // well relocates → ~1.5s slow, overshoot-free morph
sic.impulse('morph');      // impulse → wobble, then settle (goal never moves)
```

Any element consuming `var(--morph)` is driven — **zero wiring**:

```css
.box { transform: scale(calc(1 + var(--morph) * .3)); }
```

### React — LLM stream rendering (the most common use)

```jsx
import { useSicStream, SicText } from '@sic-vj/react';

function Answer() {
  const { chars, feed, done } = useSicStream({ personality: 'STREAM' });

  async function ask() {
    const res = await fetch('/api/chat', { method: 'POST' });
    const reader = res.body.getReader(), dec = new TextDecoder();
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      feed(dec.decode(value, { stream: true }));   // only moves the well
    }
  }
  return <SicText chars={chars} />;   // material casting: blur dissolve + weight forming + baseline settle
}
```

`feed()` is the only integration point. Arrival and rendering are fully decoupled — network jitter stops being visual jitter.

## Motion personalities

| Personality | k | d | ζ | Feel |
|---|---|---|---|---|
| `SNAP` | .070 | .80 | 0.42 | crisp, springy |
| `SMOOTH` | .034 | .87 | 0.38 | default, warm |
| `BOUNCY` | .045 | .93 | 0.17 | pronounced rebound |
| `HEAVY` | .015 | .90 | 0.43 | weighty |
| `GLACIAL` | .003 | .90 | **0.96** | slow and fine, no overshoot |
| `SLOW_FINE` | .010 | .82 | **0.99** | near-critical |
| `STREAM` | .018 | .76 | ≈1.0 | streaming default |

ζ = −ln(d)/(2√k). ζ<1 overshoots (has character); ζ≈1 is critical (slow without bouncing).

## Packages

| Package | Contents |
|---|---|
| `@sic-vj/core` | spring physics, typed tokens, computed readback, STREAM |
| `@sic-vj/react` | hooks: `useSicToken` / `useSicStream` / `<SicText>` |
| `@sic-vj/governance` | 📋 **research & design stage** (not yet implemented): schema gate, hash-chain audit, drift meter, anchor conformance |

All packages share the same license (BSL 1.1). `@sic-vj/governance` is not implemented and is not part of the current service scope — see [packages/governance/README.md](packages/governance/README.md).

## Anchor tests — born anchored

```bash
npm test    # 12 anchors: A1 impulse law / A2 potential well / A3 integrator / ST1 / ST4 causality gate …
```

> "Handoff is defined as the anchor tests passing — not as the document having been sent."

## License

**Business Source License 1.1.**

| Use case | Terms |
|---|---|
| Personal, non-commercial, evaluation, research, teaching | **100% free** |
| Any commercial use (revenue-generating products or services, deployment on behalf of a commercial entity) | Requires a paid commercial license |
| License conversion | Automatically becomes Apache 2.0 on the Change Date (2030-01-01), or four years after first public distribution of that version, whichever comes first |

The full terms in [LICENSE](LICENSE) govern; the table above is a summary.

## Contact

Commercial licensing, and AI safety or systems architecture collaboration:

📧 **andy80116@gmail.com** ｜ **soulhome2222@gmail.com**

🌐 Official site: **[sic-sit.onrender.com](https://sic-sit.onrender.com)**

## Support this work

This is an independent researcher's project. Building this technology is also how I hope to fund continued research — if SIC-VJflow is useful to you, donations are genuinely appreciated:

💳 **PayPal: andy80116@gmail.com**

© 2026 Andwar Cheng (鄭安驊)

---
---

# SIC-VJflow · 受治理的視覺協定

> 離散語義 → 連續物理軌跡。
> **不是動畫函式庫**——狀態活在協議裡，不活在渲染器裡。

> 🔴 **線上展示 → [sic-sit.onrender.com/sic-VJflow](https://sic-sit.onrender.com/sic-VJflow)**
> 語義串流渲染 STREAM v2：傳統打字機 vs 物理緩衝雙面板對照、21 種文字風格、網路抖動模擬。

> ⚖️ **一句話授權**：個人使用、非商業、評估、研究、教學 **100% 免費**。任何商業使用需向作者購買商業授權，詳見 [LICENSE](LICENSE)。

---

## 為什麼存在

一般動畫把「時間」當主角：給一個 duration，值從 A 跑到 B。

問題在於這樣要付的代價——**中途改變目標就會 pop、事件沒有自己的表達通道、上游抖動直接穿透成視覺抖動。**

SIC-VJ 把主角換成**物理**：狀態改變等於移動位能井的底，位置由 spring 逐幀積分產生，不由賦值產生。

於是三件事免費得到：

- **中斷連續**——改目標時速度被帶著走，不重啟、不 pop。
- **事件有通道**——`impulse` 注入動量而 goal 不動：震盪之後回到井底。keyframe 系統表達不了這件事。
- **抖動被濾除**——LLM 串流的網路抖動變成平滑的速度曲線。

## 安裝

```bash
npm i @sic-vj/core            # 零依賴引擎
npm i @sic-vj/react react     # React hooks
```

> **僅支援 ESM**（`"type":"module"`，無 CommonJS build）。需要 ESM-capable bundler——Vite、webpack 5+、Next.js 都可以。CRA 或純 CJS 專案需自行處理 ESM 互通。

## 60 秒上手

### 原生 JS

```js
import { createEngine } from '@sic-vj/core';

const sic = createEngine({ tokens: ['morph'], personality: 'GLACIAL' }).start();
sic.setGoal('morph', 1);   // 位能井移動 → 約 1.5 秒緩慢無過衝的連續形變
sic.impulse('morph');      // 衝量 → 震盪後回井底（goal 不動）
```

任何元素消費 `var(--morph)` 即被驅動 —— **零接線**：

```css
.box { transform: scale(calc(1 + var(--morph) * .3)); }
```

### React — LLM 串流渲染（最常見的用途）

```jsx
import { useSicStream, SicText } from '@sic-vj/react';

function Answer() {
  const { chars, feed, done } = useSicStream({ personality: 'STREAM' });

  async function ask() {
    const res = await fetch('/api/chat', { method: 'POST' });
    const reader = res.body.getReader(), dec = new TextDecoder();
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      feed(dec.decode(value, { stream: true }));   // 只移動位能井
    }
  }
  return <SicText chars={chars} />;   // 鑄字顯現：blur 消散 + 字重成形 + 基線沉降
}
```

`feed()` 是唯一接點。到達與渲染完全解耦——網路抖動不再是視覺抖動。

## 運動人格

| 人格 | k | d | ζ | 感覺 |
|---|---|---|---|---|
| `SNAP` | .070 | .80 | 0.42 | 俐落有彈性 |
| `SMOOTH` | .034 | .87 | 0.38 | 預設，溫潤 |
| `BOUNCY` | .045 | .93 | 0.17 | 明顯回彈 |
| `HEAVY` | .015 | .90 | 0.43 | 沉重 |
| `GLACIAL` | .003 | .90 | **0.96** | 緩慢細膩，無過衝 |
| `SLOW_FINE` | .010 | .82 | **0.99** | 近臨界 |
| `STREAM` | .018 | .76 | ≈1.0 | 串流預設 |

ζ = −ln(d)/(2√k)。ζ<1 過衝（有性格）；ζ≈1 臨界（慢而不彈）。

## 套件

| 套件 | 內容 |
|---|---|
| `@sic-vj/core` | spring 物理、typed token、回讀、STREAM |
| `@sic-vj/react` | hooks：`useSicToken` / `useSicStream` / `<SicText>` |
| `@sic-vj/governance` | 📋 **研究與設計階段**（尚未開始實作）：schema gate、hash-chain audit、drift meter、錨點合規 |

全部套件採同一套授權（BSL 1.1）。`@sic-vj/governance` 尚未實作，不列入目前的服務範圍，詳見 [packages/governance/README.md](packages/governance/README.md)。

## 錨點測試 — 出生即錨

```bash
npm test    # 12 anchors：A1 衝量律 / A2 位能井律 / A3 積分器 / ST1 / ST4 因果閘 …
```

> 「交接的定義＝錨點測試通過，不是文本已傳遞。」

## 授權

**Business Source License 1.1。**

| 使用場景 | 授權條件 |
|---|---|
| 個人、非商業、評估、研究、教學 | **100% 免費** |
| 任何商業使用（營利性產品或服務、代表商業實體部署） | 需購買商業授權 |
| 授權轉換 | Change Date（2030-01-01）或首次公開發布該版本後滿四年，以較早者為準，自動轉為 Apache 2.0 |

授權全文以 [LICENSE](LICENSE) 為準；上表為摘要。

## 聯繫

商業授權洽詢，以及 AI safety 或系統架構相關的合作：

📧 **andy80116@gmail.com** ｜ **soulhome2222@gmail.com**

🌐 官方網站：**[sic-sit.onrender.com](https://sic-sit.onrender.com)**

## 支持這個專案

這是獨立研究員的個人專案。開發這項技術，也是我希望能支撐後續研究的方式——如果 SIC-VJflow 對你有幫助，非常歡迎捐款支持：

💳 **PayPal：andy80116@gmail.com**

© 2026 鄭安驊 Andwar Cheng
