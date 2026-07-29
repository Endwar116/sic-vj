# Security Policy

## Scope

SIC-VJ (`@sic-vj/core`, `@sic-vj/react`) is a client-side rendering library. It does not:

- Process user authentication or credentials
- Send data to external servers (zero network I/O)
- Execute dynamic code from untrusted sources (no `eval`, no `Function` constructor)
- Accept user-provided shader/style strings at runtime

The primary security-relevant behaviors:

### CSS custom property surface
The engine writes only to CSS custom properties it registered itself (via `CSS.registerProperty`
where available), and reads them back with `getComputedStyle()`. Property names are chosen by the
integrating developer at build time; no runtime injection path exists.

### Stream text handling
`Stream.feed()` / `useSicStream` treat incoming chunks as plain text. `<SicText>` renders each
character through React's normal text escaping (`createElement` with string children) — chunks are
never interpreted as HTML. XSS via the stream path would require the host app to bypass this and
inject raw HTML itself.

### Supply chain
Both published packages have **zero runtime dependencies** (`react` is a peer dependency supplied
by the host app). The published tarball contains only `src/`, `index.d.ts`, `README.md`, `LICENSE`.

## Reporting a Vulnerability

1. **Do not open a public issue.**
2. Email: **andy80116@gmail.com** or **soulhome2222@gmail.com** (SIC-VJflow)
3. Include: description, reproduction steps, potential impact.
4. Expected first response: within 5 business days.

## Known Non-Issues

- Reading CSS custom properties via `getComputedStyle()` is intentional (the readback contract).
- `@property` registrations are static; they do not accept runtime injection.
- Physics values are clamped/`toFixed` before DOM writes; NaN propagation into styles is treated
  as a bug — please report it.
