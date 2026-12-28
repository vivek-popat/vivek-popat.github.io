import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import type { OpenSourceProject } from '../data/portfolio';
import { ProjectVisual } from './ProjectVisuals';

interface ProjectDetailProps {
  project: OpenSourceProject;
  nextProject: OpenSourceProject;
  onBack: () => void;
  onOpenProject: (projectId: string) => void;
}

export function ProjectDetail({
  project,
  nextProject,
  onBack,
  onOpenProject,
}: ProjectDetailProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [project.id]);

  return (
    <article
      aria-labelledby="project-detail-title"
      className="min-h-screen pt-10 pb-36 sm:pt-14 sm:pb-40"
    >
      <div className="mx-auto max-w-[820px] px-5 sm:px-6">
        {/* Back link */}
        <div className="mb-10 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--surface)] px-4 py-2 text-[14px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-strong)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to portfolio
          </button>

          <span className="text-[13px] font-medium text-[var(--text-tertiary)]">
            {project.year}
          </span>
        </div>

        {/* Case study header */}
        <header className="text-center">
          <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)] sm:text-[13px]">
            {project.projectType}
          </p>
          <h1
            id="project-detail-title"
            className="text-balance text-[34px] font-semibold leading-[1.08] tracking-[-0.03em] text-[var(--text-primary)] sm:text-[48px]"
          >
            {project.title}
          </h1>
          <p className="mx-auto mt-4 max-w-[600px] text-[16px] leading-[1.6] text-[var(--text-secondary)] sm:text-[18px]">
            {project.tagline}
          </p>

          {/* Primary links */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-1.5 rounded-full bg-[var(--accent)] px-6 py-2.5 text-[15px] font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-hover)] whitespace-nowrap"
              >
                Live demo
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[var(--surface)] px-6 py-2.5 text-[15px] font-semibold text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--surface-strong)] whitespace-nowrap"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              View on GitHub
            </a>
          </div>
        </header>

        {/* Showcase panel */}
        <div className="mt-10 rounded-[28px] bg-[var(--surface)] p-4 sm:p-6">
          <ProjectVisual visual={project.visual} />
        </div>

        {/* Metadata strip */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-[20px] bg-[var(--surface)] p-5">
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--text-tertiary)]">
              Role
            </p>
            <p className="mt-1.5 text-[15px] font-semibold text-[var(--text-primary)]">
              {project.role}
            </p>
          </div>
          <div className="rounded-[20px] bg-[var(--surface)] p-5">
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--text-tertiary)]">
              Type
            </p>
            <p className="mt-1.5 text-[15px] font-semibold text-[var(--text-primary)]">
              {project.honestyNote ? 'Concept · Simulated' : 'Open Source'}
            </p>
          </div>
          <div className="rounded-[20px] bg-[var(--surface)] p-5">
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--text-tertiary)]">
              Year
            </p>
            <p className="tabular-nums mt-1.5 text-[15px] font-semibold text-[var(--text-primary)]">
              {project.year}
            </p>
          </div>
        </div>

        {/* Overview */}
        <section className="mt-10 space-y-4">
          <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-[var(--text-primary)] sm:text-[26px]">
            Overview
          </h2>
          {project.overview.map((paragraph, idx) => (
            <p
              key={idx}
              className="text-[16px] leading-[1.72] text-[var(--text-secondary)]"
            >
              {paragraph}
            </p>
          ))}
        </section>

        {/* Highlights row */}
        {project.highlights && project.highlights.length > 0 && (
          <section className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
            {project.highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-[20px] bg-[var(--surface)] p-4"
              >
                <p className="text-[12px] font-medium text-[var(--text-tertiary)]">
                  {item.label}
                </p>
                <p className="mt-1 text-[14px] font-semibold leading-[1.35] text-[var(--text-primary)]">
                  {item.value}
                </p>
              </div>
            ))}
          </section>
        )}

        {/* Key implemented features */}
        <section className="mt-10 rounded-[26px] bg-[var(--surface)] p-6 sm:p-8">
          <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-[var(--text-primary)] sm:text-[22px]">
            Key implemented features
          </h2>
          <ul className="mt-4 space-y-3 text-[15px] leading-[1.6] text-[var(--text-secondary)] sm:text-[16px]">
            {project.bullets.map((bullet, idx) => (
              <li key={idx} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* How I built this */}
        <section className="mt-8 rounded-[26px] border border-[var(--border)] bg-[var(--bg)] p-6 sm:p-7">
          <h2 className="text-[18px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
            How I built this
          </h2>
          <p className="mt-2.5 text-[15px] leading-[1.65] text-[var(--text-secondary)]">
            {project.howIBuiltIt}
          </p>
        </section>

        {/* Tech stack */}
        <section className="mt-8 rounded-[26px] bg-[var(--surface)] p-6 sm:p-7">
          <h2 className="text-[18px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
            Tech stack
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-[var(--bg)] px-4 py-1.5 text-[13px] font-medium text-[var(--text-primary)]"
              >
                {tag}
              </span>
            ))}
          </div>
        </section>

        {/* Next project navigation */}
        <section className="mt-12 border-t border-[var(--border)] pt-8">
          <div className="flex flex-col items-start justify-between gap-4 rounded-[26px] bg-[var(--surface)] p-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--text-tertiary)]">
                Next project
              </p>
              <h3 className="mt-1 text-[20px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                {nextProject.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onOpenProject(nextProject.id)}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full bg-[var(--bg)] px-5 py-2 text-[14px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-strong)] whitespace-nowrap"
            >
              Read case study
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      </div>
    </article>
  );
}
