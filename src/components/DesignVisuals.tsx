import type { DesignVisualId } from '../data/portfolio';

interface DesignVisualProps {
  visual: DesignVisualId;
}

export function DesignVisual({ visual }: DesignVisualProps) {
  switch (visual) {
    case 'ybaws':
      return (
        <div
          aria-hidden="true"
          className="flex h-36 flex-col justify-between rounded-[18px] bg-[var(--chip-blue-bg)] p-4"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold tracking-tight text-[var(--chip-blue-text)]">
              YBAWS
            </span>
            <span className="h-2 w-10 rounded-full bg-[var(--chip-blue-text)] opacity-35" />
          </div>
          <svg
            viewBox="0 0 220 56"
            className="h-14 w-full overflow-visible"
            fill="none"
          >
            <path
              d="M4 44 C38 40, 52 24, 82 28 C112 32, 132 10, 166 16 C188 20, 200 10, 216 6"
              stroke="var(--chip-blue-text)"
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.8"
            />
            <circle cx="166" cy="16" r="4" fill="var(--chip-blue-text)" />
          </svg>
          <div className="grid grid-cols-3 gap-1.5">
            <span className="h-2 rounded-full bg-[var(--chip-blue-text)] opacity-25" />
            <span className="h-2 rounded-full bg-[var(--chip-blue-text)] opacity-25" />
            <span className="h-2 rounded-full bg-[var(--chip-blue-text)] opacity-45" />
          </div>
        </div>
      );

    case 'biiibo':
      return (
        <div
          aria-hidden="true"
          className="flex h-36 items-end justify-center gap-2.5 rounded-[18px] bg-[var(--chip-peach-bg)] p-4 pb-0 overflow-hidden"
        >
          {/* Desktop frame */}
          <div className="flex h-[88px] w-32 flex-col gap-1.5 rounded-t-[10px] bg-[var(--bg)] p-2 shadow-xs">
            <div className="flex gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--chip-peach-text)] opacity-40" />
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--chip-peach-text)] opacity-25" />
            </div>
            <span className="h-7 rounded-[6px] bg-[var(--chip-peach-bg)]" />
            <div className="grid grid-cols-2 gap-1">
              <span className="h-6 rounded-[5px] bg-[var(--surface)]" />
              <span className="h-6 rounded-[5px] bg-[var(--surface)]" />
            </div>
          </div>
          {/* Mobile frame */}
          <div className="flex h-[70px] w-11 flex-col gap-1 rounded-t-[10px] bg-[var(--bg)] p-1.5 shadow-xs">
            <span className="mx-auto h-1 w-4 rounded-full bg-[var(--chip-peach-text)] opacity-35" />
            <span className="h-6 rounded-[4px] bg-[var(--chip-peach-bg)]" />
            <span className="h-4 rounded-[4px] bg-[var(--surface)]" />
          </div>
        </div>
      );

    case 'ownersbox':
      return (
        <div
          aria-hidden="true"
          className="flex h-36 flex-col justify-between rounded-[18px] bg-[var(--chip-lavender-bg)] p-4"
        >
          <div className="flex items-center gap-1.5">
            <span className="h-5 w-5 rounded-[7px] bg-[var(--chip-lavender-text)] opacity-80" />
            <span className="text-[11px] font-semibold tracking-tight text-[var(--chip-lavender-text)]">
              OwnersBox
            </span>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between rounded-[10px] bg-[var(--bg)] px-2.5 py-2">
              <span className="h-2 w-16 rounded-full bg-[var(--chip-lavender-text)] opacity-55" />
              <span className="h-2 w-7 rounded-full bg-[var(--chip-lavender-text)] opacity-25" />
            </div>
            <div className="flex items-center justify-between rounded-[10px] bg-[var(--bg)] px-2.5 py-2">
              <span className="h-2 w-20 rounded-full bg-[var(--chip-lavender-text)] opacity-40" />
              <span className="h-2 w-9 rounded-full bg-[var(--chip-lavender-text)] opacity-75" />
            </div>
          </div>
        </div>
      );

    case 'becosmetic':
      return (
        <div
          aria-hidden="true"
          className="flex h-36 flex-col items-center justify-center rounded-[18px] bg-[var(--chip-pink-bg)] p-4 text-center"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--chip-pink-text)]/35">
            <span className="text-[15px] font-semibold tracking-[-0.04em] text-[var(--chip-pink-text)]">
              Be.
            </span>
          </div>
          <span className="mt-3 text-[11px] font-medium tracking-[0.22em] uppercase text-[var(--chip-pink-text)] opacity-85">
            Cosmetic
          </span>
        </div>
      );

    case 'lintell':
      return (
        <div
          aria-hidden="true"
          className="flex h-36 flex-col items-center justify-center rounded-[18px] bg-[var(--chip-yellow-bg)] p-4"
        >
          <span className="text-[28px] font-semibold leading-none tracking-[-0.04em] text-[var(--chip-yellow-text)]">
            Aa
          </span>
          <span className="mt-2.5 text-[11px] font-semibold tracking-[0.2em] uppercase text-[var(--chip-yellow-text)] opacity-80">
            Lintell
          </span>
          <div className="mt-2 flex gap-1.5">
            <span className="h-1 w-6 rounded-full bg-[var(--chip-yellow-text)] opacity-70" />
            <span className="h-1 w-3 rounded-full bg-[var(--chip-yellow-text)] opacity-40" />
            <span className="h-1 w-2 rounded-full bg-[var(--chip-yellow-text)] opacity-25" />
          </div>
        </div>
      );
  }
}
