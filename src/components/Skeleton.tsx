export interface SkeletonProps {
  variant?: 'card' | 'line' | 'tab';
  count?: number;
  className?: string;
}

export function Skeleton({
  variant = 'card',
  count = 1,
  className = '',
}: SkeletonProps) {
  const items = Array.from({ length: count });

  if (variant === 'tab') {
    return (
      <div className="flex items-center gap-3 overflow-hidden" aria-hidden="true">
        {items.map((_, idx) => (
          <div
            key={idx}
            className="h-11 w-28 rounded-full bg-sky shrink-0 animate-pulse"
          />
        ))}
      </div>
    );
  }

  if (variant === 'line') {
    return (
      <div className={`space-y-3 ${className}`} aria-hidden="true">
        {items.map((_, idx) => (
          <div key={idx} className="h-5 rounded-lg bg-sky animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div
      className={`grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 ${className}`}
      aria-busy="true"
      aria-label="Loading menu items"
    >
      {items.map((_, idx) => (
        <div
          key={idx}
          className="rounded-3xl bg-white p-3.5 sm:p-4 border border-navy/10 flex flex-col gap-3"
        >
          <div className="aspect-[4/3] w-full rounded-2xl bg-sky animate-pulse" />
          <div className="h-5 w-3/4 rounded-md bg-sky animate-pulse" />
          <div className="space-y-2">
            <div className="h-4 w-full rounded-md bg-mist animate-pulse" />
            <div className="h-4 w-5/6 rounded-md bg-mist animate-pulse" />
          </div>
          <div className="mt-auto pt-2 flex items-center justify-between">
            <div className="h-6 w-16 rounded-md bg-sky animate-pulse" />
            <div className="h-10 w-20 rounded-full bg-sky animate-pulse" />
          </div>
        </div>
      ))}
    </div>
  );
}
