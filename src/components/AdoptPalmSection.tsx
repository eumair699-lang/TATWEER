import React, { useState } from 'react';
import { Check, Maximize2, TreePalm, X } from 'lucide-react';
import {
  FARMERS,
  FarmId,
  Language,
  PALM_ADOPTION_PRICE_AED,
  UI_COPY,
  formatAed,
  generateTreeId,
} from '../data/liwaData';
import { LiwaLogoSvg } from './SvgArtwork';

interface AdoptPalmSectionProps {
  lang: Language;
  onAdoptPalm: (details: {
    sponsorName: string;
    farmId: FarmId;
    cultivar: 'khalas' | 'dabbas';
    treeId: string;
  }) => void;
}

export const AdoptPalmSection: React.FC<AdoptPalmSectionProps> = ({
  lang,
  onAdoptPalm,
}) => {
  const [sponsorName, setSponsorName] = useState('');
  const [farmId, setFarmId] = useState<FarmId>('mazrouei');
  const [cultivar, setCultivar] = useState<'khalas' | 'dabbas'>('khalas');
  const [nameError, setNameError] = useState(false);
  const [adoptedJustNow, setAdoptedJustNow] = useState(false);
  const [isCertSheetOpen, setIsCertSheetOpen] = useState(false);

  const selectedFarm = FARMERS.find((f) => f.id === farmId)!;
  const displaySponsor =
    sponsorName.trim() || UI_COPY.adoptSection.certDefaultName[lang];
  const treeId = generateTreeId(sponsorName, farmId);

  const cultivarName =
    cultivar === 'khalas'
      ? { en: 'Khalas Date Palm', ar: 'نخلة خلاص أصيلة' }
      : { en: 'Dabbas Date Palm', ar: 'نخلة دباس ليوا' };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = sponsorName.trim();
    if (!cleaned) {
      setNameError(true);
      return;
    }
    setNameError(false);
    onAdoptPalm({
      sponsorName: cleaned,
      farmId,
      cultivar,
      treeId,
    });
    setAdoptedJustNow(true);
    window.setTimeout(() => setAdoptedJustNow(false), 1800);
  };

  const renderCertificateCard = () => (
    <div className="w-full rounded-2xl bg-[#FFFDF9] border-2 border-[#D97706]/50 p-4 sm:p-6 shadow-sm flex flex-col justify-between">
      <div className="flex-1 rounded-xl border border-[#1E4620]/25 p-5 sm:p-8 flex flex-col justify-between bg-[radial-gradient(circle_at_top_right,rgba(217,119,6,0.08),transparent_55%)]">
        <div className="flex items-start justify-between gap-4 border-b border-[#D97706]/25 pb-5">
          <div className="flex items-center gap-3 min-w-0">
            <LiwaLogoSvg className="w-10 h-10 sm:w-11 sm:h-11 shrink-0" />
            <div className="min-w-0">
              <p className="text-[11px] sm:text-xs font-bold tracking-wide text-[#D97706]">
                {UI_COPY.adoptSection.certSub[lang]}
              </p>
              <h3 className="font-display text-lg sm:text-2xl font-bold text-[#1E4620]">
                {UI_COPY.adoptSection.certHeader[lang]}
              </h3>
            </div>
          </div>
          <div className="text-end shrink-0">
            <span className="block text-[11px] font-medium text-[#6B584C]">
              {UI_COPY.adoptSection.certTreeId[lang]}
            </span>
            <span className="font-mono text-xs sm:text-base font-bold text-[#2C1E16] tabular-nums">
              {treeId}
            </span>
          </div>
        </div>

        <div className="py-7 text-center">
          <p className="text-xs font-semibold text-[#6B584C] mb-2">
            {UI_COPY.adoptSection.certPresentedTo[lang]}
          </p>
          <p
            className={`font-display text-2xl sm:text-4xl font-bold leading-tight break-words ${
              sponsorName.trim() ? 'text-[#2C1E16]' : 'text-[#8C7A6E]'
            }`}
          >
            {displaySponsor}
          </p>
          <p className="mt-3 text-sm font-semibold text-[#1E4620]">
            {cultivarName[lang]} · {formatAed(PALM_ADOPTION_PRICE_AED, lang)} /{' '}
            {lang === 'ar' ? 'سنوياً' : 'year'}
          </p>
        </div>

        <div className="pt-5 border-t border-[#D97706]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="block text-xs text-[#6B584C]">
              {UI_COPY.adoptSection.certHostFarm[lang]}
            </span>
            <span className="text-sm font-bold text-[#2C1E16]">
              {selectedFarm.farmName[lang]} · {selectedFarm.location[lang]}
            </span>
          </div>
          <p className="text-xs font-medium text-[#1E4620] max-w-xs sm:text-end">
            {UI_COPY.adoptSection.certPerk[lang]}
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <section id="adopt" className="py-12 sm:py-16 lg:py-20 bg-[#F3ECE1]/60 border-b border-[#2C1E16]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8 lg:mb-10">
          <p className="text-xs sm:text-sm font-semibold text-[#D97706] mb-1.5">
            {UI_COPY.adoptSection.kicker[lang]}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#2C1E16] balance-text mb-2.5">
            {UI_COPY.adoptSection.title[lang]}
          </h2>
          <p className="text-sm sm:text-base text-[#5A463A] leading-relaxed">
            {UI_COPY.adoptSection.subtitle[lang]}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-5 rounded-2xl bg-white border border-[#2C1E16]/10 p-5 sm:p-7 flex flex-col justify-between gap-6"
          >
            <div className="space-y-5">
              <div>
                <label
                  htmlFor="sponsor-name"
                  className="block text-sm font-semibold text-[#2C1E16] mb-2"
                >
                  {UI_COPY.adoptSection.sponsorLabel[lang]}
                </label>
                <input
                  id="sponsor-name"
                  type="text"
                  value={sponsorName}
                  onChange={(e) => {
                    setSponsorName(e.target.value);
                    if (nameError) setNameError(false);
                  }}
                  placeholder={UI_COPY.adoptSection.sponsorPlaceholder[lang]}
                  className={`w-full px-4 py-3 min-h-[48px] rounded-xl bg-[#FAF6F0] border text-sm text-[#2C1E16] placeholder:text-[#8C7A6E] focus:outline-none focus:ring-2 focus:ring-[#1E4620] ${
                    nameError ? 'border-red-600' : 'border-[#2C1E16]/15'
                  }`}
                />
                {nameError && (
                  <p className="mt-1.5 text-xs font-medium text-red-700">
                    {lang === 'ar'
                      ? 'يرجى إدخال اسم الراعي أو العائلة لطباعته على الشهادة.'
                      : 'Please enter a sponsor or family name for your certificate.'}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="adopt-farm"
                  className="block text-sm font-semibold text-[#2C1E16] mb-2"
                >
                  {UI_COPY.adoptSection.farmLabel[lang]}
                </label>
                <select
                  id="adopt-farm"
                  value={farmId}
                  onChange={(e) => setFarmId(e.target.value as FarmId)}
                  className="w-full px-4 py-3 min-h-[48px] rounded-xl bg-[#FAF6F0] border border-[#2C1E16]/15 text-sm text-[#2C1E16] focus:outline-none focus:ring-2 focus:ring-[#1E4620]"
                >
                  {FARMERS.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.farmName[lang]} — {f.farmerName[lang]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <span className="block text-sm font-semibold text-[#2C1E16] mb-2">
                  {UI_COPY.adoptSection.cultivarLabel[lang]}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setCultivar('khalas')}
                    className={`px-3.5 py-3 min-h-[48px] rounded-xl border text-xs sm:text-sm font-semibold text-start transition-colors cursor-pointer ${
                      cultivar === 'khalas'
                        ? 'bg-[#1E4620] text-white border-[#1E4620]'
                        : 'bg-[#FAF6F0] text-[#2C1E16] border-[#2C1E16]/15 hover:border-[#1E4620]/50'
                    }`}
                  >
                    {UI_COPY.adoptSection.khalasOption[lang]}
                  </button>
                  <button
                    type="button"
                    onClick={() => setCultivar('dabbas')}
                    className={`px-3.5 py-3 min-h-[48px] rounded-xl border text-xs sm:text-sm font-semibold text-start transition-colors cursor-pointer ${
                      cultivar === 'dabbas'
                        ? 'bg-[#1E4620] text-white border-[#1E4620]'
                        : 'bg-[#FAF6F0] text-[#2C1E16] border-[#2C1E16]/15 hover:border-[#1E4620]/50'
                    }`}
                  >
                    {UI_COPY.adoptSection.dabbasOption[lang]}
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-xs text-[#6B584C] leading-relaxed">
                {UI_COPY.adoptSection.certPerk[lang]}
              </p>
              <button
                type="submit"
                className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-xl text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706] ${
                  adoptedJustNow
                    ? 'bg-[#D97706] text-white'
                    : 'bg-[#1E4620] hover:bg-[#173719] text-white'
                }`}
              >
                {adoptedJustNow ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>{UI_COPY.storeSection.addedFeedback[lang]}</span>
                  </>
                ) : (
                  <>
                    <TreePalm className="w-4 h-4" aria-hidden="true" />
                    <span>{UI_COPY.adoptSection.adoptBtn[lang]}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setIsCertSheetOpen(true)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[48px] rounded-xl border border-[#2C1E16]/20 bg-[#FAF6F0] hover:bg-white text-xs sm:text-sm font-semibold text-[#2C1E16] cursor-pointer"
              >
                <Maximize2 className="w-4 h-4 text-[#D97706]" aria-hidden="true" />
                <span>
                  {lang === 'ar'
                    ? 'عرض الشهادة بملء الشاشة'
                    : 'Preview Full-Screen Certificate'}
                </span>
              </button>
            </div>
          </form>

          {/* Live Ornate Digital Sponsorship Certificate Preview */}
          <div className="lg:col-span-7 flex">{renderCertificateCard()}</div>
        </div>
      </div>

      {/* Full-Screen Mobile / Desktop Sheet for Digital Certificate */}
      {isCertSheetOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center sm:p-6 bg-[#2C1E16]/55 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={UI_COPY.adoptSection.certHeader[lang]}
        >
          <div className="w-full h-full sm:h-auto sm:max-w-2xl bg-[#FAF6F0] sm:rounded-2xl border border-[#2C1E16]/15 shadow-2xl flex flex-col overflow-hidden">
            <div className="px-4 sm:px-6 py-3.5 bg-white border-b border-[#2C1E16]/10 flex items-center justify-between gap-3">
              <h3 className="font-display text-lg sm:text-xl font-bold text-[#1E4620] truncate">
                {UI_COPY.adoptSection.certHeader[lang]}
              </h3>
              <button
                type="button"
                onClick={() => setIsCertSheetOpen(false)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[44px] rounded-xl border border-[#2C1E16]/15 bg-[#FAF6F0] hover:bg-white text-xs sm:text-sm font-semibold text-[#2C1E16] shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
                <span>{lang === 'ar' ? 'رجوع / إغلاق' : 'Close / Back'}</span>
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 flex items-center">
              {renderCertificateCard()}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
