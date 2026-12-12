import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { formatInrPrice, safeUrl } from '../lib/utils';
import type { MenuItem } from '../types';

export interface MenuCardProps {
  item: MenuItem;
  resolvedImageUrl: string | null;
  currency: string;
  orderUrl: string;
}

export function MenuCard({
  item,
  resolvedImageUrl,
  currency,
  orderUrl,
}: MenuCardProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const showPhoto = Boolean(resolvedImageUrl) && !imgFailed;
  const formattedPrice = formatInrPrice(item.price, currency);
  const firstLetter = (item.name.trim().charAt(0) || 'H').toUpperCase();
  const safeOrderUrl = safeUrl(orderUrl);
  const canOrder = safeOrderUrl !== '#';

  return (
    <article className="group h-full flex flex-col rounded-[1.5rem] bg-white border border-navy/10 shadow-[0_2px_12px_rgba(14,34,71,0.05)] hover:shadow-[0_14px_30px_rgba(14,34,71,0.1)] hover:border-brand/30 p-3 sm:p-4 transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-1">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1rem] bg-sky shrink-0">
        {showPhoto && resolvedImageUrl ? (
          <img
            src={resolvedImageUrl}
            alt={item.name}
            width={640}
            height={480}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
          />
        ) : (
          <div
            aria-hidden="true"
            className={`h-full w-full cafe-slats-sky ring-1 ring-inset ring-navy/10 flex flex-col items-center justify-center gap-1 px-3 text-center select-none ${
              item.isNew ? 'pt-5 sm:pt-2' : ''
            }`}
          >
            <span className="font-display text-4xl sm:text-5xl font-semibold text-navy leading-none">
              {firstLetter}
            </span>
            <span className="text-xs sm:text-sm font-medium text-navy/80 line-clamp-1 max-w-full">
              {item.name}
            </span>
          </div>
        )}

        {item.isNew ? (
          <span className="absolute top-2 left-2 sm:top-2.5 sm:left-2.5 rounded-full bg-brand text-white px-2.5 py-0.5 text-xs font-semibold leading-tight shadow-sm">
            New
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col pt-4 gap-2">
        <h4 className="font-display text-[1.05rem] sm:text-[1.15rem] font-semibold text-navy leading-snug line-clamp-2">
          {item.name}
        </h4>

        <div className="min-h-[2.9rem]">
          <p className="text-base text-ink/75 leading-snug line-clamp-2">
            {item.description?.trim() ?? ''}
          </p>
        </div>

        <div className="mt-auto pt-3.5 flex items-center justify-between gap-2 border-t border-navy/10">
          {formattedPrice ? (
            <span className="font-display text-lg sm:text-xl font-bold text-navy tabular-nums">
              {formattedPrice}
            </span>
          ) : (
            <span />
          )}

          {canOrder ? (
            <a
              href={safeOrderUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Order ${item.name}`}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-brand text-white hover:bg-navy active:bg-ink px-3.5 sm:px-4 py-2 min-h-[40px] text-sm sm:text-base font-semibold transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              <span>Order</span>
              <ExternalLink
                className="h-3.5 w-3.5 hidden sm:inline"
                strokeWidth={2}
                aria-hidden="true"
              />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
