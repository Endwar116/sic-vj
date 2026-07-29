# Contributing to SIC-VJ

Thanks for your interest. This monorepo is small on purpose — please read the boundaries below
before opening a PR.

## Layout & where contributions go

| Path | License | Contributions |
|---|---|---|
| `packages/core` | BSL 1.1 | ✅ welcome (physics, tokens, stream) |
| `packages/react` | BSL 1.1 | ✅ welcome (hooks, `<SicText>`) |
| `packages/governance` | BSL 1.1 | ⛔ not accepting code — this layer is at research/design stage and is developed separately |

## Ground rules (the anchors)

The engine's behavior is defined by anchor laws, enforced by `npm test` (12 anchor tests).
PRs that violate them will not be merged, regardless of how nice the feature is:

- **A1 impulse law** — `impulse()`/`kick()` may only add velocity; they must never move `goal`.
- **A2 potential-well law** — `setGoal()` must preserve `pos` and `vel` (velocity-preserving retarget).
- **A3 integrator** — force → damping → accumulate; do not replace the integrator with lerp/keyframes.
- **ST4 causality gate** — the render frontier must never exceed `arrived`.
- **PERSONALITIES constants are frozen.** New personalities may be *added* with justification
  (k, d, resulting ζ, settle time); existing values are not retuned.

Also non-negotiable:

- **Zero runtime dependencies** in `core`; `react` keeps only peer deps.
- **ESM only** — do not add a CommonJS build in a feature PR (that's a maintainer decision).
- `prefers-reduced-motion` handling (reduce ≠ none) must not be weakened.

## Dev workflow

```bash
npm test          # 12 anchor tests — must be 12/12 before and after your change
npm pack --dry-run --workspace packages/core   # check nothing leaks into the tarball
```

No build step: sources ship as-is. Node ≥ 16.

## Bug reports

Please include:
- **Symptom** vs **expected**
- Environment: browser + version, bundler, React version (if applicable)
- Minimal reproduction — ideally a snippet under 50 lines using only public API

## PR process

1. Branch: `feature/<name>` or `fix/<issue>`
2. Keep `npm test` at 12/12; add an anchor-style test if you introduce new invariant behavior
3. Update the README if the public API surface changed
4. PR description: what changed, why, what was tested

## Contact

- General questions: GitHub Discussions / Issues
- Security: see [SECURITY.md](SECURITY.md)
- Commercial (SIC-VJflow): andy80116@gmail.com ｜ soulhome2222@gmail.com
