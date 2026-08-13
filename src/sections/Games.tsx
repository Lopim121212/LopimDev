import { useRef, useState } from 'react';
import { ExternalLink, Play } from 'lucide-react';
import { games, type Game } from '../data/content';
import { asset } from '../lib/asset';
import { useIsTouch, usePrefersReducedMotion } from '../lib/hooks';
import Section, { Reveal, SectionHeading } from '../components/Section';
import TiltCard from '../components/TiltCard';
import Lightbox, { type LightboxData } from '../components/Lightbox';

function GameCard({ game, onOpen }: { game: Game; onOpen: (g: Game) => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hovered, setHovered] = useState(false);
  const touch = useIsTouch();
  const reduced = usePrefersReducedMotion();

  const playPreview = () => {
    setHovered(true);
    if (touch || reduced) return;
    const v = videoRef.current;
    if (v) {
      v.currentTime = 0;
      void v.play().catch(() => {});
    }
  };

  const stopPreview = () => {
    setHovered(false);
    const v = videoRef.current;
    if (v) {
      v.pause();
      v.currentTime = 0;
    }
  };

  return (
    <TiltCard className="h-full">
      <article
        className="group glass glass-hover relative h-full overflow-hidden rounded-card"
        onMouseEnter={playPreview}
        onMouseLeave={stopPreview}
      >
        {/* fioletowa poswiata pod karta */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-6 -z-10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(60% 55% at 50% 85%, rgba(139,63,168,0.55), transparent 70%)',
          }}
        />

        {/* okladka / preview */}
        <div className="relative aspect-video w-full overflow-hidden">
          <img
            src={asset(game.cover)}
            alt={`${game.title} — cover art`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-[opacity,transform] duration-500 group-hover:scale-[1.04]"
            style={{ opacity: hovered && game.video ? 0 : 1 }}
          />

          {game.video && (
            <video
              ref={videoRef}
              className="absolute inset-0 h-full w-full object-cover transition-opacity duration-500"
              style={{ opacity: hovered ? 1 : 0 }}
              src={asset(game.video)}
              poster={asset(game.cover)}
              muted
              loop
              playsInline
              preload="metadata"
              tabIndex={-1}
              aria-hidden="true"
            />
          )}

          {/* przyciemnienie pod tekst */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-void via-void/55 to-transparent"
          />

          {/* visits */}
          <span className="absolute left-4 top-4 rounded-pill border border-white/12 bg-void/65 px-3 py-1 text-xs font-medium tabular text-text backdrop-blur">
            {game.visits} visits
          </span>

          {/* ikonka play przy hoverze */}
          <span
            aria-hidden="true"
            className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-pill border border-white/15 bg-void/65 text-text opacity-0 backdrop-blur transition-opacity duration-400 group-hover:opacity-100"
          >
            <Play size={14} />
          </span>
        </div>

        {/* tresc */}
        <div className="relative p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-xl tracking-tight text-text">{game.title}</h3>
              <p className="mt-1 text-sm text-text-dim">
                {game.role}
                {game.studio && ` · ${game.studio}`}
              </p>
            </div>
            <a
              href={game.link}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              aria-label={`Open ${game.title} on Roblox (new tab)`}
              className="relative z-20 mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-ctl border border-white/10 text-text-dim transition-colors hover:border-white/25 hover:text-text"
            >
              <ExternalLink size={15} />
            </a>
          </div>

          <ul className="mt-4 flex flex-wrap gap-2">
            {game.tags.map((tag) => (
              <li key={tag} className="pill !px-3 !py-1 !text-xs">
                {tag}
              </li>
            ))}
          </ul>
        </div>

        {/* caly kafel klikalny; link zewnetrzny siedzi wyzej (z-20) */}
        <button
          type="button"
          onClick={() => onOpen(game)}
          className="absolute inset-0 z-10 h-full w-full rounded-card"
          aria-label={`Open gallery: ${game.title}`}
        />
      </article>
    </TiltCard>
  );
}

export default function Games() {
  const [active, setActive] = useState<LightboxData | null>(null);

  const open = (g: Game) =>
    setActive({
      title: g.title,
      subtitle: g.studio ? `${g.role} · ${g.studio}` : g.role,
      description: g.description,
      link: g.link,
      video: g.video,
      images: g.gallery ?? [g.cover],
      tags: g.tags,
    });

  return (
    <Section id="games">
      <SectionHeading
        eyebrow="Work"
        title="Games"
        lead="A selection of games I worked on. Hover a card to see the gameplay. Click to open the gallery."
        icon="/icons/controller.png"
        iconAlt="Controller icon"
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {games.map((game, i) => (
          <Reveal key={game.slug} delay={i * 0.08} className="h-full">
            <GameCard game={game} onOpen={open} />
          </Reveal>
        ))}
      </div>

      <Lightbox data={active} onClose={() => setActive(null)} />
    </Section>
  );
}
