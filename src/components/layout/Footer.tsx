import React from 'react';
import Link from 'next/link';
import { FiLock } from 'react-icons/fi';
import type { Profile } from '@/types';

export const Footer: React.FC<{ profile: Profile }> = ({ profile }) => {
  const socials = [
    { label: 'GitHub', href: profile.socialLinks.github },
    { label: 'LinkedIn', href: profile.socialLinks.linkedin },
    { label: 'Instagram', href: profile.socialLinks.instagram },
    { label: 'Twitter', href: profile.socialLinks.twitter },
  ].filter((s) => !!s.href);

  return (
    <footer className="border-t border-neutral-200 bg-white text-neutral-900">
      <div className="wrap flex flex-col gap-4 py-8 text-[0.875rem] lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3 text-neutral-500">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <Link
            href="/admin/login"
            aria-label="Admin"
            title="Admin"
            className="text-neutral-300 transition-colors hover:text-neutral-900"
          >
            <FiLock className="h-3 w-3" />
          </Link>
        </div>

        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-neutral-500">
          {socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="link-draw transition-colors hover:text-neutral-950"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={`mailto:${profile.email}`}
          className="link-draw font-medium text-neutral-900"
        >
          {profile.email}
        </a>
      </div>
    </footer>
  );
};
