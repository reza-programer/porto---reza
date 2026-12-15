'use client';

import { useState, type PointerEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FiArrowUpRight } from 'react-icons/fi';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { Reveal } from '@/components/ui/Reveal';
import { getProjectMeta, type ProjectKind } from '@/lib/project-meta';
import type { Project } from '@/types';

const filters = [
  ['all', 'All'],
  ['dev', 'Development'],
  ['qa', 'QA & Testing'],
] as const;

function moveLabel(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== 'mouse') return;
  const cover = event.currentTarget;
  const { left, top, width, height } = cover.getBoundingClientRect();
  cover.style.setProperty('--x', Math.max(36, Math.min(width - 36, event.clientX - left)) + 'px');
  cover.style.setProperty('--y', Math.max(36, Math.min(height - 36, event.clientY - top)) + 'px');
}

function ProjectCover({ images, preview }: { images: string[]; preview?: Project['phonePreview'] }) {
  const screens = preview ?? images.filter(src => /\/distro\/mobile-0[367]-/.test(src));
  if (screens.length === 3) {
    return (
      <div className="phones">
        {screens.map(src => (
          <div key={src}><Image src={src} alt="" fill sizes="(max-width: 600px) 23vw, 100px" /></div>
        ))}
      </div>
    );
  }
  return images.length ? (
    <div className="browser-shot">
      <span aria-hidden><i /><i /><i /></span>
      <div><Image src={images[0]} alt="" fill sizes="(max-width: 600px) 78vw, (max-width: 900px) 39vw, 310px" /></div>
    </div>
  ) : <span aria-hidden>&lt;/&gt;</span>;
}

export function ProjectsSection({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<'all' | ProjectKind>('all');
  const items = projects.map(project => ({ project, meta: getProjectMeta(project) }));
  const visible = filter === 'all' ? items : items.filter(({ meta }) => meta.kind === filter);
  const qa = items.filter(({ meta }) => meta.kind === 'qa').length;
  const counts = { all: items.length, dev: items.length - qa, qa };

  return (
    <section id="projects" className="chapter">
      <div className="wrap">
        <div className="project-heading">
          <SectionTitle icon="projects" title="Selected Projects" />
          <div className="filters" role="group" aria-label="Filter projects">
            {filters.map(([key, label]) => (
              <button key={key} aria-pressed={filter === key} onClick={() => setFilter(key)}>
                {label}<small>{counts[key]}</small>
              </button>
            ))}
          </div>
        </div>
        <ul className="projects-grid" key={filter}>
          {visible.map(({ project, meta }, index) => (
            <li key={project.id}>
              <Reveal wipe delay={(index % 3) * .05}>
                <Link href={`/projects/${project.id}`} className="project">
                  <div className="project-cover" onPointerMove={moveLabel}>
                    <ProjectCover images={meta.images} preview={project.phonePreview} />
                  </div>
                  <div className="project-body">
                    <p className="category">{meta.category}<time>{meta.year}</time></p>
                    <h3>{project.title.trim()}<FiArrowUpRight aria-hidden /></h3>
                    <p className="project-tags">{meta.tags.slice(0, 3).join(' · ')}</p>
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
        {!visible.length && <p role="status">No projects in this category yet.</p>}
      </div>
    </section>
  );
}
