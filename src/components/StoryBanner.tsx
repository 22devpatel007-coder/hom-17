import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { DEFAULT_LOGO_PATH, safeUrl } from '../lib/utils';
import type { LinkAction } from '../types';
import { Button } from './Button';
import { SectionHeading } from './SectionHeading';

export interface StoryBannerProps {
  name: string;
  about: string;
  hours: string;
  logoUrl: string | null;
  platforms: LinkAction[];
}

export function StoryBanner({
  name,
  about,
  hours,
  logoUrl,
  platforms,
}: StoryBannerProps) {
  const [logoFailed, setLogoFailed] = useState(false);
  const validPlatforms = platforms.filter(
    (platform) => platform.label.trim() && safeUrl(platform.url) !== '#',
  );

  if (!about && validPlatforms.length === 0) return null;

  const resolvedLogo = logoUrl || DEFAULT_LOGO_PATH;
  const initial = (name.trim().charAt(0) || 'H').toUpperCase();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative cafe-slats-blue text-white pt-24 pb-24 sm:pt-28 sm:pb-28 scroll-mt-20 sm:scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <div className="lg:col-span-7 space-y-6">
            <SectionHeading
              id="about-heading"
              title={name ? `About ${name}` : 'About'}
              tone="light"
            />

            {about ? (
              <p className="text-base sm:text-lg leading-relaxed text-white max-w-[60ch]">
                {about}
              </p>
            ) : null}

            {hours ? (
              <p className="text-base font-medium text-sky">{hours}</p>
            ) : null}

            {validPlatforms.length > 0 ? (
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
                {validPlatforms.map((platform, index) => (
                  <Button
                    key={`${platform.label}-${index}`}
                    href={platform.url}
                    external
                    variant={index === 0 ? 'secondary' : 'outlineLight'}
                    size="lg"
                  >
                    <span>{platform.label}</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </Button>
                ))}
              </div>
            ) : null}
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative flex items-center justify-center">
              <div className="h-44 w-44 sm:h-52 sm:w-52 rounded-full bg-white p-2.5 ring-4 ring-white/30 shadow-[0_18px_48px_rgba(7,11,20,0.32)] flex items-center justify-center overflow-hidden">
                {!logoFailed ? (
                  <img
                    src={resolvedLogo}
                    alt={name ? `${name} wall sign emblem` : 'Café emblem'}
                    width={208}
                    height={208}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setLogoFailed(true)}
                    className="h-full w-full rounded-full object-cover"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="font-display text-5xl font-bold text-navy"
                  >
                    {initial}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
