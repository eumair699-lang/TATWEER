import React, { useState } from 'react';
import { X, Minus, Plus, Trash2, Truck, ShoppingBag } from 'lucide-react';
import {
  CartItem,
  EMIRATES,
  FLAT_SHIPPING_AED,
  IncomingFarmerOrder,
  Language,
  UI_COPY,
  formatAed,
  getNextConsolidatedDeliveryDate,
} from '../data/liwaData';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  items: CartItem[];
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onConfirmOrder: (order: IncomingFarmerOrder) => void;
}

interface FieldErrors {
  name?: string;
  phone?: string;
  address?: string;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  lang,
  items,
  onUpdateQty,
  onRemoveItem,
  onConfirmOrder,
}) => {
  const [emirateId, setEmirateId] = useState<string>('abu-dhabi');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});

  if (!isOpen) return null;

  const selectedEmirate = EMIRATES.find((em) => em.id === emirateId)!;
  const deliveryDateLabel = getNextConsolidatedDeliveryDate(
    selectedEmirate.deliveryWeekday,
    lang
  );
  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPriceAed * item.quantity,
    0
  );
  const shipping = items.length > 0 ? FLAT_SHIPPING_AED : 0;
  const total = subtotal + shipping;

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    const cleanName = customerName.trim();
    const cleanPhone = customerPhone.trim();
    const cleanAddress = deliveryAddress.trim();
    const nextErrors: FieldErrors = {};

    if (!cleanName) {
      nextErrors.name =
        lang === 'ar'
          ? 'يرجى إدخال الاسم الكامل.'
          : 'Customer full name is required.';
    }

    const digitsOnly = cleanPhone.replace(/\D/g, '');
    if (!cleanPhone || digitsOnly.length < 9) {
      nextErrors.phone =
        lang === 'ar'
          ? 'يرجى إدخال رقم هاتف إماراتي صحيح (+971...).'
          : 'Please enter a valid UAE phone number (+971...).';
    }

    if (!cleanAddress) {
      nextErrors.address =
        lang === 'ar'
          ? 'يرجى إدخال عنوان التوصيل (الشارع / المنطقة).'
          : 'Street / Area delivery address is required.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const orderId = `LHL-${Math.floor(1040 + (Date.now() % 8900))}`;
    onConfirmOrder({
      orderId,
      customerName: cleanName,
      customerPhone: cleanPhone,
      emirateId,
      deliveryAddress: cleanAddress,
      vanRunLabel: selectedEmirate.vanRunLabel,
      deliveryDateEn: getNextConsolidatedDeliveryDate(
        selectedEmirate.deliveryWeekday,
        'en'
      ),
      deliveryDateAr: getNextConsolidatedDeliveryDate(
        selectedEmirate.deliveryWeekday,
        'ar'
      ),
      items: [...items],
      subtotalAed: subtotal,
      shippingAed: shipping,
      totalAed: total,
      status: 'pending',
      isNew: true,
    });

    setCustomerName('');
    setCustomerPhone('');
    setDeliveryAddress('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#2C1E16]/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={UI_COPY.cart.title[lang]}
    >
      {/* Backdrop click to close on desktop */}
      <button
        type="button"
        onClick={onClose}
        aria-label={lang === 'ar' ? 'إغلاق السلة' : 'Close basket'}
        className="hidden sm:block flex-1 cursor-default"
      />

      <aside className="w-full sm:max-w-lg bg-[#FAF6F0] h-full flex flex-col sm:border-s border-[#2C1E16]/15 shadow-2xl">
        {/* Drawer Header with clear Close / Back button */}
        <div className="px-4 sm:px-6 py-3.5 bg-white border-b border-[#2C1E16]/10 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <ShoppingBag className="w-5 h-5 text-[#1E4620] shrink-0" aria-hidden="true" />
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#2C1E16] truncate">
              {UI_COPY.cart.title[lang]}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[44px] rounded-xl border border-[#2C1E16]/15 bg-[#FAF6F0] hover:bg-white text-xs sm:text-sm font-semibold text-[#2C1E16] shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
            <span>{lang === 'ar' ? 'رجوع / إغلاق' : 'Close / Back'}</span>
          </button>
        </div>

        {/* Drawer Body + Footer inside single form for reliable submission */}
        <form onSubmit={handleCheckout} noValidate className="flex-1 flex flex-col min-h-0">
          <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
            {items.length === 0 ? (
              <div className="py-16 text-center space-y-3">
                <div className="w-14 h-14 mx-auto rounded-full bg-[#EFE7DA] flex items-center justify-center text-[#1E4620]">
                  <ShoppingBag className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-[#2C1E16]">
                  {UI_COPY.cart.emptyTitle[lang]}
                </h3>
                <p className="text-sm text-[#5A463A] max-w-xs mx-auto leading-relaxed">
                  {UI_COPY.cart.emptyBody[lang]}
                </p>
              </div>
            ) : (
              <>
                {/* Itemized Basket List */}
                <ul className="space-y-3">
                  {items.map((item) => (
                    <li
                      key={item.key}
                      className="rounded-xl bg-white border border-[#2C1E16]/10 p-4 flex flex-col gap-3"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h3 className="text-sm font-bold text-[#2C1E16]">
                            {item.title[lang]}
                          </h3>
                          <p className="text-xs text-[#6B584C] mt-0.5">
                            {item.subtitle[lang]}
                          </p>
                          {item.adoptionDetails && (
                            <p className="text-xs font-mono font-semibold text-[#1E4620] mt-1 tabular-nums">
                              {item.adoptionDetails.treeId} · {item.adoptionDetails.sponsorName}
                            </p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          className="p-1.5 text-[#8C7A6E] hover:text-red-700 cursor-pointer"
                          aria-label={lang === 'ar' ? 'حذف العنصر' : 'Remove item'}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-[#2C1E16]/8">
                        <div className="inline-flex items-center gap-1 rounded-lg border border-[#2C1E16]/15 bg-[#FAF6F0] p-0.5">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, -1)}
                            className="w-7 h-7 inline-flex items-center justify-center rounded-md hover:bg-white text-[#2C1E16] cursor-pointer"
                            aria-label={lang === 'ar' ? 'إنقاص الكمية' : 'Decrease quantity'}
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-7 text-center text-xs font-bold tabular-nums text-[#2C1E16]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, 1)}
                            className="w-7 h-7 inline-flex items-center justify-center rounded-md hover:bg-white text-[#2C1E16] cursor-pointer"
                            aria-label={lang === 'ar' ? 'زيادة الكمية' : 'Increase quantity'}
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="text-sm font-bold text-[#2C1E16] tabular-nums">
                          {formatAed(item.unitPriceAed * item.quantity, lang)}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>

                {/* Required Checkout Form */}
                <div className="rounded-2xl bg-white border border-[#2C1E16]/10 p-5 space-y-4">
                  <h3 className="text-sm font-bold text-[#1E4620] pb-2 border-b border-[#2C1E16]/10">
                    {UI_COPY.cart.checkoutHeading[lang]}
                  </h3>

                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="cart-name"
                      className="block text-xs font-semibold text-[#2C1E16] mb-1.5"
                    >
                      {UI_COPY.cart.customerName[lang]} <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="cart-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => {
                        setCustomerName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder={lang === 'ar' ? 'خالد السويدي' : 'e.g., Khalid Al Suwaidi'}
                      className={`w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6F0] border text-sm text-[#2C1E16] placeholder:text-[#8C7A6E] focus:outline-none focus:ring-2 focus:ring-[#1E4620] ${
                        errors.name ? 'border-red-600' : 'border-[#2C1E16]/15'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs font-semibold text-red-700">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* UAE Phone Number */}
                  <div>
                    <label
                      htmlFor="cart-phone"
                      className="block text-xs font-semibold text-[#2C1E16] mb-1.5"
                    >
                      {UI_COPY.cart.customerPhone[lang]} <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="cart-phone"
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => {
                        setCustomerPhone(e.target.value);
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="+971 50 123 4567"
                      className={`w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6F0] border text-sm text-[#2C1E16] placeholder:text-[#8C7A6E] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#1E4620] ${
                        errors.phone ? 'border-red-600' : 'border-[#2C1E16]/15'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs font-semibold text-red-700">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  {/* Emirate Dropdown */}
                  <div>
                    <label
                      htmlFor="cart-emirate"
                      className="block text-xs font-semibold text-[#2C1E16] mb-1.5"
                    >
                      {UI_COPY.cart.emirateSelect[lang]} <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="cart-emirate"
                      value={emirateId}
                      onChange={(e) => setEmirateId(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#2C1E16]/15 text-sm font-medium text-[#2C1E16] focus:outline-none focus:ring-2 focus:ring-[#1E4620]"
                    >
                      {EMIRATES.map((em) => (
                        <option key={em.id} value={em.id}>
                          {em.name[lang]}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Dynamic Next Pooled Delivery Run */}
                  <div className="rounded-xl bg-[#FAF6F0] border border-[#D97706]/35 p-3.5 space-y-1">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#1E4620]">
                      <Truck className="w-4 h-4 text-[#D97706] shrink-0" aria-hidden="true" />
                      <span>{UI_COPY.cart.pooledTitle[lang]}</span>
                    </div>
                    <p className="text-sm font-bold text-[#2C1E16]">
                      {selectedEmirate.vanRunLabel[lang]}
                    </p>
                    <p className="text-xs font-semibold text-[#1E4620]">
                      {deliveryDateLabel}
                    </p>
                    <p className="text-xs text-[#5A463A]">
                      {selectedEmirate.routeLabel[lang]} · {UI_COPY.cart.pooledExplain[lang]}
                    </p>
                  </div>

                  {/* Street / Area Delivery Address */}
                  <div>
                    <label
                      htmlFor="cart-address"
                      className="block text-xs font-semibold text-[#2C1E16] mb-1.5"
                    >
                      {UI_COPY.cart.deliveryAddress[lang]} <span className="text-red-600">*</span>
                    </label>
                    <textarea
                      id="cart-address"
                      rows={2}
                      required
                      value={deliveryAddress}
                      onChange={(e) => {
                        setDeliveryAddress(e.target.value);
                        if (errors.address)
                          setErrors((prev) => ({ ...prev, address: undefined }));
                      }}
                      placeholder={
                        lang === 'ar'
                          ? 'مثال: المشرف، شارع 14، فيلا 22'
                          : 'e.g., Al Bateen, Street 12, Villa 18'
                      }
                      className={`w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6F0] border text-sm text-[#2C1E16] placeholder:text-[#8C7A6E] focus:outline-none focus:ring-2 focus:ring-[#1E4620] resize-none ${
                        errors.address ? 'border-red-600' : 'border-[#2C1E16]/15'
                      }`}
                    />
                    {errors.address && (
                      <p className="mt-1 text-xs font-semibold text-red-700">
                        {errors.address}
                      </p>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Drawer Footer Totals & Confirm Order */}
          {items.length > 0 && (
            <div className="px-6 py-4 bg-white border-t border-[#2C1E16]/10 space-y-3">
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-[#5A463A]">
                  <span>{UI_COPY.cart.subtotal[lang]}</span>
                  <span className="font-semibold tabular-nums">
                    {formatAed(subtotal, lang)}
                  </span>
                </div>
                <div className="flex justify-between text-[#5A463A]">
                  <span>{UI_COPY.cart.shipping[lang]}</span>
                  <span className="font-semibold tabular-nums">
                    {formatAed(shipping, lang)}
                  </span>
                </div>
                <div className="flex justify-between text-base font-bold text-[#2C1E16] pt-2 border-t border-[#2C1E16]/10">
                  <span>{UI_COPY.cart.total[lang]}</span>
                  <span className="text-[#1E4620] tabular-nums">
                    {formatAed(total, lang)}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-5 min-h-[46px] rounded-xl bg-[#1E4620] hover:bg-[#173719] text-white text-sm font-bold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706]"
              >
                {UI_COPY.cart.placeOrder[lang]}
              </button>
            </div>
          )}
        </form>
      </aside>
    </div>
  );
};
