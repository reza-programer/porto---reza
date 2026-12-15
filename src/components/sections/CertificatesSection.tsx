'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { FiArrowLeft, FiArrowRight, FiAward, FiX } from 'react-icons/fi';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { formatTitle } from '@/lib/project-meta';
import type { Certificate } from '@/types';

const ease = [0.16, 1, 0.3, 1] as const;

/** Pure-white editorial certificate lightbox. */
function Viewer({
  certificates,
  index,
  onIndex,
  onClose,
}: {
  certificates: Certificate[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
}) {
  const cert = certificates[index];
  const step = useCallback(
    (d: number) => onIndex((index + d + certificates.length) % certificates.length),
    [index, certificates.length, onIndex]
  );

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') step(-1);
      else if (e.key === 'ArrowRight') step(1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose, step]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      role="dialog"
      aria-modal="true"
      aria-label={formatTitle(cert.title)}
      className="fixed inset-0 z-[70] flex flex-col bg-white/98 text-neutral-950 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="wrap flex h-16 shrink-0 items-center justify-between border-b border-neutral-200"
        onClick={(e) => e.stopPropagation()}
      >
        <span className="numeral text-[0.78rem] text-neutral-500">
          {String(index + 1).padStart(2, '0')} / {String(certificates.length).padStart(2, '0')}
        </span>
        <button
          onClick={onClose}
          className="-mr-2 flex cursor-pointer items-center gap-1.5 p-2 text-[0.84rem] text-neutral-500 transition-colors hover:text-neutral-950"
        >
          Close <FiX className="h-4 w-4" />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 py-6 sm:px-20" onClick={(e) => e.stopPropagation()}>
        <AnimatePresence mode="wait">
          {cert.image ? (
            <motion.img
              key={cert.id}
              src={cert.image}
              alt={cert.title}
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease }}
              className="max-h-full max-w-full rounded-[4px] object-contain shadow-[0_20px_56px_-20px_rgba(0,0,0,0.2)] ring-1 ring-neutral-200"
            />
          ) : (
            <FiAward className="h-16 w-16 text-neutral-300" />
          )}
        </AnimatePresence>

        {certificates.length > 1 && (
          <>
            <button
              onClick={() => step(-1)}
              aria-label="Previous"
              className="absolute left-3 cursor-pointer p-3 text-neutral-400 transition-colors hover:text-neutral-950 sm:left-6"
            >
              <FiArrowLeft className="h-5 w-5" />
            </button>
            <button
              onClick={() => step(1)}
              aria-label="Next"
              className="absolute right-3 cursor-pointer p-3 text-neutral-400 transition-colors hover:text-neutral-950 sm:right-6"
            >
              <FiArrowRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>

      <div
        className="wrap flex shrink-0 flex-col gap-4 border-t border-neutral-200 py-5 sm:flex-row sm:items-end sm:justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0 max-w-2xl">
          <div className="text-[0.82rem] text-neutral-500">
            {cert.issuer} · <span className="numeral">{cert.date}</span>
          </div>
          <h3 className="mt-1 text-[clamp(1.15rem,2.2vw,1.55rem)] font-medium leading-tight text-neutral-950">
            {formatTitle(cert.title)}
          </h3>
          {cert.description && <p className="mt-1.5 line-clamp-2 text-[0.84rem] text-neutral-500">{cert.description}</p>}
        </div>
        <div className="flex shrink-0 gap-2.5">
          {cert.image && (
            <a href={cert.image} target="_blank" rel="noopener noreferrer" className="btn-outline-ink">
              Open file ↗
            </a>
          )}
          {cert.credentialUrl && (
            <a href={cert.credentialUrl} target="_blank" rel="noopener noreferrer" className="btn-ink">
              Verify ↗
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

/**
 * "04 / Certificates": 3-column full-color gallery on neutral mats.
 */
export const CertificatesSection: React.FC<{ certificates: Certificate[] }> = ({ certificates }) => {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="certificates" className="chapter">
      <div className="wrap">
        <SectionTitle icon="certificates" title="Certificates" />

        <ul className="mt-10 grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
          {certificates.map((cert, i) => (
            <li key={cert.id}>
              <button
                onClick={() => setOpen(i)}
                className="group block w-full cursor-pointer text-left"
                aria-label={`View certificate: ${formatTitle(cert.title)}`}
              >
                <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl border border-neutral-200 bg-[var(--paper)] p-2 transition-colors group-hover:border-[var(--accent)] sm:p-4">
                  {cert.image ? (
                    <Image
                      src={cert.image}
                      alt={formatTitle(cert.title)}
                      width={520}
                      height={390}
                      className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <FiAward className="h-8 w-8 text-neutral-300" />
                  )}
                </div>
                <h3 className="mt-3 line-clamp-2 text-[0.94rem] font-medium leading-snug text-neutral-950">
                  <span className="link-draw">{formatTitle(cert.title)}</span>
                </h3>
                <p className="mt-1 text-[0.78rem] text-neutral-400">
                  {cert.issuer} · <span className="numeral">{cert.date}</span>
                </p>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <AnimatePresence>
        {open !== null && (
          <Viewer key="viewer" certificates={certificates} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />
        )}
      </AnimatePresence>
    </section>
  );
};
