/**
 * 範例:AI 對話串流渲染(@sic-vj/react)
 * 這是最直接可賣/可展示的用途 —— 每個 AI app 都有這個問題。
 */
import React, { useState } from 'react';
import { useSicStream, SicText, useSicToken } from '@sic-vj/react';

export function ChatAnswer({ endpoint = '/api/chat' }) {
  const { chars, feed, reset, done, backlog } = useSicStream({ personality: 'STREAM' });
  const [busy, setBusy] = useState(false);

  // 游標呼吸:backlog 越大越亮(調制場,不改幾何)
  const glow = useSicToken('glow', { personality: 'SMOOTH' });
  React.useEffect(() => { glow.setGoal(Math.min(1, backlog / 40)); }, [backlog]);

  async function ask(prompt) {
    reset(); setBusy(true);
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ prompt }),
    });
    const reader = res.body.getReader(), dec = new TextDecoder();
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      feed(dec.decode(value, { stream: true }));   // ← 唯一接點
    }
    setBusy(false);
  }

  return (
    <div style={{ fontFamily: 'system-ui', fontSize: 16, lineHeight: 1.9 }}>
      <SicText chars={chars} />
      {!done && busy && (
        <span style={{
          display: 'inline-block', width: '.5em', height: '1em',
          background: 'currentColor', borderRadius: 2,
          boxShadow: `0 0 ${4 + glow.value * 14}px currentColor`,
          animation: 'sicBreathe 1.7s ease-in-out infinite',
        }} />
      )}
      <button onClick={() => ask('你好')} disabled={busy}>Ask</button>
      <style>{`@keyframes sicBreathe{0%,100%{opacity:.35}50%{opacity:1}}`}</style>
    </div>
  );
}
