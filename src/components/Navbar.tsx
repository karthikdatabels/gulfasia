import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/brochureData';

const NAV_LINKS = [
  { label: 'Company', href: '#about' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Products', href: '#products' },
  { label: 'Specifications', href: '#specifications' },
  { label: 'Logistics', href: '#logistics' },
];

interface NavbarProps {
  onRequestQuote: () => void;
}

export function Navbar({ onRequestQuote }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 32);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const handleQuoteClick = () => {
    setMobileOpen(false);
    onRequestQuote();
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-200 no-print ${
        scrolled || mobileOpen
          ? 'border-[#D6E0EE] bg-white shadow-sm'
          : 'border-[#D6E0EE] bg-white'
      }`}
    >
      {/* Royal blue & gold brand accent line */}
      <div
        aria-hidden="true"
        className="h-[3px] w-full bg-gradient-to-r from-[#0A3D7A] via-[#0F5BB5] to-[#D4930A]"
      />

      <div className="mx-auto flex h-[56px] max-w-[1360px] items-center justify-between gap-3 px-4 sm:h-[64px] sm:gap-6 sm:px-6 lg:h-[70px] lg:gap-8 lg:px-10 xl:h-[76px]">
        <a
          href="#top"
          className="flex min-w-0 items-center shrink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4930A]"
          aria-label={COMPANY_INFO.displayName}
        >
          {!logoFailed ? (
            <img
              src={COMPANY_INFO.logoPath}
              alt="GATE Gulf Asia Trading & Engineering logo"
              onError={() => setLogoFailed(true)}
              className="h-auto w-[215px] max-w-[calc(100vw-88px)] object-contain object-left sm:w-[260px] lg:w-[280px] xl:w-[310px]"
            />
          ) : (
            <span className="font-display text-lg font-bold tracking-tight text-[#0A3D7A] whitespace-nowrap">
              {COMPANY_INFO.shortName}
            </span>
          )}
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-8 text-[14px] font-semibold shrink-0"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 text-[#2C4563] transition-colors duration-150 hover:text-[#0A3D7A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4930A]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={handleQuoteClick}
            className="hidden sm:inline-flex h-10 items-center justify-center rounded-sm bg-[#F0B429] px-5 text-[13px] font-bold tracking-wide text-[#062B5A] transition-colors duration-150 hover:bg-[#DDA015] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A3D7A]"
          >
            Request Quote
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#CBD7E6] text-[#0A3D7A] hover:bg-[#EBF2FB] lg:hidden cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-[#D4930A]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#D6E0EE] bg-white px-5 py-5 lg:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="flex min-h-[44px] items-center border-b border-slate-100 px-1 text-sm font-semibold text-[#2C4563] hover:text-[#0A3D7A]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleQuoteClick}
              className="mt-4 flex min-h-[46px] w-full items-center justify-center rounded-sm bg-[#F0B429] px-4 py-2.5 text-sm font-bold text-[#062B5A] hover:bg-[#DDA015] cursor-pointer sm:hidden"
            >
              Request Quote
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
