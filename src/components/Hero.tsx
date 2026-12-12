import { useState } from 'react';
import { ArrowDown, ExternalLink, Star, Utensils } from 'lucide-react';
import { DEFAULT_HEADER_BG_IMAGE } from '../lib/utils';
import { Button } from './Button';

export interface HeroProps {
  name: string;
  tagline: string;
  intro: string;
  heroImage: string;
  backgroundImage?: string;
  rating: number;
  ratingCount: number;
  orderUrl: string;
  orderLabel: string;
}

export function Hero({
  name,
  tagline,
  intro,
  heroImage,
  backgroundImage = DEFAULT_HEADER_BG_IMAGE,
  rating,
  ratingCount,
  orderUrl,
  orderLabel,
}: HeroProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [bgFailed, setBgFailed] = useState(false);
  const hasRating = rating > 0 && ratingCount > 0;
  const hasOrderLink = orderUrl !== '#';

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-navy text-white -mt-16 sm:-mt-[4.5rem] pt-28 pb-24 sm:pt-32 sm:pb-28 lg:pt-36 lg:pb-32"
    >
      {!bgFailed && backgroundImage ? (
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <img
            src={backgroundImage}
            alt=""
            width={1800}
            height={1200}
            fetchPriority="high"
            referrerPolicy="no-referrer"
            onError={() => setBgFailed(true)}
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-navy/52" />
        </div>
      ) : null}

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 flex flex-col items-start gap-5">
            <h1
              id="hero-heading"
              className="animate-hero-1 font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-bold leading-[1.1] tracking-tight text-white max-w-[17ch] [text-shadow:0_2px_16px_rgba(7,11,20,0.45)]"
            >
              {tagline}
            </h1>

            {intro ? (
              <p className="animate-hero-2 text-base sm:text-lg leading-relaxed text-white/95 max-w-[42ch] [text-shadow:0_1px_10px_rgba(7,11,20,0.45)]">
                {intro}
              </p>
            ) : null}

            <div className="animate-hero-3 flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
              <Button
                href="#menu"
                variant="secondary"
                size="lg"
                className="shadow-[0_6px_20px_rgba(7,11,20,0.25)]"
              >
                <span>See the menu</span>
                <ArrowDown className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </Button>

              {hasOrderLink ? (
                <Button
                  href={orderUrl}
                  external
                  variant="primary"
                  size="lg"
                  className="shadow-[0_6px_20px_rgba(7,11,20,0.25)]"
                >
                  <span>{orderLabel}</span>
                  <ExternalLink className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                </Button>
              ) : null}
            </div>
          </div>

          <div className="lg:col-span-6 animate-hero-4">
            <div className="relative">
              <div className="overflow-hidden rounded-[2rem] bg-ink/40 ring-1 ring-white/25 shadow-2xl aspect-[4/3] w-full">
                {!imgFailed && heroImage ? (
                  <img
                    src={heroImage}
                    alt={`Fresh burger and café food served at ${name || 'the café'}`}
                    width={1400}
                    height={1050}
                    fetchPriority="high"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div
                    role="img"
                    aria-label={`${name || 'Café'} kitchen showcase`}
                    className="h-full w-full bg-navy border border-white/15 flex flex-col items-center justify-center gap-4 p-8 text-center"
                  >
                    <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-brand text-white">
                      <Utensils className="h-8 w-8" aria-hidden="true" />
                    </span>
                    <p className="font-display text-2xl font-bold text-white">
                      {name}
                    </p>
                    {tagline ? (
                      <p className="text-base text-sky max-w-[32ch]">
                        {tagline}
                      </p>
                    ) : null}
                  </div>
                )}
              </div>

              {hasRating ? (
                <div
                  className="animate-badge-float absolute -bottom-4 right-4 sm:bottom-5 sm:right-5 rounded-2xl bg-white text-ink px-4 py-3 shadow-xl border border-navy/10 flex items-center gap-3"
                  aria-label={`Rated ${rating.toFixed(1)} out of 5 from ${ratingCount} Google reviews`}
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sky text-brand shrink-0">
                    <Star
                      className="h-5 w-5 fill-brand text-brand"
                      aria-hidden="true"
                    />
                  </span>
                  <div className="leading-tight">
                    <div className="font-display text-xl font-bold text-navy tabular-nums">
                      {rating.toFixed(1)}
                    </div>
                    <div className="text-sm font-medium text-ink/80 whitespace-nowrap">
                      {ratingCount} Google reviews
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
