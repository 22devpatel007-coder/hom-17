export interface SectionHeadingProps {
  id?: string;
  title: string;
  subtitle?: string | null;
  align?: 'left' | 'center';
  tone?: 'dark' | 'light';
}

export function SectionHeading({
  id,
  title,
  subtitle,
  align = 'left',
  tone = 'dark',
}: SectionHeadingProps) {
  const alignClasses =
    align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';
  const titleColor = tone === 'light' ? 'text-white' : 'text-navy';
  const subtitleColor = tone === 'light' ? 'text-sky' : 'text-ink/80';

  return (
    <div className={`flex flex-col gap-3 max-w-[68ch] ${alignClasses}`}>
      <h2
        id={id}
        className={`font-display text-3xl sm:text-4xl font-bold tracking-tight leading-tight ${titleColor}`}
      >
        {title}
      </h2>
      {subtitle ? (
        <p className={`text-base sm:text-lg leading-relaxed ${subtitleColor}`}>
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
