'use client';

import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { FaGithub } from 'react-icons/fa6';
import { FiArrowUpRight } from 'react-icons/fi';
import type { Calendar } from '@/lib/github';
import styles from './GitHubActivity.module.css';

const dateFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
});
const monthFormat = new Intl.DateTimeFormat('en', { month: 'short', timeZone: 'UTC' });
const offsets = { ArrowUp: -1, ArrowDown: 1, ArrowLeft: -7, ArrowRight: 7 };

export function GitHubActivity({ calendar }: { calendar: Calendar }) {
  const { start, counts, levels } = calendar;
  const last = counts.length - 1;
  const [selected, select] = useState(last);
  const [hovered, hover] = useState<number>();
  const scroller = useRef<HTMLDivElement>(null);
  const total = counts.reduce((sum, count) => sum + count, 0);
  const startTime = Date.parse(start);
  const dateAt = (i: number) => new Date(startTime + i * 86400000);
  const label = (i: number) => `${dateFormat.format(dateAt(i))} · ${counts[i]} contribution${counts[i] === 1 ? '' : 's'}`;
  const weeks = Math.ceil(counts.length / 7);

  useEffect(() => {
    const view = scroller.current;
    if (view) view.scrollLeft = view.scrollWidth;
  }, [start]);

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (!(event.key in offsets)) return;
    event.preventDefault();
    const to = index + offsets[event.key as keyof typeof offsets];
    if (to < 0 || to > last) return;
    hover(undefined);
    event.currentTarget.parentElement?.querySelectorAll('button')[to]?.focus();
  }

  return (
    <section id="github" className={styles.activity} aria-label="GitHub contributions">
      <div className={styles.stats}>
        <a href="https://github.com/reza-programer" target="_blank" rel="noopener noreferrer">
          <FaGithub aria-hidden /> @reza-programer <FiArrowUpRight aria-hidden />
        </a>
        <h3><strong>{total}</strong> GitHub contributions</h3>
        <p>{dateFormat.format(dateAt(0))} – {dateFormat.format(dateAt(last))}</p>
      </div>
      <div className={styles.chart}>
        <div className={styles.scroll} ref={scroller}>
          <div className={styles.calendar} style={{ gridTemplateColumns: `repeat(${weeks}, minmax(0, 1fr))` }}>
            {Array.from({ length: weeks }, (_, week) => {
              const date = dateAt(week * 7);
              return date.getUTCDate() <= 7 && week < weeks - 1 && (
                <span key={week} style={{ gridColumn: week + 1, gridRow: 1 }}>{monthFormat.format(date)}</span>
              );
            })}
            {counts.map((_, i) => (
              <button key={i} type="button" aria-label={label(i)} data-level={levels[i]}
                style={{ gridColumn: Math.floor(i / 7) + 1, gridRow: i % 7 + 2 }}
                tabIndex={selected === i ? 0 : -1}
                onMouseEnter={() => hover(i)} onMouseLeave={() => hover(undefined)}
                onFocus={() => select(i)} onClick={() => select(i)}
                onKeyDown={event => navigate(event, i)} />
            ))}
          </div>
        </div>
        <div className={styles.caption}>
          <span>{label(hovered ?? selected)}</span>
          <span className={styles.scale}>
            Less {[0, 1, 2, 3, 4].map(level => <i key={level} data-level={level} />)} More
          </span>
        </div>
      </div>
    </section>
  );
}
