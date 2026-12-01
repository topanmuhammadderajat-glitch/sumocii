import { useCallback, useEffect, useRef, useState } from 'react';
import { Minus, Plus, ShoppingBag } from 'lucide-react';
import {
  CATEGORY_LABELS_EN,
  Language,
  MENU_TRANSLATIONS_EN,
  UI_COPY,
} from '../data/i18n';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategory,
  MenuItem,
  formatRupiah,
} from '../data/storeData';
import { ResilientImage } from './ResilientImage';

interface MenuSectionProps {
  lang: Language;
  cartQuantities: Record<string, number>;
  totalItems: number;
  subtotal: number;
  selectionRequest?: {
    category: MenuCategory;
    itemId?: string;
    nonce: number;
  } | null;
  onAddItem: (item: MenuItem) => void;
  onDecreaseItem: (itemId: string) => void;
  onOpenCart: () => void;
}

export function MenuSection({
  lang,
  cartQuantities,
  totalItems,
  subtotal,
  selectionRequest,
  onAddItem,
  onDecreaseItem,
  onOpenCart,
}: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('semua');
  const [focusedItemId, setFocusedItemId] = useState<string>(MENU_ITEMS[0].id);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Record<string, HTMLElement | null>>({});
  const activeCategoryRef = useRef<MenuCategory>(activeCategory);
  activeCategoryRef.current = activeCategory;

  const t = UI_COPY[lang].menu;

  const getItemCopy = (item: MenuItem) => {
    if (lang === 'en') {
      const en = MENU_TRANSLATIONS_EN[item.id];
      if (en) {
        return {
          name: en.name,
          categoryLabel: en.categoryLabel,
          description: en.description,
          unitLabel: en.unitLabel,
          highlightTag: en.highlightTag ?? item.highlightTag,
        };
      }
    }
    return {
      name: item.name,
      categoryLabel: item.categoryLabel,
      description: item.description,
      unitLabel: item.unitLabel,
      highlightTag: item.highlightTag,
    };
  };

  const filteredItems =
    activeCategory === 'semua'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  const centerProductById = useCallback((itemId: string) => {
    setFocusedItemId(itemId);
    const track = trackRef.current;
    const card = cardRefs.current[itemId];
    if (!track || !card) return;

    const targetLeft =
      card.offsetLeft - track.offsetLeft - (track.clientWidth - card.clientWidth) / 2;

    track.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: 'smooth',
    });
  }, []);

  const pendingCenterRef = useRef<string | null>(null);

  useEffect(() => {
    if (pendingCenterRef.current) {
      const targetId = pendingCenterRef.current;
      pendingCenterRef.current = null;
      window.requestAnimationFrame(() => {
        centerProductById(targetId);
      });
    }
  }, [activeCategory, centerProductById]);

  useEffect(() => {
    if (!selectionRequest) return;
    const { category, itemId } = selectionRequest;
    const nextList =
      category === 'semua'
        ? MENU_ITEMS
        : MENU_ITEMS.filter((item) => item.category === category);
    const targetId = itemId || nextList[0]?.id;

    if (category !== activeCategoryRef.current) {
      if (targetId) {
        pendingCenterRef.current = targetId;
      }
      setActiveCategory(category);
    } else if (targetId) {
      window.requestAnimationFrame(() => {
        centerProductById(targetId);
      });
    }
  }, [selectionRequest, centerProductById]);

  const handleCategoryChange = (categoryId: MenuCategory) => {
    setActiveCategory(categoryId);
    const nextList =
      categoryId === 'semua'
        ? MENU_ITEMS
        : MENU_ITEMS.filter((item) => item.category === categoryId);
    if (nextList.length > 0) {
      const firstId = nextList[0].id;
      setFocusedItemId(firstId);
      window.requestAnimationFrame(() => {
        centerProductById(firstId);
      });
    }
  };

  const handleMarqueeTileClick = (itemId: string) => {
    if (activeCategory !== 'semua') {
      pendingCenterRef.current = itemId;
      setActiveCategory('semua');
    } else {
      centerProductById(itemId);
    }
  };

  const midpoint = Math.ceil(MENU_ITEMS.length / 2);
  const topMarqueeItems = MENU_ITEMS.slice(0, midpoint);
  const bottomMarqueeItems = MENU_ITEMS.slice(midpoint);

  return (
    <section
      id="menu"
      className="bg-[#FBF0EA] py-16 transition-colors duration-300 dark:bg-[#1A1411] sm:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        {/* Header Bagian Menu */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#241C18]/12 pb-8 dark:border-[#FAF3E6]/12 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#E85535]">
              {t.eyebrow}
            </p>
            <h2 className="font-display headline-tight mt-2 text-3xl font-extrabold text-[#241C18] dark:text-[#FAF3E6] sm:text-4xl">
              {t.heading}
            </h2>
            <p className="mt-3 text-base text-[#5C4E47] dark:text-[#FAF3E6]/75">
              {t.subtitle}
            </p>
          </div>

          {/* Tab Filter Kategori */}
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter kategori menu Sumoci"
          >
            {MENU_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              const label = lang === 'en' ? CATEGORY_LABELS_EN[category.id] : category.label;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(category.id)}
                  className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#241C18] text-[#FDF4EF] dark:bg-[#DCE35B] dark:text-[#241C18]'
                      : 'border border-[#241C18]/20 bg-[#FDF4EF] text-[#241C18] hover:border-[#241C18] dark:border-[#FAF3E6]/20 dark:bg-[#241C18] dark:text-[#FAF3E6] dark:hover:border-[#DCE35B]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Galeri Berjalan 2 Baris */}
        <div className="marquee-group relative mt-8 overflow-hidden rounded-3xl border border-[#241C18] bg-[#241C18] py-4 dark:border-[#FAF3E6]/15 dark:bg-[#120E0C]">
          {/* Baris 1 bergerak ke kiri */}
          <div className="flex w-max animate-marquee-left gap-3 px-3">
            {[...topMarqueeItems, ...topMarqueeItems].map((item, idx) => {
              const copy = getItemCopy(item);
              return (
                <button
                  key={`row1-${item.id}-${idx}`}
                  type="button"
                  onClick={() => handleMarqueeTileClick(item.id)}
                  className={`group flex items-center gap-3 rounded-2xl border px-3 py-2 text-left transition-colors cursor-pointer ${
                    focusedItemId === item.id
                      ? 'border-[#DCE35B] bg-[#332823]'
                      : 'border-[#FDF4EF]/12 bg-[#2D231E] hover:border-[#E85535]'
                  }`}
                >
                  <ResilientImage
                    src={item.image}
                    alt={copy.name}
                    className="h-11 w-11 rounded-xl object-cover shrink-0 transition-transform duration-300 group-hover:rotate-6"
                  />
                  <div className="pr-2">
                    <p className="font-display text-xs font-bold text-[#FDF4EF] whitespace-nowrap">
                      {copy.name}
                    </p>
                    <p className="text-[11px] font-bold tabular-nums text-[#DCE35B]">
                      {formatRupiah(item.price)}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Baris 2 bergerak ke kanan */}
          <div className="mt-3 flex w-max animate-marquee-right gap-3 px-3">
            {[...bottomMarqueeItems, ...bottomMarqueeItems].map((item, idx) => {
              const copy = getItemCopy(item);
              return (
                <button
                  key={`row2-${item.id}-${idx}`}
                  type="button"
                  onClick={() => handleMarqueeTileClick(item.id)}
                  className={`group flex items-center gap-3 rounded-2xl border px-3 py-2 text-left transition-colors cursor-pointer ${
                    focusedItemId === item.id
                      ? 'border-[#DCE35B] bg-[#332823]'
                      : 'border-[#FDF4EF]/12 bg-[#2D231E] hover:border-[#E85535]'
                  }`}
                >
                  <ResilientImage
                    src={item.image}
                    alt={copy.name}
                    className="h-11 w-11 rounded-xl object-cover shrink-0 transition-transform duration-300 group-hover:-rotate-6"
                  />
                  <div className="pr-2">
                    <p className="font-display text-xs font-bold text-[#FDF4EF] whitespace-nowrap">
                      {copy.name}
                    </p>
                    <p className="text-[11px] font-bold tabular-nums text-[#DCE35B]">
                      {formatRupiah(item.price)}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Jalur Kartu Menu Horizontal: Klik Kartu Otomatis ke Tengah + Foto Produk Berputar */}
        <div
          ref={trackRef}
          className="no-scrollbar relative mt-10 flex snap-x snap-mandatory items-stretch gap-5 overflow-x-auto px-4 py-6 sm:gap-6 sm:px-[18%] lg:px-[24%]"
          aria-label="Daftar menu Sumoci, klik untuk memusatkan pilihan"
        >
          {filteredItems.map((item) => {
            const qty = cartQuantities[item.id] ?? 0;
            const isCentered = focusedItemId === item.id;
            const copy = getItemCopy(item);

            return (
              <article
                key={item.id}
                ref={(el) => {
                  cardRefs.current[item.id] = el;
                }}
                onClick={() => centerProductById(item.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    centerProductById(item.id);
                  }
                }}
                aria-pressed={isCentered}
                className={`group flex w-[78vw] max-w-[320px] shrink-0 snap-center cursor-pointer flex-col justify-between rounded-3xl border p-5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:w-[340px] sm:max-w-[340px] sm:p-6 ${
                  isCentered
                    ? 'scale-[1.02] border-[#241C18] bg-white shadow-xl dark:border-[#DCE35B] dark:bg-[#2A201B]'
                    : 'scale-[0.95] border-[#241C18]/12 bg-[#FDF4EF] opacity-85 hover:-translate-y-1 hover:opacity-100 dark:border-[#FAF3E6]/12 dark:bg-[#221A16]'
                }`}
              >
                <div>
                  {/* Foto Produk Bulat yang Berputar Halus Saat Terpusat */}
                  <div className="relative mx-auto flex h-40 w-40 items-center justify-center sm:h-48 sm:w-48">
                    <div
                      className={`h-full w-full overflow-hidden rounded-full border-4 transition-colors duration-300 ${
                        isCentered
                          ? 'animate-photo-spin border-[#DCE35B] shadow-md'
                          : 'border-[#F8E6DD] dark:border-[#3A2D26] group-hover:rotate-6 transition-transform duration-300'
                      }`}
                    >
                      <ResilientImage
                        src={item.image}
                        alt={copy.name}
                        fallbackLabel={copy.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Metadata bersih */}
                  <div className="mt-5 flex items-center justify-between gap-2 text-xs font-medium text-[#5C4E47] dark:text-[#FAF3E6]/70">
                    <span>
                      {copy.categoryLabel} · {copy.unitLabel}
                    </span>
                    {isCentered ? (
                      <span className="font-bold text-[#E85535] dark:text-[#DCE35B]">
                        {t.activePick}
                      </span>
                    ) : (
                      copy.highlightTag && (
                        <span className="font-semibold text-[#E85535]">{copy.highlightTag}</span>
                      )
                    )}
                  </div>

                  <h3 className="font-display mt-1.5 text-xl font-extrabold text-[#241C18] dark:text-[#FAF3E6]">
                    {copy.name}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#5C4E47] dark:text-[#FAF3E6]/75">
                    {copy.description}
                  </p>
                </div>

                {/* Baris Harga + Tombol Aksi */}
                <div
                  className="mt-6 flex items-center justify-between gap-3 border-t border-[#241C18]/10 pt-4 dark:border-[#FAF3E6]/12"
                  onClick={(e) => e.stopPropagation()}
                >
                  <span className="font-display text-lg font-extrabold tabular-nums text-[#241C18] dark:text-[#FAF3E6]">
                    {formatRupiah(item.price)}
                  </span>

                  {qty === 0 ? (
                    <button
                      type="button"
                      onClick={() => {
                        centerProductById(item.id);
                        onAddItem(item);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#E85535] px-5 py-2.5 text-sm font-bold text-white transition-colors duration-150 hover:bg-[#D44627] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                      <span>{t.add}</span>
                    </button>
                  ) : (
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#241C18] bg-[#DCE35B] p-1">
                      <button
                        type="button"
                        onClick={() => onDecreaseItem(item.id)}
                        aria-label={`Kurangi ${copy.name}`}
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FDF4EF] text-[#241C18] transition-colors hover:bg-white cursor-pointer"
                      >
                        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <span className="min-w-6 text-center text-sm font-extrabold tabular-nums text-[#241C18]">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => onAddItem(item)}
                        aria-label={`Tambah lagi ${copy.name}`}
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-[#241C18] text-[#FDF4EF] transition-colors hover:bg-[#3A2E28] cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Indikator Titik Cepat Tanpa Panah */}
        <div className="mt-2 flex items-center justify-center gap-2" aria-label="Pilih menu cepat">
          {filteredItems.map((item) => {
            const isCentered = focusedItemId === item.id;
            const copy = getItemCopy(item);
            return (
              <button
                key={`dot-${item.id}`}
                type="button"
                onClick={() => centerProductById(item.id)}
                aria-label={copy.name}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  isCentered
                    ? 'w-8 bg-[#E85535]'
                    : 'w-2.5 bg-[#241C18]/20 hover:bg-[#241C18]/45 dark:bg-[#FAF3E6]/25 dark:hover:bg-[#FAF3E6]/50'
                }`}
              />
            );
          })}
        </div>

        {/* Ringkasan Kalkulator Pesanan Langsung */}
        {totalItems > 0 && (
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-3xl border border-[#241C18] bg-[#DCE35B] px-6 py-5 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#241C18]/75">
                {t.summaryLabel}
              </p>
              <p className="font-display mt-0.5 text-xl font-extrabold tabular-nums text-[#241C18]">
                {totalItems} {t.itemsSelected} · {t.totalWord} {formatRupiah(subtotal)}
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenCart}
              className="inline-flex items-center gap-2 rounded-full bg-[#241C18] px-6 py-3 text-sm font-bold text-[#FDF4EF] transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4 text-[#DCE35B]" aria-hidden="true" />
              <span>{t.sendWa}</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
