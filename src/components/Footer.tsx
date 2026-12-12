import { ExternalLink, Instagram } from 'lucide-react';
import { safeUrl } from '../lib/utils';
import type { LinkAction } from '../types';
import { Logo } from './Logo';

export interface FooterProps {
  name: string;
  logoUrl: string | null;
  address: string;
  hours: string;
  platforms: LinkAction[];
  instagramUrl: string;
}

export function Footer({
  name,
  logoUrl,
  address,
  hours,
  platforms,
  instagramUrl,
}: FooterProps) {
  const year = new Date().getFullYear();
  const safeInstagram = safeUrl(instagramUrl);
  const validPlatforms = platforms.filter(
    (p) => p.label.trim() && safeUrl(p.url) !== '#',
  );

  return (
    <footer className="cafe-slats-ink text-white pt-12 pb-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-8">
          <div className="space-y-4 max-w-md">
            <Logo src={logoUrl} name={name} size="md" tone="light" />
            {address ? (
              <p className="text-base text-sky leading-relaxed">{address}</p>
            ) : null}
            {hours ? (
              <p className="text-sm text-white/75">{hours}</p>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {validPlatforms.map((platform, idx) => (
              <a
                key={`${platform.label}-${idx}`}
                href={safeUrl(platform.url)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-navy hover:bg-brand text-white px-4 py-2.5 min-h-[44px] text-base font-medium transition-colors duration-200 whitespace-nowrap"
              >
                <span>{platform.label}</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            ))}

            {safeInstagram !== '#' ? (
              <a
                href={safeInstagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-navy hover:bg-brand text-white px-4 py-2.5 min-h-[44px] text-base font-medium transition-colors duration-200 whitespace-nowrap"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
                <span>Instagram</span>
              </a>
            ) : null}
          </div>
        </div>

        <div className="border-t border-white/15 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-white/75">
          <p>
            © {year}
            {name ? ` ${name}.` : ''} All rights reserved.
          </p>
          <a
            href="#top"
            className="text-sky hover:text-white underline-offset-4 hover:underline transition-colors duration-200"
          >
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
