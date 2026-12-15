'use client';

import React, { useRef, useState } from 'react';
import { motion, useAnimate, useReducedMotion } from 'framer-motion';
import { FiEye, FiEyeOff } from 'react-icons/fi';
import { Crosshair } from '@/components/ui/Glyphs';
import { PortraitCutout } from '@/components/ui/PortraitCutout';
import { LoadingScreen } from '@/components/LoadingScreen';

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * Pure-white Swiss lock screen shown when privacy mode is enabled.
 */
export function LockScreen({ name, email }: { name: string; email: string }) {
  const reduce = useReducedMotion();
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [status, setStatus] = useState<'idle' | 'checking' | 'wrong' | 'open'>('idle');
  const [fieldRef, animate] = useAnimate<HTMLDivElement>();
  const inputRef = useRef<HTMLInputElement>(null);
  const year = new Date().getFullYear();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password || status === 'checking' || status === 'open') return;
    setStatus('checking');
    const res = await fetch('/api/unlock', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    }).catch(() => null);

    if (res?.ok) {
      setStatus('open');
      window.setTimeout(() => {
        if (window.location.pathname === '/locked') window.location.replace('/');
        else window.location.reload();
      }, 900);
    } else {
      setStatus('wrong');
      inputRef.current?.select();
      if (!reduce) animate(fieldRef.current, { x: [0, -8, 8, -5, 5, 0] }, { duration: 0.35 });
    }
  };

  const open = status === 'open';
  const wrong = status === 'wrong';

  const up = (delay: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease },
  });

  return (
    <main className="site grid min-h-svh grid-cols-1 bg-white lg:grid-cols-12">
      {/* Studio Portrait Panel */}
      <aside className="relative hidden flex-col overflow-hidden border-r border-neutral-200 bg-[#f7f7f7] lg:col-span-5 lg:flex">
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-neutral-200 px-8">
          <span className="text-[0.95rem] font-medium tracking-[-0.02em] text-neutral-950">Mohamad Reza</span>
          <span className="numeral text-[0.78rem] text-neutral-400">/{year}</span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.15, ease }}
          className="flex flex-1 items-center justify-center p-10"
        >
          <PortraitCutout alt={name} className="aspect-[4/5] w-full max-w-[340px]" />
        </motion.div>
      </aside>

      {/* Form */}
      <section className="flex min-h-svh flex-col bg-white lg:col-span-7">
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-neutral-200 px-[clamp(1.25rem,5vw,4.5rem)]">
          <span className="text-[0.95rem] font-medium tracking-[-0.02em] text-neutral-950 lg:invisible">Mohamad Reza</span>
          <span className="flex items-center gap-2 text-[0.76rem] uppercase tracking-[0.08em] text-neutral-500">
            <span className={`h-1.5 w-1.5 rounded-full ${open ? 'bg-emerald-600' : 'bg-neutral-950'}`} />
            {open ? 'Unlocked' : 'Private'}
          </span>
        </div>

        <div className="flex flex-1 items-center px-[clamp(1.25rem,5vw,4.5rem)] py-14">
          <div className="w-full max-w-[460px]">
            <motion.div {...up(0.05)} className="text-[0.76rem] uppercase tracking-[0.12em] text-neutral-400">
              Private access
            </motion.div>

            <motion.h1 {...up(0.12)} className="mt-3 text-[clamp(2rem,4vw,3rem)] font-medium leading-[1.08] tracking-[-0.035em] text-neutral-950">
              Enter password
            </motion.h1>

            <motion.p {...up(0.18)} className="mt-3 text-[0.96rem] leading-relaxed text-neutral-500">
              Portofolio ini sedang dalam mode privat. Masukkan password untuk melihat isinya.
            </motion.p>

            <motion.form {...up(0.26)} onSubmit={submit} className="mt-10">
              <label htmlFor="visitor-password" className="label text-neutral-400">
                Password
              </label>
              <div
                ref={fieldRef}
                className={`mt-2 flex items-center border-b transition-colors ${
                  wrong ? 'border-red-600' : 'border-neutral-300 focus-within:border-neutral-950'
                }`}
              >
                <input
                  ref={inputRef}
                  id="visitor-password"
                  type={show ? 'text' : 'password'}
                  autoComplete="current-password"
                  autoFocus
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (wrong) setStatus('idle');
                  }}
                  aria-invalid={wrong}
                  aria-describedby="visitor-password-status"
                  disabled={open}
                  placeholder="••••••••"
                  style={{ outline: 'none' }}
                  className="min-w-0 flex-1 bg-transparent py-3.5 text-[1.25rem] font-medium tracking-[0.1em] text-neutral-950 placeholder:text-neutral-300"
                />
                <button
                  type="button"
                  onClick={() => setShow((v) => !v)}
                  aria-label={show ? 'Sembunyikan password' : 'Tampilkan password'}
                  className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center text-neutral-400 transition-colors hover:text-neutral-950"
                >
                  {show ? <FiEyeOff className="h-4.5 w-4.5" /> : <FiEye className="h-4.5 w-4.5" />}
                </button>
              </div>

              <p id="visitor-password-status" aria-live="polite" className="mt-2.5 min-h-[1.25rem] text-[0.82rem]">
                {wrong && <span className="text-red-600">Password salah. Coba lagi.</span>}
                {open && <span className="text-emerald-700">Terbuka, memuat…</span>}
              </p>

              <button type="submit" disabled={!password || status === 'checking' || open} className="btn-ink mt-5 h-11 w-full">
                {status === 'checking' ? 'Memeriksa…' : open ? 'Terbuka ✓' : 'Unlock portfolio'} <span aria-hidden>→</span>
              </button>
            </motion.form>

            <motion.div
              {...up(0.34)}
              className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200 pt-5 text-[0.84rem]"
            >
              <span className="text-neutral-500">Belum punya password?</span>
              <a href={`mailto:${email}`} className="link-draw font-medium text-neutral-950">
                Minta akses →
              </a>
            </motion.div>
          </div>
        </div>

        <div className="mono flex h-14 shrink-0 items-center justify-between border-t border-neutral-200 px-[clamp(1.25rem,5vw,4.5rem)] text-neutral-400">
          <span className="flex items-center gap-2.5">
            <Crosshair className="h-3.5 w-3.5" /> 6.9757° S, 108.4831° E
          </span>
          <span>© {year} {name}</span>
        </div>
      </section>

      {open && <LoadingScreen done />}
    </main>
  );
}
