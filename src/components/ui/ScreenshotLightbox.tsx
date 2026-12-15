'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { FiGrid, FiX, FiZoomIn, FiZoomOut } from 'react-icons/fi';
import { GalleryControls, stepScreen, useScreenSwipe, type Controls } from './GalleryControls';
import styles from './ProjectGallery.module.css';

type LightboxProps = Controls & {
  title: string;
  initialMode: 'grid' | 'image';
  onClose: () => void;
};

export function ScreenshotLightbox(props: LightboxProps) {
  const { screens, title, current, onSelect, onClose } = props;
  const [mode, setMode] = useState(props.initialMode);
  const [zoomed, setZoomed] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const screen = screens[current];
  const controls = {
    screens,
    current,
    onSelect(index: number) {
      setZoomed(false);
      setMode('image');
      onSelect(index);
    },
  };
  const swipe = useScreenSwipe(controls);

  useEffect(() => {
    const panel = dialog.current!;
    const previous = document.body.style.overflow;
    panel.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      panel.close();
      document.body.style.overflow = previous;
    };
  }, []);

  useEffect(() => {
    // Switching between the grid and viewer can remove the focused button.
    if (!dialog.current?.contains(document.activeElement)) closeButton.current?.focus();
  }, [mode]);

  return (
    <dialog ref={dialog} className={styles.dialog} aria-label={`${title} gallery`} onCancel={onClose}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}
      onKeyDown={event => {
        if (mode === 'grid' || zoomed) return;
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          stepScreen(controls, event.key === 'ArrowLeft' ? -1 : 1);
        }
      }}>
      <div className={styles.dialogTop}>
        <strong>{title}</strong>
        {mode === 'image' && (
          <>
            {screens.length > 1 && (
              <button type="button" aria-label="Gallery overview" onClick={() => setMode('grid')}><FiGrid /></button>
            )}
            <button type="button" aria-label={zoomed ? 'Zoom out' : 'Zoom in'} onClick={() => setZoomed(!zoomed)}>
              {zoomed ? <FiZoomOut /> : <FiZoomIn />}
            </button>
          </>
        )}
        <button ref={closeButton} type="button" aria-label="Close gallery" onClick={onClose}><FiX /></button>
      </div>

      {mode === 'grid' ? (
        <div className={styles.index}>
          {screens.map((item, index) => (
            <button type="button" key={index} data-mobile={item.mobile} onClick={() => controls.onSelect(index)}>
              <span><Image src={item.src} alt="" fill sizes="(max-width: 700px) 43vw, 320px" /></span>
              <small>{String(index + 1).padStart(2, '0')} &nbsp; {item.label}</small>
            </button>
          ))}
        </div>
      ) : (
        <>
          <div className={styles.viewer} data-zoom={zoomed} {...(!zoomed ? swipe : {})}>
            <button type="button" aria-label={zoomed ? 'Fit screen' : 'Inspect image'}
              onClick={() => setZoomed(!zoomed)} data-mobile={screen.mobile}>
              <Image key={screen.src} src={screen.src} alt={`${title} — ${screen.label}`} width={1600} height={900}
                unoptimized loading="eager" draggable={false} />
            </button>
          </div>
          <GalleryControls {...controls} />
        </>
      )}
    </dialog>
  );
}
