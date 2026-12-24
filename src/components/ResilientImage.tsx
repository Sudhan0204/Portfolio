import { useState } from 'react';
import { User } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'SR',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-light-surface-container-low dark:bg-dark-surface-container-high text-light-primary dark:text-dark-primary ${className}`}
      >
        <User className="w-6 h-6 opacity-80" aria-hidden="true" />
        <span className="font-mono text-[10px] tracking-wider mt-0.5 text-light-on-surface-variant dark:text-dark-on-surface-variant">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
