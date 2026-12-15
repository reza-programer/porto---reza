'use client';

import { useEffect, useRef, type ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  wipe?: boolean;
}

/** Content remains readable during server rendering and when motion is disabled. */
export function Reveal({ children, className, delay = 0, y = 28, wipe = false }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || !('IntersectionObserver' in window)) return;
    let animation: Animation | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      animation = element.animate([
        {
          transform: `translateY(${y}px)`,
          opacity: 0,
          clipPath: wipe ? 'inset(0 0 90% 0)' : 'none',
        },
        { transform: 'translateY(0)', opacity: 1, clipPath: wipe ? 'inset(0)' : 'none' },
      ], { duration: wipe ? 800 : 620, delay: delay * 1000, fill: 'backwards', easing: 'cubic-bezier(.17,.85,.25,1)' });
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      animation?.cancel();
    };
  }, [delay, y, wipe]);

  return <div ref={ref} className={className}>{children}</div>;
}
