export interface PersonalityConfig { k: number; d: number }
export type PersonalityName =
  | 'SNAP' | 'SMOOTH' | 'BOUNCY' | 'HEAVY' | 'GLACIAL' | 'SLOW_FINE'
  | 'SNAPPY' | 'STREAM' | 'CALM';
export const PERSONALITIES: Readonly<Record<PersonalityName, PersonalityConfig>>;
export function zeta(k: number, d: number): number;
export function settleSeconds(k: number, d: number): number;

export interface SpringOptions {
  personality?: PersonalityName | PersonalityConfig;
  k?: number; d?: number; value?: number;
}
export class Spring {
  constructor(opts?: SpringOptions);
  k: number; d: number; pos: number; vel: number; goal: number;
  readonly zeta: number;
  /** 位能井移動;pos/vel 保留(velocity-preserving retarget) */
  setGoal(goal: number): this;
  /** 衝量注入;goal 不動 */
  impulse(j: number): this;
  /** 依人格歸一的衝量 */
  kick(strength?: number): this;
  step(): number;
  settled(eps?: number): boolean;
  reset(v?: number): this;
  set personality(p: PersonalityName | PersonalityConfig);
}

export function registerToken(name: string, opts?: {
  syntax?: string; inherits?: boolean; initialValue?: number | string;
}): string;
export function writeToken(el: Element | null, name: string, value: number | string): void;
export function readToken(el: Element | null, name: string): number;
export function isSupported(): boolean;

export interface StreamOptions {
  personality?: PersonalityName | PersonalityConfig;
  punctuationImpulse?: number;
  onChunk?: (chunk: string, arrived: number) => void;
}
export class Stream {
  constructor(opts?: StreamOptions);
  spring: Spring; arrived: number; text: string;
  /** 唯一接點:只移動位能井,不渲染 */
  feed(chunk: string): this;
  step(): number;
  /** 因果閘:min(pos, arrived) */
  readonly frontier: number;
  readonly backlog: number;
  readonly done: boolean;
  reveal(index: number): number;
  rewind(): this;
  reset(): this;
}
export function pipeReader(
  reader: ReadableStreamDefaultReader<Uint8Array>,
  stream: Stream,
  opts?: { decoder?: TextDecoder }
): Promise<Stream>;

export interface Engine {
  spring(name: string): Spring | undefined;
  setGoal(name: string, v: number): Engine;
  impulse(name: string, j?: number): Engine;
  read(name: string): number;
  onFrame(fn: (values: Record<string, number>) => void): () => void;
  tick(): Record<string, number>;
  start(): Engine;
  stop(): Engine;
  readonly running: boolean;
}
export function createEngine(opts?: {
  tokens?: string[];
  personality?: PersonalityName | PersonalityConfig;
  target?: Element | null;
  initial?: Record<string, number>;
}): Engine;
export const PROFILE: string;
