import { useState } from 'react';
import { ArrowDown, Download, Mail } from 'lucide-react';
import { PAVILION_LAYERS, PROFILE, type SkillCategoryId } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  activeSkillCategory: SkillCategoryId | null;
  onSelectStratum: (categoryId: SkillCategoryId) => void;
}

export function HeroSection({ activeSkillCategory, onSelectStratum }: HeroSectionProps) {
  const [hoveredCategory, setHoveredCategory] = useState<SkillCategoryId | null>(null);

  const displayedCategoryId = hoveredCategory ?? activeSkillCategory ?? 'backend';
  const activeLayer =
    PAVILION_LAYERS.find((layer) => layer.categoryId === displayedCategoryId) ?? PAVILION_LAYERS[0];

  return (
    <section id="hero" className="border-b border-light-outline-variant dark:border-dark-outline-variant">
      <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          {/* Left: Recruiter-Clear Intro */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div className="flex items-center gap-gutter-md">
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-tl-lg rounded-br-lg rounded-tr-sm rounded-bl-sm overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant shadow-sm shrink-0">
                <ResilientImage
                  src={PROFILE.portraitPath}
                  alt="Portrait of Sudharsan R, Junior Software Engineer"
                  fallbackTitle="SR"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-mono text-label-sm text-accent">
                  {PROFILE.statusKicker}
                </span>
                <span className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                  {PROFILE.name}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance">
                {PROFILE.headline}
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
                {PROFILE.bio}
              </p>
            </div>

            {/* Primary CTA Row */}
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
              >
                <span>View Projects</span>
                <ArrowDown className="w-[18px] h-[18px]" aria-hidden="true" />
              </a>

              <a
                id="hero-resume-btn"
                href={PROFILE.resumeHref}
                download="Sudharsan-R-Resume.pdf"
                className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-label text-label-lg hover:border-light-primary dark:hover:border-dark-primary transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-[18px] h-[18px]" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3 rounded-full text-accent font-label text-label-lg hover:underline whitespace-nowrap shrink-0"
              >
                <span>Contact Me</span>
              </a>
            </div>

            {/* Social Icons Row */}
            <div className="flex items-center gap-gutter-md pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant">
              <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                CONNECT
              </span>
              <div className="flex items-center gap-gutter-sm">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  title="LinkedIn — Sudharsan R"
                  className="w-9 h-9 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-center text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary transition-colors"
                >
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect width="4" height="12" x="2" y="9" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  title="GitHub — Sudhan0204"
                  className="w-9 h-9 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-center text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary transition-colors"
                >
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                    <path d="M9 18c-4.51 2-5-2-7-2" />
                  </svg>
                </a>
                <a
                  href={PROFILE.emailHref}
                  aria-label="Email Sudharsan R"
                  title={`Email ${PROFILE.email}`}
                  className="w-9 h-9 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-center text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Subtle 3D Topographical Pavilion (6 Stack Strata) */}
          <div className="lg:col-span-5">
            <div className="rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-lg md:p-gutter-xl pavilion-3d-stage">
              <div className="flex items-center justify-between mb-gutter-md">
                <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  3D TOPOGRAPHICAL PAVILION
                </span>
                <span className="font-mono text-label-sm text-accent">6 STRATA</span>
              </div>

              <div
                className="pavilion-3d-stack flex flex-col gap-2 py-2"
                onMouseLeave={() => setHoveredCategory(null)}
              >
                {PAVILION_LAYERS.map((layer) => {
                  const isHighlighted =
                    hoveredCategory !== null
                      ? hoveredCategory === layer.categoryId
                      : activeSkillCategory !== null
                        ? activeSkillCategory === layer.categoryId
                        : layer.accentTone === 'solid-primary';

                  return (
                    <button
                      key={layer.code}
                      type="button"
                      onMouseEnter={() => setHoveredCategory(layer.categoryId)}
                      onFocus={() => setHoveredCategory(layer.categoryId)}
                      onClick={() => onSelectStratum(layer.categoryId)}
                      className={`pavilion-layer text-left rounded-lg px-gutter-md py-2.5 flex items-center justify-between shadow-sm cursor-pointer ${layer.indentClass} ${
                        isHighlighted
                          ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border border-transparent'
                          : 'bg-light-surface-container-lowest dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary'
                      }`}
                    >
                      <span className="font-title text-title-md">{layer.label}</span>
                      <span
                        className={`font-mono text-label-sm ${
                          isHighlighted
                            ? 'opacity-90'
                            : layer.accentTone === 'accent'
                              ? 'text-accent'
                              : 'text-light-primary dark:text-dark-primary'
                        }`}
                      >
                        {layer.code}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Stratum Tech Mapping */}
              <div className="mt-gutter-md pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-1">
                <span className="font-mono text-mono-sm text-accent">
                  {activeLayer.code} · {activeLayer.label.toUpperCase()}
                </span>
                <p className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant leading-relaxed">
                  {activeLayer.technologies}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
