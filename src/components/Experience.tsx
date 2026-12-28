import { useState } from 'react';
import { ChevronDown, ChevronUp, GraduationCap } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

const INITIAL_VISIBLE_ROLES = 4;

export function Experience() {
  const { experience } = portfolio;
  const [showAll, setShowAll] = useState(false);

  const hasMore = experience.roles.length > INITIAL_VISIBLE_ROLES;
  const visibleRoles = showAll
    ? experience.roles
    : experience.roles.slice(0, INITIAL_VISIBLE_ROLES);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-14 sm:py-22"
    >
      <div className="mx-auto max-w-[920px] px-5 sm:px-6">
        <Reveal>
          <SectionHeader
            eyebrow={experience.eyebrow}
            heading={experience.heading}
            id="experience-heading"
          />
        </Reveal>

        {/* Compact reverse-chronological timeline */}
        <ol className="relative space-y-3">
          {visibleRoles.map((item, idx) => (
            <Reveal
              key={`${item.role}-${item.period}-${idx}`}
              delayMs={idx < INITIAL_VISIBLE_ROLES ? Math.min(idx * 25, 100) : 0}
            >
              <li className="rounded-[22px] bg-[var(--surface)] p-5 sm:px-6 sm:py-5">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                    <h3 className="text-[17px] font-semibold leading-[1.3] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[18px]">
                      {item.role}
                    </h3>
                    <span className="text-[14px] font-medium text-[var(--text-secondary)]">
                      {item.organization}
                    </span>
                  </div>
                  <span
                    className={`tabular-nums shrink-0 text-[12.5px] font-semibold whitespace-nowrap ${
                      item.current
                        ? 'text-[var(--accent)]'
                        : 'text-[var(--text-tertiary)]'
                    }`}
                  >
                    {item.period}
                  </span>
                </div>

                <ul className="mt-2.5 space-y-1.5 text-[14px] leading-[1.52] text-[var(--text-secondary)] sm:text-[14.5px]">
                  {item.bullets.slice(0, 3).map((bullet, bulletIdx) => (
                    <li key={bulletIdx} className="flex gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--text-tertiary)]"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </li>
            </Reveal>
          ))}
        </ol>

        {/* View all / Show less toggle */}
        {hasMore && (
          <div className="mt-5 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              aria-expanded={showAll}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--surface)] px-6 py-2.5 text-[14px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-strong)]"
            >
              {showAll ? (
                <>
                  Show less
                  <ChevronUp className="h-4 w-4" aria-hidden="true" />
                </>
              ) : (
                <>
                  View all ({experience.roles.length})
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </button>
          </div>
        )}

        {/* Compact Education card */}
        <Reveal delayMs={80}>
          <div className="mt-6 rounded-[24px] bg-[var(--surface)] p-5 sm:p-6">
            <div className="mb-4 flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="flex h-9 w-9 items-center justify-center rounded-[12px] bg-[var(--bg)] text-[var(--text-primary)]"
                style={{ boxShadow: 'var(--tile-shadow)' }}
              >
                <GraduationCap className="h-4 w-4" />
              </span>
              <h3 className="text-[18px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                {experience.educationHeading}
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {experience.education.map((edu) => (
                <div
                  key={edu.program}
                  className="flex flex-col justify-between gap-1.5 rounded-[16px] bg-[var(--bg)] px-4 py-3.5"
                >
                  <div>
                    <p className="text-[15px] font-semibold text-[var(--text-primary)]">
                      {edu.program}
                    </p>
                    <p className="mt-0.5 text-[13.5px] text-[var(--text-secondary)]">
                      {edu.institution}
                    </p>
                  </div>
                  <p className="tabular-nums text-[12.5px] font-medium text-[var(--text-tertiary)]">
                    {edu.period}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
