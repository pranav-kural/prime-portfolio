'use client';

import { useEffect, useState } from 'react';

const GREETINGS = [
  { lang: 'ENGLISH', text: 'Hello' },
  { lang: 'ESPAÑOL', text: 'Hola' },
  { lang: 'हिन्दी', text: 'नमस्ते' },
  { lang: '日本語', text: 'こんにちは' },
  { lang: '中文', text: '你好' },
  { lang: 'РУССКИЙ', text: 'Привет' },
] as const;

const INTERVAL_MS = 2800;
const FADE_MS = 280;

export function Greeting() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
      if (reduce.matches) return;
    }
    const cycle = setInterval(() => {
      setVisible(false);
      const swap = setTimeout(() => {
        setIndex((i) => (i + 1) % GREETINGS.length);
        setVisible(true);
      }, FADE_MS);
      return () => clearTimeout(swap);
    }, INTERVAL_MS);
    return () => clearInterval(cycle);
  }, []);

  const current = GREETINGS[index]!;

  return (
    <div
      aria-hidden="true"
      className="select-none"
      style={{ minHeight: 'calc(0.75rem + 1rem + clamp(2.5rem, 5vw, 4rem) * 1.05)' }}
    >
      <p
        className="label-mono mb-2 transition-opacity"
        style={{
          opacity: visible ? 1 : 0,
          transitionDuration: `${FADE_MS}ms`,
        }}
      >
        {current.lang}
      </p>
      <p
        className="h-display transition-opacity"
        style={{
          opacity: visible ? 1 : 0,
          transitionDuration: `${FADE_MS}ms`,
        }}
      >
        {current.text}
      </p>
    </div>
  );
}
