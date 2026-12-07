import React, { useState } from 'react';
import { Gift, QrCode, Store, TreePalm, Users } from 'lucide-react';
import { Language, UI_COPY } from '../data/liwaData';

interface MobileBottomNavProps {
  lang: Language;
  onNavigate?: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  lang,
  onNavigate,
}) => {
  const [activeHref, setActiveHref] = useState('#farmers');

  const items = [
    { href: '#farmers', label: UI_COPY.bottomNav.farms[lang], Icon: Users },
    { href: '#store', label: UI_COPY.bottomNav.store[lang], Icon: Store },
    { href: '#adopt', label: UI_COPY.bottomNav.adopt[lang], Icon: TreePalm },
    { href: '#corporate', label: UI_COPY.bottomNav.gifts[lang], Icon: Gift },
    { href: '#qr-card', label: UI_COPY.bottomNav.qr[lang], Icon: QrCode },
  ];

  return (
    <nav
      aria-label={lang === 'ar' ? 'شريط التنقل السفلي' : 'Mobile App Navigation'}
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#2C1E16]/12 shadow-[0_-4px_16px_rgba(44,30,22,0.06)]"
    >
      <div className="grid grid-cols-5 h-14">
        {items.map(({ href, label, Icon }) => {
          const isActive = activeHref === href;
          return (
            <a
              key={href}
              href={href}
              onClick={() => {
                setActiveHref(href);
                onNavigate?.();
              }}
              className={`flex flex-col items-center justify-center min-h-[48px] px-1 transition-colors whitespace-nowrap ${
                isActive
                  ? 'text-[#1E4620] font-bold'
                  : 'text-[#6B584C] hover:text-[#2C1E16] font-medium'
              }`}
            >
              <Icon
                className={`w-5 h-5 ${isActive ? 'text-[#D97706]' : ''}`}
                aria-hidden="true"
              />
              <span className="text-[10px] leading-tight mt-0.5 truncate max-w-full">
                {label}
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
};
