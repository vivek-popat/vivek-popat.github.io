import type { ComponentType } from 'react';
import {
  Briefcase,
  FolderGit2,
  Home,
  Mail,
  MessageSquare,
  Moon,
  Palette,
  Sun,
  User,
  Wrench,
} from 'lucide-react';
import { portfolio } from '../data/portfolio';

export type SectionId =
  | 'home'
  | 'about'
  | 'projects'
  | 'design'
  | 'skills'
  | 'experience'
  | 'contact';

interface DockItem {
  id: SectionId;
  label: string;
  href: string;
  icon: ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
  hideOnTinyMobile?: boolean;
}

const DOCK_ITEMS: DockItem[] = [
  { id: 'home', label: 'Home', href: '#home', icon: Home },
  {
    id: 'about',
    label: 'About',
    href: '#about',
    icon: User,
    hideOnTinyMobile: true,
  },
  { id: 'projects', label: 'Projects', href: '#projects', icon: FolderGit2 },
  { id: 'design', label: 'Design', href: '#design', icon: Palette },
  {
    id: 'skills',
    label: 'Skills',
    href: '#skills',
    icon: Wrench,
    hideOnTinyMobile: true,
  },
  {
    id: 'experience',
    label: 'Experience',
    href: '#experience',
    icon: Briefcase,
  },
  { id: 'contact', label: 'Contact', href: '#contact', icon: MessageSquare },
];

interface FloatingDockProps {
  activeSection: SectionId;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onNavigate?: (id: SectionId) => void;
}

export function FloatingDock({
  activeSection,
  theme,
  onToggleTheme,
  onNavigate,
}: FloatingDockProps) {
  return (
    <div className="pointer-events-none fixed right-0 bottom-4 left-0 z-50 flex justify-center px-2 sm:bottom-6 sm:px-3">
      <nav
        aria-label="Primary section navigation"
        className="pointer-events-auto flex max-w-full items-center gap-0.5 rounded-[24px] border border-[var(--dock-border)] bg-[var(--dock-bg)] p-1 backdrop-blur-xl sm:gap-1.5 sm:rounded-full sm:p-2"
        style={{ boxShadow: 'var(--dock-shadow)' }}
      >
        {DOCK_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;

          return (
            <div
              key={item.id}
              className={`group relative ${item.hideOnTinyMobile ? 'hidden sm:block' : 'block'}`}
            >
              <a
                href={item.href}
                onClick={() => onNavigate?.(item.id)}
                aria-label={item.label}
                aria-current={isActive ? 'location' : undefined}
                className={`flex h-11 w-11 items-center justify-center rounded-[14px] transition-all duration-150 sm:h-11 sm:w-11 sm:rounded-full ${
                  isActive
                    ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--surface-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Icon className="h-[19px] w-[19px]" aria-hidden={true} />
              </a>
              <span
                role="tooltip"
                className="pointer-events-none absolute -top-10 left-1/2 hidden -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-lg bg-[var(--text-primary)] px-2.5 py-1 text-[12px] font-medium text-[var(--bg)] opacity-0 shadow-sm transition-all duration-150 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 sm:block"
              >
                {item.label}
              </span>
            </div>
          );
        })}

        {/* Hairline divider */}
        <span
          aria-hidden="true"
          className="mx-0.5 h-6 w-px shrink-0 bg-[var(--border-strong)] sm:mx-1"
        />

        {/* Theme toggle */}
        <div className="group relative">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            }
            aria-pressed={theme === 'dark'}
            className="flex h-11 w-11 items-center justify-center rounded-[14px] text-[var(--text-secondary)] transition-all duration-150 hover:bg-[var(--surface-strong)] hover:text-[var(--text-primary)] sm:rounded-full"
          >
            {theme === 'dark' ? (
              <Sun className="h-[19px] w-[19px]" aria-hidden="true" />
            ) : (
              <Moon className="h-[19px] w-[19px]" aria-hidden="true" />
            )}
          </button>
          <span
            role="tooltip"
            className="pointer-events-none absolute -top-10 left-1/2 hidden -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-lg bg-[var(--text-primary)] px-2.5 py-1 text-[12px] font-medium text-[var(--bg)] opacity-0 shadow-sm transition-all duration-150 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 sm:block"
          >
            {theme === 'dark' ? 'Light mode' : 'Dark mode'}
          </span>
        </div>

        {/* Solid blue Mail button */}
        <div className="group relative">
          <a
            href={`mailto:${portfolio.profile.email}`}
            aria-label={`Email ${portfolio.profile.name}`}
            className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[var(--accent)] text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-[var(--accent-hover)] sm:rounded-full"
          >
            <Mail className="h-[19px] w-[19px]" aria-hidden="true" />
          </a>
          <span
            role="tooltip"
            className="pointer-events-none absolute -top-10 left-1/2 hidden -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-lg bg-[var(--text-primary)] px-2.5 py-1 text-[12px] font-medium text-[var(--bg)] opacity-0 shadow-sm transition-all duration-150 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 sm:block"
          >
            Email Vivek
          </span>
        </div>
      </nav>
    </div>
  );
}
