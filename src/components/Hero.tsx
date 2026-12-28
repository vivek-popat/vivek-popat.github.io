import {
  ArrowDownRight,
  Blocks,
  Briefcase,
  Calendar,
  Code2,
  Compass,
  GitBranch,
  LayoutGrid,
  Layers,
  PanelTop,
  Search,
  Sparkles,
} from 'lucide-react';
import { portfolio, type MarqueeChip } from '../data/portfolio';

function MarqueeIcon({ icon }: { icon: MarqueeChip['icon'] }) {
  const cls = 'h-3.5 w-3.5 shrink-0';
  switch (icon) {
    case 'calendar':
      return <Calendar className={cls} />;
    case 'git':
      return <GitBranch className={cls} />;
    case 'grid':
      return <LayoutGrid className={cls} />;
    case 'layers':
      return <Layers className={cls} />;
    case 'briefcase':
      return <Briefcase className={cls} />;
    case 'compass':
      return <Compass className={cls} />;
    case 'layout':
      return <PanelTop className={cls} />;
    case 'code':
      return <Code2 className={cls} />;
    case 'blocks':
      return <Blocks className={cls} />;
    case 'search':
      return <Search className={cls} />;
    case 'sparkles':
      return <Sparkles className={cls} />;
  }
}

function MarqueeRow({
  chips,
  direction,
  label,
}: {
  chips: MarqueeChip[];
  direction: 'left' | 'right';
  label: string;
}) {
  // Repeat chips twice so the -50% keyframe loops seamlessly on wide screens
  const set = [...chips, ...chips];
  const trackClass =
    direction === 'left' ? 'marquee-track-left' : 'marquee-track-right';

  return (
    <div
      className="marquee-row marquee-mask w-full overflow-hidden py-1"
      aria-label={label}
    >
      <div className={trackClass}>
        <div className="flex shrink-0 items-center gap-3 pr-3">
          {set.map((chip, idx) => (
            <span
              key={`a-${chip.label}-${idx}`}
              className={`chip-${chip.tone} inline-flex items-center gap-2 whitespace-nowrap rounded-[20px] px-4 py-2.5 text-[14px] font-semibold tracking-[-0.01em]`}
            >
              <MarqueeIcon icon={chip.icon} />
              {chip.label}
            </span>
          ))}
        </div>
        <div
          className="marquee-duplicate flex shrink-0 items-center gap-3 pr-3"
          aria-hidden="true"
        >
          {set.map((chip, idx) => (
            <span
              key={`b-${chip.label}-${idx}`}
              className={`chip-${chip.tone} inline-flex items-center gap-2 whitespace-nowrap rounded-[20px] px-4 py-2.5 text-[14px] font-semibold tracking-[-0.01em]`}
            >
              <MarqueeIcon icon={chip.icon} />
              {chip.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  const { profile, heroCtas, marquee } = portfolio;

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="pt-16 pb-16 sm:pt-24 sm:pb-24"
    >
      <div className="mx-auto flex max-w-[920px] flex-col items-center px-5 text-center sm:px-6">
        {/* Centered avatar tile — swap profile.avatarUrl in src/data/portfolio.ts */}
        <div className="hero-enter relative mb-6">
          <div
            className="flex h-[110px] w-[110px] items-center justify-center overflow-hidden rounded-[28px] border border-[var(--border)] bg-[var(--surface)] text-[34px] font-semibold tracking-[-0.04em] text-[var(--text-primary)] sm:h-[116px] sm:w-[116px]"
            style={{ boxShadow: 'var(--tile-shadow)' }}
          >
            {profile.avatarUrl ? (
              <img
                src={profile.avatarUrl}
                alt={profile.avatarAlt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top"
              />
            ) : (
              <span aria-label={profile.avatarAlt}>{profile.initials}</span>
            )}
          </div>
          <span
            aria-hidden="true"
            className="absolute -right-0.5 -bottom-0.5 h-5 w-5 rounded-full border-[3.5px] border-[var(--presence-ring)] bg-[var(--presence)]"
          />
        </div>

        {/* Availability pill */}
        <div className="hero-enter hero-enter-delay-1 mb-7 inline-flex items-center gap-2 rounded-full bg-[var(--surface)] px-4 py-2 text-[13px] font-medium text-[var(--text-secondary)]">
          <span
            aria-hidden="true"
            className="h-2 w-2 shrink-0 rounded-full bg-[var(--presence)]"
          />
          <span>{profile.availability}</span>
        </div>

        {/* Two-line headline */}
        <h1
          id="hero-heading"
          className="hero-enter hero-enter-delay-2 text-balance text-[38px] font-semibold leading-[1.06] tracking-[-0.035em] text-[var(--text-primary)] sm:text-[56px] md:text-[64px]"
        >
          <span className="block">{profile.headlineLine1}</span>
          <span className="mt-1 block text-[var(--text-secondary)]">
            {profile.headlineLine2}
          </span>
        </h1>

        {/* Value proposition */}
        <p className="hero-enter hero-enter-delay-3 mt-6 max-w-[600px] text-[16px] leading-[1.65] text-[var(--text-secondary)] sm:text-[18px]">
          {profile.valueProp}
        </p>

        {/* Three pill CTAs */}
        <div className="hero-enter hero-enter-delay-4 mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={heroCtas.primary.href}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-2.5 text-[15px] font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-hover)] whitespace-nowrap"
          >
            {heroCtas.primary.label}
            <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={heroCtas.github.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[var(--surface)] px-6 py-2.5 text-[15px] font-semibold text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--surface-strong)] whitespace-nowrap"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-4 w-4"
            >
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
            {heroCtas.github.label}
          </a>
          <a
            href={heroCtas.linkedin.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[var(--surface)] px-6 py-2.5 text-[15px] font-semibold text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--surface-strong)] whitespace-nowrap"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-4 w-4"
            >
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
            </svg>
            {heroCtas.linkedin.label}
          </a>
        </div>
      </div>

      {/* Two full-bleed opposite-scrolling marquee rows */}
      <div className="mt-14 space-y-3 sm:mt-18">
        <MarqueeRow
          chips={marquee.statsRow}
          direction="left"
          label="Career highlights"
        />
        <MarqueeRow
          chips={marquee.skillsRow}
          direction="right"
          label="Core focus areas"
        />
      </div>
    </section>
  );
}
