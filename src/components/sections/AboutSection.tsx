import Image from 'next/image';
import { FiPlus } from 'react-icons/fi';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { Reveal } from '@/components/ui/Reveal';
import { formatTags } from '@/lib/project-meta';
import type { Experience, Profile } from '@/types';

export function AboutSection({ profile, experiences }: { profile: Profile; experiences: Experience[] }) {
  const stats = [
    [`${profile.stats.projectsCompleted}+`, 'Projects'],
    [`${profile.stats.yearsExperience}+`, 'Years in tech'],
    [profile.stats.certificatesEarned, 'Certifications'],
  ];
  return (
    <section id="about" className="chapter">
      <div className="wrap about-grid">
        <div>
          <SectionTitle icon="about" title="About Me" />
          <Reveal className="portrait" delay={.1}>
            <Image src={profile.avatar || '/images/profile.png'} width={86} height={96} alt={profile.name} />
            <div>
              <h3>{profile.name}</h3>
              <p>{profile.location}</p>
            </div>
          </Reveal>
          <p className="about-bio">{profile.bio}</p>
          <dl className="stats">
            {stats.map(([value, label]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        </div>
        <div id="experience">
          <h3>Experience</h3>
          {experiences.map((exp, i) => (
            <Reveal key={exp.id} delay={0.06 * i}>
              <details>
                <summary>
                  {exp.logo && <Image className="company-logo" src={exp.logo} width={48} height={48} alt="" />}
                  <span><strong>{exp.title}</strong>{exp.company}</span>
                  <time>{exp.period}</time>
                  <FiPlus aria-hidden />
                </summary>
                <div lang="id">
                  {exp.location && <strong>{exp.location}</strong>}
                  <p>{exp.description}</p>
                  <p className="project-tags">{formatTags(exp.skills || []).join(' · ')}</p>
                </div>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
