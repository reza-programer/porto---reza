'use client';

import Image from 'next/image';
import { useEffect, useRef, type TouchEvent } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import type { ProjectScreen } from '@/lib/project-screens';
import styles from './ProjectGallery.module.css';

export type Controls = {
  screens: ProjectScreen[];
  current: number;
  onSelect: (index: number) => void;
};

export function stepScreen({ screens, current, onSelect }: Controls, delta: number) {
  if (screens.length > 1) onSelect((current + delta + screens.length) % screens.length);
}

export function useScreenSwipe(controls: Controls) {
  const origin = useRef<{ x: number; y: number } | null>(null);
  return {
    onTouchStart(event: TouchEvent) {
      const point = event.touches[0];
      origin.current = event.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null;
    },
    onTouchEnd(event: TouchEvent) {
      if (!origin.current) return;
      const dx = event.changedTouches[0].clientX - origin.current.x;
      const dy = event.changedTouches[0].clientY - origin.current.y;
      origin.current = null;
      if (Math.abs(dx) > Math.max(40, Math.abs(dy) * 1.5)) stepScreen(controls, dx < 0 ? 1 : -1);
    },
  };
}

const pad = (number: number) => String(number).padStart(2, '0');

export function GalleryControls(controls: Controls) {
  const { screens, current, onSelect } = controls;
  const tray = useRef<HTMLDivElement>(null);
  const selected = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const strip = tray.current;
    const active = selected.current;
    if (!strip || !active) return;
    // Only scroll this thumbnail strip, never move the page behind the dialog.
    strip.scrollTo({
      left: active.offsetLeft - (strip.clientWidth - active.clientWidth) / 2,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  }, [current]);

  if (screens.length < 2) return null;
  return (
    <div className={styles.controls}>
      <div className={styles.caption} aria-live="polite" aria-atomic>
        <span>{screens[current].label}</span>
        <span>{pad(current + 1)} / {pad(screens.length)}</span>
      </div>
      <div className={styles.rail}>
        <button type="button" aria-label="Previous screen" onClick={() => stepScreen(controls, -1)}><FiChevronLeft /></button>
        <div className={styles.thumbnails} ref={tray}>
          {screens.map((item, index) => (
            <button key={index} type="button" data-mobile={item.mobile} ref={current === index ? selected : undefined}
              aria-label={`Screen ${index + 1}, ${item.label}`} aria-current={current === index ? 'true' : undefined}
              onClick={() => onSelect(index)}>
              <Image src={item.src} fill alt="" sizes="78px" />
            </button>
          ))}
        </div>
        <button type="button" aria-label="Next screen" onClick={() => stepScreen(controls, 1)}><FiChevronRight /></button>
      </div>
    </div>
  );
}
