import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from './Button';
import { Logo } from './Logo';

export interface HeaderProps {
  name: string;
  logoUrl: string | null;
  orderUrl: string;
  orderLabel: string;
}

const NAV_LINKS = [
  { label: 'Menu', href: '#menu' },
  { label: 'About', href: '#about' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Visit', href: '#visit' },
] as const;

export function Header({ name, logoUrl, orderUrl, orderLabel }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const hasOrderLink = orderUrl !== '#';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isLightBar = scrolled || mobileOpen;

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        isLightBar
          ? 'bg-white/95 backdrop-blur-md border-b border-navy/10 shadow-[0_1px_10px_rgba(7,11,20,0.06)]'
          : 'cafe-slats-header backdrop-blur-sm border-b border-white/20 shadow-[0_2px_14px_rgba(7,11,20,0.18)]'
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-16 sm:h-[4.5rem] flex items-center justify-between gap-4 sm:gap-8">
        <a
          href="#top"
          className="rounded-full focus-visible:outline-3 focus-visible:outline-brand"
          aria-label={name ? `${name} home` : 'Home'}
        >
          <Logo
            src={logoUrl}
            name={name}
            size="sm"
            tone={isLightBar ? 'dark' : 'light'}
          />
        </a>

        <nav
          aria-label="Main navigation"
          className="hidden md:flex items-center gap-8"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-base font-medium underline-offset-4 hover:underline transition-colors duration-200 whitespace-nowrap shrink-0 ${
                isLightBar
                  ? 'text-ink hover:text-brand'
                  : 'text-white hover:text-sky'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {hasOrderLink ? (
            <Button
              href={orderUrl}
              external
              variant={isLightBar ? 'primary' : 'secondary'}
              size="sm"
              className="sm:px-5"
            >
              {orderLabel}
            </Button>
          ) : null}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`md:hidden inline-flex items-center justify-center h-11 w-11 rounded-full border transition-colors duration-200 cursor-pointer ${
              isLightBar
                ? 'border-navy/15 text-navy hover:bg-sky'
                : 'border-white/30 text-white hover:bg-white/15'
            }`}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="md:hidden bg-white border-t border-navy/10 px-4 py-4 shadow-lg"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-2xl px-4 py-3 text-base font-medium text-ink hover:bg-sky hover:text-navy transition-colors duration-200"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
