import { Check, Copy, ExternalLink } from 'lucide-react';
import { contact } from '../data/content';
import { useCopy } from '../lib/hooks';
import IconChip from '../components/IconChip';
import Section, { Reveal, SectionHeading } from '../components/Section';
import Sparkle from '../components/Sparkle';
import Halftone from '../components/Halftone';

export default function Contact() {
  const { copied, copy } = useCopy();

  return (
    <Section id="contact">
      <SectionHeading
        eyebrow="Get in touch"
        title="Contact"
        lead="Got a project or want to work together? Reach out."
      />

      <Reveal>
        <div className="glass relative overflow-hidden rounded-card p-6 sm:p-9">
          <Halftone className="pointer-events-none absolute inset-0 opacity-30" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(90% 60% at 50% 0%, rgba(139,63,168,0.10), transparent 60%)',
            }}
          />

          <ul className="relative grid gap-3 sm:grid-cols-2">
            {contact.map((c) => {
              const isCopied = copied === c.key;
              return (
                <li key={c.key}>
                  <div className="group flex items-center gap-4 rounded-ctl border border-white/[0.07] bg-white/[0.02] p-3.5 transition-colors duration-300 hover:border-white/15 hover:bg-white/[0.045]">
                    <IconChip src={c.icon} alt={c.iconAlt} size={46} />

                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] uppercase tracking-[0.2em] text-text-dim">
                        {c.label}
                      </p>
                      <p className="truncate text-sm font-medium text-text">{c.value}</p>
                    </div>

                    <div className="flex shrink-0 items-center gap-1.5">
                      {c.copyable && (
                        <button
                          type="button"
                          onClick={() => copy(c.value, c.key)}
                          aria-label={`Copy ${c.label}: ${c.value}`}
                          className="grid h-9 w-9 place-items-center rounded-ctl border border-white/10 text-text-dim transition-colors hover:border-white/25 hover:text-text"
                        >
                          {isCopied ? <Check size={15} /> : <Copy size={15} />}
                        </button>
                      )}
                      {/* Discord nie ma adresu po samym nicku - tam zostaje samo kopiowanie */}
                      {c.href && (
                        <a
                          href={c.href}
                          target={c.href.startsWith('mailto:') ? undefined : '_blank'}
                          rel="noopener noreferrer"
                          aria-label={`Open ${c.label}`}
                          className="grid h-9 w-9 place-items-center rounded-ctl border border-white/10 text-text-dim transition-colors hover:border-violet-hi/50 hover:text-text"
                        >
                          <ExternalLink size={15} />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* komunikat dla czytnikow ekranu */}
                  <span role="status" className="sr-only">
                    {isCopied ? `${c.label} copied to clipboard` : ''}
                  </span>
                </li>
              );
            })}
          </ul>

          <p className="relative mt-7 flex items-center gap-2.5 text-sm text-text-dim">
            <Sparkle size={13} className="text-white" delay={0.8} />
            Discord is the fastest way to reach me.
          </p>
        </div>
      </Reveal>
    </Section>
  );
}
