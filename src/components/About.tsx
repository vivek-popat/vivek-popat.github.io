import { portfolio } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function About() {
  const { about } = portfolio;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-16 sm:py-28"
    >
      <div className="mx-auto max-w-[920px] px-5 sm:px-6">
        <Reveal>
          <SectionHeader
            eyebrow={about.eyebrow}
            heading={about.heading}
            id="about-heading"
          />
        </Reveal>

        {/* Bento grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          {/* Wide intro card */}
          <Reveal className="md:col-span-8">
            <div className="flex h-full flex-col justify-center gap-4 rounded-[26px] bg-[var(--surface)] p-6 sm:p-8">
              {about.introParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-[16px] leading-[1.68] text-[var(--text-secondary)] first:text-[var(--text-primary)]"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>

          {/* Dark code-editor card */}
          <Reveal delayMs={60} className="md:col-span-4">
            <div className="flex h-full flex-col overflow-hidden rounded-[26px] border border-[var(--code-border)] bg-[var(--code-bg)] text-[#E4E4E7]">
              <div className="flex items-center justify-between border-b border-[var(--code-border)] bg-[var(--code-bar)] px-4 py-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]/80" />
                </div>
                <span className="font-mono text-[11px] text-[#A1A1AA]">
                  {about.codeSnippet.filename}
                </span>
              </div>
              <pre className="flex flex-1 items-center overflow-x-auto p-5 font-mono text-[12.5px] leading-[1.9] text-[#D4D4D8] sm:p-6">
                <code>
                  {about.codeSnippet.lines.map((line, i) => (
                    <span key={i} className="block whitespace-pre">
                      <span className="mr-3 inline-block w-3.5 select-none text-right text-[#52525B]">
                        {i + 1}
                      </span>
                      <span
                        className={
                          line.startsWith('const ')
                            ? 'text-[#C4B5FD]'
                            : line.includes('idea:')
                              ? 'text-[#86EFAC]'
                              : line.includes('stack:')
                                ? 'text-[#93C5FD]'
                                : line.includes('ship:')
                                  ? 'text-[#FDE68A]'
                                  : 'text-[#D4D4D8]'
                        }
                      >
                        {line}
                      </span>
                    </span>
                  ))}
                </code>
              </pre>
            </div>
          </Reveal>

          {/* Four compact fact cards */}
          {about.facts.map((fact, idx) => (
            <Reveal
              key={fact.label}
              delayMs={idx * 40}
              className="md:col-span-6 lg:col-span-3"
            >
              <div className="flex h-full flex-col justify-between gap-2 rounded-[24px] bg-[var(--surface)] p-5 transition-transform duration-200 hover:-translate-y-0.5">
                <span className="text-[12px] font-medium text-[var(--text-tertiary)]">
                  {fact.label}
                </span>
                <span className="text-[15px] font-semibold leading-[1.35] text-[var(--text-primary)]">
                  {fact.value}
                </span>
              </div>
            </Reveal>
          ))}

          {/* What I do */}
          <Reveal delayMs={60} className="md:col-span-6">
            <div className="flex h-full flex-col gap-4 rounded-[24px] bg-[var(--surface)] p-6">
              <h3 className="text-[18px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                What I do
              </h3>
              <ul className="flex flex-wrap gap-2">
                {about.whatIDo.map((item) => (
                  <li
                    key={item}
                    className="rounded-full bg-[var(--bg)] px-3.5 py-1.5 text-[14px] font-medium text-[var(--text-primary)]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Always learning */}
          <Reveal delayMs={100} className="md:col-span-6">
            <div className="flex h-full flex-col gap-4 rounded-[24px] bg-[var(--surface)] p-6">
              <h3 className="text-[18px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                Always learning
              </h3>
              <ul className="flex flex-wrap gap-2">
                {about.alwaysLearning.map((item) => (
                  <li
                    key={item}
                    className="rounded-full bg-[var(--bg)] px-3.5 py-1.5 text-[14px] font-medium text-[var(--text-primary)]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Verified stats row — full width matching bento cards above */}
        <Reveal delayMs={120}>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {about.stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col rounded-[24px] bg-[var(--surface)] px-6 py-6 text-center"
              >
                <span className="tabular-nums text-[36px] font-semibold leading-none tracking-[-0.03em] text-[var(--text-primary)] sm:text-[42px]">
                  {stat.value}
                </span>
                <span className="mt-2.5 text-[15px] font-semibold text-[var(--text-primary)]">
                  {stat.label}
                </span>
                <span className="mt-1 text-[13px] text-[var(--text-secondary)]">
                  {stat.detail}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
