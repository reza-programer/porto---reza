import React from 'react';

/** Clean studio portrait frame. */
export function PortraitCutout({ className = '', alt, src = '/images/profile.png' }: { className?: string; alt: string; src?: string }) {
  return (
    <div className={`pointer-events-none relative overflow-hidden rounded-lg border border-neutral-200/80 bg-neutral-100 ${className}`}>
      <img
        src={src}
        alt={alt}
        draggable={false}
        className="h-full w-full object-cover object-[50%_14%]"
      />
    </div>
  );
}
