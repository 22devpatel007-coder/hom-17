import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { safeUrl } from '../lib/utils';

export type ButtonVariant = 'primary' | 'secondary' | 'outlineLight' | 'outlineDark';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface SharedButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

export type ButtonAsButton = SharedButtonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
    external?: undefined;
  };

export type ButtonAsLink = SharedButtonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
    href: string;
    external?: boolean;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const BASE_CLASSES =
  'inline-flex items-center justify-center gap-2 rounded-full font-sans font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed';

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: 'bg-brand text-white hover:bg-navy active:bg-ink',
  secondary: 'bg-white text-navy hover:bg-sky active:bg-mist',
  outlineLight:
    'border-2 border-white/80 text-white bg-navy hover:bg-white hover:text-navy',
  outlineDark:
    'border border-navy/25 text-navy bg-white hover:bg-sky hover:border-brand',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-base min-h-[40px]',
  md: 'px-6 py-2.5 text-base min-h-[44px]',
  lg: 'px-7 py-3 text-base min-h-[48px]',
};

export function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    size = 'md',
    className = '',
    children,
    ...rest
  } = props;

  const classes = `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`.trim();

  if ('href' in props && props.href !== undefined) {
    const { href, external, ...anchorRest } = rest as Omit<
      ButtonAsLink,
      keyof SharedButtonProps
    > & { href: string; external?: boolean };

    const isHashLink = href.startsWith('#');
    const resolvedHref = isHashLink ? href : safeUrl(href);

    if (external) {
      return (
        <a
          href={resolvedHref}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          {...anchorRest}
        >
          {children}
        </a>
      );
    }

    return (
      <a href={resolvedHref} className={classes} {...anchorRest}>
        {children}
      </a>
    );
  }

  const buttonRest = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button
      type={buttonRest.type ?? 'button'}
      className={classes}
      {...buttonRest}
    >
      {children}
    </button>
  );
}
