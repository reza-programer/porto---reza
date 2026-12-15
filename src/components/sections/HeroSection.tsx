'use client';

import { useState, useSyncExternalStore, type PointerEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useSpring, useTransform } from 'framer-motion';
import { FiArrowDownRight, FiArrowUpRight, FiMail, FiMapPin } from 'react-icons/fi';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import type { Profile } from '@/types';

const motionPreference = '(prefers-reduced-motion: reduce)';

function watchMotionPreference(update: () => void) {
  const query = window.matchMedia(motionPreference);
  query.addEventListener('change', update);
  return () => query.removeEventListener('change', update);
}

function Lettering({ word, delay = 0 }: { word: string; delay?: number }) {
  return (
    <span className="lettering" aria-hidden>
      {Array.from(word, (letter, i) => (
        <span key={i} style={{ animationDelay: `${delay + i * 52}ms` }}>{letter}</span>
      ))}
    </span>
  );
}

function Sticker() {
  const [hits, setHits] = useState(0);
  const wink = hits % 2 !== 0;
  return (
    <button type="button" className="smile" onClick={() => setHits(n => n + 1)}
      aria-label="Make the sticker wink" aria-pressed={wink}>
      <svg key={hits} viewBox="0 0 120 120" aria-hidden>
        <circle cx="60" cy="60" r="57" fill="#ffe338" stroke="#fffefa" strokeWidth="6" />
        <circle cx="60" cy="60" r="51" fill="none" stroke="#151410" strokeWidth="4" />
        <ellipse className="eye" cx="44" cy="47" rx="6" ry="14" />
        {wink ? <path d="m67 42 15 6-15 6" stroke="black" strokeWidth="6" fill="none" strokeLinecap="round" />
          : <ellipse className="eye" cx="75" cy="47" rx="6" ry="14" />}
        <path d="M28 69Q60 116 92 69M24 72l8-6m55 0 9 6" fill="none" stroke="black" strokeWidth="5" strokeLinecap="round" />
      </svg>
      {hits > 0 && <span className="confetti" key={'pop' + hits} aria-hidden>
        {Array.from({ length: 12 }, (_, i) => <i key={i} style={{ rotate: `${i * 30}deg` }} />)}
      </span>}
    </button>
  );
}

export function HeroSection({ profile }: { profile: Profile }) {
  const { github, linkedin } = profile.socialLinks;
  const [developer, qa] = profile.title.replace(/^Junior /, '').split(' & ');
  const reduced = useSyncExternalStore(watchMotionPreference, () => window.matchMedia(motionPreference).matches, () => false);
  const x = useSpring(0, { stiffness: 125, damping: 19 });
  const y = useSpring(0, { stiffness: 125, damping: 19 });
  const backX = useTransform(x, n => -n * 1.8);
  const backY = useTransform(y, n => -n * 1.8);
  const tilt = useTransform(x, n => n / 5);

  function follow(event: PointerEvent<HTMLElement>) {
    if (reduced || event.pointerType !== 'mouse') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    x.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 28);
    y.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 20);
  }
  function center() {
    x.set(0);
    y.set(0);
  }

  return (
    <section id="home" className="hero" onPointerMove={follow} onPointerLeave={center}>
      <div className="wrap poster">
        <h1 aria-label={profile.name}>
          <Lettering word="Mohamad" />
          <Lettering word="Reza." delay={310} />
        </h1>
        <div className="hero-copy">
          <p className="availability"><span />Available for work</p>
          <p className="role">{developer}{qa && <span> &amp; {qa}</span>}</p>
          <div className="hero-actions">
            <a className="action primary" href="#projects">View projects <FiArrowDownRight /></a>
            {profile.resumeUrl && <Link className="resume-link" href={profile.resumeUrl}>View CV <FiArrowUpRight /></Link>}
          </div>
        </div>

        <div className="collage">
          <motion.div className="print-sun" style={{ x: backX, y: backY }} aria-hidden />
          <motion.div className="print-cutout" style={{ x, y, rotate: tilt }}>
            <Image src="/images/reza-print.png" width={1254} height={1254} sizes="(max-width: 700px) 68vw, (max-width: 1550px) 34vw, 470px"
              alt={profile.name} preload draggable={false} />
            <svg className="autograph" aria-hidden viewBox="0 0 240 106" fill="none">
              <path pathLength="1" d="M18 75Q44 41 58 9M9 35C55-10 125 3 49 37L29 44Q70 53 105 84M69 58C100 46 100 34 88 39C64 49 56 80 102 52L124 39L144 35L110 66L151 56M181 37C169 19 132 68 158 58L184 34Q158 75 213 47M21 94Q103 75 232 76Q130 84 103 95" />
            </svg>
          </motion.div>
          <svg className="ink-rays" aria-hidden viewBox="0 0 100 100" fill="currentColor">
            <path d="M94 66 75 13Q73 5 84 3Q92 4 92 13L99 65ZM74 77 20 37Q14 31 21 24Q27 19 33 26L78 73ZM63 96 8 90Q0 88 3 79Q5 73 14 76L64 92Z" />
          </svg>
          <Sticker />
        </div>

        <div className="hero-note">
          <svg aria-hidden className="ink-arrow" viewBox="0 0 240 120" fill="none">
            <path pathLength="1" d="M7 71C75 1 140 33 106 73C66 119 49 55 115 42C162 33 188 57 227 92M177 89Q207 90 229 96Q220 71 218 48" />
          </svg>
          <p className="intro">I build web apps with Laravel and Vue.js, then test them from the interface to the API.</p>
          <p className="location"><FiMapPin aria-hidden />{profile.location}</p>
          <div className="social-links">
            {github && <a href={github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub /></a>}
            {linkedin && <a href={linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedinIn /></a>}
            <a href={`mailto:${profile.email}`} aria-label="Email Reza"><FiMail /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
