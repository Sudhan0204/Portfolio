import { ABOUT_CARDS } from '../data/portfolioData';

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low"
    >
      <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-4 flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-md text-accent">01 // ABOUT</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance">
              Engineering with clarity and restraint.
            </h2>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            {ABOUT_CARDS.map((card) => (
              <div
                key={card.kicker}
                className="rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-xs"
              >
                <span className="font-mono text-label-sm text-accent">{card.kicker}</span>
                <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface text-pretty">
                  {card.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
