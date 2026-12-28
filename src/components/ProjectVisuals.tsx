import { Search, Moon, Sun, ShieldCheck, Activity, Tv, Layout } from 'lucide-react';
import type { ProjectVisualId } from '../data/portfolio';

interface ProjectVisualProps {
  visual: ProjectVisualId;
}

export function ProjectVisual({ visual }: ProjectVisualProps) {
  switch (visual) {
    case 'actra':
      return <ActraPanel />;
    case 'lexora':
      return <LexoraPanel />;
    case 'ironhide':
      return <IronhidePanel />;
    case 'midan':
      return <MidanPanel />;
    case 'portfolio':
      return <PortfolioPanel />;
  }
}

function ActraPanel() {
  const shelves = [
    { name: 'Pick', count: '42', tone: 'chip-blue' },
    { name: 'Filter', count: '38', tone: 'chip-mint' },
    { name: 'Inspect', count: '29', tone: 'chip-lavender' },
    { name: 'Compare', count: '24', tone: 'chip-peach' },
    { name: 'Schedule', count: '31', tone: 'chip-yellow' },
    { name: 'Share', count: '19', tone: 'chip-pink' },
  ];

  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden rounded-[20px] border border-[var(--border)] bg-[var(--bg)] p-4 sm:p-5"
    >
      {/* Top command bar */}
      <div className="mb-4 flex items-center justify-between gap-3 rounded-[14px] bg-[var(--surface)] px-3.5 py-2.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <Search className="h-3.5 w-3.5 shrink-0 text-[var(--text-tertiary)]" />
          <span className="truncate text-[12px] font-medium text-[var(--text-secondary)]">
            Search 327 widgets across 30 shelves...
          </span>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          <span className="rounded-md bg-[var(--bg)] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[var(--text-secondary)] shadow-xs">
            ⌘K
          </span>
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[var(--bg)] text-[var(--text-secondary)] shadow-xs">
            <Sun className="h-3 w-3 dark:hidden" />
            <Moon className="hidden h-3 w-3 dark:block" />
          </span>
        </div>
      </div>

      {/* Shelves grid */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        {shelves.map((shelf, idx) => (
          <div
            key={shelf.name}
            className="flex flex-col justify-between rounded-[14px] bg-[var(--surface)] p-3"
          >
            <div className="mb-3 flex items-center justify-between gap-2">
              <span
                className={`${shelf.tone} rounded-full px-2 py-0.5 text-[10px] font-semibold`}
              >
                {shelf.name}
              </span>
              <span className="tabular-nums text-[10px] font-medium text-[var(--text-tertiary)]">
                {shelf.count}
              </span>
            </div>
            {/* Abstract mini UI representation per shelf */}
            {idx === 0 && (
              <div className="space-y-1.5">
                <div className="h-2.5 w-full rounded-full bg-[var(--accent)] opacity-85" />
                <div className="h-2.5 w-3/4 rounded-full bg-[var(--surface-strong)]" />
              </div>
            )}
            {idx === 1 && (
              <div className="flex items-center gap-1.5">
                <span className="h-5 flex-1 rounded-md bg-[var(--bg)]" />
                <span className="h-5 w-7 rounded-md bg-[var(--chip-mint-text)] opacity-75" />
              </div>
            )}
            {idx === 2 && (
              <div className="flex items-end gap-1">
                {[40, 75, 52, 92, 60].map((h, i) => (
                  <span
                    key={i}
                    className="flex-1 rounded-sm bg-[var(--chip-lavender-text)] opacity-60"
                    style={{ height: `${Math.round((h / 100) * 20)}px` }}
                  />
                ))}
              </div>
            )}
            {idx === 3 && (
              <div className="grid grid-cols-2 gap-1.5">
                <span className="h-5 rounded-md bg-[var(--bg)]" />
                <span className="h-5 rounded-md bg-[var(--chip-peach-text)] opacity-45" />
              </div>
            )}
            {idx === 4 && (
              <div className="grid grid-cols-5 gap-1">
                {[0, 1, 2, 3, 4].map((d) => (
                  <span
                    key={d}
                    className={`h-5 rounded-sm ${d === 2 ? 'bg-[var(--accent)] opacity-85' : 'bg-[var(--bg)]'}`}
                  />
                ))}
              </div>
            )}
            {idx === 5 && (
              <div className="flex -space-x-1.5">
                <span className="h-5 w-5 rounded-full border border-[var(--surface)] bg-[var(--chip-pink-text)] opacity-65" />
                <span className="h-5 w-5 rounded-full border border-[var(--surface)] bg-[var(--chip-blue-text)] opacity-65" />
                <span className="h-5 w-5 rounded-full border border-[var(--surface)] bg-[var(--chip-mint-text)] opacity-65" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function LexoraPanel() {
  return (
    <div
      aria-hidden="true"
      className="rounded-[18px] border border-[var(--border)] bg-[var(--bg)] p-4"
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="chip-lavender flex h-7 w-7 items-center justify-center rounded-lg">
            <ShieldCheck className="h-3.5 w-3.5" />
          </span>
          <span className="text-[12px] font-semibold text-[var(--text-primary)]">
            MSA Clause Review
          </span>
        </div>
        <span className="chip-yellow rounded-full px-2 py-0.5 text-[10px] font-semibold">
          Simulated
        </span>
      </div>
      <div className="space-y-2 rounded-[12px] bg-[var(--surface)] p-3">
        <div className="flex items-center justify-between gap-2 text-[11px]">
          <span className="font-medium text-[var(--text-primary)]">
            Liability Cap
          </span>
          <span className="text-[var(--chip-peach-text)] font-semibold">
            Redline suggested
          </span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--surface-strong)]">
          <div className="h-full w-3/4 rounded-full bg-[var(--chip-lavender-text)] opacity-80" />
        </div>
        <div className="pt-1 flex items-center justify-between gap-2 text-[11px] text-[var(--text-secondary)]">
          <span>Indemnity clause</span>
          <span className="text-[var(--chip-mint-text)] font-medium">
            Matches playbook
          </span>
        </div>
        <div className="flex items-center gap-1.5 pt-1">
          <span className="h-2 w-12 rounded-full bg-[var(--chip-peach-bg)]" />
          <span className="h-2 w-20 rounded-full bg-[var(--surface-strong)]" />
          <span className="h-2 w-10 rounded-full bg-[var(--chip-mint-bg)]" />
        </div>
      </div>
    </div>
  );
}

function IronhidePanel() {
  const bars = [48, 66, 54, 82, 74, 92, 68];

  return (
    <div
      aria-hidden="true"
      className="rounded-[18px] border border-[var(--border)] bg-[var(--bg)] p-4"
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="chip-mint flex h-7 w-7 items-center justify-center rounded-lg">
            <Activity className="h-3.5 w-3.5" />
          </span>
          <span className="text-[12px] font-semibold text-[var(--text-primary)]">
            Front Desk & Schedule
          </span>
        </div>
        <div className="flex gap-1">
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--chip-mint-text)] opacity-75" />
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent)] opacity-75" />
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--surface-strong)]" />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2">
        <div className="col-span-2 flex h-[76px] items-end gap-1.5 rounded-[12px] bg-[var(--surface)] p-3">
          {bars.map((height, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-md bg-[var(--chip-mint-text)] opacity-70"
              style={{ height: `${Math.round((height / 100) * 50)}px` }}
            />
          ))}
        </div>
        <div className="flex flex-col justify-between rounded-[12px] bg-[var(--surface)] p-2.5">
          <span className="text-[10px] font-medium text-[var(--text-tertiary)]">
            POS PIN
          </span>
          <div className="grid grid-cols-3 gap-1">
            {[0, 1, 2, 3, 4, 5].map((k) => (
              <span
                key={k}
                className={`h-3 rounded-[4px] ${k === 4 ? 'bg-[var(--accent)] opacity-80' : 'bg-[var(--bg)]'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function MidanPanel() {
  const nations = [
    { code: 'IN', sport: 'Kabaddi', tone: 'chip-peach' },
    { code: 'CA', sport: 'Curling', tone: 'chip-blue' },
    { code: 'US', sport: 'Rodeo', tone: 'chip-pink' },
    { code: 'NZ', sport: 'Rugby', tone: 'chip-mint' },
  ];

  return (
    <div
      aria-hidden="true"
      className="rounded-[18px] border border-[var(--border)] bg-[var(--bg)] p-4"
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="chip-peach flex h-7 w-7 items-center justify-center rounded-lg">
            <Tv className="h-3.5 w-3.5" />
          </span>
          <span className="text-[12px] font-semibold text-[var(--text-primary)]">
            Four-Nation Broadcast Grid
          </span>
        </div>
        <span className="text-[10px] font-medium text-[var(--text-tertiary)]">
          4 regions
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {nations.map((n) => (
          <div
            key={n.code}
            className="flex items-center justify-between rounded-[11px] bg-[var(--surface)] px-3 py-2.5"
          >
            <span className="text-[11px] font-semibold text-[var(--text-primary)]">
              {n.sport}
            </span>
            <span
              className={`${n.tone} rounded-md px-1.5 py-0.5 text-[10px] font-semibold`}
            >
              {n.code}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function PortfolioPanel() {
  return (
    <div
      aria-hidden="true"
      className="rounded-[18px] border border-[var(--border)] bg-[var(--bg)] p-4"
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="chip-yellow flex h-7 w-7 items-center justify-center rounded-lg">
            <Layout className="h-3.5 w-3.5" />
          </span>
          <span className="text-[12px] font-semibold text-[var(--text-primary)]">
            Light / Dark Resume Layout
          </span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div className="flex flex-col items-center gap-1.5 rounded-[12px] border border-black/10 bg-white p-3">
          <span className="h-5 w-5 rounded-[6px] bg-[#F5F5F7]" />
          <span className="h-1.5 w-12 rounded-full bg-[#111113]" />
          <span className="h-1.5 w-16 rounded-full bg-[#D4D4D8]" />
          <span className="mt-1 h-2.5 w-14 rounded-full bg-[#2563EB]" />
        </div>
        <div className="flex flex-col items-center gap-1.5 rounded-[12px] border border-white/10 bg-[#0A0A0B] p-3">
          <span className="h-5 w-5 rounded-[6px] bg-[#17171A]" />
          <span className="h-1.5 w-12 rounded-full bg-[#F5F5F7]" />
          <span className="h-1.5 w-16 rounded-full bg-[#3F3F46]" />
          <span className="mt-1 h-2.5 w-14 rounded-full bg-[#3B82F6]" />
        </div>
      </div>
    </div>
  );
}
