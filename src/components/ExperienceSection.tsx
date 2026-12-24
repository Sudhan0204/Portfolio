import { INTERNSHIPS_AND_EDUCATION, PRIMARY_EXPERIENCE } from '../data/portfolioData';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low"
    >
      <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin py-16 md:py-20">
        <div className="flex flex-col gap-gutter-sm mb-gutter-xl">
          <span className="font-mono text-mono-md text-accent">03 // EXPERIENCE &amp; EDUCATION</span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            Professional Experience
          </h2>
        </div>

        <div className="border-l-2 border-light-primary dark:border-dark-primary pl-gutter-lg md:pl-gutter-xl flex flex-col gap-gutter-lg">
          {/* Primary Role */}
          <div className="rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
              <div>
                <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                  {PRIMARY_EXPERIENCE.role}
                </h3>
                <p className="font-body text-body-md text-accent">{PRIMARY_EXPERIENCE.company}</p>
              </div>
              <span className="self-start px-3 py-1 rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container font-mono text-label-sm whitespace-nowrap shrink-0">
                {PRIMARY_EXPERIENCE.duration}
              </span>
            </div>

            <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant list-disc pl-5">
              {PRIMARY_EXPERIENCE.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </div>

          {/* Internships & Education Sub-section */}
          <div className="flex flex-col gap-gutter-sm pt-gutter-xs">
            <span className="font-mono text-label-sm text-accent">
              INTERNSHIPS &amp; EDUCATION
            </span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
              {INTERNSHIPS_AND_EDUCATION.map((item) => (
                <div
                  key={item.id}
                  className="rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-sm"
                >
                  <div className="flex flex-col gap-1">
                    <span className="font-mono text-label-sm text-accent">{item.duration}</span>
                    <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                      {item.title}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {item.organization}
                    </p>
                  </div>
                  {item.summary && (
                    <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant border-t border-light-outline-variant dark:border-dark-outline-variant pt-gutter-sm">
                      {item.summary}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
