import React from 'react';
import Link from 'next/link';
import { getProfile, getExperience, getCertificates, getProjects } from '@/lib/data';
import { formatTags, formatTitle } from '@/lib/project-meta';
import { PrintButton } from '@/components/ui/PrintButton';
import { PrivacyGate } from '@/components/PrivacyGate';
import { isLocked, lockedMetadata } from '@/lib/privacy';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  if (await isLocked()) return lockedMetadata;
  return {
    title: 'Curriculum Vitae — Mohamad Reza Nurpadilah',
    description: 'Online Resume & Curriculum Vitae of Mohamad Reza Nurpadilah',
  };
}

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="col-span-12 text-[0.74rem] font-medium uppercase tracking-[0.08em] text-neutral-400 md:col-span-3 print:col-span-3">
      {children}
    </h2>
  );
}

/** Pure-white editorial A4 resume sheet. */
export default function CVPage() {
  const profile = getProfile();
  const experiences = getExperience();
  const certificates = getCertificates();
  const projects = getProjects();

  const contacts = [
    profile.email,
    profile.phone,
    profile.location,
    profile.socialLinks?.github?.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''),
  ].filter(Boolean) as string[];

  return (
    <PrivacyGate>
      <div className="site min-h-screen bg-white px-4 py-8 sm:px-6 sm:py-12 print:p-0">
        <div className="mx-auto mb-8 flex max-w-4xl items-center justify-between print:hidden">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 text-[0.84rem] text-neutral-500 transition-colors hover:text-neutral-950"
          >
            <span aria-hidden className="transition-transform duration-300 group-hover:-translate-x-1">
              ←
            </span>
            Portfolio
          </Link>
          <PrintButton />
        </div>

        <article className="mx-auto max-w-4xl border border-neutral-200 bg-white p-7 sm:p-12 print:max-w-none print:border-0 print:p-0">
          <header className="border-b border-neutral-900 pb-8">
            <div className="flex items-center justify-between text-[0.74rem] uppercase tracking-[0.1em] text-neutral-400">
              <span>Curriculum Vitae</span>
              <span className="numeral">{new Date().getFullYear()}</span>
            </div>

            <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between print:flex-row print:items-end">
              <div className="flex items-end gap-5">
                <img
                  src={profile.avatar || '/images/profile.png'}
                  alt={profile.name}
                  className="aspect-[4/5] w-20 shrink-0 rounded-md border border-neutral-200 object-cover object-[50%_14%]"
                />
                <div>
                  <h1 className="text-[clamp(1.65rem,3.4vw,2.35rem)] font-medium leading-[1.1] tracking-[-0.03em] text-neutral-950">
                    {profile.name}
                  </h1>
                  <p className="mt-1.5 text-[0.86rem] text-neutral-500">{profile.title}</p>
                </div>
              </div>
              <ul className="space-y-0.5 text-[0.82rem] text-neutral-600 sm:text-right print:text-right">
                {contacts.map((c) => (
                  <li key={c} className="truncate">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </header>

          <p className="border-b border-neutral-200 py-6 text-[0.95rem] leading-[1.7] text-neutral-600">{profile.bio}</p>

          <section className="grid grid-cols-12 gap-x-6 gap-y-4 border-b border-neutral-200 py-8">
            <Heading>Experience</Heading>
            <div className="col-span-12 space-y-6 md:col-span-9 print:col-span-9">
              {experiences.map((exp) => (
                <div key={exp.id} className="break-inside-avoid">
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                    <h3 className="text-[1.02rem] font-medium leading-tight text-neutral-950">{exp.title}</h3>
                    <span className="numeral text-[0.78rem] text-neutral-400">{exp.period}</span>
                  </div>
                  <div className="mt-0.5 text-[0.84rem] text-neutral-700">
                    {exp.company}
                    {exp.location ? ` · ${exp.location}` : ''}
                  </div>
                  <p className="mt-2 text-[0.86rem] leading-relaxed text-neutral-500">{exp.description}</p>
                  {exp.skills?.length > 0 && (
                    <p className="mono mt-2 text-[0.72rem] text-neutral-400">{formatTags(exp.skills).join(' · ')}</p>
                  )}
                </div>
              ))}
            </div>
          </section>

          <section className="grid grid-cols-12 gap-x-6 gap-y-4 border-b border-neutral-200 py-8">
            <Heading>Key projects</Heading>
            <div className="col-span-12 grid gap-x-6 gap-y-5 sm:grid-cols-2 md:col-span-9 print:col-span-9 print:grid-cols-2">
              {projects.slice(0, 4).map((p) => (
                <div key={p.id} className="break-inside-avoid">
                  <h3 className="text-[0.96rem] font-medium leading-tight text-neutral-950">{p.title.trim()}</h3>
                  <p className="mt-1 line-clamp-2 text-[0.84rem] leading-relaxed text-neutral-500">
                    {p.description.replace(/\s+/g, ' ').trim()}
                  </p>
                  <p className="mono mt-1.5 text-[0.72rem] text-neutral-400">{formatTags(p.tags).join(' · ')}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="grid grid-cols-12 gap-x-6 gap-y-4 border-b border-neutral-200 py-8">
            <Heading>Skills &amp; tools</Heading>
            <div className="col-span-12 grid gap-6 sm:grid-cols-3 md:col-span-9 print:col-span-9 print:grid-cols-3">
              {profile.skills?.map((cat) => (
                <div key={cat.category}>
                  <h3 className="text-[0.84rem] font-medium text-neutral-950">{cat.category}</h3>
                  <ul className="mt-2 space-y-1 text-[0.84rem] text-neutral-500">
                    {cat.skills.map((s) => (
                      <li key={s.name}>{s.name}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="grid grid-cols-12 gap-x-6 gap-y-4 pt-8">
            <Heading>Certifications</Heading>
            <ul className="col-span-12 grid gap-x-6 gap-y-3.5 sm:grid-cols-2 md:col-span-9 print:col-span-9 print:grid-cols-2">
              {certificates.map((cert) => (
                <li key={cert.id} className="break-inside-avoid">
                  <div className="text-[0.86rem] font-medium text-neutral-950">{formatTitle(cert.title)}</div>
                  <div className="mt-0.5 text-[0.76rem] text-neutral-400">
                    {cert.issuer} · <span className="numeral">{cert.date}</span>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </article>
      </div>
    </PrivacyGate>
  );
}
