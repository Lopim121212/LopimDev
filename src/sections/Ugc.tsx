import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { ugc, ugcStore, type UgcItem } from '../data/content';
import { asset } from '../lib/asset';
import Section, { Reveal, SectionHeading } from '../components/Section';
import Lightbox, { type LightboxData } from '../components/Lightbox';

function UgcCard({ item, onOpen }: { item: UgcItem; onOpen: (i: UgcItem) => void }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(item)}
      aria-label={`Open preview: ${item.title}`}
      className="group glass glass-hover relative block w-full overflow-hidden rounded-card p-3 text-left transition-transform duration-500 hover:-translate-y-1 hover:rotate-[1.4deg]"
    >
      {/* biala poswiata - obrys jak na awatarze */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-5 -z-10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: 'radial-gradient(55% 55% at 50% 60%, rgba(255,255,255,0.30), transparent 70%)',
        }}
      />

      <div className="relative aspect-square w-full overflow-hidden rounded-[10px] bg-deep">
        <img
          src={asset(item.cover)}
          alt={`${item.title} — UGC item`}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-[10px] ring-1 ring-inset ring-white/0 transition-all duration-500 group-hover:ring-white/25"
        />
      </div>

      <div className="flex items-center justify-between gap-2 px-1 pb-1 pt-3.5">
        <h3 className="truncate text-sm font-semibold tracking-tight text-text">{item.title}</h3>
        <span className="shrink-0 text-[11px] uppercase tracking-wider text-text-dim">
          {item.type}
        </span>
      </div>
    </button>
  );
}

export default function Ugc() {
  const [active, setActive] = useState<LightboxData | null>(null);

  const open = (i: UgcItem) =>
    setActive({
      title: i.title,
      subtitle: i.price ? `${i.type} · R$ ${i.price}` : i.type,
      link: i.link,
      images: i.gallery?.length ? [i.cover, ...i.gallery] : [i.cover],
    });

  return (
    <Section id="ugc">
      <SectionHeading
        eyebrow="Catalog"
        title="UGC"
        lead="Items I design and publish in the Roblox catalog."
        icon="/icons/paintbrush.png"
        iconAlt="Paintbrush icon"
      />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:gap-5">
        {ugc.map((item, i) => (
          <Reveal key={item.slug} delay={(i % 4) * 0.07}>
            <UgcCard item={item} onOpen={open} />
          </Reveal>
        ))}
      </div>

      <Reveal>
        <div className="mt-10 flex justify-center">
          <a
            href={ugcStore}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost"
          >
            View the full store on Roblox
            <ExternalLink size={15} />
          </a>
        </div>
      </Reveal>

      <Lightbox data={active} onClose={() => setActive(null)} />
    </Section>
  );
}
