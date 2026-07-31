# @sic-vj/react

> 離散語義 → 連續物理軌跡。
> **不是動畫函式庫**——狀態活在協議裡,不活在渲染器裡。

[![anchors](https://github.com/Endwar116/SIC-VJflow/actions/workflows/ci.yml/badge.svg)](https://github.com/Endwar116/SIC-VJflow/actions/workflows/ci.yml) [![deps](https://img.shields.io/badge/dependencies-0-blue)](packages/core/package.json) [![license](https://img.shields.io/badge/license-BSL_1.1-orange)](LICENSE)

> 🔴 **Live Demo → [sic-sit.onrender.com/sic-VJflow](https://sic-sit.onrender.com/sic-VJflow)**
> 語義串流渲染 STREAM v2：傳統打字機 vs SIC-VJ 雙面板對照、21 種文字風格、網路抖動模擬。
> Side-by-side typewriter-vs-physics comparison, 21 text styles, live network-jitter simulation.

> ⚖️ **授權**：個人使用、非商業、評估、研究、教學 **100% 免費**。任何商業使用（含營利性產品/服務、代表商業實體使用）需向作者購買商業授權——詳見 [LICENSE](LICENSE)。2030-01-01 自動轉為 Apache 2.0（完全開源）。
> **License**: Free for personal, non-commercial, evaluation, research, and educational use. Any commercial use requires a paid commercial license — see [LICENSE](LICENSE). Converts to Apache 2.0 (fully open source) on 2030-01-01.

## 為什麼存在

一般動畫把「時間」當主角:給一個 duration,值從 A 跑到 B。
問題是——**中途改變目標就會 pop、事件沒有表達方式、外部抖動直接穿透成視覺抖動**。

SIC-VJ 把主角換成**物理**:狀態改變 = 移動位能井的底,位置由 spring 逐幀積分產生。
於是三件事免費得到:

- **中斷連續**:改目標時速度被帶著走,不重啟、不 pop
- **事件有通道**:`impulse` 注入動量而 goal 不動 —— 震盪後回井底(keyframe 系統做不到)
- **抖動被濾除**:LLM 串流的網路抖動變成平滑速度曲線

## 安裝

```bash
npm i @sic-vj/core            # 零依賴引擎
npm i @sic-vj/react react     # React hooks
```
> **僅支援 ESM**(`"type":"module"`,無 CommonJS build)。需 ESM-capable bundler(Vite / webpack 5+ / Next.js 皆可;CRA 或純 CJS 專案需自行處理 ESM 互通)。

## 60 秒上手

### 原生 JS
```js
import { createEngine } from '@sic-vj/core';

const sic = createEngine({ tokens: ['morph'], personality: 'GLACIAL' }).start();
sic.setGoal('morph', 1);   // 位能井移動 → 約 1.5 秒緩慢無過衝的連續形變
sic.impulse('morph');      // 衝量 → 震盪後回井底(goal 不動)
```
任何元素消費 `var(--morph)` 即被驅動 —— **零接線**:
```css
.box { transform: scale(calc(1 + var(--morph) * .3)); }
```

### React — LLM 串流渲染(最常見的用途)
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
  return <SicText chars={chars} />;   // 鑄字顯現:blur 消散 + 字重成形 + 基線沉降
}
```
`feed()` 是唯一接點。到達與渲染完全解耦 —— 網路抖動不再是視覺抖動。

## 運動人格

| 人格 | k | d | ζ | 感覺 |
|---|---|---|---|---|
| `SNAP` | .070 | .80 | 0.42 | 俐落有彈性 |
| `SMOOTH` | .034 | .87 | 0.38 | 預設,溫潤 |
| `BOUNCY` | .045 | .93 | 0.17 | 明顯回彈 |
| `HEAVY` | .015 | .90 | 0.43 | 沉重 |
| `GLACIAL` | .003 | .90 | **0.96** | 緩慢細膩,無過衝 |
| `SLOW_FINE` | .010 | .82 | **0.99** | 近臨界 |
| `STREAM` | .018 | .76 | ≈1.0 | 串流預設 |

ζ = −ln(d)/(2√k)。ζ<1 過衝(有性格);ζ≈1 臨界(慢而不彈)。

## 套件

| 套件 | 內容 |
|---|---|
| `@sic-vj/core` | spring 物理、typed token、回讀、STREAM |
| `@sic-vj/react` | hooks:`useSicToken` / `useSicStream` / `<SicText>` |
| `@sic-vj/governance` | 📋 **研究與設計階段**(尚未開始實作):schema gate、hash-chain audit、drift meter、錨點合規 |

全部套件採**同一套授權**(Business Source License 1.1)：個人／非商業／評估／研究／教學免費，任何商業使用需付費商業授權，
2030-01-01 自動轉 Apache 2.0。`@sic-vj/governance` 尚未實作，不列入目前服務範圍，詳見 [packages/governance/README.md](packages/governance/README.md)。

## 錨點測試(出生即錨)

```bash
npm test    # 12 anchors: A1 衝量律 / A2 位能井律 / A3 積分器 / ST1 / ST4 因果閘 …
```
「交接的定義 = 錨點測試通過,不是文本已傳遞。」

## 授權 · License
Business Source License 1.1——個人／非商業／評估／研究／教學 **100% 免費**；任何商業使用需商業授權
(Change Date 2030-01-01 或首次公開發布滿四年，以較早者為準，自動轉 Apache 2.0)。完整條文見各套件的 LICENSE 檔。
商業授權洽詢 ｜ AI safety／系統架構合作洽詢：andy80116@gmail.com ｜ soulhome2222@gmail.com (SIC-VJflow)

🌐 官方網站：[sic-sit.onrender.com](https://sic-sit.onrender.com)
🖥️ 線上展示：[sic-sit.onrender.com/sic-VJflow](https://sic-sit.onrender.com/sic-VJflow)

我是獨立研究員，開發這項技術也希望能帶來一些研究收入——如果這個專案對你有幫助，
歡迎透過 PayPal（**andy80116@gmail.com**）捐款支持後續研究。也歡迎聯繫討論 AI safety 或系統架構相關的合作。

© 2026 鄭安驊 Andwar Cheng

---

## EN

**SIC-VJ is a governed visual protocol, not an animation library.** Conventional animation makes *time* the protagonist — give it a duration and a value travels A→B; retarget mid-flight and it pops, events have no channel, and upstream jitter passes straight through into visual jitter. SIC-VJ makes *physics* the protagonist: a state change relocates a potential well, and position is produced solely by frame-by-frame spring integration. Three properties come free: **interruption continuity** (retargeting carries velocity — no restart, no pop), **an event channel** (`impulse` injects momentum while the goal stays put — a wobble that settles, impossible in keyframe systems), and **jitter filtering** (LLM streaming jitter becomes a smooth velocity curve; backlog-adaptive speed needs no tuning). Install `@sic-vj/core` (zero dependencies) and `@sic-vj/react` — ESM only, no CommonJS build; the killer use case is `useSicStream` + `<SicText>` for LLM token streams, where `feed()` is the only integration point and rendering is fully decoupled from arrival. Reveal is material casting — blur dissolve, variable-font weight forming, baseline settling — not a fade. **Licensing (BSL 1.1)**: free for personal, non-commercial, evaluation, research, and educational use; any commercial use requires a paid commercial license (converts to Apache 2.0 on 2030-01-01 — see LICENSE). `@sic-vj/governance` (schema gate, hash-chain audit, drift metering, anchor conformance) is planned but **not yet implemented** — license terms and design docs only, out of current service scope. Run `npm test` for the 12 anchor tests: born anchored.

**Official site**: [sic-sit.onrender.com](https://sic-sit.onrender.com) · **Live demo**: [sic-sit.onrender.com/sic-VJflow](https://sic-sit.onrender.com/sic-VJflow)

This is an independent researcher's project — if it's useful to you, donations via PayPal (**andy80116@gmail.com**) are welcome to support continued research. Also open to conversations on AI safety or systems architecture work.
