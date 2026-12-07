import React, { useState } from 'react';
import { Printer, QrCode, ArrowRight, ArrowLeft, Lock } from 'lucide-react';
import { FARMERS, FarmId, Language, UI_COPY } from '../data/liwaData';
import { LiwaLogoSvg, QrCodeSvg } from './SvgArtwork';

interface QrGeneratorSectionProps {
  lang: Language;
  onSimulateScan: (farmId: FarmId) => void;
  onOpenFarmerLogin?: () => void;
}

export const QrGeneratorSection: React.FC<QrGeneratorSectionProps> = ({
  lang,
  onSimulateScan,
  onOpenFarmerLogin,
}) => {
  const [selectedFarmId, setSelectedFarmId] = useState<FarmId>('mazrouei');
  const farm = FARMERS.find((f) => f.id === selectedFarmId)!;
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <section id="qr-card" className="py-16 lg:py-20 border-b border-[#2C1E16]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Controls & Explanation */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs sm:text-sm font-semibold text-[#D97706] mb-2">
                {UI_COPY.qrSection.kicker[lang]}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#2C1E16] balance-text mb-3">
                {UI_COPY.qrSection.title[lang]}
              </h2>
              <p className="text-base text-[#5A463A] leading-relaxed">
                {UI_COPY.qrSection.subtitle[lang]}
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-[#2C1E16]/10 p-6 space-y-5">
              <div>
                <label
                  htmlFor="qr-farm-select"
                  className="block text-sm font-semibold text-[#2C1E16] mb-2"
                >
                  {UI_COPY.qrSection.selectFarm[lang]}
                </label>
                <select
                  id="qr-farm-select"
                  value={selectedFarmId}
                  onChange={(e) => setSelectedFarmId(e.target.value as FarmId)}
                  className="w-full px-4 py-3 rounded-xl bg-[#FAF6F0] border border-[#2C1E16]/15 text-sm font-medium text-[#2C1E16] focus:outline-none focus:ring-2 focus:ring-[#1E4620]"
                >
                  {FARMERS.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.farmName[lang]} — {f.farmerName[lang]}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl bg-[#1E4620] hover:bg-[#173719] text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Printer className="w-4 h-4" aria-hidden="true" />
                  <span>{UI_COPY.qrSection.printBtn[lang]}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onSimulateScan(selectedFarmId)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl border border-[#2C1E16]/20 bg-[#FAF6F0] hover:bg-white text-[#2C1E16] text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
                >
                  <QrCode className="w-4 h-4 text-[#D97706]" aria-hidden="true" />
                  <span>{UI_COPY.qrSection.testScanBtn[lang]}</span>
                  <ArrowIcon className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {onOpenFarmerLogin && (
                <div className="pt-4 border-t border-[#2C1E16]/10 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-[#6B584C]">
                    {lang === 'ar'
                      ? 'هل أنت صاحب المزرعة؟ ادخل لإدارة الطلبات وإضافة المنتجات.'
                      : 'Are you a Liwa farm owner? Sign in to pack orders & list harvests.'}
                  </span>
                  <button
                    type="button"
                    onClick={onOpenFarmerLogin}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1E4620] hover:text-[#D97706] underline underline-offset-4 cursor-pointer"
                  >
                    <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {lang === 'ar'
                        ? 'دخول بوابة المزارعين'
                        : 'Verified Farmer Portal Login'}
                    </span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Printable Festival Booth QR Card Preview */}
          <div className="lg:col-span-6 flex justify-center">
            <div
              id="printable-qr-card"
              className="w-full max-w-md rounded-2xl bg-white border-2 border-[#1E4620] shadow-sm overflow-hidden"
            >
              {/* Top Green Banner */}
              <div className="bg-[#1E4620] text-white px-6 py-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="bg-[#FAF6F0] rounded-lg p-1 shrink-0">
                    <LiwaLogoSvg className="w-8 h-8" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold text-[#FCD34D]">
                      {UI_COPY.qrSection.boothLabel[lang]}
                    </p>
                    <p className="font-display text-lg font-bold truncate">
                      Liwa Harvest Link · رابط حصاد ليوا
                    </p>
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-8 text-center bg-[#FFFDF9]">
                <h3 className="font-display text-2xl font-bold text-[#2C1E16] mb-1">
                  {farm.farmName.en}
                </h3>
                <p className="text-lg font-bold text-[#1E4620] mb-1" dir="rtl">
                  {farm.farmName.ar}
                </p>
                <p className="text-xs font-medium text-[#6B584C] mb-6">
                  {farm.farmerName[lang]} · {farm.badge[lang]}
                </p>

                {/* Crisp SVG QR Code */}
                <div className="inline-flex p-3 rounded-2xl bg-white border border-[#2C1E16]/15 shadow-xs mb-6">
                  <QrCodeSvg seed={farm.qrCodeSeed} className="w-44 h-44" />
                </div>

                {/* Bilingual Call-To-Action */}
                <div className="rounded-xl bg-[#FAF6F0] border border-[#D97706]/30 px-4 py-3.5 space-y-1">
                  <p className="text-sm font-bold text-[#2C1E16]">
                    {UI_COPY.qrSection.ctaEn}
                  </p>
                  <p className="text-sm font-bold text-[#1E4620]" dir="rtl">
                    {UI_COPY.qrSection.ctaAr}
                  </p>
                </div>

                <p className="mt-4 font-mono text-[11px] text-[#6B584C] tabular-nums">
                  ID: {farm.qrCodeSeed} · {farm.location[lang]}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
