import React, { Suspense } from 'react';
import { getCalendar } from '@/lib/github';
import snapshot from '@/data/github.json';
import { GitHubActivity } from './GitHubActivity';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { Reveal } from '@/components/ui/Reveal';
import { techIcon } from '@/lib/tech-icons';
import type { Profile } from '@/types';

const ALSO = ['React', 'Next.js', 'TypeScript', 'React Native', 'Tailwind CSS', 'Docker', 'Git'];

async function LiveActivity() {
  return <GitHubActivity calendar={await getCalendar()} />;
}

/** "Postman (API Testing)" → "Postman" */
const plainName = (name: string) => name.replace(/\s*\(.*\)\s*$/, '');
const detailName = (name: string) => {
  const m = name.match(/\((.*)\)/);
  return m ? m[1] : null;
};

/**
 * "03 / Tech stack": clean 3-column typographic matrix with 1px hairlines.
 */
export const SkillsSection: React.FC<{ profile: Profile }> = ({ profile }) => {
  return (
    <section id="skills" className="chapter">
      <div className="wrap">
        <SectionTitle icon="skills" title="Tech Stack" />

        <div className="mt-10">
          <div className="grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-3">
            {profile.skills.map((cat, index) => (
              <Reveal key={cat.category} delay={index * .09}>
                <h3 className="border-b border-neutral-900 pb-3 text-[0.76rem] font-medium uppercase tracking-[0.08em] text-neutral-900">
                  {cat.category.replace(/ Management| & Frameworks| Tools/g, '')}
                </h3>
                <ul>
                  {cat.skills.map((s) => {
                    const Icon = techIcon(s.name);
                    const detail = detailName(s.name);
                    return (
                      <li
                        key={s.name}
                        className="group flex items-center justify-between gap-3 border-b border-neutral-200 py-3.5"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <Icon
                            className="h-5 w-5 shrink-0 text-[var(--accent)] transition-colors group-hover:text-neutral-950"
                            aria-hidden
                          />
                          <span className="truncate text-[0.95rem] font-medium text-neutral-900 transition-transform duration-300 group-hover:translate-x-0.5">
                            {plainName(s.name)}
                          </span>
                        </div>
                        {detail && <span className="shrink-0 text-[0.74rem] text-neutral-400">{detail}</span>}
                      </li>
                    );
                  })}
                </ul>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-baseline gap-x-6 gap-y-2 border-t border-neutral-200 pt-6 text-[0.86rem] text-neutral-500">
            <span className="text-[0.76rem] font-medium uppercase tracking-[0.08em] text-neutral-900">Also</span>
            {ALSO.map((t) => (
              <span key={t} className="text-neutral-600">
                {t}
              </span>
            ))}
          </div>
        </div>
        <Suspense fallback={<GitHubActivity calendar={snapshot} />}>
          <LiveActivity />
        </Suspense>
      </div>
    </section>
  );
};
