'use client';

import Image from 'next/image';
import { useState, type ReactNode } from 'react';
import { FiGrid, FiMaximize2 } from 'react-icons/fi';
import type { ProjectScreen } from '@/lib/project-screens';
import type { Project } from '@/types';
import { GalleryControls, stepScreen, useScreenSwipe } from './GalleryControls';
import { ScreenshotLightbox } from './ScreenshotLightbox';
import styles from './ProjectGallery.module.css';

interface GalleryProps {
  screens: ProjectScreen[];
  phonePreview?: Project['phonePreview'];
  title: string;
  children: ReactNode;
  summary: ReactNode;
  links: ReactNode;
}

function Mockup({ screen, phones, preview }: {
  screen: ProjectScreen;
  phones: ProjectScreen[];
  preview?: Project['phonePreview'];
}) {
  if (!screen.mobile && !preview) {
    return (
      <span className={styles.browser}>
        <span className={styles.chrome}><i /><i /><i /></span>
        <Image src={screen.src} alt="" width={1440} height={800} loading="eager"
          sizes="(max-width: 900px) 82vw, (max-width: 1550px) 46vw, 700px" draggable={false} />
      </span>
    );
  }

  const slides = preview ?? phoneSlides(screen, phones);

  return (
    <span className={styles.phones}>
      {slides.map(src => (
        <span key={src} className={styles.phone}>
          <Image src={src} alt="" width={780} height={1688} sizes="(max-width: 900px) 24vw, 195px"
            loading="eager" draggable={false} />
        </span>
      ))}
    </span>
  );
}

function phoneSlides(screen: ProjectScreen, phones: ProjectScreen[]) {
  if (phones.length < 3) return [screen.src];
  const position = phones.indexOf(screen);
  // Feature the product and catalogue on either side of the first phone.
  if (position === 0 && phones.length >= 4) return [phones[3].src, screen.src, phones[2].src];
  return [-1, 0, 1].map(offset => phones[(position + offset + phones.length) % phones.length].src);
}

export function ProjectGallery({ screens, title, children, summary, links, phonePreview }: GalleryProps) {
  const [current, setCurrent] = useState(0);
  const [dialog, setDialog] = useState<'grid' | 'image' | null>(null);
  const screen = screens[current];
  const controls = { screens, current, onSelect: setCurrent };
  const swipe = useScreenSwipe(controls);
  const phones = screens.filter(item => item.mobile);

  return (
    <div className={styles.hero}>
      <header className={styles.heading}>{children}</header>
      <div className={styles.details}>
        {summary}
        <div className={styles.actions}>
          {screen && (
            <button type="button" aria-haspopup="dialog" onClick={() => setDialog(screens.length > 1 ? 'grid' : 'image')}>
              {screens.length > 1 ? (
                <><FiGrid /> All screens <span>{screens.length}</span></>
              ) : <><FiMaximize2 /> View image</>}
            </button>
          )}
          {links}
        </div>
      </div>

      {screen && (
        <section className={styles.gallery} aria-label={`${title} preview`}
          onKeyDown={event => {
            if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
            event.preventDefault();
            stepScreen(controls, event.key === 'ArrowLeft' ? -1 : 1);
          }}>
          <button type="button" className={styles.stage} onClick={() => setDialog('image')}
            aria-label={`Enlarge ${screen.label}`} aria-haspopup="dialog" {...swipe}>
            <span className={styles.expand}><FiMaximize2 /></span>
            <span className={styles.slide} key={screen.src}>
              <Mockup screen={screen} phones={phones} preview={current === 0 ? phonePreview : undefined} />
            </span>
          </button>
          <GalleryControls {...controls} />
        </section>
      )}

      {dialog && screen && (
        <ScreenshotLightbox {...controls} title={title} initialMode={dialog} onClose={() => setDialog(null)} />
      )}
    </div>
  );
}
