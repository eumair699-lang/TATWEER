import { useEffect, useState } from 'react';
import { Lock } from 'lucide-react';
import {
  CartItem,
  FARMERS,
  FarmId,
  IncomingFarmerOrder,
  Language,
  PALM_ADOPTION_PRICE_AED,
  PRODUCTS,
  Product,
  SEED_INCOMING_ORDERS,
} from './data/liwaData';
import { Header } from './components/Header';
import { MobileBottomNav } from './components/MobileBottomNav';
import { HeroSection } from './components/HeroSection';
import { FarmersSection } from './components/FarmersSection';
import { StoreSection } from './components/StoreSection';
import { AdoptPalmSection } from './components/AdoptPalmSection';
import { QrGeneratorSection } from './components/QrGeneratorSection';
import { CorporateGiftingSection } from './components/CorporateGiftingSection';
import { CartDrawer } from './components/CartDrawer';
import { OrderConfirmationModal } from './components/OrderConfirmationModal';
import { FarmerView } from './components/FarmerView';
import { FarmerLoginModal } from './components/FarmerLoginModal';
import { LiwaLogoSvg } from './components/SvgArtwork';
import { IntroLogoOverlay } from './components/IntroLogoOverlay';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [authenticatedFarmId, setAuthenticatedFarmId] = useState<FarmId | null>(
    null
  );
  const [isFarmerLoginOpen, setIsFarmerLoginOpen] = useState(false);
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [activeFarmFilter, setActiveFarmFilter] = useState<FarmId | 'all'>('all');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [incomingOrders, setIncomingOrders] =
    useState<IncomingFarmerOrder[]>(SEED_INCOMING_ORDERS);
  const [confirmedOrder, setConfirmedOrder] =
    useState<IncomingFarmerOrder | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const toggleLang = () => {
    setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  const jumpToFarmerStore = (farmId: FarmId) => {
    setAuthenticatedFarmId(null);
    setActiveFarmFilter(farmId);
    window.setTimeout(() => {
      const storeEl = document.getElementById('store');
      if (storeEl) {
        storeEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 40);
  };

  const handleAddProduct = (product: Product, isSubscription: boolean) => {
    const farm = FARMERS.find((f) => f.id === product.farmId)!;
    const unitPrice = isSubscription
      ? Math.round(product.priceAed * 0.85 * 100) / 100
      : product.priceAed;
    const key = `${product.id}__${isSubscription ? 'sub' : 'once'}`;

    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          key,
          type: 'product',
          productId: product.id,
          farmId: product.farmId,
          title: product.name,
          subtitle: {
            en: `${farm.farmName.en} · ${
              isSubscription ? 'Seasonal Subscription (-15%)' : product.weight.en
            }`,
            ar: `${farm.farmName.ar} · ${
              isSubscription ? 'اشتراك موسمي (خصم 15%)' : product.weight.ar
            }`,
          },
          unitPriceAed: unitPrice,
          quantity: 1,
          isSubscription,
        },
      ];
    });
  };

  const handleAdoptPalm = (details: {
    sponsorName: string;
    farmId: FarmId;
    cultivar: 'khalas' | 'dabbas';
    treeId: string;
  }) => {
    const farm = FARMERS.find((f) => f.id === details.farmId)!;
    const key = `adopt__${details.farmId}__${details.cultivar}__${details.treeId}`;
    const cultivarEn =
      details.cultivar === 'khalas' ? 'Khalas Date Palm' : 'Dabbas Date Palm';
    const cultivarAr =
      details.cultivar === 'khalas' ? 'نخلة خلاص أصيلة' : 'نخلة دباس ليوا';

    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          key,
          type: 'adoption',
          farmId: details.farmId,
          title: {
            en: `Adopt-a-Palm: ${cultivarEn}`,
            ar: `تبنّي نخلة: ${cultivarAr}`,
          },
          subtitle: {
            en: `${farm.farmName.en} · Annual Sponsorship`,
            ar: `${farm.farmName.ar} · رعاية سنوية`,
          },
          unitPriceAed: PALM_ADOPTION_PRICE_AED,
          quantity: 1,
          adoptionDetails: {
            sponsorName: details.sponsorName,
            cultivar: details.cultivar,
            treeId: details.treeId,
          },
        },
      ];
    });
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleConfirmOrder = (order: IncomingFarmerOrder) => {
    setIsCartOpen(false);
    setIncomingOrders((prev) => [order, ...prev]);
    setConfirmedOrder(order);
    setCartItems([]);
  };

  const handleToggleOrderStatus = (orderId: string) => {
    setIncomingOrders((prev) =>
      prev.map((order) =>
        order.orderId === orderId
          ? {
              ...order,
              status: order.status === 'pending' ? 'packed' : 'pending',
            }
          : order
      )
    );
  };

  const handleToggleProductStock = (productId: string) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, inStock: !p.inStock } : p))
    );
  };

  const handleAddNewProduct = (newProduct: Product) => {
    setProducts((prev) => [newProduct, ...prev]);
  };

  const handleFarmerLoginSuccess = (farmId: FarmId) => {
    setIsFarmerLoginOpen(false);
    setAuthenticatedFarmId(farmId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogoutToStorefront = () => {
    setAuthenticatedFarmId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6F0] text-[#2C1E16] overflow-x-hidden">
      <IntroLogoOverlay lang={lang} onToggleLang={toggleLang} />
      <Header
        lang={lang}
        onToggleLang={toggleLang}
        cartCount={totalCount}
        onOpenCart={() => setIsCartOpen(true)}
        onNavigateSection={() => setAuthenticatedFarmId(null)}
      />

      <main className="flex-1">
        {authenticatedFarmId === null ? (
          <>
            <HeroSection lang={lang} />
            <FarmersSection lang={lang} onSelectFarmerStore={jumpToFarmerStore} />
            <StoreSection
              lang={lang}
              products={products}
              activeFarmFilter={activeFarmFilter}
              onChangeFarmFilter={setActiveFarmFilter}
              onAddProduct={handleAddProduct}
            />
            <AdoptPalmSection lang={lang} onAdoptPalm={handleAdoptPalm} />
            <QrGeneratorSection
              lang={lang}
              onSimulateScan={jumpToFarmerStore}
              onOpenFarmerLogin={() => setIsFarmerLoginOpen(true)}
            />
            <CorporateGiftingSection lang={lang} />
          </>
        ) : (
          <FarmerView
            lang={lang}
            authenticatedFarmId={authenticatedFarmId}
            products={products}
            orders={incomingOrders}
            onToggleOrderStatus={handleToggleOrderStatus}
            onToggleProductStock={handleToggleProductStock}
            onAddNewProduct={handleAddNewProduct}
            onLogout={handleLogoutToStorefront}
          />
        )}
      </main>

      {/* Clean Heritage Footer with extra bottom clearance for mobile bottom app bar */}
      <footer className="bg-white border-t border-[#2C1E16]/10 pt-10 pb-24 lg:pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-[#5A463A]">
          <div className="flex items-center gap-2.5">
            <LiwaLogoSvg className="w-7 h-7" />
            <span className="font-bold text-[#2C1E16]">
              Liwa Harvest Link · رابط حصاد ليوا
            </span>
          </div>

          <p className="text-xs sm:text-sm text-center">
            {lang === 'ar'
              ? 'مبادرة لربط 10 مزارع عائلية في الظفرة بزوار مهرجانات ليوا على مدار العام.'
              : 'Connecting 10 Al Dhafra family farms directly with Liwa festival visitors all year round.'}
          </p>

          <button
            type="button"
            onClick={() => setIsFarmerLoginOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[48px] rounded-xl border border-[#1E4620]/30 bg-[#FAF6F0] hover:bg-[#1E4620] text-xs sm:text-sm font-semibold text-[#1E4620] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Lock className="w-4 h-4 text-[#D97706]" aria-hidden="true" />
            <span>Verified Farmer Portal Login (بوابة المزارعين)</span>
          </button>
        </div>
      </footer>

      {/* Fixed Native Mobile App Bottom Navigation Bar */}
      {authenticatedFarmId === null && (
        <MobileBottomNav
          lang={lang}
          onNavigate={() => setAuthenticatedFarmId(null)}
        />
      )}

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        lang={lang}
        items={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onConfirmOrder={handleConfirmOrder}
      />

      <OrderConfirmationModal
        order={confirmedOrder}
        lang={lang}
        onClose={() => setConfirmedOrder(null)}
      />

      <FarmerLoginModal
        isOpen={isFarmerLoginOpen}
        lang={lang}
        onClose={() => setIsFarmerLoginOpen(false)}
        onSuccess={handleFarmerLoginSuccess}
      />
    </div>
  );
}
