import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../data/stakdContent';

interface NavbarProps {
  onStartProject: () => void;
}

export function Navbar({ onStartProject }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 28;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  const handleCtaClick = () => {
    setMenuOpen(false);
    onStartProject();
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        scrolled || menuOpen
          ? 'stakd-nav-glass stakd-glass-blur'
          : 'border-b border-[#8895A5]/15 bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-[72px] w-full max-w-[1360px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
        <a
          href="#home"
          onClick={handleNavClick}
          className="inline-flex shrink-0 items-center py-1 whitespace-nowrap"
          aria-label="STAKD home"
        >
          <img
            src={BRAND.logoSrc}
            alt={BRAND.logoAlt}
            width={102}
            height={32}
            className="h-7 w-auto object-contain sm:h-[30px]"
            decoding="async"
          />
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex xl:gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] font-medium tracking-[0.015em] text-[#8895A5] transition-colors duration-150 hover:text-[#B8C2CC] whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={handleCtaClick}
            className="hidden min-h-[38px] items-center rounded-[2px] border border-[#3D5A80] bg-[#3D5A80] px-4 py-2 text-[12.5px] font-semibold tracking-[0.015em] text-[#B8C2CC] transition-colors duration-150 hover:border-[#8895A5]/60 hover:bg-[#303740] lg:inline-flex whitespace-nowrap shrink-0 cursor-pointer"
          >
            Start a Project
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-[#8895A5]/30 bg-[#1C222B]/80 text-[#B8C2CC] transition-colors hover:border-[#3D5A80] hover:bg-[#303740] lg:hidden cursor-pointer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-[#8895A5]/20 bg-[#1C222B] px-5 pt-3 pb-7 sm:px-8 lg:hidden"
        >
          <div className="flex flex-col divide-y divide-[#8895A5]/16">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="flex min-h-[50px] items-center text-[15px] font-medium text-[#B8C2CC]/90 transition-colors hover:text-[#B8C2CC]"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="mt-6">
            <button
              type="button"
              onClick={handleCtaClick}
              className="flex min-h-[48px] w-full items-center justify-center rounded-[2px] border border-[#3D5A80] bg-[#3D5A80] px-5 py-3 text-[13.5px] font-semibold tracking-[0.015em] text-[#B8C2CC] transition-colors hover:border-[#8895A5]/60 hover:bg-[#303740] cursor-pointer"
            >
              Start a Project
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
