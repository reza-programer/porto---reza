import Image from 'next/image';
import Link from 'next/link';
import { cookies } from 'next/headers';
import { FiArrowLeft, FiArrowUpRight, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { getProfile, getExperience, getCertificates, getPortfolioProjects } from '@/lib/data';
import { formatTitle, getProjectMeta } from '@/lib/project-meta';
import { Burst } from '@/components/ui/Burst';
import { PrintButton } from '@/components/ui/PrintButton';
import { PrivacyGate } from '@/components/PrivacyGate';
import { isLocked, lockedMetadata } from '@/lib/privacy';
import { highlights } from './summary';
import styles from './cv.module.css';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  if (await isLocked()) return lockedMetadata;
  return {
    title: 'Curriculum Vitae — Mohamad Reza Nurpadilah',
    description: 'Junior Fullstack Developer & Manual QA — Mohamad Reza Nurpadilah',
  };
}

export default async function CVPage() {
  const profile = getProfile();
  const { github, linkedin } = profile.socialLinks;
  const [first, middle, ...last] = profile.name.split(' ');
  const night = (await cookies()).get('portfolio-theme')?.value === 'night';
  const projects = getPortfolioProjects();
  const qa = projects.find(project => getProjectMeta(project).kind === 'qa');
  const featured = projects.filter(project => getProjectMeta(project).kind === 'dev').slice(0, 3);
  if (qa) featured.push(qa);

  return (
    <PrivacyGate>
      <main lang="id" className={`site portfolio ${night ? 'night' : ''} ${styles.cv}`}>
        <nav className={styles.toolbar} aria-label="Navigasi CV">
          <Link href="/"><FiArrowLeft aria-hidden /> Portofolio</Link>
          <PrintButton />
        </nav>
        <article className={styles.sheet}>
          <header className={styles.header}>
            <div>
              <p className={styles.eyebrow}><Burst /> Curriculum Vitae</p>
              <h1>{first} <span>{middle}</span> <br />{last.join(' ')}</h1>
              <p className={styles.role}>{profile.title}</p>
            </div>
            <div className={styles.photo}>
              <Image src="/images/reza-print.png" alt="" width={1254} height={1254} sizes="(max-width: 900px) 29vw, 250px" preload />
            </div>
          </header>

          <div className={styles.contacts}>
            <a href={`mailto:${profile.email}`}><FiMail aria-hidden />{profile.email}</a>
            {profile.phone && <a href={`tel:${profile.phone.replace(/[^+\d]/g, '')}`}><FiPhone aria-hidden />{profile.phone}</a>}
            <span><FiMapPin aria-hidden />{profile.location}</span>
            {github && <a href={github} target="_blank" rel="noopener noreferrer"><FaGithub aria-hidden />{github.split('/').filter(Boolean).pop()}</a>}
            {linkedin && <a href={linkedin} target="_blank" rel="noopener noreferrer"><FaLinkedinIn aria-hidden />LinkedIn</a>}
          </div>
          <p className={styles.intro}>
            Saya mengembangkan aplikasi web dengan Laravel, Vue.js, dan MySQL untuk kebutuhan gudang,
            keuangan, dan rekrutmen. Saya juga menguji alur pengguna dan API, mendokumentasikan bug,
            serta memeriksa hasil perbaikan.
          </p>

          <div className={styles.columns}>
            <section>
              <h2>Pengalaman kerja</h2>
              {getExperience().map(exp => (
                <div className={styles.job} key={exp.id}>
                  <div className={styles.line}>
                    <h3>{exp.title}</h3>
                    <span>{exp.period.replace('Present', 'Sekarang').replace(' - ', ' – ')}</span>
                  </div>
                  <p>{exp.company}{exp.location && <span> · {exp.location}</span>}</p>
                  <ul>
                    {(highlights[exp.id] ?? [exp.description]).map(point => <li key={point}>{point}</li>)}
                  </ul>
                </div>
              ))}
            </section>
            <div className={styles.details}>
              <section>
                <h2>Pendidikan</h2>
                <h3>S1 Sistem Informasi</h3>
                <p>Universitas Kuningan</p>
                <span>Sep 2021 – Jun 2025</span>
              </section>
              <section>
                <h2>Keahlian</h2>
                {profile.skills.map(group => (
                  <div key={group.category}>
                    <h3>{group.category.replace(/ Management| & Frameworks| Tools/g, '')}</h3>
                    <p>{group.skills.map(skill => skill.name.split(' (')[0]).join(' · ')}</p>
                  </div>
                ))}
              </section>
              <section>
                <h2>Sertifikasi</h2>
                <ul>
                  {getCertificates().map(cert => (
                    <li key={cert.id}>
                      <h3>{formatTitle(cert.title)}</h3>
                      <span>{cert.issuer} · {cert.date}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
          <section className={styles.projects}>
            <h2>Proyek pilihan</h2>
            <div>
              {featured.map(project => (
                <Link key={project.id} href={`/projects/${project.id}`}>
                  <span>{getProjectMeta(project).category} <FiArrowUpRight aria-hidden /></span>
                  <h3>{project.title.replace('Ocean Space — ', '').replace('User Acceptance Testing (UAT)', 'UAT')}</h3>
                </Link>
              ))}
            </div>
          </section>
        </article>
      </main>
    </PrivacyGate>
  );
}
