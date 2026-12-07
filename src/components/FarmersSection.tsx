import React, { useRef, useState } from 'react';
import { ArrowRight, ArrowLeft, LayoutGrid, GalleryHorizontalEnd } from 'lucide-react';
import { FARMERS, FarmId, Language, UI_COPY } from '../data/liwaData';
import { FarmerPortraitSvg } from './SvgArtwork';

interface FarmersSectionProps {
  lang: Language;
  onSelectFarmerStore: (farmId: FarmId) => void;
}

export const FarmersSection: React.FC<FarmersSectionProps> = ({
  lang,
  onSelectFarmerStore,
}) => {
  const [showAllMobile, setShowAllMobile] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const handleScroll = () => {
    const el = carouselRef.current;
    if (!el) return;
    const cardWidth = Math.min(window.innerWidth * 0.82, 320) + 16;
    const rawIndex = Math.round(Math.abs(el.scrollLeft) / cardWidth);
    setActiveIndex(Math.min(Math.max(rawIndex, 0), FARMERS.length - 1));
  };

  const scrollToCard = (idx: number) => {
    const el = carouselRef.current;
    if (!el) return;
    const cardWidth = Math.min(window.innerWidth * 0.82, 320) + 16;
    const targetLeft = (lang === 'ar' ? -1 : 1) * idx * cardWidth;
    el.scrollTo({ left: targetLeft, behavior: 'smooth' });
    setActiveIndex(idx);
  };

  return (
    <section id="farmers" className="py-12 sm:py-16 lg:py-20 border-b border-[#2C1E16]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 lg:mb-10">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-[#D97706] mb-1.5">
              {UI_COPY.farmersSection.kicker[lang]}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#2C1E16] balance-text mb-2.5">
              {UI_COPY.farmersSection.title[lang]}
            </h2>
            <p className="text-sm sm:text-base text-[#5A463A] leading-relaxed">
              {UI_COPY.farmersSection.subtitle[lang]}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowAllMobile((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[48px] rounded-xl border border-[#2C1E16]/20 bg-white text-sm font-semibold text-[#1E4620] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {showAllMobile ? (
              <>
                <GalleryHorizontalEnd className="w-4 h-4" aria-hidden="true" />
                <span>{UI_COPY.farmersSection.carouselViewBtn[lang]}</span>
              </>
            ) : (
              <>
                <LayoutGrid className="w-4 h-4" aria-hidden="true" />
                <span>{UI_COPY.farmersSection.viewAllBtn[lang]}</span>
              </>
            )}
          </button>
        </div>

        {/* Mobile: 1.2-card swipeable carousel (unless expanded); Desktop: clean 3-column grid */}
        <div
          ref={carouselRef}
          onScroll={handleScroll}
          className={
            showAllMobile
              ? 'grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-7'
              : 'flex overflow-x-auto snap-x snap-mandatory gap-4 pb-2 -mx-4 px-4 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6 lg:gap-7 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
          }
        >
          {FARMERS.map((farmer, index) => (
            <article
              key={farmer.id}
              className={`flex flex-col justify-between rounded-2xl bg-white border border-[#2C1E16]/10 p-5 sm:p-6 transition-transform duration-200 hover:-translate-y-0.5 ${
                showAllMobile
                  ? 'w-full'
                  : 'w-[82vw] max-w-[320px] shrink-0 snap-start md:w-auto md:max-w-none'
              }`}
            >
              <div>
                <div className="flex items-start gap-3.5 mb-4">
                  <FarmerPortraitSvg
                    farmId={farmer.id}
                    className="w-16 h-16 shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold text-[#D97706] mb-0.5 leading-snug">
                      {farmer.badge[lang]}
                    </p>
                    <h3 className="text-base sm:text-lg font-bold text-[#2C1E16] leading-snug">
                      {farmer.farmerName[lang]}
                    </h3>
                    <p className="text-xs sm:text-sm font-medium text-[#1E4620]">
                      {farmer.farmName[lang]}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#6B584C] pb-3.5 mb-3.5 border-b border-[#2C1E16]/10">
                  <span className="font-mono text-[11px] text-[#8C7A6E] tabular-nums">
                    {String(index + 1).padStart(2, '0')}/10
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{farmer.heritage[lang]}</span>
                  <span aria-hidden="true">·</span>
                  <span>{farmer.location[lang]}</span>
                </div>

                <div className="mb-3.5">
                  <span className="text-xs font-semibold text-[#6B584C] block mb-0.5">
                    {UI_COPY.farmersSection.specialtyLabel[lang]}
                  </span>
                  <p className="text-sm font-semibold text-[#2C1E16]">
                    {farmer.specialty[lang]}
                  </p>
                </div>

                <blockquote className="text-xs sm:text-sm leading-relaxed text-[#5A463A] italic mb-5">
                  “{farmer.quote[lang]}”
                </blockquote>
              </div>

              <button
                type="button"
                onClick={() => onSelectFarmerStore(farmer.id)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[48px] rounded-xl bg-[#FAF6F0] hover:bg-[#1E4620] text-[#1E4620] hover:text-white border border-[#1E4620]/25 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E4620]"
              >
                <span>{UI_COPY.farmersSection.shopBtn[lang]}</span>
                <ArrowIcon className="w-4 h-4" aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>

        {/* Mobile Swipe Indicators */}
        {!showAllMobile && (
          <div className="md:hidden mt-4 flex items-center justify-center gap-1.5" aria-label="Carousel position">
            {FARMERS.map((f, idx) => (
              <button
                key={f.id}
                type="button"
                onClick={() => scrollToCard(idx)}
                aria-label={`${f.farmName[lang]} (${idx + 1}/10)`}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  activeIndex === idx
                    ? 'w-5 bg-[#1E4620]'
                    : 'w-1.5 bg-[#2C1E16]/20'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
