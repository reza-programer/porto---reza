'use client';

import React, { useEffect, useState } from 'react';
import { Crosshair } from '@/components/ui/Glyphs';

/**
 * Quiet pure-white loading screen.
 */
export function LoadingScreen({ done = false }: { done?: boolean }) {
  const [n, setN] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setN((v) => (done ? Math.min(100, v + 7) : v + Math.max(0.3, (96 - v) * 0.06)));
    }, 40);
    return () => window.clearInterval(timer);
  }, [done]);

  const pct = Math.min(100, Math.floor(n));

  return (
    <div role="status" aria-live="polite" aria-label="Loading" className="site fade-in-late fixed inset-0 z-[80] flex flex-col bg-white">
      <header className="border-b border-neutral-200">
        <div className="wrap flex h-16 items-center justify-between">
          <span className="text-[0.95rem] font-medium tracking-[-0.02em] text-neutral-950">Mohamad Reza</span>
          <span className="numeral text-[0.78rem] text-neutral-400">/{new Date().getFullYear()}</span>
        </div>
      </header>

      <div className="wrap relative flex flex-1 flex-col justify-end pb-10">
        <div className="flex items-baseline justify-between">
          <span className="text-[0.8rem] uppercase tracking-[0.12em] text-neutral-400">
            {done ? 'Opening' : 'Loading'}
          </span>
          <span className="numeral text-[clamp(3.5rem,12vw,9rem)] font-medium leading-none tracking-[-0.04em] text-neutral-950">
            {pct}%
          </span>
        </div>

        <div className="relative mt-6 h-px w-full bg-neutral-200">
          <div className="absolute left-0 top-[-1px] h-[2px] bg-neutral-950 transition-[width] duration-150" style={{ width: `${pct}%` }} />
        </div>

        <div className="mono mt-4 flex items-center justify-between text-neutral-400">
          <span className="flex items-center gap-2.5">
            <Crosshair className="h-3.5 w-3.5" /> 6.9757° S, 108.4831° E
          </span>
          <span>Mohamad Reza Nurpadilah</span>
        </div>
      </div>
    </div>
  );
}
