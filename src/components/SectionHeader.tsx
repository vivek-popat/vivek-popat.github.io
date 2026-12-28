interface SectionHeaderProps {
  eyebrow: string;
  heading: string;
  intro?: string;
  id?: string;
}

export function SectionHeader({
  eyebrow,
  heading,
  intro,
  id,
}: SectionHeaderProps) {
  return (
    <div className="mx-auto mb-12 max-w-[680px] text-center sm:mb-14">
      <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)] sm:text-[13px]">
        {eyebrow}
      </p>
      <h2
        id={id}
        className="text-balance text-[34px] font-semibold leading-[1.12] tracking-[-0.03em] text-[var(--text-primary)] sm:text-[42px]"
      >
        {heading}
      </h2>
      {intro && (
        <p className="mx-auto mt-4 max-w-[540px] text-[16px] leading-[1.6] text-[var(--text-secondary)] sm:text-[17px]">
          {intro}
        </p>
      )}
    </div>
  );
}
