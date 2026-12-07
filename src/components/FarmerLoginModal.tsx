import React, { useState } from 'react';
import { KeyRound, Lock, ShieldCheck, X } from 'lucide-react';
import { FARMERS, FarmId, Language } from '../data/liwaData';
import { LiwaLogoSvg } from './SvgArtwork';

interface FarmerLoginModalProps {
  isOpen: boolean;
  lang: Language;
  onClose: () => void;
  onSuccess: (farmId: FarmId) => void;
}

const DEMO_PIN = '1234';

export const FarmerLoginModal: React.FC<FarmerLoginModalProps> = ({
  isOpen,
  lang,
  onClose,
  onSuccess,
}) => {
  const [selectedFarmId, setSelectedFarmId] = useState<FarmId>('mazrouei');
  const [pin, setPin] = useState('');
  const [pinError, setPinError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin.trim() !== DEMO_PIN) {
      setPinError(
        lang === 'ar'
          ? 'رمز الدخول غير صحيح. استخدم الرمز التجريبي 1234.'
          : 'Invalid 4-digit PIN. Please enter 1234 or use Quick Demo Login.'
      );
      return;
    }
    setPinError(null);
    setPin('');
    onSuccess(selectedFarmId);
  };

  const handleQuickDemo = () => {
    setPinError(null);
    setPin('');
    onSuccess(selectedFarmId);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center sm:p-4 bg-[#2C1E16]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={
        lang === 'ar' ? 'تسجيل دخول بوابة المزارعين' : 'Verified Farmer Portal Login'
      }
    >
      <div className="w-full h-full sm:h-auto sm:max-w-md sm:rounded-2xl bg-[#FAF6F0] border border-[#2C1E16]/15 shadow-2xl overflow-y-auto flex flex-col">
        {/* Modal Header with clear Close / Back button */}
        <div className="px-4 sm:px-6 py-3.5 bg-white border-b border-[#2C1E16]/10 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <LiwaLogoSvg className="w-8 h-8 shrink-0" />
            <div className="min-w-0">
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#2C1E16] truncate">
                {lang === 'ar' ? 'بوابة المزارعين المعتمدين' : 'Verified Farmer Portal'}
              </h2>
              <p className="text-xs text-[#6B584C] truncate">
                {lang === 'ar'
                  ? 'دخول خاص لـ 10 مزارع في الظفرة'
                  : '10 Al Dhafra Farms & Crafters'}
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

        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-5 flex-1 flex flex-col justify-center">
          {/* Farm Selection across all 10 farms */}
          <div>
            <label
              htmlFor="farmer-login-farm"
              className="block text-xs font-semibold text-[#2C1E16] mb-1.5"
            >
              {lang === 'ar' ? 'اختر المزرعة (10 مزارع)' : 'Select Your Liwa Farm (10 Farms)'}
            </label>
            <select
              id="farmer-login-farm"
              value={selectedFarmId}
              onChange={(e) => setSelectedFarmId(e.target.value as FarmId)}
              className="w-full px-3.5 py-3 min-h-[48px] rounded-xl bg-white border border-[#2C1E16]/15 text-sm font-medium text-[#2C1E16] focus:outline-none focus:ring-2 focus:ring-[#1E4620]"
            >
              {FARMERS.map((farmer) => (
                <option key={farmer.id} value={farmer.id}>
                  {farmer.farmName[lang]} — {farmer.farmerName[lang]}
                </option>
              ))}
            </select>
          </div>

          {/* 4-Digit PIN */}
          <div>
            <label
              htmlFor="farmer-login-pin"
              className="block text-xs font-semibold text-[#2C1E16] mb-1.5"
            >
              {lang === 'ar' ? 'رمز الدخول المكون من 4 أرقام' : '4-Digit Grower PIN'}
            </label>
            <div className="relative">
              <Lock
                className="w-4 h-4 text-[#8C7A6E] absolute top-1/2 -translate-y-1/2 start-3.5"
                aria-hidden="true"
              />
              <input
                id="farmer-login-pin"
                type="password"
                inputMode="numeric"
                maxLength={4}
                value={pin}
                onChange={(e) => {
                  setPin(e.target.value.replace(/\D/g, '').slice(0, 4));
                  if (pinError) setPinError(null);
                }}
                placeholder="••••"
                className={`w-full ps-10 pe-4 py-3 min-h-[48px] rounded-xl bg-white border text-sm font-mono tracking-widest text-[#2C1E16] placeholder:text-[#8C7A6E] focus:outline-none focus:ring-2 focus:ring-[#1E4620] ${
                  pinError ? 'border-red-600' : 'border-[#2C1E16]/15'
                }`}
              />
            </div>
            {pinError && (
              <p className="mt-1.5 text-xs font-semibold text-red-700">
                {pinError}
              </p>
            )}
          </div>

          <div className="space-y-3 pt-1">
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 min-h-[48px] rounded-xl bg-[#1E4620] hover:bg-[#173719] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>
                {lang === 'ar' ? 'دخول لبوابة المزرعة' : 'Sign In to Farmer View'}
              </span>
            </button>

            <button
              type="button"
              onClick={handleQuickDemo}
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 min-h-[48px] rounded-xl border border-[#D97706]/40 bg-white hover:bg-[#FFF9EE] text-[#9A5204] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              <KeyRound className="w-4 h-4 text-[#D97706]" aria-hidden="true" />
              <span>
                {lang === 'ar'
                  ? 'دخول تجريبي سريع (الرمز: 1234)'
                  : 'Quick Demo Login (PIN: 1234)'}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
