import React, { useState } from 'react';
import { CheckCircle2, MessageCircle, Receipt, X } from 'lucide-react';
import {
  EMIRATES,
  FARMERS,
  FarmId,
  IncomingFarmerOrder,
  Language,
  UI_COPY,
  formatAed,
} from '../data/liwaData';

interface OrderConfirmationModalProps {
  order: IncomingFarmerOrder | null;
  lang: Language;
  onClose: () => void;
}

export const OrderConfirmationModal: React.FC<OrderConfirmationModalProps> = ({
  order,
  lang,
  onClose,
}) => {
  const involvedFarmIds: FarmId[] = order
    ? Array.from(new Set(order.items.map((i) => i.farmId)))
    : [];
  const [selectedTicketFarmId, setSelectedTicketFarmId] = useState<FarmId | null>(
    null
  );

  if (!order) return null;

  const activeFarmId: FarmId =
    selectedTicketFarmId && involvedFarmIds.includes(selectedTicketFarmId)
      ? selectedTicketFarmId
      : involvedFarmIds[0] || 'mazrouei';

  const activeFarmer = FARMERS.find((f) => f.id === activeFarmId)!;
  const farmItems = order.items.filter((i) => i.farmId === activeFarmId);
  const farmPayout = farmItems.reduce(
    (sum, i) => sum + i.unitPriceAed * i.quantity,
    0
  );
  const selectedEmirate = EMIRATES.find((em) => em.id === order.emirateId)!;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center sm:p-6 bg-[#2C1E16]/55 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={UI_COPY.confirmation.title[lang]}
    >
      <div className="w-full h-full sm:h-auto sm:max-w-5xl sm:rounded-2xl bg-[#FAF6F0] border border-[#2C1E16]/15 shadow-2xl overflow-hidden sm:my-auto sm:max-h-[92vh] flex flex-col">
        {/* Modal Header */}
        <div className="px-4 sm:px-6 py-4 bg-white border-b border-[#2C1E16]/10 flex items-start justify-between gap-3">
          <div className="flex items-start gap-2.5 min-w-0">
            <CheckCircle2
              className="w-6 h-6 text-[#1E4620] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#2C1E16]">
                {UI_COPY.confirmation.title[lang]}
              </h2>
              <p className="text-xs sm:text-sm text-[#5A463A] mt-0.5">
                {UI_COPY.confirmation.subtitle[lang]}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[44px] rounded-xl border border-[#2C1E16]/15 bg-[#FAF6F0] hover:bg-white text-xs sm:text-sm font-semibold text-[#2C1E16] shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
            <span>{lang === 'ar' ? 'رجوع / إغلاق' : 'Close / Back'}</span>
          </button>
        </div>

        {/* Two Side-By-Side Views */}
        <div className="p-6 overflow-y-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* View 1: Complete Order Confirmation Receipt */}
          <div className="rounded-2xl bg-white border border-[#2C1E16]/10 p-6 flex flex-col justify-between space-y-5">
            <div>
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#2C1E16]/10">
                <div className="flex items-center gap-2 text-[#1E4620] font-bold text-sm">
                  <Receipt className="w-4 h-4" aria-hidden="true" />
                  <span>{UI_COPY.confirmation.receiptTitle[lang]}</span>
                </div>
                <span className="font-mono text-sm font-bold text-[#D97706] tabular-nums">
                  #{order.orderId}
                </span>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 py-4 text-xs border-b border-[#2C1E16]/10">
                <div>
                  <dt className="text-[#6B584C]">{UI_COPY.cart.customerName[lang]}</dt>
                  <dd className="font-bold text-[#2C1E16] mt-0.5">{order.customerName}</dd>
                </div>
                <div>
                  <dt className="text-[#6B584C]">{UI_COPY.cart.customerPhone[lang]}</dt>
                  <dd className="font-bold text-[#2C1E16] mt-0.5 tabular-nums" dir="ltr">
                    {order.customerPhone}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#6B584C]">{UI_COPY.cart.emirateSelect[lang]}</dt>
                  <dd className="font-bold text-[#2C1E16] mt-0.5">
                    {selectedEmirate.name[lang]}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#6B584C]">{UI_COPY.cart.deliveryAddress[lang]}</dt>
                  <dd className="font-bold text-[#2C1E16] mt-0.5">
                    {order.deliveryAddress}
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-[#6B584C]">{UI_COPY.cart.pooledTitle[lang]}</dt>
                  <dd className="font-bold text-[#1E4620] mt-0.5">
                    {order.vanRunLabel[lang]} ·{' '}
                    {lang === 'ar' ? order.deliveryDateAr : order.deliveryDateEn}
                  </dd>
                </div>
              </dl>

              <ul className="divide-y divide-[#2C1E16]/8 py-2">
                {order.items.map((item) => (
                  <li
                    key={item.key}
                    className="py-2.5 flex items-start justify-between gap-3 text-sm"
                  >
                    <div>
                      <p className="font-semibold text-[#2C1E16]">
                        {item.quantity} × {item.title[lang]}
                      </p>
                      <p className="text-xs text-[#6B584C]">
                        {item.subtitle[lang]}
                        {item.adoptionDetails ? ` · ${item.adoptionDetails.treeId}` : ''}
                      </p>
                    </div>
                    <span className="font-semibold text-[#2C1E16] tabular-nums shrink-0">
                      {formatAed(item.unitPriceAed * item.quantity, lang)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-[#2C1E16]/10 space-y-1.5 text-sm">
              <div className="flex justify-between text-[#5A463A]">
                <span>{UI_COPY.cart.subtotal[lang]}</span>
                <span className="tabular-nums">{formatAed(order.subtotalAed, lang)}</span>
              </div>
              <div className="flex justify-between text-[#5A463A]">
                <span>{UI_COPY.cart.shipping[lang]}</span>
                <span className="tabular-nums">{formatAed(order.shippingAed, lang)}</span>
              </div>
              <div className="flex justify-between text-base font-bold text-[#2C1E16] pt-2 border-t border-[#2C1E16]/10">
                <span>{UI_COPY.cart.total[lang]}</span>
                <span className="text-[#1E4620] tabular-nums">
                  {formatAed(order.totalAed, lang)}
                </span>
              </div>
            </div>
          </div>

          {/* View 2: Live Farmer WhatsApp Alert Preview */}
          <div className="rounded-2xl bg-[#EFE7DA] border border-[#2C1E16]/15 p-5 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2 text-[#1E4620] font-bold text-sm">
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>{UI_COPY.confirmation.whatsappTitle[lang]}</span>
                </div>
                <span className="text-[11px] font-medium text-[#5A463A]">
                  {lang === 'ar' ? 'تنسيق تلقائي للمزارع' : 'Zero-Training Arabic Dispatch'}
                </span>
              </div>

              {involvedFarmIds.length > 1 && (
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {involvedFarmIds.map((fId) => {
                    const f = FARMERS.find((x) => x.id === fId)!;
                    return (
                      <button
                        key={fId}
                        type="button"
                        onClick={() => setSelectedTicketFarmId(fId)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                          activeFarmId === fId
                            ? 'bg-[#1E4620] text-white'
                            : 'bg-white text-[#2C1E16] border border-[#2C1E16]/15'
                        }`}
                      >
                        {f.farmName[lang]}
                      </button>
                    );
                  })}
                </div>
              )}

              <div className="rounded-xl overflow-hidden border border-[#1E4620]/20 shadow-xs">
                <div className="bg-[#1E4620] text-white px-4 py-3 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold">{activeFarmer.farmerName.ar}</p>
                    <p className="text-[11px] text-white/80 font-mono" dir="ltr">
                      {activeFarmer.whatsappPhone}
                    </p>
                  </div>
                  <span className="text-[11px] font-semibold text-[#FCD34D]">
                    WhatsApp
                  </span>
                </div>

                <div className="bg-[#ECE5DD] p-4" dir="rtl">
                  <div className="bg-white rounded-xl rounded-tr-none p-4 shadow-xs text-sm text-[#2C1E16] space-y-2.5 leading-relaxed border border-black/5">
                    <p className="font-bold text-[#1E4620] text-base">
                      🌴 طلب جديد - رابط حصاد ليوا
                    </p>
                    <div className="border-t border-b border-[#2C1E16]/10 py-2 space-y-1 text-xs">
                      <p>
                        <span className="font-bold">المزرعة:</span> {activeFarmer.farmName.ar}
                      </p>
                      <p>
                        <span className="font-bold">رقم الطلب:</span>{' '}
                        <span className="font-mono" dir="ltr">
                          #{order.orderId}
                        </span>
                      </p>
                      <p>
                        <span className="font-bold">العميل:</span> {order.customerName} (
                        <span dir="ltr">{order.customerPhone}</span>)
                      </p>
                      <p>
                        <span className="font-bold">العنوان:</span> {selectedEmirate.name.ar} —{' '}
                        {order.deliveryAddress}
                      </p>
                      <p>
                        <span className="font-bold">رحلة التوصيل المجمعة:</span>{' '}
                        {order.vanRunLabel.ar} ({order.deliveryDateAr})
                      </p>
                    </div>

                    <div>
                      <p className="font-bold text-xs text-[#6B584C] mb-1">
                        الأصناف المطلوبة للتجهيز:
                      </p>
                      <ul className="space-y-1 text-xs">
                        {farmItems.map((item) => (
                          <li key={item.key} className="font-semibold">
                            • {item.quantity} × {item.title.ar}
                            {item.isSubscription ? ' (اشتراك موسمي)' : ''}
                            {item.adoptionDetails
                              ? ` — شهادة باسم (${item.adoptionDetails.sponsorName}) [${item.adoptionDetails.treeId}]`
                              : ''}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-2 border-t border-[#2C1E16]/10 flex items-center justify-between text-xs font-bold">
                      <span>صافي مستحق المزرعة:</span>
                      <span className="text-[#1E4620] text-sm tabular-nums">
                        {formatAed(farmPayout, 'ar')}
                      </span>
                    </div>

                    <p className="text-[11px] text-[#5A463A] bg-[#FAF6F0] rounded-lg px-2.5 py-1.5">
                      يرجى تجهيز الصناديق وتأكيد الجاهزية في <span className="font-bold text-[#1E4620]">واجهة المزارع</span> لشاحنة التوصيل الأسبوعية.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 bg-white border-t border-[#2C1E16]/10 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 min-h-[42px] rounded-xl bg-[#1E4620] hover:bg-[#173719] text-white text-sm font-semibold cursor-pointer"
          >
            {UI_COPY.confirmation.closeBtn[lang]}
          </button>
        </div>
      </div>
    </div>
  );
};
