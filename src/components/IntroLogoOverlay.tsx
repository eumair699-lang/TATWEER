import React, { useEffect, useState } from 'react';
import { ChevronDown, Globe } from 'lucide-react';
import { Language } from '../data/liwaData';

interface IntroLogoOverlayProps {
  lang: Language;
  onToggleLang: () => void;
}

export const IntroLogoOverlay: React.FC<IntroLogoOverlayProps> = ({
  lang,
  onToggleLang,
}) => {
  const [isExiting, setIsExiting] = useState(false);
  const [isUnmounted, setIsUnmounted] = useState(false);

  useEffect(() => {
    if (isUnmounted) return;

    const triggerReveal = () => {
      setIsExiting(true);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === 'ArrowDown' ||
        e.key === 'PageDown' ||
        e.key === ' ' ||
        e.key === 'Enter'
      ) {
        triggerReveal();
      }
    };

    window.addEventListener('wheel', triggerReveal, { passive: true });
    window.addEventListener('touchmove', triggerReveal, { passive: true });
    window.addEventListener('scroll', triggerReveal, { passive: true });
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('wheel', triggerReveal);
      window.removeEventListener('touchmove', triggerReveal);
      window.removeEventListener('scroll', triggerReveal);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isUnmounted]);

  useEffect(() => {
    if (!isExiting) return;
    const timer = window.setTimeout(() => {
      setIsUnmounted(true);
    }, 620);
    return () => window.clearTimeout(timer);
  }, [isExiting]);

  if (isUnmounted) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-between px-6 py-8 bg-[#FAF6F0] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isExiting
          ? 'opacity-0 -translate-y-6 pointer-events-none'
          : 'opacity-100 translate-y-0'
      }`}
      aria-hidden={isExiting}
    >
      {/* Top right language switch during intro */}
      <div className="w-full max-w-7xl flex justify-end">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleLang();
          }}
          className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg border border-[#2C1E16]/15 bg-white/80 hover:bg-white text-xs sm:text-sm font-semibold text-[#2C1E16] transition-colors cursor-pointer"
        >
          <Globe className="w-4 h-4 text-[#D97706]" aria-hidden="true" />
          <span>{lang === 'en' ? 'EN / عربي' : 'عربي / EN'}</span>
        </button>
      </div>

      {/* Centered Animated SVG Logo + Bilingual Brand Lockup */}
      <div className="flex flex-col items-center text-center max-w-xl my-auto">
        <div className="mb-6 p-5 rounded-3xl bg-white/75 border border-[#D97706]/25 shadow-sm">
          <svg
            viewBox="0 0 48 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-28 h-28 sm:w-36 sm:h-36"
            role="img"
            aria-label="Liwa Harvest Link animated emblem"
          >
            {/* Animated Golden Desert Sun */}
            <circle
              cx="24"
              cy="20"
              r="8.5"
              fill="#D97706"
              fillOpacity="0.9"
              className="animate-liwa-sun"
            />
            {/* Animated Heritage Arch */}
            <path
              d="M8 38V24C8 15.1634 15.1634 8 24 8C32.8366 8 40 15.1634 40 24V38"
              fill="#D97706"
              fillOpacity="0.12"
              stroke="#D97706"
              strokeWidth="2.2"
              strokeLinecap="round"
              className="animate-liwa-arch"
            />
            {/* Horizon Dune */}
            <path
              d="M7 38C13 35.2 19 35.2 24 37.5C29 39.8 35 37.2 41 38"
              stroke="#2C1E16"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            {/* Animated Date Palm Silhouette */}
            <g className="animate-liwa-palm">
              <path
                d="M24 37.5C23.8 31.5 24.4 26 25.2 21.5"
                stroke="#1E4620"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <path
                d="M25.2 21.5C21.5 18 16.5 18.2 13.5 21M25.2 21.5C21 15.5 16.8 14 14 14.8M25.2 21.5C25.5 15.5 28.5 12.8 32 13M25.2 21.5C29.5 17.5 34.5 18.2 37 21.2M25.2 21.5C28.8 21.2 32.5 23 34.5 25.5M25.2 21.5C21.2 21.5 17.5 23.2 15.8 25.8"
                stroke="#1E4620"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          </svg>
        </div>

        <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#2C1E16] tracking-tight mb-2">
          Liwa Harvest Link
        </h1>
        <p className="text-2xl sm:text-3xl font-bold text-[#1E4620] mb-4" dir="rtl">
          رابط حصاد ليوا
        </p>
        <p className="text-sm sm:text-base text-[#5A463A] max-w-md">
          {lang === 'ar'
            ? 'من واحات الظفرة ومهرجانات ليوا إلى مائدتكم طوال العام'
            : 'Al Dhafra Family Farms · Year-Round Oasis Marketplace'}
        </p>
      </div>

      {/* Scroll Anywhere Prompt */}
      <button
        type="button"
        onClick={() => setIsExiting(true)}
        className="flex flex-col items-center gap-1.5 py-2 px-4 text-[#5A463A] hover:text-[#1E4620] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E4620] rounded-xl"
      >
        <span className="text-xs sm:text-sm font-semibold">
          {lang === 'ar'
            ? 'مرّر في أي مكان لعرض الصفحة كاملة'
            : 'Scroll anywhere to explore the full page'}
        </span>
        <ChevronDown
          className="w-5 h-5 text-[#D97706] animate-liwa-cue"
          aria-hidden="true"
        />
      </button>
    </div>
  );
};
