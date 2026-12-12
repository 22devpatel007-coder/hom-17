import type { FeatureIconName, SiteFeature } from '../types';

export interface FeatureStripProps {
  features: SiteFeature[];
}

function FeatureIcon({ name }: { name: FeatureIconName }) {
  const shared = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className: 'h-6 w-6 text-brand',
    'aria-hidden': true as const,
  };

  switch (name) {
    case 'flame':
      return (
        <svg {...shared}>
          <path d="M12 3c.7 2.8 3.6 4.4 4.8 7.1A5.8 5.8 0 0 1 12 21a5.8 5.8 0 0 1-5.8-5.8c0-2.6 1.7-4.7 3.2-6.4.4 1.3 1.4 2.1 2.2 2.4-.5-2.1-.6-5.2.4-8.2Z" />
        </svg>
      );
    case 'coffee':
      return (
        <svg {...shared}>
          <path d="M4 10h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-5Z" />
          <path d="M16 11h2a2.5 2.5 0 0 1 0 5h-2" />
          <path d="M7 6c0-1 .8-1.5.8-2.5" />
          <path d="M11 6c0-1 .8-1.5.8-2.5" />
        </svg>
      );
    case 'heart':
      return (
        <svg {...shared}>
          <path d="M12 20s-7.5-4.7-7.5-10.2A4.3 4.3 0 0 1 12 6.8a4.3 4.3 0 0 1 7.5 3c0 5.5-7.5 10.2-7.5 10.2Z" />
        </svg>
      );
    case 'smile':
      return (
        <svg {...shared}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      );
    default:
      return (
        <svg {...shared}>
          <circle cx="12" cy="12" r="9" />
        </svg>
      );
  }
}

export function FeatureStrip({ features }: FeatureStripProps) {
  if (!features.length) return null;

  return (
    <section aria-label="Highlights" className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-navy/10">
          {features.map((feature, index) => (
            <div
              key={`${feature.title}-${index}`}
              className="flex flex-col items-center text-center gap-3 py-7 sm:py-6 lg:py-2 sm:px-6 lg:px-7 first:pt-0 lg:first:pl-0 last:pb-0 lg:last:pr-0"
            >
              <span className="inline-flex h-13 w-13 items-center justify-center rounded-full bg-sky">
                <FeatureIcon name={feature.icon} />
              </span>
              <h3 className="font-display text-xl font-bold text-navy">
                {feature.title}
              </h3>
              <p className="text-base leading-relaxed text-ink/80 max-w-[26ch]">
                {feature.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
