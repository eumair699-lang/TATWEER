import React, { useState } from 'react';
import {
  Check,
  CheckCircle2,
  LogOut,
  MapPin,
  Package,
  Phone,
  Plus,
  Truck,
} from 'lucide-react';
import {
  EMIRATES,
  FARMERS,
  FarmId,
  IncomingFarmerOrder,
  Language,
  Product,
  ProductCategory,
  STORE_CATEGORIES,
  UI_COPY,
  formatAed,
} from '../data/liwaData';

interface FarmerViewProps {
  lang: Language;
  authenticatedFarmId: FarmId;
  products: Product[];
  orders: IncomingFarmerOrder[];
  onToggleOrderStatus: (orderId: string) => void;
  onToggleProductStock: (productId: string) => void;
  onAddNewProduct: (product: Product) => void;
  onLogout: () => void;
}

export const FarmerView: React.FC<FarmerViewProps> = ({
  lang,
  authenticatedFarmId,
  products,
  orders,
  onToggleOrderStatus,
  onToggleProductStock,
  onAddNewProduct,
  onLogout,
}) => {
  const [selectedFarmId, setSelectedFarmId] = useState<FarmId | 'all'>('all');

  // "+ List New Harvest Product" form state
  const [itemName, setItemName] = useState('');
  const [priceAed, setPriceAed] = useState('');
  const [weight, setWeight] = useState('');
  const [category, setCategory] = useState<ProductCategory>('dates');
  const [productError, setProductError] = useState<string | null>(null);
  const [productAddedMsg, setProductAddedMsg] = useState<string | null>(null);

  const loggedInFarmer = FARMERS.find((f) => f.id === authenticatedFarmId)!;
  const farmProducts = products.filter((p) => p.farmId === authenticatedFarmId);

  const filteredOrders =
    selectedFarmId === 'all'
      ? orders
      : orders.filter((order) =>
          order.items.some((item) => item.farmId === selectedFarmId)
        );

  const pendingCount = filteredOrders.filter((o) => o.status === 'pending').length;
  const packedCount = filteredOrders.filter((o) => o.status === 'packed').length;

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = itemName.trim();
    const parsedPrice = Number(priceAed);
    const cleanWeight = weight.trim();

    if (!cleanName || !cleanWeight || Number.isNaN(parsedPrice) || parsedPrice <= 0) {
      setProductError(
        lang === 'ar'
          ? 'يرجى إدخال اسم المنتج والسعر بالدرهم والوزن بشكل صحيح.'
          : 'Please enter a valid item name, price in AED, and weight.'
      );
      return;
    }

    setProductError(null);

    const illustrationKey =
      category === 'honey'
        ? 'sidr'
        : category === 'coffee-spices'
        ? 'gahwa'
        : category === 'home-crafts'
        ? 'dibs'
        : 'khalas';

    const newProduct: Product = {
      id: `custom-${Date.now()}`,
      farmId: authenticatedFarmId,
      category,
      name: { en: cleanName, ar: cleanName },
      weight: { en: cleanWeight, ar: cleanWeight },
      description: {
        en: `Freshly listed directly by ${loggedInFarmer.farmerName.en} from ${loggedInFarmer.location.en}.`,
        ar: `طازج ومُضاف مباشرة من ${loggedInFarmer.farmerName.ar} في ${loggedInFarmer.location.ar}.`,
      },
      priceAed: Math.round(parsedPrice * 100) / 100,
      originNote: {
        en: 'Fresh Harvest Listing · Direct from Farm',
        ar: 'إدراج حصاد طازج · مباشر من المزرعة',
      },
      illustrationKey,
      inStock: true,
    };

    onAddNewProduct(newProduct);
    setItemName('');
    setPriceAed('');
    setWeight('');
    setProductAddedMsg(
      lang === 'ar'
        ? `تمت إضافة «${cleanName}» إلى متجر العملاء بنجاح.`
        : `“${cleanName}” is now live in the Customer Marketplace.`
    );
    window.setTimeout(() => setProductAddedMsg(null), 4000);
  };

  return (
    <section className="py-8 sm:py-12 min-h-[75vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Authenticated Top Bar inside Farmer View */}
        <div className="rounded-2xl bg-white border border-[#2C1E16]/10 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#D97706] mb-1">
              {lang === 'ar'
                ? 'تم التحقق · بوابة المزارعين'
                : 'Authenticated Grower Session'}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#2C1E16]">
              {loggedInFarmer.farmName[lang]} · {loggedInFarmer.farmerName[lang]}
            </h1>
          </div>

          <button
            type="button"
            onClick={onLogout}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[48px] rounded-xl border border-[#2C1E16]/20 bg-[#FAF6F0] hover:bg-[#1E4620] text-[#2C1E16] hover:text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <LogOut className="w-4 h-4" aria-hidden="true" />
            <span>
              {lang === 'ar' ? 'تسجيل الخروج للمتجر' : 'Log Out to Storefront'}
            </span>
          </button>
        </div>

        {/* Stock Status Toggles for Farm's Products */}
        <div className="rounded-2xl bg-white border border-[#2C1E16]/10 p-5 sm:p-6 space-y-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#2C1E16]">
              {lang === 'ar' ? 'حالة توفر منتجاتك' : 'Manage Harvest Stock Status'}
            </h2>
            <p className="text-xs sm:text-sm text-[#5A463A] mt-0.5">
              {lang === 'ar'
                ? 'حدّث حالة التوفر ليظهر مباشرة للمتسوقين في المتجر.'
                : 'Toggle stock availability live for shoppers in the Customer Marketplace.'}
            </p>
          </div>

          <div className="divide-y divide-[#2C1E16]/10">
            {farmProducts.map((product) => (
              <div
                key={product.id}
                className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <p className="text-sm font-bold text-[#2C1E16]">
                    {product.name[lang]}
                  </p>
                  <p className="text-xs text-[#6B584C] tabular-nums">
                    {product.weight[lang]} · {formatAed(product.priceAed, lang)}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleProductStock(product.id)}
                  className={`inline-flex items-center justify-center px-4 py-2.5 min-h-[44px] rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                    product.inStock
                      ? 'bg-[#1E4620]/10 border-[#1E4620]/30 text-[#1E4620] hover:bg-[#1E4620] hover:text-white'
                      : 'bg-[#FEF3C7] border-[#D97706]/40 text-[#92400E] hover:bg-[#D97706] hover:text-white'
                  }`}
                >
                  {product.inStock
                    ? lang === 'ar'
                      ? 'متوفر في المتجر ✓ (اضغط للإيقاف)'
                      : 'In Stock ✓ (Tap to Mark Sold Out)'
                    : lang === 'ar'
                    ? 'غير متوفر (اضغط لإعادة التفعيل)'
                    : 'Sold Out (Tap to Restock)'}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* + List New Harvest Product Card */}
        <div className="rounded-2xl bg-white border border-[#2C1E16]/10 p-5 sm:p-6 space-y-5">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#1E4620]">
              {lang === 'ar'
                ? '+ إضافة منتج حصاد جديد'
                : '+ List New Harvest Product'}
            </h2>
            <p className="text-sm text-[#5A463A] mt-1">
              {lang === 'ar'
                ? 'أضف منتجاً موسمياً جديداً ليظهر فوراً للعملاء في متجر الحصاد.'
                : 'Publish a fresh seasonal harvest item directly to the Customer Marketplace.'}
            </p>
          </div>

          <form
            onSubmit={handleCreateProduct}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end"
          >
            <div className="lg:col-span-4">
              <label
                htmlFor="new-item-name"
                className="block text-xs font-semibold text-[#2C1E16] mb-1.5"
              >
                {lang === 'ar' ? 'اسم المنتج' : 'Item Name'}
              </label>
              <input
                id="new-item-name"
                type="text"
                value={itemName}
                onChange={(e) => {
                  setItemName(e.target.value);
                  if (productError) setProductError(null);
                }}
                placeholder={
                  lang === 'ar' ? 'مثال: رطب لولو طازج' : 'e.g., Fresh Liwa Lulu Rutab'
                }
                className="w-full px-3.5 py-2.5 min-h-[48px] rounded-xl bg-[#FAF6F0] border border-[#2C1E16]/15 text-sm text-[#2C1E16] focus:outline-none focus:ring-2 focus:ring-[#1E4620]"
              />
            </div>

            <div className="lg:col-span-2">
              <label
                htmlFor="new-item-price"
                className="block text-xs font-semibold text-[#2C1E16] mb-1.5"
              >
                {lang === 'ar' ? 'السعر (د.إ)' : 'Price (AED)'}
              </label>
              <input
                id="new-item-price"
                type="number"
                min="1"
                step="0.5"
                value={priceAed}
                onChange={(e) => {
                  setPriceAed(e.target.value);
                  if (productError) setProductError(null);
                }}
                placeholder="90"
                className="w-full px-3.5 py-2.5 min-h-[48px] rounded-xl bg-[#FAF6F0] border border-[#2C1E16]/15 text-sm text-[#2C1E16] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#1E4620]"
              />
            </div>

            <div className="lg:col-span-2">
              <label
                htmlFor="new-item-weight"
                className="block text-xs font-semibold text-[#2C1E16] mb-1.5"
              >
                {lang === 'ar' ? 'الوزن / العبوة' : 'Weight'}
              </label>
              <input
                id="new-item-weight"
                type="text"
                value={weight}
                onChange={(e) => {
                  setWeight(e.target.value);
                  if (productError) setProductError(null);
                }}
                placeholder={lang === 'ar' ? 'صندوق 2 كجم' : 'e.g., 2kg Box'}
                className="w-full px-3.5 py-2.5 min-h-[48px] rounded-xl bg-[#FAF6F0] border border-[#2C1E16]/15 text-sm text-[#2C1E16] focus:outline-none focus:ring-2 focus:ring-[#1E4620]"
              />
            </div>

            <div className="lg:col-span-2">
              <label
                htmlFor="new-item-category"
                className="block text-xs font-semibold text-[#2C1E16] mb-1.5"
              >
                {lang === 'ar' ? 'الفئة' : 'Category'}
              </label>
              <select
                id="new-item-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as ProductCategory)}
                className="w-full px-3 py-2.5 min-h-[48px] rounded-xl bg-[#FAF6F0] border border-[#2C1E16]/15 text-sm text-[#2C1E16] focus:outline-none focus:ring-2 focus:ring-[#1E4620]"
              >
                {STORE_CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.label[lang]}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2 lg:col-span-2">
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[48px] rounded-xl bg-[#1E4620] hover:bg-[#173719] text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>{lang === 'ar' ? 'إضافة للمتجر' : 'Publish Item'}</span>
              </button>
            </div>
          </form>

          {productError && (
            <p className="text-xs font-semibold text-red-700">{productError}</p>
          )}

          {productAddedMsg && (
            <div
              role="status"
              className="inline-flex items-center gap-2 rounded-xl bg-[#1E4620]/10 border border-[#1E4620]/25 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#1E4620]"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{productAddedMsg}</span>
            </div>
          )}
        </div>

        {/* Incoming Orders Header & Summary Strip */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pt-2">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-[#D97706] mb-1.5">
              {UI_COPY.farmerView.kicker[lang]}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#2C1E16] balance-text mb-2">
              {UI_COPY.farmerView.title[lang]}
            </h2>
            <p className="text-sm sm:text-base text-[#5A463A] leading-relaxed">
              {UI_COPY.farmerView.subtitle[lang]}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:gap-4 shrink-0">
            <div className="rounded-xl bg-white border border-[#2C1E16]/10 px-3 sm:px-4 py-3 text-center">
              <span className="block text-[11px] sm:text-xs text-[#6B584C]">
                {lang === 'ar' ? 'إجمالي الطلبات' : 'Total Orders'}
              </span>
              <span className="text-xl font-bold text-[#2C1E16] tabular-nums">
                {filteredOrders.length}
              </span>
            </div>
            <div className="rounded-xl bg-white border border-[#2C1E16]/10 px-3 sm:px-4 py-3 text-center">
              <span className="block text-[11px] sm:text-xs text-[#6B584C]">
                {lang === 'ar' ? 'بانتظار التجهيز' : 'Pending Pack'}
              </span>
              <span className="text-xl font-bold text-[#D97706] tabular-nums">
                {pendingCount}
              </span>
            </div>
            <div className="rounded-xl bg-white border border-[#2C1E16]/10 px-3 sm:px-4 py-3 text-center">
              <span className="block text-[11px] sm:text-xs text-[#6B584C]">
                {lang === 'ar' ? 'جاهز للشاحنة' : 'Packed Ready'}
              </span>
              <span className="text-xl font-bold text-[#1E4620] tabular-nums">
                {packedCount}
              </span>
            </div>
          </div>
        </div>

        {/* Horizontal Scrollable Farm Filter Controls across all 10 Farms */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <button
            type="button"
            onClick={() => setSelectedFarmId('all')}
            className={`px-4 py-2.5 min-h-[44px] rounded-full text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
              selectedFarmId === 'all'
                ? 'bg-[#1E4620] text-white border-[#1E4620]'
                : 'bg-white text-[#5A463A] border-[#2C1E16]/15 hover:text-[#2C1E16]'
            }`}
          >
            {UI_COPY.storeSection.allFilter[lang]}
          </button>
          {FARMERS.map((farmer) => (
            <button
              key={farmer.id}
              type="button"
              onClick={() => setSelectedFarmId(farmer.id)}
              className={`px-4 py-2.5 min-h-[44px] rounded-full text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                selectedFarmId === farmer.id
                  ? 'bg-[#1E4620] text-white border-[#1E4620]'
                  : 'bg-white text-[#5A463A] border-[#2C1E16]/15 hover:text-[#2C1E16]'
              }`}
            >
              {farmer.farmName[lang]}
            </button>
          ))}
        </div>

        {/* Incoming Orders List */}
        {filteredOrders.length === 0 ? (
          <div className="rounded-2xl bg-white border border-[#2C1E16]/10 p-12 text-center text-[#5A463A]">
            {lang === 'ar'
              ? 'لا توجد طلبات واردة لهذه المزرعة حالياً.'
              : 'No incoming pickup orders for this farm yet.'}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5">
            {filteredOrders.map((order) => {
              const emirate = EMIRATES.find((e) => e.id === order.emirateId);
              const visibleItems =
                selectedFarmId === 'all'
                  ? order.items
                  : order.items.filter((i) => i.farmId === selectedFarmId);

              const farmSubtotal = visibleItems.reduce(
                (sum, i) => sum + i.unitPriceAed * i.quantity,
                0
              );

              return (
                <article
                  key={order.orderId}
                  className={`rounded-2xl bg-white border p-5 sm:p-6 transition-colors ${
                    order.isNew
                      ? 'border-[#D97706] shadow-sm'
                      : 'border-[#2C1E16]/10'
                  }`}
                >
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                    <div className="space-y-4 flex-1">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span className="font-mono text-base font-bold text-[#1E4620] tabular-nums">
                          #{order.orderId}
                        </span>
                        <span aria-hidden="true" className="text-[#8C7A6E]">·</span>
                        <span className="text-sm font-bold text-[#2C1E16]">
                          {order.customerName}
                        </span>
                        {order.isNew && (
                          <>
                            <span aria-hidden="true" className="text-[#8C7A6E]">·</span>
                            <span className="text-xs font-bold text-[#D97706]">
                              {lang === 'ar' ? 'طلب جديد الآن' : 'Just Placed'}
                            </span>
                          </>
                        )}
                        <span aria-hidden="true" className="text-[#8C7A6E]">·</span>
                        <span
                          className={`text-xs font-bold ${
                            order.status === 'packed'
                              ? 'text-[#1E4620]'
                              : 'text-[#D97706]'
                          }`}
                        >
                          {order.status === 'packed'
                            ? UI_COPY.farmerView.packedReady[lang]
                            : UI_COPY.farmerView.pendingStatus[lang]}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-[#5A463A] bg-[#FAF6F0] rounded-xl p-3.5 border border-[#2C1E16]/10">
                        <div className="flex items-start gap-2">
                          <Phone className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" aria-hidden="true" />
                          <div>
                            <span className="block text-[#6B584C]">
                              {lang === 'ar' ? 'الهاتف' : 'Phone'}
                            </span>
                            <span className="font-semibold text-[#2C1E16] tabular-nums" dir="ltr">
                              {order.customerPhone}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-start gap-2">
                          <MapPin className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" aria-hidden="true" />
                          <div>
                            <span className="block text-[#6B584C]">
                              {emirate ? emirate.name[lang] : order.emirateId}
                            </span>
                            <span className="font-semibold text-[#2C1E16]">
                              {order.deliveryAddress}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-start gap-2">
                          <Truck className="w-4 h-4 text-[#1E4620] shrink-0 mt-0.5" aria-hidden="true" />
                          <div>
                            <span className="block text-[#6B584C]">
                              {order.vanRunLabel[lang]}
                            </span>
                            <span className="font-semibold text-[#1E4620]">
                              {lang === 'ar' ? order.deliveryDateAr : order.deliveryDateEn}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div>
                        <p className="text-xs font-semibold text-[#6B584C] mb-2">
                          {lang === 'ar'
                            ? 'الأصناف المطلوبة للتجهيز:'
                            : 'Harvest Items to Pack:'}
                        </p>
                        <ul className="space-y-1.5">
                          {visibleItems.map((item) => (
                            <li
                              key={item.key}
                              className="flex flex-wrap items-center justify-between gap-2 text-sm py-1.5 border-b border-[#2C1E16]/8 last:border-b-0"
                            >
                              <span className="font-semibold text-[#2C1E16]">
                                {item.quantity} × {item.title[lang]}
                                <span className="ms-2 text-xs font-normal text-[#6B584C]">
                                  ({item.subtitle[lang]}
                                  {item.adoptionDetails
                                    ? ` · ${item.adoptionDetails.treeId} · ${item.adoptionDetails.sponsorName}`
                                    : ''}
                                  )
                                </span>
                              </span>
                              <span className="font-semibold text-[#2C1E16] tabular-nums">
                                {formatAed(item.unitPriceAed * item.quantity, lang)}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="lg:w-64 shrink-0 flex flex-col justify-between gap-4 lg:border-s lg:border-[#2C1E16]/10 lg:ps-6">
                      <div>
                        <span className="block text-xs text-[#6B584C]">
                          {selectedFarmId === 'all'
                            ? lang === 'ar'
                              ? 'إجمالي الطلب (شامل الشحن)'
                              : 'Order Total (incl. 25 AED van)'
                            : lang === 'ar'
                            ? 'صافي مستحق المزرعة'
                            : 'Farm Harvest Payout'}
                        </span>
                        <span className="text-2xl font-bold text-[#1E4620] tabular-nums">
                          {formatAed(
                            selectedFarmId === 'all' ? order.totalAed : farmSubtotal,
                            lang
                          )}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onToggleOrderStatus(order.orderId)}
                        className={`w-full inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[48px] rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                          order.status === 'packed'
                            ? 'bg-[#FAF6F0] border border-[#1E4620]/30 text-[#1E4620] hover:bg-[#EFE7DA]'
                            : 'bg-[#1E4620] hover:bg-[#173719] text-white'
                        }`}
                      >
                        {order.status === 'packed' ? (
                          <>
                            <Check className="w-4 h-4" aria-hidden="true" />
                            <span>{UI_COPY.farmerView.packedReady[lang]}</span>
                          </>
                        ) : (
                          <>
                            <Package className="w-4 h-4" aria-hidden="true" />
                            <span>{UI_COPY.farmerView.markPacked[lang]}</span>
                          </>
                        )}
                      </button>
                    </div>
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
