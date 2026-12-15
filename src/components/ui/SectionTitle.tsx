import { Reveal } from './Reveal';

const sections = {
  projects: '01',
  about: '02',
  skills: '03',
  certificates: '04',
  contact: '05',
};

export function SectionTitle({ icon, title, note }: {
  icon: keyof typeof sections;
  title: string;
  note?: string;
}) {
  return (
    <Reveal className="section-heading" y={38}>
      <h2>{title}<sup aria-hidden>({sections[icon]})</sup></h2>
      {note && <p>{note}</p>}
    </Reveal>
  );
}
