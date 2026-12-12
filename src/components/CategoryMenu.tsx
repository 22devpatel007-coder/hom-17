import { useMemo, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import type { FetchStatus } from '../lib/site';
import { getPopularItems } from '../lib/utils';
import type { MenuCategory } from '../types';
import { Button } from './Button';
import { MenuCard } from './MenuCard';
import { SectionHeading } from './SectionHeading';
import { Skeleton } from './Skeleton';

export interface CategoryMenuProps {
  status: FetchStatus;
  error: string | null;
  categories: MenuCategory[];
  currency: string;
  orderUrl: string;
  resolveAssetUrl: (url: string | null | undefined) => string | null;
  onRetry: () => void;
}

const MOST_LOVED_TAB_ID = '__most_loved__';

export function CategoryMenu({
  status,
  error,
  categories,
  currency,
  orderUrl,
  resolveAssetUrl,
  onRetry,
}: CategoryMenuProps) {
  const [selectedTab, setSelectedTab] = useState<string>(MOST_LOVED_TAB_ID);

  const popularItems = useMemo(() => getPopularItems(categories), [categories]);

  const activeCategory = useMemo(() => {
    if (selectedTab === MOST_LOVED_TAB_ID) return null;
    return categories.find((cat) => cat.id === selectedTab) ?? null;
  }, [categories, selectedTab]);

  // If the previously selected category disappears after a retry, return to Most loved.
  const effectiveTab =
    selectedTab !== MOST_LOVED_TAB_ID && !activeCategory
      ? MOST_LOVED_TAB_ID
      : selectedTab;

  const isMostLoved = effectiveTab === MOST_LOVED_TAB_ID;
  const visibleItems = isMostLoved ? popularItems : activeCategory?.items ?? [];

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="bg-mist py-16 sm:py-20 scroll-mt-20 sm:scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
        <SectionHeading
          id="menu-heading"
          title="Our menu"
          subtitle="Start with what regulars order most, or browse every category."
        />

        {status === 'loading' ? (
          <div className="space-y-6">
            <Skeleton variant="tab" count={5} />
            <div className="rounded-[2rem] bg-sky p-5 sm:p-8">
              <Skeleton variant="card" count={4} />
            </div>
          </div>
        ) : null}

        {status === 'error' ? (
          <div
            role="alert"
            className="rounded-[2rem] bg-white border border-navy/15 p-8 sm:p-10 text-center flex flex-col items-center gap-4 max-w-xl mx-auto"
          >
            <h3 className="font-display text-2xl font-bold text-navy">
              Could not load the menu
            </h3>
            <p className="text-base text-ink/80 max-w-[46ch]">
              {error || 'Something went wrong while fetching today’s menu. Please try again.'}
            </p>
            <Button onClick={onRetry} variant="primary" size="md">
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              <span>Try again</span>
            </Button>
          </div>
        ) : null}

        {status === 'ready' ? (
          <div className="space-y-6">
            {categories.length > 0 ? (
              <div
                role="group"
                aria-label="Menu categories"
                className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 sm:mx-0 sm:px-0"
              >
                <button
                  type="button"
                  aria-pressed={isMostLoved}
                  onClick={() => setSelectedTab(MOST_LOVED_TAB_ID)}
                  className={`rounded-full px-5 py-2.5 min-h-[44px] text-base font-semibold whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer ${
                    isMostLoved
                      ? 'bg-brand text-white shadow-[0_4px_14px_rgba(47,99,217,0.3)]'
                      : 'bg-white text-navy border border-navy/15 hover:border-brand/40 hover:bg-sky'
                  }`}
                >
                  Most loved
                </button>

                {categories.map((category) => {
                  const isActive = effectiveTab === category.id;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setSelectedTab(category.id)}
                      className={`rounded-full px-5 py-2.5 min-h-[44px] text-base font-semibold whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer ${
                        isActive
                          ? 'bg-brand text-white shadow-[0_4px_14px_rgba(47,99,217,0.3)]'
                          : 'bg-white text-navy border border-navy/15 hover:border-brand/40 hover:bg-sky'
                      }`}
                    >
                      {category.name}
                    </button>
                  );
                })}
              </div>
            ) : null}

            <div
              key={effectiveTab}
              className={`animate-menu-fade rounded-[2rem] p-5 sm:p-9 ${
                isMostLoved
                  ? 'cafe-slats-sky border border-navy/10'
                  : 'bg-white border border-navy/10'
              }`}
            >
              <div className="mb-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
                <div className="space-y-1">
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-navy">
                    {isMostLoved ? 'Most loved' : activeCategory?.name}
                  </h3>
                  {isMostLoved && visibleItems.length > 0 ? (
                    <p className="text-base text-ink/80 max-w-[60ch]">
                      House favorites regulars keep coming back for.
                    </p>
                  ) : activeCategory?.description ? (
                    <p className="text-base text-ink/80 max-w-[60ch]">
                      {activeCategory.description}
                    </p>
                  ) : null}
                </div>

                {visibleItems.length > 0 ? (
                  <p className="text-sm font-medium text-navy/80 tabular-nums shrink-0">
                    {visibleItems.length}{' '}
                    {visibleItems.length === 1 ? 'item' : 'items'}
                  </p>
                ) : null}
              </div>

              {visibleItems.length > 0 ? (
                <div
                  data-testid="menu-grid"
                  className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6"
                >
                  {visibleItems.map((item) => (
                    <MenuCard
                      key={item.id}
                      item={item}
                      resolvedImageUrl={resolveAssetUrl(item.imageUrl)}
                      currency={currency}
                      orderUrl={orderUrl}
                    />
                  ))}
                </div>
              ) : (
                <div className="rounded-3xl bg-white border border-navy/10 py-14 px-6 flex flex-col items-center justify-center gap-3 text-center">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-sky text-brand"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-6 w-6"
                    >
                      <path d="M4 10h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-5Z" />
                      <path d="M16 11h2a2.5 2.5 0 0 1 0 5h-2" />
                      <path d="M7 6c0-1 .8-1.5.8-2.5" />
                      <path d="M11 6c0-1 .8-1.5.8-2.5" />
                    </svg>
                  </span>
                  <p className="font-display text-xl font-semibold text-navy">
                    Nothing here yet. Check back soon.
                  </p>
                </div>
              )}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
