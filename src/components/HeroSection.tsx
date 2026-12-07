import React from 'react';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { Language, UI_COPY } from '../data/liwaData';
import { HeroOasisSvg } from './SvgArtwork';

interface HeroSectionProps {
  lang: Language;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ lang }) => {
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <section id="top" className="pt-8 pb-14 lg:pt-12 lg:pb-20 border-b border-[#2C1E16]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-7 flex flex-col justify-center py-2">
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#D97706] mb-3">
              {UI_COPY.hero.kicker[lang]}
            </p>
            <h1 className="font-display text-[2.15rem] sm:text-[2.75rem] lg:text-[3.35rem] font-bold leading-[1.12] text-[#2C1E16] balance-text mb-5">
              {UI_COPY.hero.headline[lang]}
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#5A463A] max-w-2xl mb-8">
              {UI_COPY.hero.subheadline[lang]}
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
              <a
                href="#store"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-xl bg-[#1E4620] hover:bg-[#173719] text-white text-sm sm:text-base font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706]"
              >
                <span>{UI_COPY.hero.primaryCta[lang]}</span>
                <ArrowIcon className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#farmers"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-xl border border-[#2C1E16]/20 bg-white/80 hover:bg-white text-[#2C1E16] text-sm sm:text-base font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E4620]"
              >
                <span>{UI_COPY.hero.secondaryCta[lang]}</span>
              </a>
            </div>
          </div>

          {/* Bespoke Desert Oasis Visual Column */}
          <div className="lg:col-span-5 flex">
            <div className="w-full rounded-2xl overflow-hidden border border-[#2C1E16]/10 bg-[#F3ECE1] shadow-sm">
              <HeroOasisSvg className="w-full h-full min-h-[260px] object-cover" />
            </div>
          </div>
        </div>

        {/* Full-Width Provenance Strip */}
        <div className="mt-10 pt-6 border-t border-[#2C1E16]/10 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-[#5A463A]">
          {UI_COPY.hero.provenanceItems.map((item, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <span className="font-mono text-xs font-bold text-[#D97706] tabular-nums">
                0{idx + 1}.
              </span>
              <span className="font-medium text-[#2C1E16]">{item[lang]}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
