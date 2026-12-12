import { useState } from 'react';
import { DEFAULT_LOGO_PATH } from '../lib/utils';

export interface LogoProps {
  src: string | null;
  name: string;
  size?: 'sm' | 'md' | 'lg';
  tone?: 'light' | 'dark';
  showName?: boolean;
}

const SIZE_CLASSES: Record<NonNullable<LogoProps['size']>, string> = {
  sm: 'h-9 w-9',
  md: 'h-11 w-11',
  lg: 'h-14 w-14',
};

export function Logo({
  src,
  name,
  size = 'md',
  tone = 'dark',
  showName = true,
}: LogoProps) {
  const [failed, setFailed] = useState(false);
  const resolvedSrc = src || DEFAULT_LOGO_PATH;
  const initial = (name.trim().charAt(0) || 'C').toUpperCase();

  return (
    <span className="inline-flex items-center gap-3 shrink-0">
      <span
        className={`${SIZE_CLASSES[size]} inline-flex items-center justify-center rounded-full overflow-hidden shrink-0 bg-white ring-1 ${
          tone === 'light' ? 'ring-white/25' : 'ring-navy/15'
        }`}
      >
        {!failed ? (
          <img
            src={resolvedSrc}
            alt={name ? `${name} logo` : 'Café logo'}
            width={56}
            height={56}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <span
            aria-hidden="true"
            className="font-display text-lg font-bold text-navy"
          >
            {initial}
          </span>
        )}
      </span>
      {showName && name ? (
        <span
          className={`font-display text-lg sm:text-xl font-bold tracking-tight whitespace-nowrap ${
            tone === 'light' ? 'text-white' : 'text-navy'
          }`}
        >
          {name}
        </span>
      ) : null}
    </span>
  );
}
