import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'motion/react';
import {
  FEATURE_TRANSLATIONS_EN,
  Language,
  STAT_LABELS_EN,
  UI_COPY,
} from '../data/i18n';
import { FEATURE_HIGHLIGHTS, STAT_METRICS } from '../data/storeData';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  active: boolean;
}

function AnimatedCounter({ target, suffix = '', active }: AnimatedCounterProps) {
  const prefersReduced = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!active) return;
    if (prefersReduced) {
      setDisplayValue(target);
      return;
    }

    const controls = animate(0, target, {
      duration: 1.15,
      ease: EASE_OUT_EXPO,
      onUpdate: (latest) => {
        setDisplayValue(Math.round(latest));
      },
    });

    return () => controls.stop();
  }, [active, target, prefersReduced]);

  const formatted = new Intl.NumberFormat('id-ID').format(
    prefersReduced && active ? target : displayValue
  );

  return (
    <>
      {formatted}
      {suffix}
    </>
  );
}

interface FeaturesStatsSectionProps {
  lang: Language;
}

export function FeaturesStatsSection({ lang }: FeaturesStatsSectionProps) {
  const statsSectionRef = useRef<HTMLElement | null>(null);
  const isStatsInView = useInView(statsSectionRef, { once: true, amount: 0.2 });
  const prefersReduced = useReducedMotion();
  const t = UI_COPY[lang].features;

  return (
    <>
      {/* Bagian C: Keunggulan Produk (Bento Grid Satu Warna Kartu #1) */}
      <section
        id="keunggulan"
        className="bg-[#FDF4EF] py-16 transition-colors duration-300 dark:bg-[#14100E] sm:py-24"
      >
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#E85535]">
              {t.eyebrow}
            </p>
            <h2 className="font-display headline-tight mt-2 text-3xl font-extrabold text-[#241C18] dark:text-[#FAF3E6] sm:text-4xl">
              {t.heading}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-12">
            {FEATURE_HIGHLIGHTS.map((item, idx) => {
              const colSpan =
                idx === 0 || idx === 3 ? 'md:col-span-7' : 'md:col-span-5';
              const copy =
                lang === 'en' && FEATURE_TRANSLATIONS_EN[item.id]
                  ? FEATURE_TRANSLATIONS_EN[item.id]
                  : item;

              return (
                <div
                  key={item.id}
                  className={`${colSpan} flex flex-col justify-between rounded-3xl border border-[#241C18]/12 bg-[#FAF0EA] p-7 text-[#241C18] transition-colors dark:border-[#FAF3E6]/12 dark:bg-[#221A16] dark:text-[#FAF3E6] sm:p-9`}
                >
                  <span className="font-display text-sm font-extrabold tabular-nums text-[#E85535]">
                    {item.index}.
                  </span>
                  <div className="mt-8">
                    <h3 className="font-display text-xl font-extrabold leading-snug sm:text-2xl">
                      {copy.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#5C4E47] dark:text-[#FAF3E6]/75 sm:text-base">
                      {copy.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bagian D: Statistik & Pencapaian */}
      <section
        ref={statsSectionRef}
        aria-label={t.totalSalesTitle}
        className="overflow-hidden bg-[#241C18] py-14 dark:bg-[#100C0A] sm:py-20"
      >
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-stretch gap-10 lg:flex-row lg:items-center lg:gap-12">
            {/* Kolom Kiri: Metrik Utama + 3 Segitiga Pertumbuhan */}
            <div className="min-w-0 flex-1">
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, x: -40 }}
                animate={isStatsInView ? { opacity: 1, x: 0 } : undefined}
                transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
                className="flex items-center gap-5 sm:gap-6"
              >
                <div className="relative flex h-28 w-28 shrink-0 items-center justify-center sm:h-32 sm:w-32">
                  <svg
                    viewBox="0 0 120 120"
                    className="absolute inset-0 h-full w-full"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="sumociTriHero" x1="0%" y1="50%" x2="100%" y2="50%">
                        <stop offset="0%" stopColor="#FDF4EF" stopOpacity="0.18" />
                        <stop offset="100%" stopColor="#FDF4EF" stopOpacity="0.02" />
                      </linearGradient>
                    </defs>
                    <polygon
                      points="10,8 112,60 10,112"
                      fill="url(#sumociTriHero)"
                      stroke="#FDF4EF"
                      strokeOpacity="0.35"
                      strokeWidth="1.5"
                    />
                  </svg>
                  <svg
                    viewBox="0 0 64 64"
                    className="relative z-10 -ml-3 h-14 w-14 text-[#FDF4EF]"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M16 46V28H10L20 14L30 28H24V46H16Z"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M28 50V22H22L32 8L42 22H36V50H28Z"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M40 50V34H35L44 22L53 34H48V50H40Z"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                <div>
                  <p className="font-display text-sm font-bold tracking-wide text-[#DCE35B] sm:text-base">
                    {t.totalSalesTitle}
                  </p>
                  <div className="mt-1 flex flex-wrap items-baseline gap-2.5">
                    <span className="font-display text-4xl font-extrabold tabular-nums text-[#FDF4EF] sm:text-5xl">
                      <AnimatedCounter target={15000} suffix="+" active={isStatsInView} />
                    </span>
                    <span className="text-sm font-medium text-[#FDF4EF]/85 sm:text-base">
                      {lang === 'en'
                        ? STAT_LABELS_EN[STAT_METRICS[0].label] ?? STAT_METRICS[0].label
                        : STAT_METRICS[0].label}
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* 3 Kartu Segitiga Bawah */}
              <div className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-5">
                {STAT_METRICS.slice(1).map((stat, idx) => {
                  const localizedLabel =
                    lang === 'en' ? STAT_LABELS_EN[stat.label] ?? stat.label : stat.label;

                  return (
                    <motion.div
                      key={stat.label}
                      initial={prefersReduced ? false : { opacity: 0, y: 32 }}
                      animate={isStatsInView ? { opacity: 1, y: 0 } : undefined}
                      transition={{
                        duration: 0.55,
                        delay: 0.14 + idx * 0.1,
                        ease: EASE_OUT_EXPO,
                      }}
                      className="relative flex min-h-[126px] items-center pl-4"
                    >
                      <svg
                        viewBox="0 0 160 120"
                        preserveAspectRatio="none"
                        className="pointer-events-none absolute inset-y-0 left-0 h-full w-[132px]"
                        aria-hidden="true"
                      >
                        <defs>
                          <linearGradient
                            id={`sumociTriSub-${idx}`}
                            x1="0%"
                            y1="50%"
                            x2="100%"
                            y2="50%"
                          >
                            <stop offset="0%" stopColor="#FDF4EF" stopOpacity="0.16" />
                            <stop offset="100%" stopColor="#FDF4EF" stopOpacity="0.02" />
                          </linearGradient>
                        </defs>
                        <polygon
                          points="4,4 152,60 4,116"
                          fill={`url(#sumociTriSub-${idx})`}
                          stroke="#FDF4EF"
                          strokeOpacity="0.32"
                          strokeWidth="1.4"
                        />
                      </svg>

                      <div className="relative z-10">
                        <p className="text-xs font-bold leading-snug text-[#DCE35B]">
                          {localizedLabel}
                        </p>
                        <p className="font-display mt-1.5 text-2xl font-extrabold tabular-nums text-[#FDF4EF] sm:text-3xl">
                          {stat.value}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Garis Pemisah Vertikal */}
            <motion.div
              aria-hidden="true"
              initial={prefersReduced ? false : { opacity: 0, scaleY: 0.25 }}
              animate={isStatsInView ? { opacity: 1, scaleY: 1 } : undefined}
              transition={{ duration: 0.6, delay: 0.2, ease: EASE_OUT_EXPO }}
              className="hidden h-56 w-px shrink-0 origin-center bg-[#FDF4EF]/25 lg:block"
            />
            <div aria-hidden="true" className="h-px w-full bg-[#FDF4EF]/15 lg:hidden" />

            {/* Kolom Kanan: Grid 2x2 Kartu Statistik */}
            <div className="grid min-w-0 flex-1 grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
              {/* Kartu 1 */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, x: 36, y: 14 }}
                animate={isStatsInView ? { opacity: 1, x: 0, y: 0 } : undefined}
                transition={{ duration: 0.55, delay: 0.14, ease: EASE_OUT_EXPO }}
                whileHover={prefersReduced ? undefined : { y: -3 }}
                className="flex items-center justify-between gap-4 rounded-xl border border-[#DCE35B]/25 bg-[#FDF4EF]/[0.04] px-5 py-4 transition-colors hover:border-[#DCE35B]/55"
              >
                <div>
                  <p className="text-xs font-semibold text-[#DCE35B]">{t.dailyFreshTitle}</p>
                  <p className="font-display mt-1 text-2xl font-extrabold tabular-nums text-[#FDF4EF]">
                    <AnimatedCounter target={300} suffix="+ Pcs" active={isStatsInView} />
                  </p>
                  <p className="mt-0.5 text-xs text-[#FDF4EF]/70">{t.dailyFreshSub}</p>
                </div>
                <svg
                  viewBox="0 0 40 40"
                  fill="none"
                  className="h-11 w-11 shrink-0 text-[#FDF4EF]/25"
                  aria-hidden="true"
                >
                  <circle cx="20" cy="20" r="14" stroke="currentColor" strokeWidth="1.6" />
                  <path
                    d="M20 12V20L25 23"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              </motion.div>

              {/* Kartu 2 */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, x: 36, y: 14 }}
                animate={isStatsInView ? { opacity: 1, x: 0, y: 0 } : undefined}
                transition={{ duration: 0.55, delay: 0.22, ease: EASE_OUT_EXPO }}
                whileHover={prefersReduced ? undefined : { y: -3 }}
                className="flex items-center justify-between gap-4 rounded-xl border border-[#DCE35B]/25 bg-[#FDF4EF]/[0.04] px-5 py-4 transition-colors hover:border-[#DCE35B]/55"
              >
                <div>
                  <p className="text-xs font-semibold text-[#DCE35B]">{t.prepTitle}</p>
                  <p className="font-display mt-1 text-2xl font-extrabold tabular-nums text-[#FDF4EF]">
                    {t.prepValue}
                  </p>
                  <p className="mt-0.5 text-xs text-[#FDF4EF]/70">{t.prepSub}</p>
                </div>
                <svg
                  viewBox="0 0 40 40"
                  fill="none"
                  className="h-11 w-11 shrink-0 text-[#FDF4EF]/25"
                  aria-hidden="true"
                >
                  <path
                    d="M11 16H27V25C27 29.4183 23.4183 33 19 33C14.5817 33 11 29.4183 11 25V16Z"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                  <path
                    d="M27 18H29.5C31.1569 18 32.5 19.3431 32.5 21C32.5 22.6569 31.1569 24 29.5 24H27"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                  <path
                    d="M15 9V12M20 8V12M24 9V12"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              </motion.div>

              {/* Kartu 3 */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, x: 36, y: 18 }}
                animate={isStatsInView ? { opacity: 1, x: 0, y: 0 } : undefined}
                transition={{ duration: 0.55, delay: 0.3, ease: EASE_OUT_EXPO }}
                whileHover={prefersReduced ? undefined : { y: -3 }}
                className="flex items-center justify-between gap-4 rounded-xl border border-[#DCE35B]/25 bg-[#FDF4EF]/[0.04] px-5 py-4 transition-colors hover:border-[#DCE35B]/55"
              >
                <div>
                  <p className="text-xs font-semibold text-[#DCE35B]">{t.courierTitle}</p>
                  <p className="font-display mt-1 text-2xl font-extrabold tabular-nums text-[#FDF4EF]">
                    <AnimatedCounter
                      target={28}
                      suffix={t.courierSuffix}
                      active={isStatsInView}
                    />
                  </p>
                  <p className="mt-0.5 text-xs text-[#FDF4EF]/70">{t.courierSub}</p>
                </div>
                <svg
                  viewBox="0 0 40 40"
                  fill="none"
                  className="h-11 w-11 shrink-0 text-[#FDF4EF]/25"
                  aria-hidden="true"
                >
                  <path
                    d="M8 20L20 10L32 20"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M12 18V31H28V18"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                  <rect x="17" y="23" width="6" height="8" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </motion.div>

              {/* Kartu 4 */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, x: 36, y: 18 }}
                animate={isStatsInView ? { opacity: 1, x: 0, y: 0 } : undefined}
                transition={{ duration: 0.55, delay: 0.38, ease: EASE_OUT_EXPO }}
                whileHover={prefersReduced ? undefined : { y: -3 }}
                className="flex items-center justify-between gap-4 rounded-xl border border-[#DCE35B]/25 bg-[#FDF4EF]/[0.04] px-5 py-4 transition-colors hover:border-[#DCE35B]/55"
              >
                <div>
                  <p className="text-xs font-semibold text-[#DCE35B]">{t.ordersTitle}</p>
                  <p className="font-display mt-1 text-2xl font-extrabold tabular-nums text-[#FDF4EF]">
                    <AnimatedCounter target={4200} suffix="+" active={isStatsInView} />
                  </p>
                  <p className="mt-0.5 text-xs text-[#FDF4EF]/70">{t.ordersSub}</p>
                </div>
                <svg
                  viewBox="0 0 40 40"
                  fill="none"
                  className="h-11 w-11 shrink-0 text-[#FDF4EF]/25"
                  aria-hidden="true"
                >
                  <rect
                    x="10"
                    y="14"
                    width="20"
                    height="18"
                    rx="3"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                  <path
                    d="M15 14V12C15 9.23858 17.2386 7 20 7C22.7614 7 25 9.23858 25 12V14"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                </svg>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
