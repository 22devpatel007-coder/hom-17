import { useEffect } from 'react';
import { CategoryMenu } from './components/CategoryMenu';
import { EnquiryForm } from './components/EnquiryForm';
import { FeatureStrip } from './components/FeatureStrip';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Reviews } from './components/Reviews';
import { Skeleton } from './components/Skeleton';
import { StoryBanner } from './components/StoryBanner';
import { VisitSection } from './components/VisitSection';
import { WaveDivider } from './components/WaveDivider';
import { SiteProvider, useSite } from './lib/site';
import { buildRestaurantJsonLd } from './lib/utils';

function CafeSeoSync() {
  const { data, heroImageUrl } = useSite();

  useEffect(() => {
    if (!data) return;

    const { cafe } = data;
    if (cafe.name) {
      document.title = cafe.tagline
        ? `${cafe.name} — ${cafe.tagline}`
        : cafe.name;
    }

    const descriptionText =
      cafe.intro ||
      `${cafe.name}${cafe.address ? ` in ${cafe.address}` : ''}${
        cafe.hours ? `. Open ${cafe.hours}.` : ''
      }`;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && descriptionText) {
      metaDesc.setAttribute('content', descriptionText);
    }

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle && cafe.name) {
      ogTitle.setAttribute('content', document.title);
    }

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc && descriptionText) {
      ogDesc.setAttribute('content', descriptionText);
    }

    const jsonLd = buildRestaurantJsonLd(
      data,
      heroImageUrl,
      window.location.origin + window.location.pathname,
    );

    const scriptId = 'cafe-structured-data';
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(jsonLd);
  }, [data, heroImageUrl]);

  return null;
}

function CafePage() {
  const {
    data,
    status,
    error,
    orderUrl,
    orderLabel,
    heroImageUrl,
    retry,
    resolveAssetUrl,
  } = useSite();

  const cafe = data?.cafe;
  const links = data?.links;
  const logoUrl = resolveAssetUrl(cafe?.logoUrl);

  return (
    <div className="min-h-screen flex flex-col bg-white text-ink">
      <a
        href="#menu"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-brand focus:text-white focus:px-5 focus:py-2.5 focus:font-semibold"
      >
        Skip to menu
      </a>

      <CafeSeoSync />

      <Header
        name={cafe?.name ?? ''}
        logoUrl={logoUrl}
        orderUrl={orderUrl}
        orderLabel={orderLabel}
      />

      <main className="flex-1">
        {cafe ? (
          <Hero
            name={cafe.name}
            tagline={cafe.tagline}
            intro={cafe.intro}
            heroImage={heroImageUrl}
            rating={cafe.rating}
            ratingCount={cafe.ratingCount}
            orderUrl={orderUrl}
            orderLabel={orderLabel}
          />
        ) : (
          <section
            aria-label="Loading café overview"
            className="bg-navy text-white py-16 sm:py-20"
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-4">
                <Skeleton variant="line" count={3} className="opacity-30" />
              </div>
              <div className="lg:col-span-6">
                <div className="aspect-[4/3] w-full rounded-[2rem] bg-white/10 animate-pulse" />
              </div>
            </div>
          </section>
        )}

        <WaveDivider
          from="transparent"
          to="white"
          className="-mt-10 sm:-mt-14 md:-mt-16 relative z-20"
        />

        {data?.features?.length ? (
          <FeatureStrip features={data.features} />
        ) : null}

        <WaveDivider from="white" to="mist" flip />

        <CategoryMenu
          status={status}
          error={error}
          categories={data?.categories ?? []}
          currency={cafe?.currency ?? 'INR'}
          orderUrl={orderUrl}
          resolveAssetUrl={resolveAssetUrl}
          onRetry={retry}
        />

        {cafe && (cafe.about || (links?.platforms?.length ?? 0) > 0) ? (
          <>
            <WaveDivider
              from="transparent"
              to="mist"
              invertY
              className="relative z-20 -mb-10 sm:-mb-14 md:-mb-16"
            />
            <StoryBanner
              name={cafe.name}
              about={cafe.about}
              hours={cafe.hours}
              logoUrl={logoUrl}
              platforms={links?.platforms ?? []}
            />
            <WaveDivider
              from="transparent"
              to="sky"
              flip
              className="-mt-10 sm:-mt-14 md:-mt-16 relative z-20"
            />
          </>
        ) : (
          <WaveDivider from="mist" to="sky" />
        )}

        {cafe ? (
          <Reviews
            rating={cafe.rating}
            ratingCount={cafe.ratingCount}
            reviews={data?.reviews ?? []}
            reviewsUrl={links?.reviews ?? ''}
          />
        ) : null}

        {cafe ? (
          <>
            <WaveDivider
              from="transparent"
              to="mist"
              className="-mt-10 sm:-mt-14 md:-mt-16 relative z-20"
            />
            <VisitSection
              name={cafe.name}
              address={cafe.address}
              hours={cafe.hours}
              phone={cafe.phone}
              whatsapp={links?.whatsapp ?? ''}
              directionsUrl={links?.directions ?? ''}
              instagramUrl={links?.instagram ?? ''}
            />
            <WaveDivider from="mist" to="white" flip />
          </>
        ) : null}

        <EnquiryForm
          cafeName={cafe?.name ?? ''}
          whatsapp={links?.whatsapp ?? ''}
        />

        <WaveDivider from="white" to="ink" />
      </main>

      <Footer
        name={cafe?.name ?? ''}
        logoUrl={logoUrl}
        address={cafe?.address ?? ''}
        hours={cafe?.hours ?? ''}
        platforms={links?.platforms ?? []}
        instagramUrl={links?.instagram ?? ''}
      />
    </div>
  );
}

export default function App() {
  return (
    <SiteProvider>
      <CafePage />
    </SiteProvider>
  );
}
