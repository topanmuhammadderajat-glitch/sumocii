import { useEffect, useMemo, useState } from 'react';
import { AboutContactSection } from './components/AboutContactSection';
import { CartDrawer, CartEntry } from './components/CartDrawer';
import { CustomCursor } from './components/CustomCursor';
import { FeaturesStatsSection } from './components/FeaturesStatsSection';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { OrderGuideSection } from './components/OrderGuideSection';
import { SocialProofSection } from './components/SocialProofSection';
import { TeamSection } from './components/TeamSection';
import { Language, MENU_TRANSLATIONS_EN, ThemeMode, UI_COPY } from './data/i18n';
import { MENU_ITEMS, MenuCategory, MenuItem } from './data/storeData';

const STORAGE_KEY = 'sumoci_cart_quantities_v1';
const LANG_STORAGE_KEY = 'sumoci_lang_v1';
const THEME_STORAGE_KEY = 'sumoci_theme_v1';

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'en' || saved === 'id') {
        return saved;
      }
    } catch {
      // Abaikan jika penyimpanan lokal tidak tersedia
    }
    return 'id';
  });

  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') {
        return saved;
      }
    } catch {
      // Abaikan jika penyimpanan lokal tidak tersedia
    }
    return 'light';
  });

  const [cartQuantities, setCartQuantities] = useState<Record<string, number>>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved) as Record<string, number>;
      }
    } catch {
      // Abaikan jika penyimpanan lokal tidak tersedia
    }
    return {};
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [inquirySubjectPrefill, setInquirySubjectPrefill] = useState('');
  const [menuSelectionRequest, setMenuSelectionRequest] = useState<{
    category: MenuCategory;
    itemId?: string;
    nonce: number;
  } | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Abaikan
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Abaikan
    }
  }, [lang]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cartQuantities));
    } catch {
      // Abaikan jika penyimpanan lokal dibatasi
    }
  }, [cartQuantities]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2400);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const cartEntries: CartEntry[] = useMemo(() => {
    return MENU_ITEMS.reduce<CartEntry[]>((acc, item) => {
      const quantity = cartQuantities[item.id] ?? 0;
      if (quantity > 0) {
        acc.push({ item, quantity });
      }
      return acc;
    }, []);
  }, [cartQuantities]);

  const totalItems = useMemo(
    () => cartEntries.reduce((sum, entry) => sum + entry.quantity, 0),
    [cartEntries]
  );

  const subtotal = useMemo(
    () => cartEntries.reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0),
    [cartEntries]
  );

  const handleAddItem = (item: MenuItem) => {
    setCartQuantities((prev) => ({
      ...prev,
      [item.id]: (prev[item.id] ?? 0) + 1,
    }));
    const itemName = lang === 'en' ? MENU_TRANSLATIONS_EN[item.id]?.name ?? item.name : item.name;
    setToastMessage(`${itemName} ${UI_COPY[lang].cart.toastAdded}`);
  };

  const handleDecreaseItem = (itemId: string) => {
    setCartQuantities((prev) => {
      const current = prev[itemId] ?? 0;
      if (current <= 1) {
        const next = { ...prev };
        delete next[itemId];
        return next;
      }
      return { ...prev, [itemId]: current - 1 };
    });
  };

  const handleRemoveItem = (itemId: string) => {
    setCartQuantities((prev) => {
      const next = { ...prev };
      delete next[itemId];
      return next;
    });
  };

  const handleClearCart = () => {
    setCartQuantities({});
  };

  const handleSelectPartnership = (title: string) => {
    setInquirySubjectPrefill(title);
    const contactEl = document.getElementById('kontak-email');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleSelectMenu = (category: MenuCategory, itemId?: string) => {
    setMenuSelectionRequest({ category, itemId, nonce: Date.now() });
    const menuEl = document.getElementById('menu');
    if (menuEl) {
      menuEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#FDF4EF] text-[#241C18] transition-colors duration-300 dark:bg-[#14100E] dark:text-[#FAF3E6]">
      <CustomCursor theme={theme} />

      <Navbar
        lang={lang}
        theme={theme}
        totalItems={totalItems}
        onChangeLang={setLang}
        onToggleTheme={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main>
        <HeroSection lang={lang} theme={theme} onOrderNow={() => setIsCartOpen(true)} />

        <OrderGuideSection lang={lang} onOpenCart={() => setIsCartOpen(true)} />

        <MenuSection
          lang={lang}
          cartQuantities={cartQuantities}
          totalItems={totalItems}
          subtotal={subtotal}
          selectionRequest={menuSelectionRequest}
          onAddItem={handleAddItem}
          onDecreaseItem={handleDecreaseItem}
          onOpenCart={() => setIsCartOpen(true)}
        />

        <FeaturesStatsSection lang={lang} />

        <SocialProofSection lang={lang} onSelectPartnership={handleSelectPartnership} />

        <TeamSection lang={lang} />

        <AboutContactSection
          lang={lang}
          inquirySubjectPrefill={inquirySubjectPrefill}
          totalItems={totalItems}
          onOpenCart={() => setIsCartOpen(true)}
          onSelectMenu={handleSelectMenu}
          onSelectPartnership={handleSelectPartnership}
        />
      </main>

      <CartDrawer
        lang={lang}
        isOpen={isCartOpen}
        entries={cartEntries}
        totalItems={totalItems}
        subtotal={subtotal}
        onClose={() => setIsCartOpen(false)}
        onAddItem={handleAddItem}
        onDecreaseItem={handleDecreaseItem}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Toast Umpan Balik Ringan */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 z-40 w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-full border border-[#241C18] bg-[#241C18] px-5 py-2.5 text-center text-xs font-bold text-[#FDF4EF] shadow-lg dark:border-[#DCE35B]/50 dark:bg-[#DCE35B] dark:text-[#241C18] sm:text-sm"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
