import type { CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FiArrowLeft, FiArrowRight, FiArrowUpRight, FiGithub } from 'react-icons/fi';
import { getProfile, getProjectById, getPortfolioProjects } from '@/lib/data';
import { isLocked, lockedMetadata } from '@/lib/privacy';
import { PrivacyGate } from '@/components/PrivacyGate';
import { getProjectMeta } from '@/lib/project-meta';
import { projectScreens } from '@/lib/project-screens';
import { techIcon } from '@/lib/tech-icons';
import { PortfolioFrame } from '@/components/layout/PortfolioFrame';
import { Footer } from '@/components/layout/Footer';
import { Burst } from '@/components/ui/Burst';
import { Reveal } from '@/components/ui/Reveal';
import { ProjectGallery } from '@/components/ui/ProjectGallery';
import styles from './case.module.css';

interface ProjectDetailPageProps {
  params: Promise<{ id: string }>;
}

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: ProjectDetailPageProps) {
  if (await isLocked()) return lockedMetadata;
  const { id } = await params;
  const project = getProjectById(id);
  return { title: project ? `${project.title.trim()} — Mohamad Reza Nurpadilah` : 'Project not found' };
}

const pad = (n: number) => String(n).padStart(2, '0');
const colors = ['#ff693d', '#ffbd42', '#b3dbfb', '#a8c6b0', '#ffc548', '#b5b5ec', '#ebad78', '#9ab9df', '#ecadb4'];

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { id } = await params;
  const projects = getPortfolioProjects();
  const position = projects.findIndex(item => item.id === id);
  const project = projects[position];
  if (!project) notFound();

  const meta = getProjectMeta(project);
  const previous = projects[(position + projects.length - 1) % projects.length];
  const nextIndex = (position + 1) % projects.length;
  const next = projects[nextIndex];
  const title = project.title.trim();
  const overview = project.longDescription?.trim();
  const hasOverview = overview && overview !== project.description.trim();
  const tools = meta.tags;
  const palette = {
    '--print-color': colors[position % colors.length],
    '--next-color': colors[nextIndex % colors.length],
  } as CSSProperties;

  return (
    <PrivacyGate>
      <PortfolioFrame>
        <main className={styles.study} style={palette}>
          <div className="wrap">
            <nav className={styles.navigation} aria-label="Browse projects">
              <Link className={styles.back} href="/#projects"><FiArrowLeft /> All projects</Link>
              {projects.length > 1 && (
                <div className={styles.pager}>
                  <Link href={`/projects/${previous.id}`} aria-label={`Previous project, ${previous.title}`}><FiArrowLeft /></Link>
                  <span>{pad(position + 1)} <i>/</i> {pad(projects.length)}</span>
                  <Link href={`/projects/${next.id}`} aria-label={`Next project, ${next.title}`}><FiArrowRight /></Link>
                </div>
              )}
            </nav>

            <ProjectGallery key={project.id} title={title} screens={projectScreens(meta.images)}
              phonePreview={project.phonePreview}
              summary={<p className={styles.summary} lang="id">{project.description.trim().replace(/\n+/g, ' ')}</p>}
              links={<>
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    Live site <FiArrowUpRight />
                  </a>
                )}
                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                    <FiGithub /> GitHub <FiArrowUpRight />
                  </a>
                )}
              </>}
            >
              <div className={styles.eyebrow}>
                <Burst /> {meta.category} <span>/</span> <time>{meta.year}</time>
              </div>
              <h1 className={title.length > 25 ? styles.longTitle : undefined}>{title}</h1>
            </ProjectGallery>

            {(hasOverview || tools.length > 0) && <section className={styles.notes} aria-label="Project details">
              <Reveal>
                <h2>Project overview</h2>
                <p className={styles.discipline}>{meta.kind === 'qa' ? 'Quality Assurance' : 'Development'}</p>
              </Reveal>
              {hasOverview && (
                <Reveal className={styles.copy}>
                  <div lang="id">{overview.split(/\n\s*\n/).map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>
                </Reveal>
              )}
              {tools.length > 0 && (
                <Reveal className={styles.tools} delay={0.08}>
                  <h3>Tools &amp; technologies</h3>
                  <ul>
                    {tools.map(tag => {
                      const Icon = techIcon(tag);
                      return <li key={tag}><Icon aria-hidden />{tag}</li>;
                    })}
                  </ul>
                </Reveal>
              )}
            </section>}

            {projects.length > 1 && (
              <Link href={`/projects/${next.id}`} className={styles.next}>
                {next.image && (
                  <div className={styles.nextPreview}>
                    <Image src={next.image} fill sizes="180px" alt="" />
                  </div>
                )}
                <div className={styles.nextText}>
                  <span>Next project</span>
                  <strong>{next.title.trim()}</strong>
                </div>
                <FiArrowUpRight aria-hidden />
              </Link>
            )}
          </div>
        </main>
        <Footer profile={getProfile()} />
      </PortfolioFrame>
    </PrivacyGate>
  );
}
