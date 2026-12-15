'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FiArrowUpRight, FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi';
import { Burst } from '@/components/ui/Burst';

const links = [
  ['home', 'Home'],
  ['projects', 'Projects'],
  ['about', 'About'],
  ['skills', 'Skills'],
  ['certificates', 'Certificates'],
];

function subscribeTheme(update: () => void) {
  window.addEventListener('portfolio-theme', update);
  window.addEventListener('pageshow', update);
  return () => {
    window.removeEventListener('portfolio-theme', update);
    window.removeEventListener('pageshow', update);
  };
}

function readTheme() {
  return document.cookie.split('; ').includes('portfolio-theme=night');
}

export function Portfolio({ children, initialNight }: { children: React.ReactNode; initialNight: boolean }) {
  const night = useSyncExternalStore(subscribeTheme, readTheme, () => initialNight);

  function toggle() {
    document.cookie = `portfolio-theme=${night ? 'day' : 'night'}; Path=/; Max-Age=31536000; SameSite=Lax`;
    window.dispatchEvent(new Event('portfolio-theme'));
  }

  return (
    <div lang="en" className={`site portfolio flex min-h-screen flex-col${night ? ' night' : ''}`}>
      <Navbar night={night} toggle={toggle} />
      {children}
    </div>
  );
}

function Navbar({ night, toggle }: { night: boolean; toggle: () => void }) {
  const [active, setActive] = useState('home');
  const [open, setOpen] = useState(false);
  const home = usePathname() === '/';
  const href = (id: string) => (home ? '#' : '/#') + id;

  useEffect(() => {
    if (!home) return;
    const sections = [...links.map(([id]) => id), 'contact'].map(id => document.getElementById(id));
    function update() {
      const current = sections.filter(section => section && section.getBoundingClientRect().top <= innerHeight * 0.32);
      setActive(current.at(-1)?.id ?? 'home');
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [home]);

  useEffect(() => {
    if (!open) return;
    function close(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false);
    }
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [open]);

  const themeLabel = night ? 'Switch to day mode' : 'Switch to night mode';
  return (
    <header className="masthead" onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
      <div className="wrap nav-inner">
        <Link href="/#home" className="brand" onClick={() => setOpen(false)}>
          Reza<Burst />
        </Link>
        <div className="nav-actions">
          <button type="button" className="theme-switch" onClick={toggle} aria-label={themeLabel} title={themeLabel}>
            {night ? <FiSun /> : <FiMoon />}
          </button>
          <a className="action primary small" href={href('contact')} onClick={() => setOpen(false)}>
            Let’s talk <FiArrowUpRight />
          </a>
          <button type="button" className="menu-switch" aria-controls="main-links" aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
        <nav id="main-links" aria-label="Main" className={open ? 'expanded' : ''}>
          {links.map(([id, name]) => (
            <a key={id} href={href(id)} onClick={() => setOpen(false)}
              aria-current={(home ? active === id : id === 'projects') ? 'location' : undefined}>
              {name}
              <svg aria-hidden viewBox="0 0 78 10" preserveAspectRatio="none">
                <path d="M2 8Q29 -1 76 4Q51 4 29 9" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </a>
          ))}
          <Link href="/cv" className="mobile-cv" onClick={() => setOpen(false)}>View CV ↗</Link>
        </nav>
      </div>
    </header>
  );
}
