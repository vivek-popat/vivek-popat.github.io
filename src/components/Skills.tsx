import { portfolio } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';
import { TechIcon } from './TechIcon';

export function Skills() {
  const { skills } = portfolio;

  // Pair symmetric categories in 2 columns: 4+4, 4+4, 3+3
  const orderedTitles = [
    'Frontend',
    'Languages',
    'Backend & AI APIs',
    'AI Agents',
    'Design Tools',
    'Tools',
  ];

  const categories = orderedTitles
    .map((title) => skills.groups.find((g) => g.title === title))
    .filter((group): group is NonNullable<typeof group> => Boolean(group));

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-14 sm:py-22"
    >
      <div className="mx-auto max-w-[920px] px-5 sm:px-6">
        <Reveal>
          <SectionHeader
            eyebrow={skills.eyebrow}
            heading={skills.heading}
            id="skills-heading"
          />
        </Reveal>

        {/* Compact soft-gray rounded cards matching the rest of the portfolio */}
        <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2">
          {categories.map((group, idx) => {
            const displayItems =
              group.title === 'Frontend'
                ? group.items.filter((item) => Boolean(item.note)).slice(0, 4)
                : group.items;

            return (
              <Reveal
                key={group.title}
                delayMs={Math.min(idx * 30, 120)}
                className="h-full"
              >
                <div className="flex h-full flex-col rounded-[26px] bg-[var(--surface)] p-5 sm:p-6">
                  <h3 className="mb-3 text-[13px] font-semibold uppercase tracking-[0.12em] text-[var(--text-tertiary)]">
                    {group.title}
                  </h3>

                  <ul className="divide-y divide-[var(--border)] border-t border-[var(--border)]">
                    {displayItems.map((item) => (
                      <li
                        key={item.name}
                        className="flex items-center gap-3.5 py-2.5"
                      >
                        <TechIcon name={item.name} />
                        <div className="min-w-0 flex-1">
                          <p className="text-[14.5px] font-semibold leading-[1.25] tracking-[-0.01em] text-[var(--text-primary)]">
                            {item.name}
                          </p>
                          {item.note && (
                            <p className="mt-0.5 text-[12.5px] leading-[1.38] text-[var(--text-secondary)]">
                              {item.note}
                            </p>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
