import { Mail, MapPin, MessageCircle } from 'lucide-react';
import { Language, ThemeMode, UI_COPY } from '../data/i18n';
import {
  BRAND_LOGO,
  CONTACT_EMAIL,
  GOOGLE_MAPS_URL,
  IMG_MOCHI_KLASIK,
  IMG_MOCHI_MANGGA,
  IMG_MOCHI_STROBERI_BOX,
  IMG_SUSHI_SALMON_CHEESE,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from '../data/storeData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  lang: Language;
  theme: ThemeMode;
  onOrderNow: () => void;
}

export function HeroSection({ lang, theme, onOrderNow }: HeroSectionProps) {
  const t = UI_COPY[lang].hero;
  const quickWaUrl = buildWhatsAppUrl(t.waPrefill);

  const horizontalOverlay =
    theme === 'dark'
      ? 'linear-gradient(90deg, #161210 0%, rgba(22, 18, 16, 0.9) 8%, rgba(22, 18, 16, 0.42) 19%, rgba(22, 18, 16, 0.08) 32%, rgba(22, 18, 16, 0) 45%)'
      : 'linear-gradient(90deg, #FAF3E6 0%, rgba(250, 243, 230, 0.88) 7%, rgba(250, 243, 230, 0.36) 17%, rgba(250, 243, 230, 0.04) 29%, rgba(250, 243, 230, 0) 42%)';

  const bottomOverlay =
    theme === 'dark'
      ? 'linear-gradient(180deg, rgba(22, 18, 16, 0) 0%, rgba(22, 18, 16, 0.52) 100%)'
      : 'linear-gradient(180deg, rgba(250, 243, 230, 0) 0%, rgba(250, 243, 230, 0.42) 100%)';

  return (
    <section
      id="beranda"
      className="relative overflow-hidden bg-[#FAF3E6] text-[#133426] transition-colors duration-300 dark:bg-[#161210] dark:text-[#FAF3E6]"
    >
      {/* Garis aksen hijau tua di tepi atas */}
      <div aria-hidden="true" className="h-1.5 w-full bg-[#133426] dark:bg-[#DCE35B]" />

      {/* Aksen daun lembut di sudut kiri atas */}
      <svg
        aria-hidden="true"
        viewBox="0 0 180 180"
        className="pointer-events-none absolute -top-4 -left-4 z-10 h-32 w-32 text-[#4B6B2E]/35 blur-[1px] dark:text-[#DCE35B]/20 sm:h-40 sm:w-40"
        fill="currentColor"
      >
        <path d="M18,6 C58,12 88,42 94,82 C54,78 24,48 18,6 Z" />
        <path d="M4,54 C42,48 74,64 88,96 C50,104 18,88 4,54 Z" opacity="0.78" />
        <path d="M62,2 C94,20 112,50 110,84 C82,66 64,36 62,2 Z" opacity="0.65" />
      </svg>

      {/* Latar Foto Sushi Sumoci di Sisi Kanan dengan Gradasi Tipis ke Kiri */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-1.5 right-0 hidden w-[56%] lg:block xl:w-[64%]"
      >
        <img
          src={IMG_SUSHI_SALMON_CHEESE}
          alt=""
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0" style={{ background: horizontalOverlay }} />
        <div className="absolute inset-x-0 bottom-0 h-14" style={{ background: bottomOverlay }} />
      </div>

      <div className="relative z-20 mx-auto grid w-full max-w-[1240px] grid-cols-1 items-center gap-8 px-4 pt-6 pb-10 sm:px-6 sm:pt-10 sm:pb-12 lg:min-h-[540px] lg:grid-cols-12 lg:gap-8 lg:px-8 lg:py-10">
        {/* KOLOM KIRI: Tipografi Serif + Aksen Kuas Karamel */}
        <div className="min-w-0 lg:col-span-6 xl:col-span-5">
          <div className="inline-flex max-w-full items-center rounded-full border border-[#133426]/15 bg-[#F2E8D5] px-3.5 py-1.5 text-[11px] font-semibold text-[#133426] dark:border-[#FAF3E6]/15 dark:bg-[#241C18] dark:text-[#DCE35B] sm:px-4 sm:text-xs">
            {t.badge}
          </div>

          <h1 className="font-display headline-tight mt-4 text-[clamp(1.85rem,3.6vw,3.35rem)] font-bold leading-[1.08] text-[#133426] dark:text-[#FAF3E6]">
            {t.line1}
            <br />
            {t.line2}
          </h1>

          {/* Baris Aksen Brush Script dengan Garis Bawah Melengkung */}
          <div className="mt-1 inline-block max-w-full">
            <span className="font-script block text-[clamp(1.75rem,3.4vw,3.1rem)] leading-[1.12] text-[#9D5C1E] dark:text-[#E5A764]">
              {t.scriptLine}
            </span>
            <svg
              aria-hidden="true"
              viewBox="0 0 280 18"
              className="-mt-1 h-4 w-full max-w-[230px] text-[#9D5C1E] dark:text-[#E5A764] sm:max-w-[300px]"
              fill="none"
            >
              <path
                d="M4 13C78 4 196 3 276 11"
                stroke="currentColor"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#3B4239] dark:text-[#FAF3E6]/80 sm:text-base lg:text-lg">
            {t.description}
          </p>

          {/* 2 Tombol Aksi */}
          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onOrderNow}
              className="inline-flex items-center justify-center rounded-full bg-[#133426] px-7 py-3.5 text-sm font-bold text-[#FAF3E6] transition-colors duration-150 hover:bg-[#9D5C1E] dark:bg-[#E85535] dark:text-white dark:hover:bg-[#D44627] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.ctaOrder}
            </button>

            <a
              href="#menu"
              className="inline-flex items-center justify-center rounded-full border border-[#133426] bg-[#FAF3E6]/90 px-7 py-3.5 text-sm font-bold text-[#133426] transition-colors duration-150 hover:bg-[#F2E8D5] dark:border-[#FAF3E6]/40 dark:bg-[#241C18]/85 dark:text-[#FAF3E6] dark:hover:bg-[#332722] whitespace-nowrap shrink-0"
            >
              {t.ctaMenu}
            </a>
          </div>

          {/* 3 Kartu Info Ringkas */}
          <div className="mt-7 grid max-w-md grid-cols-3 gap-2 sm:gap-3">
            <div className="min-w-0 rounded-2xl border border-[#133426]/12 bg-[#F2E8D5]/95 px-2.5 py-2.5 backdrop-blur-xs dark:border-[#FAF3E6]/12 dark:bg-[#241C18]/92 sm:rounded-3xl sm:px-4 sm:py-3.5">
              <p className="truncate text-[10px] font-bold uppercase tracking-wider text-[#4A5046] dark:text-[#FAF3E6]/70 sm:text-[11px]">
                {t.card1Label}
              </p>
              <p className="font-display mt-1 text-lg font-semibold tabular-nums text-[#133426] dark:text-[#FAF3E6] sm:text-2xl">
                10
                <span className="font-sans text-[11px] font-medium text-[#4A5046] dark:text-[#FAF3E6]/70 sm:text-xs">
                  {' '}
                  {t.card1Unit}
                </span>
              </p>
              <p className="mt-0.5 text-[11px] font-medium tabular-nums text-[#4A5046] dark:text-[#FAF3E6]/65 sm:text-xs">
                Rp10.000
              </p>
            </div>

            <div className="min-w-0 rounded-2xl border border-[#133426]/12 bg-[#F2E8D5]/95 px-2.5 py-2.5 backdrop-blur-xs dark:border-[#FAF3E6]/12 dark:bg-[#241C18]/92 sm:rounded-3xl sm:px-4 sm:py-3.5">
              <p className="truncate text-[10px] font-bold uppercase tracking-wider text-[#4A5046] dark:text-[#FAF3E6]/70 sm:text-[11px]">
                {t.card2Label}
              </p>
              <p className="font-display mt-1 text-lg font-semibold tabular-nums text-[#133426] dark:text-[#FAF3E6] sm:text-2xl">
                7
                <span className="font-sans text-[11px] font-medium text-[#4A5046] dark:text-[#FAF3E6]/70 sm:text-xs">
                  {' '}
                  {t.card2Unit}
                </span>
              </p>
              <p className="mt-0.5 text-[11px] font-medium tabular-nums text-[#4A5046] dark:text-[#FAF3E6]/65 sm:text-xs">
                Rp7.000
              </p>
            </div>

            <div className="min-w-0 rounded-2xl border border-[#133426]/12 bg-[#F2E8D5]/95 px-2.5 py-2.5 backdrop-blur-xs dark:border-[#FAF3E6]/12 dark:bg-[#241C18]/92 sm:rounded-3xl sm:px-4 sm:py-3.5">
              <p className="truncate text-[10px] font-bold uppercase tracking-wider text-[#4A5046] dark:text-[#FAF3E6]/70 sm:text-[11px]">
                {t.card3Label}
              </p>
              <p className="font-display mt-1 text-lg font-semibold text-[#9D5C1E] dark:text-[#DCE35B] sm:text-2xl">
                {t.card3Main}{' '}
                <span className="font-sans text-[11px] font-medium text-[#4A5046] dark:text-[#FAF3E6]/70 sm:text-xs">
                  {t.card3Unit}
                </span>
              </p>
              <p className="mt-0.5 text-[11px] font-medium tabular-nums text-[#4A5046] dark:text-[#FAF3E6]/65 sm:text-xs">
                10.00-21.00
              </p>
            </div>
          </div>
        </div>

        {/* KOLOM KANAN: Showcase Sushi & Mochi Jelas + Kartu Kontak Cepat */}
        <div className="flex min-w-0 flex-col justify-between gap-5 lg:col-span-6 lg:min-h-[450px] lg:items-end xl:col-span-7">
          {/* Tampilan Foto Mobile / Tablet: Sushi & Mochi Berdampingan */}
          <div className="grid grid-cols-2 gap-3 lg:hidden">
            <div className="overflow-hidden rounded-3xl border-2 border-[#FAF3E6] bg-[#F2E8D5] shadow-md dark:border-[#241C18]">
              <ResilientImage
                src={IMG_SUSHI_SALMON_CHEESE}
                alt="Sushi roll segar buatan Sumoci Pandeglang"
                fallbackLabel="Sushi Sumoci"
                className="aspect-[4/3.6] w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-3xl border-2 border-[#FAF3E6] bg-[#F2E8D5] shadow-md dark:border-[#241C18]">
              <ResilientImage
                src={IMG_MOCHI_MANGGA}
                alt="Mochi mangga lumer buatan Sumoci Pandeglang"
                fallbackLabel="Mochi Sumoci"
                className="aspect-[4/3.6] w-full object-cover"
              />
            </div>
          </div>

          {/* Showcase Mochi Menonjol di Kanan Atas Desktop */}
          <div className="hidden lg:flex items-center gap-3 self-end pt-1">
            <div className="relative flex items-end -space-x-6">
              <div className="relative z-10 h-36 w-36 overflow-hidden rounded-full border-[5px] border-[#FAF3E6] bg-white shadow-xl dark:border-[#241C18]">
                <ResilientImage
                  src={IMG_MOCHI_MANGGA}
                  alt="Mochi Mangga Krim Lumer Sumoci"
                  fallbackLabel="Mochi Mangga"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="relative z-20 h-28 w-28 overflow-hidden rounded-full border-[5px] border-[#FAF3E6] bg-white shadow-xl dark:border-[#241C18]">
                <ResilientImage
                  src={IMG_MOCHI_STROBERI_BOX}
                  alt="Mochi Stroberi Krim Box Sumoci"
                  fallbackLabel="Mochi Stroberi"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="rounded-2xl border border-[#133426]/15 bg-[#FAF3E6]/92 px-3.5 py-2 shadow-md backdrop-blur-xs dark:border-[#FAF3E6]/15 dark:bg-[#241C18]/92">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#9D5C1E] dark:text-[#E5A764]">
                {t.duoEyebrow}
              </p>
              <p className="font-display text-sm font-extrabold text-[#133426] dark:text-[#FAF3E6]">
                {t.duoTitle}
              </p>
              <p className="text-[11px] text-[#4A5046] dark:text-[#FAF3E6]/75">{t.duoSub}</p>
            </div>
          </div>

          {/* Kartu Putih Kontak Cepat & Lokasi */}
          <div className="w-full max-w-[440px] rounded-3xl border border-[#133426]/15 bg-[#FAF3E6]/94 p-4 shadow-xl backdrop-blur-md dark:border-[#FAF3E6]/15 dark:bg-[#1E1814]/94 sm:p-5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-3 shrink-0">
                  <ResilientImage
                    src={IMG_MOCHI_KLASIK}
                    alt="Mochi Cokelat dan Kacang Sumoci"
                    className="h-12 w-12 rounded-2xl border-2 border-[#FAF3E6] object-cover dark:border-[#241C18]"
                  />
                  <ResilientImage
                    src={IMG_MOCHI_MANGGA}
                    alt="Mochi Mangga Lumer Sumoci"
                    className="h-12 w-12 rounded-2xl border-2 border-[#FAF3E6] object-cover dark:border-[#241C18]"
                  />
                  <span className="h-12 w-12 shrink-0 overflow-hidden rounded-full">
                    <img
                      src={BRAND_LOGO}
                      alt="Logo Sumoci"
                      className="h-full w-full object-contain"
                    />
                  </span>
                </div>
                <div>
                  <p className="font-display text-sm font-extrabold text-[#133426] dark:text-[#FAF3E6]">
                    {t.freshTitle}
                  </p>
                  <p className="text-xs text-[#4A5046] dark:text-[#FAF3E6]/75">{t.freshSub}</p>
                </div>
              </div>

              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#133426] px-3.5 py-2 text-xs font-bold text-[#FAF3E6] transition-colors hover:bg-[#9D5C1E] dark:bg-[#DCE35B] dark:text-[#241C18] dark:hover:bg-[#E85535] dark:hover:text-white whitespace-nowrap shrink-0"
              >
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.mapBtn}</span>
              </a>
            </div>

            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-[#133426]/10 pt-3 text-xs font-semibold text-[#4A5046] dark:border-[#FAF3E6]/12 dark:text-[#FAF3E6]/75">
              <a
                href={quickWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#133426] hover:text-[#9D5C1E] dark:text-[#FAF3E6] dark:hover:text-[#DCE35B]"
              >
                <MessageCircle
                  className="h-3.5 w-3.5 text-[#9D5C1E] dark:text-[#DCE35B]"
                  aria-hidden="true"
                />
                <span>WA {WHATSAPP_DISPLAY}</span>
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex min-w-0 items-center gap-1.5 break-all hover:text-[#133426] dark:hover:text-[#FAF3E6]"
              >
                <Mail
                  className="h-3.5 w-3.5 shrink-0 text-[#9D5C1E] dark:text-[#DCE35B]"
                  aria-hidden="true"
                />
                <span className="break-all">{CONTACT_EMAIL}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
