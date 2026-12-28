import { useEffect, useState } from 'react';
import { About } from './components/About';
import { ContactFooter } from './components/ContactFooter';
import { DesignWork } from './components/DesignWork';
import { Experience } from './components/Experience';
import { FloatingDock, type SectionId } from './components/FloatingDock';
import { Hero } from './components/Hero';
import { ProjectDetail } from './components/ProjectDetail';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { portfolio } from './data/portfolio';

const SECTION_IDS: SectionId[] = [
  'home',
  'about',
  'projects',
  'design',
  'skills',
  'experience',
  'contact',
];

function getInitialTheme(): 'light' | 'dark' {
  if (typeof document !== 'undefined') {
    return document.documentElement.classList.contains('dark')
      ? 'dark'
      : 'light';
  }
  return 'light';
}

function getProjectIdFromHash(): string | null {
  if (typeof window === 'undefined') return null;
  const match = window.location.hash.match(/^#\/projects\/([a-z0-9-]+)$/i);
  if (!match) return null;
  const candidate = match[1];
  return portfolio.projects.items.some((p) => p.id === candidate)
    ? candidate
    : null;
}

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    getProjectIdFromHash,
  );

  // Sync theme changes to <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    root.style.colorScheme = theme;
  }, [theme]);

  // Respect OS theme changes when no manual override is saved
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (event: MediaQueryListEvent) => {
      try {
        if (!localStorage.getItem('vp-theme')) {
          setTheme(event.matches ? 'dark' : 'light');
        }
      } catch {
        setTheme(event.matches ? 'dark' : 'light');
      }
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  // Support browser back/forward for case study hash routes
  useEffect(() => {
    const onHashChange = () => {
      setSelectedProjectId(getProjectIdFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleToggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem('vp-theme', next);
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const handleOpenProject = (projectId: string) => {
    setSelectedProjectId(projectId);
    setActiveSection('projects');
    window.location.hash = `#/projects/${projectId}`;
  };

  const handleBackToPortfolio = () => {
    setSelectedProjectId(null);
    window.location.hash = '#projects';
    window.setTimeout(() => {
      document
        .getElementById('projects')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 30);
  };

  const handleDockNavigate = (sectionId: SectionId) => {
    if (selectedProjectId) {
      setSelectedProjectId(null);
      window.setTimeout(() => {
        document
          .getElementById(sectionId)
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 30);
    }
    setActiveSection(sectionId);
  };

  // Track active section while browsing main portfolio
  useEffect(() => {
    if (selectedProjectId) {
      setActiveSection('projects');
      return;
    }

    const updateActiveSection = () => {
      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      if (scrollY < 160) {
        setActiveSection('home');
        return;
      }

      if (scrollY + viewportHeight >= documentHeight - 80) {
        setActiveSection('contact');
        return;
      }

      const probeLine = scrollY + viewportHeight * 0.34;
      let current: SectionId = 'home';

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probeLine) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(() => {
          updateActiveSection();
          ticking = false;
        });
      }
    };

    updateActiveSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [selectedProjectId]);

  const selectedIndex = selectedProjectId
    ? portfolio.projects.items.findIndex((p) => p.id === selectedProjectId)
    : -1;
  const selectedProject =
    selectedIndex >= 0 ? portfolio.projects.items[selectedIndex] : null;
  const nextProject =
    selectedIndex >= 0
      ? portfolio.projects.items[
          (selectedIndex + 1) % portfolio.projects.items.length
        ]
      : null;

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)]">
      {/* Keyboard skip link */}
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <main>
        {selectedProject && nextProject ? (
          <ProjectDetail
            project={selectedProject}
            nextProject={nextProject}
            onBack={handleBackToPortfolio}
            onOpenProject={handleOpenProject}
          />
        ) : (
          <>
            <Hero />
            <About />
            <Projects onOpenProject={handleOpenProject} />
            <DesignWork />
            <Skills />
            <Experience />
            <ContactFooter />
          </>
        )}
      </main>

      <FloatingDock
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onNavigate={handleDockNavigate}
      />
    </div>
  );
}
