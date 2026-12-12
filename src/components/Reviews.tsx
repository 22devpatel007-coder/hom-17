import { ExternalLink, Star } from 'lucide-react';
import { safeUrl } from '../lib/utils';
import type { SiteReview } from '../types';
import { Button } from './Button';
import { SectionHeading } from './SectionHeading';

export interface ReviewsProps {
  rating: number;
  ratingCount: number;
  reviews: SiteReview[];
  reviewsUrl: string;
}

export function Reviews({
  rating,
  ratingCount,
  reviews,
  reviewsUrl,
}: ReviewsProps) {
  const hasRating = rating > 0 && ratingCount > 0;
  const safeReviewsUrl = safeUrl(reviewsUrl);
  const canLeaveReview = safeReviewsUrl !== '#';

  if (!hasRating && reviews.length === 0) return null;

  const filledStars = Math.round(rating);

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="cafe-slats-sky pt-16 pb-24 sm:pt-24 sm:pb-32 scroll-mt-20 sm:scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-navy/10">
          <SectionHeading
            id="reviews-heading"
            title="What guests say"
            subtitle="Honest notes from people who stopped by."
          />

          {hasRating ? (
            <div className="flex items-center gap-4 shrink-0 self-start md:self-auto">
              <div className="font-display text-4xl sm:text-5xl font-bold text-navy tabular-nums leading-none">
                {rating.toFixed(1)}
              </div>
              <div className="space-y-1">
                <div
                  className="flex items-center gap-1"
                  aria-label={`${rating.toFixed(1)} out of 5 stars`}
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      aria-hidden="true"
                      className={`h-4 w-4 ${
                        i < filledStars
                          ? 'fill-brand text-brand'
                          : 'text-navy/25'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-base text-ink/80 tabular-nums">
                  {ratingCount} Google reviews
                </p>
              </div>
            </div>
          ) : null}
        </div>

        {reviews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-navy/10">
            {reviews.map((review, index) => (
              <figure
                key={`${review.author}-${index}`}
                className="py-8 md:py-2 md:px-10 first:pt-0 md:first:pl-0 last:pb-0 md:last:pr-0 flex flex-col justify-between gap-6"
              >
                <div className="space-y-3">
                  <span
                    aria-hidden="true"
                    className="block font-display text-5xl leading-none text-brand select-none"
                  >
                    “
                  </span>
                  <blockquote className="font-display italic text-2xl sm:text-[1.7rem] font-medium text-navy leading-snug max-w-[36ch]">
                    {review.text}
                  </blockquote>
                </div>

                <figcaption className="flex items-center gap-2 text-base">
                  <span className="font-semibold text-ink">{review.author}</span>
                  {review.when ? (
                    <>
                      <span aria-hidden="true" className="text-navy/40">
                        ·
                      </span>
                      <span className="text-navy/80">{review.when}</span>
                    </>
                  ) : null}
                </figcaption>
              </figure>
            ))}
          </div>
        ) : null}

        {canLeaveReview ? (
          <div className="pt-2">
            <Button href={safeReviewsUrl} external variant="outlineDark" size="md">
              <span>Leave a review</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
