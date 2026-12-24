import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ContactSection } from './components/ContactSection';
import { PROFILE, type SkillCategoryId } from './data/portfolioData';

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem('portfolio_theme') === 'dark';
    } catch {
      return false;
    }
  });

  const [activeSkillCategory, setActiveSkillCategory] = useState<SkillCategoryId | null>(null);

  useEffect(() => {
    const html = document.documentElement;
    if (isDark) {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
    try {
      localStorage.setItem('portfolio_theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [isDark]);

  const handleSelectStratum = (categoryId: SkillCategoryId) => {
    setActiveSkillCategory(categoryId);
    const skillsEl = document.getElementById('skills');
    if (skillsEl) {
      skillsEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface transition-colors duration-state-change">
      <Header isDark={isDark} onToggleTheme={() => setIsDark((prev) => !prev)} />

      <main className="flex-1">
        <HeroSection
          activeSkillCategory={activeSkillCategory}
          onSelectStratum={handleSelectStratum}
        />
        <AboutSection />
        <SkillsSection
          activeCategory={activeSkillCategory}
          onSelectCategory={setActiveSkillCategory}
        />
        <ExperienceSection />
        <ProjectsSection />
        <ContactSection />
      </main>

      <footer className="border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin py-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
          <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            © 2026 Sudharsan R. All rights reserved.
          </span>
          <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {PROFILE.location}
          </span>
        </div>
      </footer>
    </div>
  );
}
