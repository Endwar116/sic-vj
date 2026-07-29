import type { CSSProperties, ElementType, ReactElement, RefObject } from 'react';
import type { Spring, Stream, PersonalityName, PersonalityConfig } from '@sic-vj/core';
export { PERSONALITIES } from '@sic-vj/core';

export function useReducedMotion(): boolean;

export interface UseSicTokenOptions {
  personality?: PersonalityName | PersonalityConfig;
  initial?: number;
  target?: RefObject<Element> | Element | null;
  cssVar?: boolean;
  live?: boolean;
}
export interface SicTokenResult {
  value: number;
  setGoal: (goal: number) => void;
  impulse: (strength?: number) => void;
  spring: Spring;
  ref: RefObject<any>;
  reducedMotion: boolean;
}
export function useSicToken(name: string, opts?: UseSicTokenOptions): SicTokenResult;

export interface SicChar { ch: string; i: number; reveal: number }
export interface SicStreamResult {
  frontier: number; arrived: number; backlog: number;
  text: string; done: boolean; chars: SicChar[];
  feed: (chunk: string) => void;
  pipe: (reader: ReadableStreamDefaultReader<Uint8Array>) => Promise<void>;
  reset: () => void; rewind: () => void;
  stream: Stream; reducedMotion: boolean;
}
export function useSicStream(opts?: {
  personality?: PersonalityName | PersonalityConfig;
  onDone?: (text: string) => void;
}): SicStreamResult;

export function SicText(props: {
  chars: SicChar[]; as?: ElementType;
  blur?: number; rise?: number; weightFrom?: number; weightTo?: number;
  style?: CSSProperties; [k: string]: any;
}): ReactElement;
