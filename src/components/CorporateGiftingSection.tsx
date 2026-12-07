import React, { useState } from 'react';
import { Building2, CheckCircle2 } from 'lucide-react';
import {
  EMIRATES,
  Language,
  UI_COPY,
  formatAed,
} from '../data/liwaData';

interface CorporateGiftingSectionProps {
  lang: Language;
}

type QuantityTier = 50 | 100 | 250;
type Occasion = 'ramadan' | 'eid' | 'national_day';

interface CorporateQuoteConfirmation {
  refId: string;
  companyName: string;
  quantity: QuantityTier;
  occasionLabel: string;
  emirateName: string;
  estimatedTotalAed: number;
  discountPct: number;
}

export const CorporateGiftingSection: React.FC<CorporateGiftingSectionProps> = ({
  lang,
}) => {
  const [companyName, setCompanyName] = useState('');
  const [quantity, setQuantity] = useState<QuantityTier>(100);
  const [occasion, setOccasion] = useState<Occasion>('ramadan');
  const [emirateId, setEmirateId] = useState<string>('abu-dhabi');
  const [errorMsg, setErrorMsg] = useState(false);
  const [confirmation, setConfirmation] =
    useState<CorporateQuoteConfirmation | null>(null);

  // Base artisanal hamper box: 110 AED, tiered corporate bulk pricing
  const baseUnitPrice = 110;
  const discountPct = quantity === 50 ? 10 : quantity === 100 ? 18 : 25;
  const discountedUnit = Math.round(baseUnitPrice * (1 - discountPct / 100));
  const estimatedTotal = quantity * discountedUnit;

  const occasionOptions: { id: Occasion; en: string; ar: string }[] = [
    { id: 'ramadan', en: 'Ramadan Kareem Gifting', ar: 'هدايا شهر رمضان المبارك' },
    { id: 'eid', en: 'Eid Al-Fitr & Eid Al-Adha', ar: 'هدايا عيد الفطر والأضحى' },
    { id: 'national_day', en: 'UAE National Day (Eid Al Etihad)', ar: 'اليوم الوطني (عيد الاتحاد)' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = companyName.trim();
    if (!cleaned) {
      setErrorMsg(true);
      return;
    }
    setErrorMsg(false);

    const selectedOccasion = occasionOptions.find((o) => o.id === occasion)!;
    const selectedEmirate = EMIRATES.find((em) => em.id === emirateId)!;
    const refId = `CORP-2026-${Math.floor(100 + (cleaned.length * 73 + quantity) % 899)}`;

    setConfirmation({
      refId,
      companyName: cleaned,
      quantity,
      occasionLabel: lang === 'ar' ? selectedOccasion.ar : selectedOccasion.en,
      emirateName: selectedEmirate.name[lang],
      estimatedTotalAed: estimatedTotal,
      discountPct,
    });
  };

  return (
    <section
      id="corporate"
      className="py-16 lg:py-20 bg-[#F3ECE1]/60 border-b border-[#2C1E16]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Intro & Tier Overview */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs sm:text-sm font-semibold text-[#D97706] mb-2">
                {UI_COPY.corporateSection.kicker[lang]}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#2C1E16] balance-text mb-3">
                {UI_COPY.corporateSection.title[lang]}
              </h2>
              <p className="text-base text-[#5A463A] leading-relaxed">
                {UI_COPY.corporateSection.subtitle[lang]}
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-[#2C1E16]/10 p-6 space-y-4">
              <h3 className="text-sm font-bold text-[#1E4620]">
                {lang === 'ar' ? 'مزايا باقات الشركات:' : 'Included in Every B2B Order:'}
              </h3>
              <ul className="space-y-2.5 text-sm text-[#5A463A]">
                <li className="flex items-start gap-2.5">
                  <span className="font-mono text-xs font-bold text-[#D97706] pt-0.5">01.</span>
                  <span>
                    {lang === 'ar'
                      ? 'تخصيص شريط ذهبي بشعار شركتكم وبطاقة تهنئة ثنائية اللغة.'
                      : 'Custom brass-foil corporate sleeve & bilingual greeting card.'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono text-xs font-bold text-[#D97706] pt-0.5">02.</span>
                  <span>
                    {lang === 'ar'
                      ? 'توريد مباشر من مزارع الظفرة مع شهادة مصدر رسمية.'
                      : 'Direct Al Dhafra farm provenance certificate inside every box.'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono text-xs font-bold text-[#D97706] pt-0.5">03.</span>
                  <span>
                    {lang === 'ar'
                      ? 'منسق لوجستي مخصص للتوصيل المبرد لمقاركم أو لمنازل الموظفين.'
                      : 'Dedicated liaison for bulk HQ drop-off or individual UAE doorstep dispatch.'}
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Corporate Inquiry Form & Confirmation */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl bg-white border border-[#2C1E16]/10 p-6 sm:p-8 space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="corp-company"
                    className="block text-sm font-semibold text-[#2C1E16] mb-2"
                  >
                    {UI_COPY.corporateSection.companyLabel[lang]}
                  </label>
                  <input
                    id="corp-company"
                    type="text"
                    value={companyName}
                    onChange={(e) => {
                      setCompanyName(e.target.value);
                      if (errorMsg) setErrorMsg(false);
                    }}
                    placeholder={UI_COPY.corporateSection.companyPlaceholder[lang]}
                    className={`w-full px-4 py-3 rounded-xl bg-[#FAF6F0] border text-sm text-[#2C1E16] placeholder:text-[#8C7A6E] focus:outline-none focus:ring-2 focus:ring-[#1E4620] ${
                      errorMsg ? 'border-red-600' : 'border-[#2C1E16]/15'
                    }`}
                  />
                  {errorMsg && (
                    <p className="mt-1.5 text-xs font-medium text-red-700">
                      {lang === 'ar'
                        ? 'يرجى إدخال اسم الشركة أو المؤسسة.'
                        : 'Please enter your company or organization name.'}
                    </p>
                  )}
                </div>

                <div>
                  <span className="block text-sm font-semibold text-[#2C1E16] mb-2">
                    {UI_COPY.corporateSection.quantityLabel[lang]}
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {([50, 100, 250] as QuantityTier[]).map((tier) => (
                      <button
                        key={tier}
                        type="button"
                        onClick={() => setQuantity(tier)}
                        className={`px-3 py-2.5 rounded-xl border text-xs sm:text-sm font-bold tabular-nums transition-colors cursor-pointer ${
                          quantity === tier
                            ? 'bg-[#1E4620] text-white border-[#1E4620]'
                            : 'bg-[#FAF6F0] text-[#2C1E16] border-[#2C1E16]/15 hover:border-[#1E4620]/50'
                        }`}
                      >
                        {tier === 250 ? '250+' : tier}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="corp-occasion"
                    className="block text-sm font-semibold text-[#2C1E16] mb-2"
                  >
                    {UI_COPY.corporateSection.occasionLabel[lang]}
                  </label>
                  <select
                    id="corp-occasion"
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value as Occasion)}
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF6F0] border border-[#2C1E16]/15 text-sm text-[#2C1E16] focus:outline-none focus:ring-2 focus:ring-[#1E4620]"
                  >
                    {occasionOptions.map((o) => (
                      <option key={o.id} value={o.id}>
                        {lang === 'ar' ? o.ar : o.en}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="corp-emirate"
                    className="block text-sm font-semibold text-[#2C1E16] mb-2"
                  >
                    {UI_COPY.corporateSection.emirateLabel[lang]}
                  </label>
                  <select
                    id="corp-emirate"
                    value={emirateId}
                    onChange={(e) => setEmirateId(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF6F0] border border-[#2C1E16]/15 text-sm text-[#2C1E16] focus:outline-none focus:ring-2 focus:ring-[#1E4620]"
                  >
                    {EMIRATES.map((em) => (
                      <option key={em.id} value={em.id}>
                        {em.name[lang]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Live Bulk Pricing Estimate Bar */}
              <div className="rounded-xl bg-[#FAF6F0] border border-[#2C1E16]/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-semibold text-[#6B584C] block">
                    {UI_COPY.corporateSection.estimateLabel[lang]} ({discountPct}%{' '}
                    {lang === 'ar' ? 'خصم شركات' : 'B2B tier savings'})
                  </span>
                  <span className="text-xl font-bold text-[#1E4620] tabular-nums">
                    {formatAed(estimatedTotal, lang)}
                  </span>
                  <span className="ms-2 text-xs text-[#6B584C] tabular-nums">
                    ({formatAed(discountedUnit, lang)} / {lang === 'ar' ? 'صندوق' : 'box'})
                  </span>
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-xl bg-[#1E4620] hover:bg-[#173719] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Building2 className="w-4 h-4" aria-hidden="true" />
                  <span>{UI_COPY.corporateSection.submitBtn[lang]}</span>
                </button>
              </div>

              {/* Instant Confirmation Alert */}
              {confirmation && (
                <div
                  role="status"
                  className="rounded-xl bg-[#1E4620]/8 border border-[#1E4620]/30 p-5 space-y-2"
                >
                  <div className="flex items-center gap-2 text-[#1E4620] font-bold text-sm">
                    <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>
                      {lang === 'ar'
                        ? `تم استلام طلب الشركات بنجاح (${confirmation.refId})`
                        : `Corporate Gifting Request Registered (${confirmation.refId})`}
                    </span>
                  </div>
                  <p className="text-sm text-[#2C1E16] leading-relaxed">
                    {lang === 'ar'
                      ? `شكراً ${confirmation.companyName}. تم تقدير التكلفة الإجمالية لعدد ${confirmation.quantity} صندوقاً لمناسبة ${confirmation.occasionLabel} في ${confirmation.emirateName} بمبلغ ${formatAed(confirmation.estimatedTotalAed, lang)} (شامل خصم ${confirmation.discountPct}%). سيتواصل معكم منسق هدايا الظفرة خلال 4 ساعات لتأكيد تصميم الشعار.`
                      : `Thank you, ${confirmation.companyName}. Estimated bulk total for ${confirmation.quantity}+ boxes (${confirmation.occasionLabel}, ${confirmation.emirateName}) is ${formatAed(confirmation.estimatedTotalAed, lang)} (${confirmation.discountPct}% corporate discount applied). An Al Dhafra Corporate Liaison will reach out within 4 hours with custom sleeve proofs.`}
                  </p>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
