import { ArrowUpRight, Calendar } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { DesignVisual } from './DesignVisuals';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function DesignWork() {
  const { designWork } = portfolio;

  return (
    <section
      id="design"
      aria-labelledby="design-heading"
      className="py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[920px] px-5 sm:px-6">
        <Reveal>
          <SectionHeader
            eyebrow={designWork.eyebrow}
            heading={designWork.heading}
            id="design-heading"
          />
        </Reveal>

        <div className="space-y-4">
          {/* Studio intro card */}
          <Reveal>
            <div className="flex flex-col justify-between gap-6 rounded-[28px] bg-[var(--surface)] p-6 sm:flex-row sm:items-center sm:p-8">
              <div className="max-w-[560px]">
                <h3 className="text-[22px] font-semibold tracking-[-0.025em] text-[var(--text-primary)] sm:text-[26px]">
                  {designWork.studioCard.name}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.65] text-[var(--text-secondary)] sm:text-[16px]">
                  {designWork.studioCard.description}
                </p>
              </div>
              <a
                href={designWork.studioCard.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-1.5 rounded-full bg-[var(--accent)] px-6 py-2.5 text-[14px] font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-hover)] whitespace-nowrap"
              >
                {designWork.studioCard.ctaLabel}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          {/* Five Behance design cards + balanced 6th slot */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {designWork.items.map((item, idx) => (
              <Reveal key={item.id} delayMs={Math.min(idx * 40, 160)}>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col justify-between gap-4 rounded-[26px] bg-[var(--surface)] p-5 transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="space-y-4">
                    <DesignVisual visual={item.visual} />
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-[18px] font-semibold leading-[1.3] tracking-[-0.02em] text-[var(--text-primary)]">
                          {item.title}
                        </h3>
                        <ArrowUpRight
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-tertiary)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="mt-1.5 text-[14px] leading-[1.5] text-[var(--text-secondary)]">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>

                  <p className="text-[12px] font-medium text-[var(--text-tertiary)]">
                    {item.tags.join(' · ')}
                  </p>
                </a>
              </Reveal>
            ))}

            {/* Sixth slot balances the 3x2 grid with studio CTA */}
            <Reveal delayMs={180}>
              <div className="flex h-full flex-col justify-between gap-4 rounded-[26px] border border-[var(--border)] bg-[var(--bg)] p-6">
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--text-tertiary)]">
                    More work
                  </p>
                  <h3 className="mt-2 text-[20px] font-semibold leading-[1.3] tracking-[-0.02em] text-[var(--text-primary)]">
                    Full portfolio across Behance &amp; Dribbble
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[var(--text-secondary)]">
                    Browse explorations, brand systems, and interface shots, or
                    book a call to discuss a project.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={designWork.links.behance.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-1 rounded-full bg-[var(--surface)] px-4 py-2 text-[13px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-strong)] whitespace-nowrap"
                  >
                    {designWork.links.behance.label}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={designWork.links.dribbble.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-1 rounded-full bg-[var(--surface)] px-4 py-2 text-[13px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-strong)] whitespace-nowrap"
                  >
                    {designWork.links.dribbble.label}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Services row — 3 groups */}
          <Reveal delayMs={80}>
            <div className="grid grid-cols-1 gap-4 pt-2 md:grid-cols-3">
              {designWork.services.map((service) => (
                <div
                  key={service.title}
                  className="rounded-[24px] bg-[var(--surface)] p-6"
                >
                  <h3 className="text-[17px] font-semibold tracking-[-0.015em] text-[var(--text-primary)]">
                    {service.title}
                  </h3>
                  <ul className="mt-3 space-y-1.5 text-[14px] text-[var(--text-secondary)]">
                    {service.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Primary action buttons row */}
          <Reveal delayMs={100}>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
              <a
                href={designWork.links.behance.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-1.5 rounded-full bg-[var(--surface)] px-6 py-2.5 text-[14px] font-semibold text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--surface-strong)] whitespace-nowrap"
              >
                {designWork.links.behance.label}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={designWork.links.dribbble.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-1.5 rounded-full bg-[var(--surface)] px-6 py-2.5 text-[14px] font-semibold text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--surface-strong)] whitespace-nowrap"
              >
                {designWork.links.dribbble.label}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={designWork.links.bookCall.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-2.5 text-[14px] font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-hover)] whitespace-nowrap"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                {designWork.links.bookCall.label}
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
