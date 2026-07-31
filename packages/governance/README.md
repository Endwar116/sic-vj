# @sic-vj/governance — 治理層（商業授權 · 研究與設計階段）

> ### 📋 狀態：研究與設計階段，**尚未開始實作**
>
> 本目錄目前僅含授權條款與說明文件（`LICENSE`、`README.md`、`package.json`），
> 原始碼目錄與實作尚未建立。
>
> 以下描述的是**設計意圖與研究結論**，不是現有功能、不是產品規格。
> 請勿將本文件解讀為功能已上線或可採購。

---

## 為什麼分這一層（open-core 的理由）

SIC-VJ 採 open-core 分層：

| 套件 | 內容 | 授權 | 狀態 |
|---|---|---|---|
| `@sic-vj/core` | spring 物理引擎、typed CSS token、LLM 串流緩衝 | BSL 1.1 | ✅ 已實作，12/12 測試通過 |
| `@sic-vj/react` | hooks：`useSicToken` / `useSicStream` / `<SicText>` | BSL 1.1 | ✅ 已實作，已在真實 React 專案實測可用 |
| `@sic-vj/governance` | 本層 | BSL 1.1（未來釋出時適用） | 📋 研究與設計階段 |

引擎層（spring 物理、typed token、computed readback、串流緩衝）屬於**商品層**：
給定規格，強模型一週內就能重現。開源它們只有好處——建立採用、取得信任、
讓任何人親手驗證「這東西真的能跑」。**風險最高的引擎層已經做完、測過、跑過真實專案。**

真正**可能**構成護城河的，是把「語義狀態是否合法」「視覺狀態是否可追溯」
「語義是否在漂移」「交付是否合規」這些問題，
從文字契約變成可執行、可測試、可舉證的視覺管線機制——這是下一個值得投入的方向。

護城河研究得出的方向性判斷（**內部研究估算，非第三方驗證**）：

| 研究方向 | 內部推估 W | 市場觀察 |
|---|---|---|
| 治理 × 視覺融合（gate / audit / drift） | ≈ 1250 | 前端視覺層目前無已知同類方案 |
| AI 視覺狀態溯源（互動介面 provenance） | ≈ 1000 | C2PA 生態僅處理靜態資產，互動前端為空白 |

> W 分數來自內部的雙向 PMP 鑑定，反映的是**問題空間的稀缺性**——
> 也就是「無人解決、但若解決則價值極高」的藍海判斷，
> 而非當前產品的競爭力指標。

---

## 規劃中的能力（設計意圖，非現貨）

以下四項是本層的目標能力。目前皆處於規格定義階段，無 API、無測試、無可展示成果：

| 規劃中的能力 | 設計意圖 | 階段 |
|---|---|---|
| **Schema Gate** | 讓非法語義狀態無法進入渲染管線——規則寫在 schema，不寫在業務邏輯裡，治理成為視覺輸出的前置閘門而非事後檢查 | 規格定義中 |
| **Hash-chain Audit** | 每次狀態變更產生可驗證的雜湊鏈節點，支援完整重播、時間點快照證明、第三方稽核不需重跑業務邏輯 | 規格定義中 |
| **Drift Meter** | 持續量測語義狀態與授權 schema／設計錨點的偏離程度，超過閾值時告警或自動降級，而不是默默渲染錯誤內容 | 規格定義中 |
| **Anchor Conformance** | 把「交接的定義＝錨點測試通過，不是文本已傳遞」這條原則，從引擎層的測試框架擴展為可程式化驗證的合規套件 | 規格定義中 |

> 註：本層規劃中的「Anchor Conformance」，與 `@sic-vj/core` 已實作並通過的
> 12 項「anchor tests」（引擎自身的物理不變量迴歸測試）是不同的東西，
> 兩者共用「anchor」一詞僅反映設計理念同源。

---

## 授權（Business Source License 1.1）

| 使用場景 | 授權條件 |
|---|---|
| **非生產環境**（評估／研究／教學／內部 PoC） | 自由使用 |
| **生產環境**（對外服務、商業產品嵌入、收費專案） | 需取得商業授權 |
| **授權轉換** | Change Date（2030-01-01）或首次公開發布該版本後滿四年，**以較早者為準**，自動轉為 Apache 2.0 |

授權全文以同目錄 `LICENSE`（BSL 1.1 標準文本）為準；上表為摘要。

---

## 商業洽詢（SIC-VJflow）

我們目前的服務錨定在 **核心引擎的客製化整合**——那部分今天就能交付、有測試、有實測證據（個人/非商業使用免費，商業使用走客製整合合約）。
本治理層仍在研究與規格定義階段，是否投入實作、何時能交付皆未定，不列入目前的服務範圍與報價。

歡迎直接聯繫，若你：

- 想把平滑串流呈現、中斷連續、一致互動手感整合進現有產品（← 這是現在就能做的）
- 對「視覺治理與溯源」這個問題空間有共同痛點，想一起討論規格方向
- 有興趣在治理層進入實作前，共同定義第一版的優先序
- AI safety／系統架構相關的合作討論

📧 **andy80116@gmail.com** ｜ **soulhome2222@gmail.com**
🌐 官方網站：[sic-sit.onrender.com](https://sic-sit.onrender.com)

我是獨立研究員，如果 SIC-VJ 對你有幫助，歡迎透過 PayPal（**andy80116@gmail.com**）捐款支持後續研究。

---

## EN — Governance Layer (Commercial, Research & Design Stage)

> ### 📋 Status: research & design stage — **implementation not started**
>
> This directory currently contains only license and documentation files
> (`LICENSE`, `README.md`, `package.json`); the source directory and implementation
> have not been created yet.
>
> What follows describes **design intent and research conclusions**, not delivered
> features. Please do not read this as functionality that is live or purchasable.

**Why this split.** The core engine (`@sic-vj/core`, `@sic-vj/react`) covers commodity-layer
capability — spring integration, typed tokens, computed readback, stream buffering —
reproducible from a spec in about a week. Open-sourcing it drives adoption and lets anyone
verify the engine actually works (free for personal/non-commercial use; commercial use requires a license). Both packages are implemented and tested today;
the highest-risk layer is done, tested, and proven in a real project.

**What this layer aims at.** Turning "is this semantic state legal", "is this visual state
traceable", "is the semantics drifting", "is this handoff compliant" from written contracts
into executable, testable, provable mechanisms inside the render pipeline. Internal moat
research (bidirectional PMP, W ≈ 1000–1250 — **internal estimate, not third-party validated**)
suggests no prior art exists in the frontend visual layer. Those numbers reflect **scarcity of
the problem space** — a blue-ocean signal — not competitiveness of shipped features.

**Planned capabilities — all at spec-definition stage.** Schema Gate (illegal state cannot
render), Hash-chain Audit (verifiable, replayable, provable state), Drift Meter (semantic
deviation metering and alerting), Anchor Conformance (handoff = anchor tests pass, not
"document sent").

> Note: the planned "Anchor Conformance" above is distinct from the 12 "anchor tests" already
> implemented and passing in `@sic-vj/core` (the engine's own physics-invariant regression
> tests). The shared word reflects shared design lineage only.

**License (BSL 1.1).** Free for non-production use (evaluation, research, education, internal
PoC). Production use requires a commercial license. Converts automatically to Apache 2.0 on
the Change Date (2030-01-01) or four years after first public distribution of that version,
whichever comes first. Full text in `LICENSE` — the table above is a summary.

**Commercial inquiries (SIC-VJflow).** Our current offering is custom integration of the core
engine — that works today. This governance layer is still at research and spec-definition
stage; whether and when it ships is undetermined, and it is not part of the current service
scope or pricing. Conversations about the problem space are welcome — including AI safety
or systems architecture work.

📧 **andy80116@gmail.com** ｜ **soulhome2222@gmail.com**
🌐 **Official site**: [sic-sit.onrender.com](https://sic-sit.onrender.com)

This is an independent researcher's project — if SIC-VJ is useful to you, donations via
PayPal (**andy80116@gmail.com**) are welcome to support continued research.
