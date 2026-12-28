import { ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { portfolio, type OpenSourceProject } from '../data/portfolio';
import { ProjectVisual } from './ProjectVisuals';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

interface ProjectCardProps {
  project: OpenSourceProject;
  onReadMore: (projectId: string) => void;
}

function ProjectCard({ project, onReadMore }: ProjectCardProps) {
  const isFeatured = Boolean(project.featured);

  return (
    <article
      className={`group flex h-full flex-col justify-between gap-5 rounded-[26px] bg-[var(--surface)] p-5 transition-transform duration-200 hover:-translate-y-0.5 sm:p-6 ${
        isFeatured ? 'md:col-span-2 md:p-7' : ''
      }`}
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-medium text-[var(--text-secondary)]">
            {project.meta}
          </p>
          {isFeatured && (
            <span className="chip-blue rounded-full px-3 py-1 text-[11px] font-semibold">
              Flagship
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => onReadMore(project.id)}
          aria-label={`Read more about ${project.title}`}
          className="block w-full rounded-[20px] text-left transition-transform duration-200 group-hover:scale-[1.005]"
        >
          <ProjectVisual visual={project.visual} />
        </button>

        <div>
          <h3
            className={`font-semibold tracking-[-0.025em] text-[var(--text-primary)] ${
              isFeatured ? 'text-[24px] sm:text-[26px]' : 'text-[20px] sm:text-[21px]'
            }`}
          >
            {project.title}
          </h3>

          <p className="mt-1.5 max-w-[640px] text-[14.5px] leading-[1.55] text-[var(--text-secondary)] sm:text-[15px]">
            {project.tagline}
          </p>

          {/* Compact technology tags */}
          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {project.tags.slice(0, isFeatured ? 6 : 4).map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-[var(--bg)] px-2.5 py-1 text-[12px] font-medium text-[var(--text-secondary)]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Clean minimal actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <button
          type="button"
          onClick={() => onReadMore(project.id)}
          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-[var(--accent)] px-5 py-2 text-[14px] font-semibold text-white transition-colors hover:bg-[var(--accent-hover)] whitespace-nowrap"
        >
          Read more
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="flex items-center gap-2">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} on GitHub`}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-[var(--bg)] px-3.5 py-2 text-[13px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-strong)] whitespace-nowrap"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            Code
          </a>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} live demo`}
              className="inline-flex min-h-[42px] items-center gap-1 rounded-full bg-[var(--bg)] px-3.5 py-2 text-[13px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-strong)] whitespace-nowrap"
            >
              Live
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

interface ProjectsProps {
  onOpenProject: (projectId: string) => void;
}

export function Projects({ onOpenProject }: ProjectsProps) {
  const { projects } = portfolio;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[920px] px-5 sm:px-6">
        <Reveal>
          <SectionHeader
            eyebrow={projects.eyebrow}
            heading={projects.heading}
            intro={projects.intro}
            id="projects-heading"
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {projects.items.map((project, idx) => (
            <Reveal
              key={project.id}
              delayMs={Math.min(idx * 45, 160)}
              className={project.featured ? 'md:col-span-2' : ''}
            >
              <ProjectCard project={project} onReadMore={onOpenProject} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
