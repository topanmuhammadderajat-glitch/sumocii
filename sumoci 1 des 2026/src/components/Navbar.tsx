import { useState } from 'react';
import { Globe, Menu, Moon, ShoppingBag, Sun, X } from 'lucide-react';
import { Language, ThemeMode, UI_COPY } from '../data/i18n';
import { BRAND_LOGO_FULL } from '../data/storeData';

interface NavbarProps {
  lang: Language;
  theme: ThemeMode;
  totalItems: number;
  onChangeLang: (nextLang: Language) => void;
  onToggleTheme: () => void;
  onOpenCart: () => void;
}

export function Navbar({
  lang,
  theme,
  totalItems,
  onChangeLang,
  onToggleTheme,
  onOpenCart,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = UI_COPY[lang].nav;

  const navLinks = [
    { href: '#cara-pesan', label: t.orderGuide },
    { href: '#menu', label: t.menu },
    { href: '#keunggulan', label: t.features },
    { href: '#tentang', label: t.about },
    { href: '#testimoni', label: t.testimonials },
    { href: '#lokasi', label: t.location },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#241C18]/10 bg-[#FDF4EF]/92 backdrop-blur-md transition-colors duration-300 dark:border-[#FAF3E6]/10 dark:bg-[#14100E]/92">
      <div className="mx-auto flex w-full max-w-[1240px] items-center justify-between gap-2 px-3 py-2.5 sm:gap-3 sm:px-6 sm:py-3 lg:px-8">
        {/* Kiri: Logo sumoci tanpa warna putih dasar */}
        <a
          href="#beranda"
          className="inline-flex min-w-0 shrink-0 items-center transition-transform duration-150 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E85535]"
          aria-label="Beranda sumoci"
        >
          <img
            src={BRAND_LOGO_FULL}
            alt="Sumoci Sushi & Mochi"
            className="h-9 w-auto object-contain dark:drop-shadow-[0_0_8px_rgba(250,243,230,0.4)] sm:h-11 lg:h-12"
          />
        </a>

        {/* Tengah: Link navigasi halus (tampil penuh di desktop lebar xl+, drawer di bawah xl agar tidak sesak di laptop kecil) */}
        <nav
          className="hidden items-center gap-5 text-[13px] font-medium text-[#5C4E47] dark:text-[#FAF3E6]/75 xl:flex 2xl:gap-6 2xl:text-sm"
          aria-label="Navigasi Utama"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap decoration-[#E85535] decoration-2 underline-offset-4 transition-colors duration-150 hover:text-[#241C18] hover:underline dark:hover:text-[#FAF3E6]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Kanan: Pemilih Bahasa ID/EN + Tombol Gelap/Terang + Keranjang + Pesan */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {/* Pill Bahasa ID | EN */}
          <div
            role="group"
            aria-label="Pilihan bahasa"
            className="inline-flex items-center rounded-full border border-[#241C18]/18 bg-[#F2E8D5]/80 p-0.5 dark:border-[#FAF3E6]/20 dark:bg-[#241C18]"
          >
            <Globe
              className="mr-1 ml-2 hidden h-3.5 w-3.5 text-[#5C4E47] dark:text-[#FAF3E6]/65 sm:block"
              aria-hidden="true"
            />
            <button
              type="button"
              onClick={() => onChangeLang('id')}
              aria-pressed={lang === 'id'}
              className={`cursor-pointer rounded-full px-2 py-0.5 text-[11px] font-bold transition-colors sm:px-2.5 sm:py-1 sm:text-xs ${
                lang === 'id'
                  ? 'bg-[#133426] text-[#FAF3E6] dark:bg-[#DCE35B] dark:text-[#241C18]'
                  : 'text-[#5C4E47] hover:text-[#241C18] dark:text-[#FAF3E6]/75 dark:hover:text-[#FAF3E6]'
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              aria-pressed={lang === 'en'}
              className={`cursor-pointer rounded-full px-2 py-0.5 text-[11px] font-bold transition-colors sm:px-2.5 sm:py-1 sm:text-xs ${
                lang === 'en'
                  ? 'bg-[#133426] text-[#FAF3E6] dark:bg-[#DCE35B] dark:text-[#241C18]'
                  : 'text-[#5C4E47] hover:text-[#241C18] dark:text-[#FAF3E6]/75 dark:hover:text-[#FAF3E6]'
              }`}
            >
              EN
            </button>
          </div>

          {/* Tombol Gelap & Terang */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'light' ? t.switchToDark : t.switchToLight}
            title={theme === 'light' ? t.switchToDark : t.switchToLight}
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#241C18]/18 bg-[#F2E8D5]/80 text-[#241C18] transition-colors hover:bg-[#DCE35B] dark:border-[#FAF3E6]/20 dark:bg-[#241C18] dark:text-[#DCE35B] dark:hover:bg-[#322722] sm:h-9 sm:w-9"
          >
            {theme === 'light' ? (
              <Moon className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
            ) : (
              <Sun className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
            )}
          </button>

          {/* Keranjang */}
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full px-2 py-1.5 text-xs font-semibold whitespace-nowrap text-[#241C18] transition-colors duration-150 hover:bg-[#FAF0EA] dark:text-[#FAF3E6] dark:hover:bg-[#241C18] sm:gap-1.5 sm:px-3 sm:py-2 sm:text-sm"
          >
            <ShoppingBag className="h-4 w-4 text-[#E85535]" aria-hidden="true" />
            <span className="tabular-nums">
              <span className="hidden md:inline">{t.cart} </span>({totalItems})
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="hidden shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#E85535] px-4 py-2 text-xs font-bold whitespace-nowrap text-white transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#D44627] sm:inline-flex md:px-5 md:py-2.5 md:text-sm"
          >
            {t.orderNow}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#241C18]/20 text-[#241C18] dark:border-[#FAF3E6]/20 dark:text-[#FAF3E6] sm:h-9 sm:w-9 xl:hidden"
            aria-label={mobileMenuOpen ? t.closeNav : t.openNav}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Menu Mobile & Laptop Ringkas (< 1280px) */}
      {mobileMenuOpen && (
        <div className="border-t border-[#241C18]/10 bg-[#FBF0EA] px-5 py-4 dark:border-[#FAF3E6]/10 dark:bg-[#1A1411] xl:hidden">
          <nav className="grid grid-cols-1 gap-2 sm:grid-cols-2" aria-label="Navigasi Mobile">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-2xl px-3 py-2 text-sm font-medium text-[#241C18] hover:bg-[#FDF4EF] dark:text-[#FAF3E6] dark:hover:bg-[#241C18] sm:text-base"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCart();
              }}
              className="mt-2 inline-flex cursor-pointer items-center justify-center rounded-full bg-[#E85535] px-5 py-3 text-sm font-bold text-white sm:hidden"
            >
              {t.orderNow}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
