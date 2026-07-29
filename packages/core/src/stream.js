/**
 * SIC-VJ core · STREAM 語義串流渲染
 * token 到達是離散事件,渲染必須連續。抖動交給物理濾波。
 * 錨點:ST1 位能井緩衝 / ST4 因果閘(frontier ≤ arrived)
 * © 2026 Andwar Cheng — MIT
 */
import { Spring } from './spring.js';

const SENTENCE_END = /[。．.!?！？；;]/;

/**
 * 串流緩衝器。
 * feed() 只移動 goal —— 渲染前沿由 spring 積分產生,網路抖動被阻尼濾除。
 * 積壓自適應是 spring 的免費禮物:井距拉開 → 力變大 → 自然加速。
 */
export class Stream {
  constructor(opts = {}) {
    this.spring = new Spring({ personality: opts.personality || 'STREAM' });
    this.arrived = 0;
    this.text = '';
    this.punctuationImpulse = opts.punctuationImpulse ?? 0.35;
    this.onChunk = opts.onChunk || null;
  }

  /** 唯一接點:餵 chunk。只移井,不渲染。 */
  feed(chunk) {
    if (!chunk) return this;
    this.text += chunk;
    this.arrived += chunk.length;
    this.spring.setGoal(this.arrived);   // ST1:到達只移動位能井
    for (const c of chunk) {
      if (SENTENCE_END.test(c)) this.spring.kick(this.punctuationImpulse); // ST7
    }
    if (this.onChunk) this.onChunk(chunk, this.arrived);
    return this;
  }

  step() { this.spring.step(); return this.frontier; }

  /** ST4 因果閘:渲染永不超前到達。物理過衝只准表現於調制場。 */
  get frontier() {
    return Math.min(Math.max(this.spring.pos, 0), this.arrived);
  }

  /** 積壓字元數(可驅動「趕工」視覺強度) */
  get backlog() { return Math.max(0, this.arrived - Math.floor(this.frontier)); }

  /** 每字元顯現度 0..1(給非 CSS 消費端;CSS 路徑請用 clamp(frontier − i,0,1)) */
  reveal(index) {
    return Math.max(0, Math.min(1, this.frontier - index));
  }

  get done() { return this.arrived > 0 && this.frontier >= this.arrived - 1e-3; }

  /** 倒帶:goal 歸零,前沿被位能井收回(倒帶也是物理) */
  rewind() { this.spring.setGoal(0); return this; }

  reset() {
    this.spring.reset(0); this.arrived = 0; this.text = '';
    return this;
  }
}

/** 從 fetch 的 ReadableStream 直接餵(SSE / chunked 皆可) */
export async function pipeReader(reader, stream, { decoder = new TextDecoder() } = {}) {
  for (;;) {
    const { done, value } = await reader.read();
    if (done) return stream;
    stream.feed(decoder.decode(value, { stream: true }));
  }
}
