import React from 'react';
import { ShoppingBag, Globe } from 'lucide-react';
import { Language, UI_COPY } from '../data/liwaData';
import { LiwaLogoSvg } from './SvgArtwork';

interface HeaderProps {
  lang: Language;
  onToggleLang: () => void;
  cartCount: number;
  onOpenCart: () => void;
  onNavigateSection?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  onToggleLang,
  cartCount,
  onOpenCart,
  onNavigateSection,
}) => {
  const navItems = [
    { href: '#farmers', label: UI_COPY.nav.farmers[lang] },
    { href: '#store', label: UI_COPY.nav.store[lang] },
    { href: '#adopt', label: UI_COPY.nav.adopt[lang] },
    { href: '#corporate', label: UI_COPY.nav.corporate[lang] },
    { href: '#qr-card', label: UI_COPY.nav.qr[lang] },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#FAF6F0]/95 backdrop-blur-md border-b border-[#2C1E16]/10">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-14 lg:h-16 flex items-center justify-between gap-2 sm:gap-4 lg:gap-8">
        {/* Slim Brand Zone: single line, zero wrapping on 375px mobile */}
        <a
          href="#top"
          onClick={onNavigateSection}
          className="flex items-center gap-2 whitespace-nowrap min-w-0 shrink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E4620] rounded-lg"
        >
          <LiwaLogoSvg className="w-8 h-8 lg:w-9 lg:h-9 shrink-0" />
          <span className="font-display text-base sm:text-lg lg:text-xl font-bold tracking-tight text-[#2C1E16] truncate">
            {lang === 'ar' ? 'رابط حصاد ليوا' : 'Liwa Harvest Link'}
            <span className="hidden lg:inline">
              <span className="mx-1.5 text-[#D97706] font-normal" aria-hidden="true">
                |
              </span>
              <span className="font-semibold text-[#1E4620]">
                {lang === 'ar' ? 'Liwa Harvest Link' : 'رابط حصاد ليوا'}
              </span>
            </span>
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav
          aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Main Navigation'}
          className="hidden xl:flex items-center gap-6 text-sm font-medium text-[#5A463A]"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={onNavigateSection}
              className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#D97706] hover:text-[#1E4620] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E4620]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Compact Actions Zone */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 min-h-[38px] lg:min-h-[40px] rounded-full sm:rounded-lg border border-[#2C1E16]/15 bg-white/90 hover:bg-white text-xs font-semibold text-[#2C1E16] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E4620]"
            aria-label={lang === 'en' ? 'Switch to Arabic' : 'التبديل إلى الإنجليزية'}
          >
            <Globe className="w-3.5 h-3.5 text-[#D97706]" aria-hidden="true" />
            <span>{lang === 'en' ? 'عربي / EN' : 'EN / عربي'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 min-h-[38px] lg:min-h-[40px] rounded-xl bg-[#1E4620] hover:bg-[#173719] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706]"
            aria-label={UI_COPY.cartLabel[lang]}
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">{UI_COPY.cartLabel[lang]}</span>
            <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded bg-[#D97706] text-white text-xs font-bold tabular-nums">
              {cartCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
