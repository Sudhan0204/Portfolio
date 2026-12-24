import { ExternalLink } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';

function ProjectVisualHeader({ project }: { project: ProjectItem }) {
  return (
    <div className="h-44 w-full bg-light-surface-container-low dark:bg-dark-surface-container-high border-b border-light-outline-variant dark:border-dark-outline-variant p-gutter-lg flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <span className="font-mono text-label-sm text-accent">
          PROJECT {project.code}
        </span>
        <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
          {project.subtitle}
        </span>
      </div>

      <div className="flex flex-col gap-1.5">
        {project.architectureHighlights.map((line) => (
          <div
            key={line}
            className="flex items-baseline gap-2 font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface"
          >
            <span className="text-light-primary dark:text-dark-primary shrink-0">-&gt;</span>
            <span className="truncate">{line}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="border-b border-light-outline-variant dark:border-dark-outline-variant"
    >
      <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin py-16 md:py-20">
        <div className="flex flex-col gap-gutter-sm mb-gutter-xl">
          <span className="font-mono text-mono-md text-accent">04 // SELECTED PROJECTS</span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            Featured Engineering Work
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant overflow-hidden flex flex-col justify-between hover:border-light-primary dark:hover:border-dark-primary transition-colors"
            >
              <div>
                <ProjectVisualHeader project={project} />
                <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                  <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                    {project.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container-high font-mono text-label-sm text-light-on-surface dark:text-dark-on-surface"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-gutter-lg py-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant flex items-center gap-gutter-md">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline whitespace-nowrap shrink-0"
                >
                  <span>GitHub Repository</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                {project.liveDemoUrl && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-label text-label-lg text-accent hover:underline whitespace-nowrap shrink-0"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
