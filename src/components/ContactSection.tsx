import { useState } from 'react';
import { Check, Copy, ExternalLink, MapPin, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(PROFILE.email).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <section
      id="contact"
      className="bg-light-surface-container-low dark:bg-dark-surface-container-low"
    >
      <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin py-16 md:py-20">
        <div className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-xl flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-md text-accent">05 // CONTACT</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance">
              Let&apos;s build reliable software together.
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Reach out directly by email or phone, or connect on LinkedIn and GitHub.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md pt-1 font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </span>
              <a
                href={PROFILE.phoneHref}
                className="inline-flex items-center gap-1.5 hover:text-light-primary dark:hover:text-dark-primary transition-colors"
              >
                <Phone className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                <span>{PROFILE.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-gutter-sm shrink-0">
            <div className="flex items-center justify-between gap-gutter-sm px-gutter-md py-2.5 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant">
              <a
                href={PROFILE.emailHref}
                id="contact-email-text"
                className="font-mono text-mono-md text-light-on-surface dark:text-dark-on-surface hover:text-light-primary dark:hover:text-dark-primary transition-colors"
              >
                {copied ? 'Copied to clipboard' : PROFILE.email}
              </a>
              <button
                id="contact-copy-btn"
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="text-accent hover:opacity-80 cursor-pointer p-1"
              >
                {copied ? (
                  <Check className="w-[18px] h-[18px]" aria-hidden="true" />
                ) : (
                  <Copy className="w-[18px] h-[18px]" aria-hidden="true" />
                )}
              </button>
            </div>

            <div className="flex items-center justify-end gap-gutter-md px-1">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline whitespace-nowrap shrink-0"
              >
                <span>LinkedIn</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline whitespace-nowrap shrink-0"
              >
                <span>GitHub</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
