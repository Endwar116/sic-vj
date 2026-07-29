# Changelog

All notable changes to this monorepo are documented here.
Format: [Keep a Changelog](https://keepachangelog.com/en/1.0.0/) · Versioning: [SemVer](https://semver.org/) (pre-1.0: minor bumps may break).

## [0.1.0] — 2026-07-28

### Added
- `@sic-vj/core` (BSL 1.1 — free for personal/non-commercial use; commercial use requires a license; zero dependencies)
  - `Spring` — potential-well physics: A1 impulse law, A2 velocity-preserving retarget, A3 semi-implicit Euler integrator
  - `PERSONALITIES` — 9 frozen motion personalities (SNAP/SMOOTH/BOUNCY/HEAVY/GLACIAL/SLOW_FINE/SNAPPY/STREAM/CALM) with ζ documented
  - Typed CSS token surface — `registerToken` / `writeToken` / `readToken` (computed readback as single source of truth)
  - `Stream` — LLM stream buffering: ST1 potential-well buffer, ST4 causality gate (`frontier = min(pos, arrived)`), ST7 punctuation impulse, backlog-adaptive speed
  - `createEngine` — rAF loop wiring integrate → write → readback → consume
- `@sic-vj/react` (BSL 1.1 — free for personal/non-commercial use; commercial use requires a license)
  - `useSicToken`, `useSicStream`, `useReducedMotion` hooks; shared single rAF pump
  - `<SicText>` — material-casting reveal (blur dissolve + variable-font weight + baseline settle)
  - `prefers-reduced-motion` hard gate (reduce ≠ none)
- 12 anchor tests (`npm test`) — physics invariants enforced as executable law
- `@sic-vj/governance` — **placeholder only** (BSL 1.1 license terms + design docs; research stage, no code, `private: true`, not published)

### Verified
- Installed from `npm pack` tarballs into a fresh Vite + React app; build clean, hooks and `<SicText>` confirmed working in-browser (stream frontier animation, spring scale, impulse wobble; zero console errors).
