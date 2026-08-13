import { about } from '../data/content';
import Section, { Reveal, SectionHeading } from '../components/Section';
import Sparkle from '../components/Sparkle';
import Halftone from '../components/Halftone';

export default function About() {
  return (
    <Section id="about">
      <SectionHeading eyebrow="Who I am" title="About" />

      <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <Reveal>
          <div className="space-y-5">
            {about.paragraphs.map((p, i) => (
              <p
                key={i}
                className={
                  i === 0
                    ? 'text-lg leading-relaxed text-text sm:text-xl'
                    : 'leading-relaxed text-text-dim'
                }
              >
                {p}
              </p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="glass relative overflow-hidden rounded-card p-7 sm:p-8">
            <Halftone className="pointer-events-none absolute inset-0 opacity-30" />
            <div className="relative">
              <p className="eyebrow">
                <Sparkle size={12} className="text-white" delay={0.4} />
                Stack
              </p>
              <ul className="mt-6 flex flex-wrap gap-2.5">
                {about.skills.map((s) => (
                  <li key={s} className="pill">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
