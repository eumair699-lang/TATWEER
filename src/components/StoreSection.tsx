import React, { useState } from 'react';
import { Check, Plus, Search, X } from 'lucide-react';
import {
  FARMERS,
  FarmId,
  Language,
  Product,
  ProductCategory,
  STORE_CATEGORIES,
  UI_COPY,
  formatAed,
} from '../data/liwaData';
import { ProductIllustrationSvg } from './SvgArtwork';

interface StoreSectionProps {
  lang: Language;
  products: Product[];
  activeFarmFilter: FarmId | 'all';
  onChangeFarmFilter: (filter: FarmId | 'all') => void;
  onAddProduct: (product: Product, isSubscription: boolean) => void;
}

export const StoreSection: React.FC<StoreSectionProps> = ({
  lang,
  products,
  activeFarmFilter,
  onChangeFarmFilter,
  onAddProduct,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | ProductCategory>('all');
  const [subModes, setSubModes] = useState<Record<string, boolean>>({});
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const normalizedSearch = searchQuery.trim().toLowerCase();

  const filteredProducts = products.filter((product) => {
    if (activeFarmFilter !== 'all' && product.farmId !== activeFarmFilter) {
      return false;
    }
    if (activeCategory !== 'all' && product.category !== activeCategory) {
      return false;
    }
    if (normalizedSearch) {
      const farm = FARMERS.find((f) => f.id === product.farmId);
      const haystack = [
        product.name.en,
        product.name.ar,
        product.description.en,
        product.description.ar,
        farm?.farmName.en || '',
        farm?.farmName.ar || '',
        farm?.farmerName.en || '',
        farm?.farmerName.ar || '',
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalizedSearch);
    }
    return true;
  });

  const activeFarmObj =
    activeFarmFilter !== 'all'
      ? FARMERS.find((f) => f.id === activeFarmFilter)
      : null;

  const handleToggleMode = (productId: string, isSub: boolean) => {
    setSubModes((prev) => ({ ...prev, [productId]: isSub }));
  };

  const handleAdd = (product: Product) => {
    if (!product.inStock) return;
    const isSub = Boolean(subModes[product.id]);
    onAddProduct(product, isSub);
    setJustAddedId(product.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 1400);
  };

  return (
    <section id="store" className="py-12 sm:py-16 lg:py-20 border-b border-[#2C1E16]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-6">
          <p className="text-xs sm:text-sm font-semibold text-[#D97706] mb-1.5">
            {UI_COPY.storeSection.kicker[lang]}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#2C1E16] balance-text mb-2.5">
            {UI_COPY.storeSection.title[lang]}
          </h2>
          <p className="text-sm sm:text-base text-[#5A463A] leading-relaxed">
            {UI_COPY.storeSection.subtitle[lang]}
          </p>
        </div>

        {/* Search Bar + Horizontal Scrollable Category Filter Pills */}
        <div className="space-y-4 mb-8">
          <div className="flex flex-col md:flex-row md:items-center gap-3">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search
                className="w-4 h-4 text-[#8C7A6E] absolute top-1/2 -translate-y-1/2 start-4"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={UI_COPY.storeSection.searchPlaceholder[lang]}
                className="w-full ps-11 pe-10 py-3 min-h-[48px] rounded-xl bg-white border border-[#2C1E16]/15 text-sm text-[#2C1E16] placeholder:text-[#8C7A6E] focus:outline-none focus:ring-2 focus:ring-[#1E4620]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label={lang === 'ar' ? 'مسح البحث' : 'Clear search'}
                  className="absolute top-1/2 -translate-y-1/2 end-3 p-1 text-[#6B584C] hover:text-[#2C1E16] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Active Farm Chip Indicator if navigated from Farmers carousel */}
            {activeFarmObj && (
              <div className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-[#1E4620]/10 border border-[#1E4620]/25 text-xs sm:text-sm font-semibold text-[#1E4620]">
                <span>
                  {lang === 'ar' ? 'المزرعة:' : 'Farm:'}{' '}
                  {activeFarmObj.farmName[lang]}
                </span>
                <button
                  type="button"
                  onClick={() => onChangeFarmFilter('all')}
                  className="inline-flex items-center gap-1 underline underline-offset-2 cursor-pointer"
                >
                  <span>{lang === 'ar' ? 'عرض الكل' : 'Show all'}</span>
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>

          {/* Horizontal Scrollable Category Filter Tabs */}
          <div
            role="tablist"
            aria-label={lang === 'ar' ? 'تصنيف المنتجات' : 'Product Categories'}
            className="flex items-center gap-2 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {STORE_CATEGORIES.map((cat) => {
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2.5 min-h-[44px] rounded-full text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                    isSelected
                      ? 'bg-[#1E4620] text-white border-[#1E4620]'
                      : 'bg-white text-[#5A463A] border-[#2C1E16]/15 hover:border-[#1E4620]/40 hover:text-[#2C1E16]'
                  }`}
                >
                  {cat.label[lang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="rounded-2xl bg-white border border-[#2C1E16]/10 p-10 text-center space-y-3">
            <p className="text-base font-semibold text-[#2C1E16]">
              {lang === 'ar'
                ? 'لم يتم العثور على منتجات مطابقة لبحثك.'
                : 'No harvest items matched your search or filters.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
                onChangeFarmFilter('all');
              }}
              className="inline-flex items-center justify-center px-5 py-2.5 min-h-[48px] rounded-xl bg-[#1E4620] text-white text-sm font-semibold cursor-pointer"
            >
              {lang === 'ar' ? 'إعادة ضبط الفلاتر' : 'Reset All Filters'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredProducts.map((product) => {
              const farmer = FARMERS.find((f) => f.id === product.farmId)!;
              const isSub = Boolean(subModes[product.id]);
              const effectivePrice = isSub
                ? Math.round(product.priceAed * 0.85 * 100) / 100
                : product.priceAed;
              const isAdded = justAddedId === product.id;

              return (
                <article
                  key={product.id}
                  className="flex flex-col justify-between rounded-2xl bg-white border border-[#2C1E16]/10 overflow-hidden transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div>
                    <div className="bg-[#F4EDE2] border-b border-[#2C1E16]/10">
                      <ProductIllustrationSvg
                        kind={product.illustrationKey}
                        className="w-full h-44 object-cover"
                      />
                    </div>

                    <div className="p-5 sm:p-6">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#6B584C] mb-1.5">
                        <span className="text-[#1E4620] font-semibold">
                          {farmer.farmName[lang]}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{product.weight[lang]}</span>
                      </div>

                      <h3 className="text-lg sm:text-xl font-bold text-[#2C1E16] mb-1.5">
                        {product.name[lang]}
                      </h3>

                      <p className="text-sm text-[#5A463A] leading-relaxed mb-3">
                        {product.description[lang]}
                      </p>

                      <p className="text-xs font-medium text-[#6B584C] mb-4">
                        {product.originNote[lang]}
                      </p>

                      <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#FAF6F0] border border-[#2C1E16]/10 mb-4">
                        <button
                          type="button"
                          onClick={() => handleToggleMode(product.id, false)}
                          className={`px-2.5 py-2 min-h-[40px] rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                            !isSub
                              ? 'bg-white text-[#2C1E16] shadow-sm'
                              : 'text-[#6B584C] hover:text-[#2C1E16]'
                          }`}
                        >
                          {UI_COPY.storeSection.oneTime[lang]}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleToggleMode(product.id, true)}
                          className={`px-2.5 py-2 min-h-[40px] rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                            isSub
                              ? 'bg-[#1E4620] text-white shadow-sm'
                              : 'text-[#6B584C] hover:text-[#1E4620]'
                          }`}
                        >
                          {UI_COPY.storeSection.subscription[lang]}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-3 border-t border-[#2C1E16]/10 flex items-center justify-between gap-3">
                    <div className="flex items-baseline gap-2 tabular-nums">
                      <span className="text-xl sm:text-2xl font-bold text-[#2C1E16]">
                        {formatAed(effectivePrice, lang)}
                      </span>
                      {isSub && (
                        <span className="text-xs sm:text-sm line-through text-[#8C7A6E]">
                          {formatAed(product.priceAed, lang)}
                        </span>
                      )}
                    </div>

                    {product.inStock ? (
                      <button
                        type="button"
                        onClick={() => handleAdd(product)}
                        className={`inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-2.5 min-h-[48px] rounded-xl text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E4620] ${
                          isAdded
                            ? 'bg-[#D97706] text-white'
                            : 'bg-[#1E4620] hover:bg-[#173719] text-white'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-4 h-4" aria-hidden="true" />
                            <span>{UI_COPY.storeSection.addedFeedback[lang]}</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-4 h-4" aria-hidden="true" />
                            <span>{UI_COPY.storeSection.addToBasket[lang]}</span>
                          </>
                        )}
                      </button>
                    ) : (
                      <span className="text-xs font-bold text-[#B45309] text-end">
                        {UI_COPY.storeSection.outOfStock[lang]}
                      </span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
