import { Cloud, Code2, Database, Globe, Server, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory, type SkillCategoryId } from '../data/portfolioData';

interface SkillsSectionProps {
  activeCategory: SkillCategoryId | null;
  onSelectCategory: (categoryId: SkillCategoryId | null) => void;
}

function CategoryIcon({ icon }: { icon: SkillCategory['icon'] }) {
  const iconClass = 'w-5 h-5 text-accent shrink-0';
  switch (icon) {
    case 'dns':
      return <Server className={iconClass} aria-hidden="true" />;
    case 'web':
      return <Globe className={iconClass} aria-hidden="true" />;
    case 'database':
      return <Database className={iconClass} aria-hidden="true" />;
    case 'code':
      return <Code2 className={iconClass} aria-hidden="true" />;
    case 'cloud':
      return <Cloud className={iconClass} aria-hidden="true" />;
    case 'build':
      return <Wrench className={iconClass} aria-hidden="true" />;
  }
}

export function SkillsSection({ activeCategory, onSelectCategory }: SkillsSectionProps) {
  return (
    <section
      id="skills"
      className="border-b border-light-outline-variant dark:border-dark-outline-variant"
    >
      <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin py-16 md:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-sm mb-gutter-xl">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-md text-accent">02 // TECHNICAL STACK</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
              Skills &amp; Technologies
            </h2>
          </div>

          {activeCategory !== null && (
            <button
              type="button"
              onClick={() => onSelectCategory(null)}
              className="self-start sm:self-auto font-mono text-label-sm text-accent hover:underline cursor-pointer"
            >
              Clear highlight
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {SKILL_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category.id;
            return (
              <div
                key={category.id}
                onClick={() => onSelectCategory(isSelected ? null : category.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectCategory(isSelected ? null : category.id);
                  }
                }}
                aria-pressed={isSelected}
                className={`rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container border p-gutter-lg flex flex-col gap-gutter-md transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-light-primary dark:border-dark-primary ring-1 ring-light-primary dark:ring-dark-primary'
                    : 'border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary'
                }`}
              >
                <div className="flex items-center gap-gutter-sm">
                  <CategoryIcon icon={category.icon} />
                  <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                    {category.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-gutter-xs">
                  {category.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container-high font-mono text-label-sm text-light-on-surface dark:text-dark-on-surface"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
