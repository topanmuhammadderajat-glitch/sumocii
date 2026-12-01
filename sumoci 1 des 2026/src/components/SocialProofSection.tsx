import { ArrowUpRight, Star } from 'lucide-react';
import {
  Language,
  PARTNERSHIP_TRANSLATIONS_EN,
  TESTIMONIAL_TRANSLATIONS_EN,
  UI_COPY,
} from '../data/i18n';
import { PARTNERSHIPS, TESTIMONIALS, TestimonialItem } from '../data/storeData';

interface SocialProofSectionProps {
  lang: Language;
  onSelectPartnership: (title: string) => void;
}

export function SocialProofSection({ lang, onSelectPartnership }: SocialProofSectionProps) {
  const t = UI_COPY[lang].social;

  // Bagi testimoni menjadi 3 kolom agar bergerak vertikal bergantian (naik / turun / naik)
  const col1 = TESTIMONIALS.filter((_, idx) => idx % 3 === 0);
  const col2 = TESTIMONIALS.filter((_, idx) => idx % 3 === 1);
  const col3 = TESTIMONIALS.filter((_, idx) => idx % 3 === 2);

  const columns: Array<{
    items: TestimonialItem[];
    direction: 'up' | 'down';
    visibilityClass: string;
  }> = [
    { items: col1, direction: 'up', visibilityClass: 'block' },
    { items: col2, direction: 'down', visibilityClass: 'hidden md:block' },
    { items: col3, direction: 'up', visibilityClass: 'hidden lg:block' },
  ];

  // Untuk layar HP (< md), tampilkan semua testimoni pada kolom tunggal agar lengkap terbaca
  const mobileItems = TESTIMONIALS;

  const renderCard = (item: TestimonialItem, keyPrefix: string) => {
    const tr = lang === 'en' ? TESTIMONIAL_TRANSLATIONS_EN[item.id] : undefined;
    const quote = tr?.quote ?? item.quote;
    const role = tr?.role ?? item.role;
    const initial = item.author.trim().charAt(0).toUpperCase();

    return (
      <figure
        key={`${keyPrefix}-${item.id}`}
        className="mb-5 flex flex-col justify-between rounded-3xl border border-[#241C18]/12 bg-[#FDF4EF] p-6 transition-colors dark:border-[#FAF3E6]/12 dark:bg-[#221A16]"
      >
        <div>
          {/* 5 Bintang Penilaian */}
          <div className="flex items-center gap-1" aria-label="Rating 5 dari 5 bintang">
            {Array.from({ length: 5 }).map((_, starIdx) => (
              <Star
                key={starIdx}
                className="h-3.5 w-3.5 fill-[#E85535] text-[#E85535] dark:fill-[#DCE35B] dark:text-[#DCE35B]"
                aria-hidden="true"
              />
            ))}
          </div>

          <blockquote className="mt-3 text-sm leading-relaxed text-[#241C18] dark:text-[#FAF3E6] sm:text-[15px]">
            {quote}
          </blockquote>
        </div>

        <figcaption className="mt-5 flex items-center gap-3 border-t border-[#241C18]/10 pt-4 dark:border-[#FAF3E6]/10">
          <span
            aria-hidden="true"
            className="font-display flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#DCE35B] text-xs font-extrabold text-[#241C18]"
          >
            {initial}
          </span>
          <div className="min-w-0">
            <p className="font-display truncate text-sm font-extrabold text-[#241C18] dark:text-[#FAF3E6]">
              {item.author}
            </p>
            <p className="truncate text-xs text-[#5C4E47] dark:text-[#CFC3B8]">
              {role} &middot; {item.area}
            </p>
          </div>
        </figcaption>
      </figure>
    );
  };

  return (
    <section
      id="testimoni"
      className="bg-[#FAF0EA] py-16 transition-colors duration-300 dark:bg-[#181210] sm:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        {/* Header Testimoni */}
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#E85535] dark:text-[#F07356]">
            {t.eyebrow}
          </p>
          <h2 className="font-display headline-tight mt-2 text-3xl font-extrabold text-[#241C18] dark:text-[#FAF3E6] sm:text-4xl">
            {t.heading}
          </h2>
        </div>

        {/* Marquee Vertikal 3 Kolom Berjalan (Seperti Video Acuan dengan Warna Asli Sumoci) */}
        <div className="relative mt-10 h-[440px] overflow-hidden sm:h-[520px]">
          {/* Fade Halus Atas & Bawah */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-10 h-14 bg-gradient-to-b from-[#FAF0EA] to-transparent dark:from-[#181210]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-14 bg-gradient-to-t from-[#FAF0EA] to-transparent dark:from-[#181210]"
          />

          {/* Mobile Single-Column Marquee */}
          <div className="marquee-col h-full overflow-hidden md:hidden">
            <div className="animate-marquee-up flex flex-col will-change-transform">
              {mobileItems.map((item) => renderCard(item, 'mob-a'))}
              {mobileItems.map((item) => renderCard(item, 'mob-b'))}
            </div>
          </div>

          {/* Tablet (2 Kolom) & Desktop (3 Kolom) Marquee Vertikal Bergantian */}
          <div className="hidden h-full grid-cols-2 gap-5 md:grid lg:grid-cols-3">
            {columns.map((col, colIdx) => {
              const animClass =
                col.direction === 'up' ? 'animate-marquee-up' : 'animate-marquee-down';

              return (
                <div
                  key={`col-${colIdx}`}
                  className={`marquee-col h-full min-w-0 overflow-hidden ${col.visibilityClass}`}
                >
                  <div className={`${animClass} flex flex-col will-change-transform`}>
                    {col.items.map((item) => renderCard(item, `c${colIdx}-a`))}
                    {col.items.map((item) => renderCard(item, `c${colIdx}-b`))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bagian Kerjasama & Kemitraan */}
        <div className="mt-16 rounded-3xl border border-[#241C18] bg-[#FDF4EF] p-7 transition-colors dark:border-[#FAF3E6]/18 dark:bg-[#221A16] sm:p-10">
          <div className="flex flex-col justify-between gap-6 border-b border-[#241C18]/12 pb-7 dark:border-[#FAF3E6]/12 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#E85535] dark:text-[#F07356]">
                {t.partnerEyebrow}
              </p>
              <h3 className="font-display headline-tight mt-2 text-2xl font-extrabold text-[#241C18] dark:text-[#FAF3E6] sm:text-3xl">
                {t.partnerHeading}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onSelectPartnership(t.partnerPrefill)}
              className="inline-flex shrink-0 cursor-pointer items-center gap-2 self-start whitespace-nowrap rounded-full bg-[#241C18] px-6 py-3 text-sm font-bold text-[#FDF4EF] transition-transform duration-150 hover:-translate-y-0.5 dark:bg-[#DCE35B] dark:text-[#241C18] lg:self-auto"
            >
              <span>{t.partnerBtn}</span>
              <ArrowUpRight
                className="h-4 w-4 text-[#DCE35B] dark:text-[#241C18]"
                aria-hidden="true"
              />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {PARTNERSHIPS.map((partner) => {
              const tr = lang === 'en' ? PARTNERSHIP_TRANSLATIONS_EN[partner.id] : undefined;
              const title = tr?.title ?? partner.title;
              const description = tr?.description ?? partner.description;
              const minOrder = tr?.minOrder ?? partner.minOrder;

              return (
                <div
                  key={partner.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#241C18]/10 bg-[#FAF0EA] p-6 transition-colors dark:border-[#FAF3E6]/10 dark:bg-[#1A1411]"
                >
                  <div>
                    <p className="text-xs font-bold text-[#E85535] dark:text-[#F07356]">
                      {minOrder}
                    </p>
                    <h4 className="font-display mt-2 text-lg font-extrabold text-[#241C18] dark:text-[#FAF3E6]">
                      {title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#5C4E47] dark:text-[#CFC3B8]">
                      {description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectPartnership(title)}
                    className="mt-5 inline-flex cursor-pointer items-center gap-1.5 self-start text-sm font-bold text-[#241C18] underline decoration-[#E85535] decoration-2 underline-offset-4 hover:text-[#E85535] dark:text-[#FAF3E6] dark:decoration-[#DCE35B] dark:hover:text-[#DCE35B]"
                  >
                    <span>{t.askPackage}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
