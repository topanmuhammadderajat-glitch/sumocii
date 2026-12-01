import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import { Language, UI_COPY } from '../data/i18n';

interface OrderGuideSectionProps {
  lang: Language;
  onOpenCart: () => void;
}

interface Vec2 {
  x: number;
  y: number;
}

interface RgbColor {
  r: number;
  g: number;
  b: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  phase: number;
  speed: number;
  p0: Vec2;
  p1: Vec2;
  p2: Vec2;
  c0: RgbColor;
  c2: RgbColor;
}

const SCATTER_PALETTE: RgbColor[] = [
  { r: 232, g: 85, b: 53 },   // Coral terracotta
  { r: 220, g: 227, b: 91 },  // Lime zest
  { r: 245, g: 183, b: 79 },  // Warm gold
  { r: 94, g: 234, b: 212 },  // Mint cyan
  { r: 250, g: 243, b: 230 }, // Warm cream
];

const ORDERED_BORDER_COLOR: RgbColor = { r: 94, g: 234, b: 212 }; // Mint cyan wireframe
const ORDERED_ACCENT_LIME: RgbColor = { r: 220, g: 227, b: 91 };
const ORDERED_ACCENT_CORAL: RgbColor = { r: 232, g: 85, b: 53 };
const ORDERED_TEXT_CREAM: RgbColor = { r: 245, g: 240, b: 230 };

function createSeededRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function sampleBoxPerimeter(
  rand: () => number,
  x: number,
  y: number,
  w: number,
  h: number,
  jitter = 0.004
): Vec2 {
  const perimeter = 2 * (w + h);
  let d = rand() * perimeter;
  let px = x;
  let py = y;

  if (d < w) {
    px = x + d;
    py = y;
  } else if (d < w + h) {
    d -= w;
    px = x + w;
    py = y + d;
  } else if (d < 2 * w + h) {
    d -= w + h;
    px = x + w - d;
    py = y + h;
  } else {
    d -= 2 * w + h;
    px = x;
    py = y + h - d;
  }

  return {
    x: px + (rand() - 0.5) * jitter,
    y: py + (rand() - 0.5) * jitter,
  };
}

function sampleFilledRect(
  rand: () => number,
  x: number,
  y: number,
  w: number,
  h: number
): Vec2 {
  return {
    x: x + rand() * w,
    y: y + rand() * h,
  };
}

function generateParticles(count: number): Particle[] {
  const rand = createSeededRandom(20261130);
  const particles: Particle[] = [];

  // Cluster centers for Stage 0 (confetti bursts)
  const clusters: Vec2[] = [
    { x: 0.28, y: 0.28 },
    { x: 0.66, y: 0.34 },
    { x: 0.44, y: 0.68 },
    { x: 0.78, y: 0.74 },
  ];

  // Storefront frame geometry (normalized 0..1 inside canvas)
  // Top hero bar + 6 menu cards (3 cols x 2 rows) + bottom WhatsApp bar
  const frameX = 0.1;
  const frameY = 0.12;
  const frameW = 0.8;
  const frameH = 0.76;

  const cards: Array<{ x: number; y: number; w: number; h: number }> = [];
  const cols = 3;
  const rows = 2;
  const gapX = 0.035;
  const gapY = 0.04;
  const gridLeft = frameX + 0.04;
  const gridTop = frameY + 0.25;
  const gridW = frameW - 0.08;
  const gridH = frameH - 0.37;
  const cardW = (gridW - gapX * (cols - 1)) / cols;
  const cardH = (gridH - gapY * (rows - 1)) / rows;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      cards.push({
        x: gridLeft + c * (cardW + gapX),
        y: gridTop + r * (cardH + gapY),
        w: cardW,
        h: cardH,
      });
    }
  }

  for (let i = 0; i < count; i++) {
    // Stage 0: Scattered multi-color burst clusters
    const cluster = clusters[i % clusters.length];
    const angle = rand() * Math.PI * 2;
    const dist = Math.pow(rand(), 0.62) * 0.26;
    const p0: Vec2 = {
      x: Math.min(0.95, Math.max(0.05, cluster.x + Math.cos(angle) * dist * 1.15)),
      y: Math.min(0.94, Math.max(0.06, cluster.y + Math.sin(angle) * dist)),
    };

    // Stage 2: Crisp Storefront & Order Summary wireframe
    let p2: Vec2;
    let c2: RgbColor = ORDERED_BORDER_COLOR;
    const roleRoll = i / count;

    if (roleRoll < 0.14) {
      // Outer storefront browser frame + header divider
      if (rand() < 0.75) {
        p2 = sampleBoxPerimeter(rand, frameX, frameY, frameW, frameH, 0.004);
      } else {
        p2 = sampleFilledRect(rand, frameX + 0.02, frameY + 0.055, frameW - 0.04, 0.006);
        c2 = ORDERED_TEXT_CREAM;
      }
    } else if (roleRoll < 0.3) {
      // Top hero/summary header banner inside frame
      if (rand() < 0.55) {
        p2 = sampleBoxPerimeter(rand, frameX + 0.04, frameY + 0.085, frameW - 0.08, 0.13, 0.004);
      } else if (rand() < 0.8) {
        p2 = sampleFilledRect(rand, frameX + 0.065, frameY + 0.115, 0.34, 0.022);
        c2 = ORDERED_ACCENT_LIME;
      } else {
        p2 = sampleFilledRect(rand, frameX + 0.065, frameY + 0.155, 0.48, 0.016);
        c2 = ORDERED_TEXT_CREAM;
      }
    } else if (roleRoll < 0.86) {
      // 6 menu cards (3x2)
      const card = cards[i % cards.length];
      const subRoll = rand();
      if (subRoll < 0.62) {
        p2 = sampleBoxPerimeter(rand, card.x, card.y, card.w, card.h, 0.0035);
        c2 = ORDERED_BORDER_COLOR;
      } else if (subRoll < 0.85) {
        // Card thumbnail dot block
        p2 = sampleFilledRect(rand, card.x + 0.015, card.y + 0.018, card.w - 0.03, card.h * 0.44);
        c2 = i % 2 === 0 ? ORDERED_ACCENT_LIME : ORDERED_ACCENT_CORAL;
      } else {
        // Card title & price lines
        p2 = sampleFilledRect(
          rand,
          card.x + 0.015,
          card.y + card.h * 0.72,
          card.w * 0.68,
          0.014
        );
        c2 = ORDERED_TEXT_CREAM;
      }
    } else {
      // Bottom WhatsApp Checkout bar
      const btnX = frameX + 0.04;
      const btnY = frameY + frameH - 0.095;
      const btnW = frameW - 0.08;
      const btnH = 0.065;
      if (rand() < 0.55) {
        p2 = sampleBoxPerimeter(rand, btnX, btnY, btnW, btnH, 0.0035);
        c2 = ORDERED_ACCENT_LIME;
      } else {
        p2 = sampleFilledRect(rand, btnX + 0.02, btnY + 0.022, btnW * 0.52, 0.02);
        c2 = ORDERED_ACCENT_CORAL;
      }
    }

    // Stage 1: Half-assembled loose organizing matrix between p0 and p2
    const assembleRatio = 0.45 + rand() * 0.25;
    const waveX = Math.sin(p2.y * Math.PI * 3 + rand() * 1.4) * 0.065;
    const waveY = Math.cos(p2.x * Math.PI * 3 + rand() * 1.4) * 0.055;
    const p1: Vec2 = {
      x: Math.min(0.95, Math.max(0.05, p0.x + (p2.x - p0.x) * assembleRatio + waveX)),
      y: Math.min(0.94, Math.max(0.06, p0.y + (p2.y - p0.y) * assembleRatio + waveY)),
    };

    const c0 = SCATTER_PALETTE[i % SCATTER_PALETTE.length];

    particles.push({
      x: p0.x,
      y: p0.y,
      vx: 0,
      vy: 0,
      radius: 1.5 + rand() * 2.1,
      phase: rand() * Math.PI * 2,
      speed: 0.6 + rand() * 1.1,
      p0,
      p1,
      p2,
      c0,
      c2,
    });
  }

  return particles;
}

export function OrderGuideSection({ lang, onOpenCart }: OrderGuideSectionProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [activeStep, setActiveStep] = useState(0);
  const [stepProgress, setStepProgress] = useState(0); // continuous 0..2

  const targetMorphRef = useRef(0);
  const currentMorphRef = useRef(0);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0.5,
    y: 0.5,
    active: false,
  });
  const clickImpulseRef = useRef<{ x: number; y: number; strength: number }>({
    x: 0.5,
    y: 0.5,
    strength: 0,
  });

  const t = UI_COPY[lang].orderGuide;
  const currentStepData = t.steps[activeStep] ?? t.steps[0];

  // Sinkronisasi progress scroll di viewport
  useEffect(() => {
    const handleScroll = () => {
      const el = wrapperRef.current;
      if (!el) return;

      const isDesktopSticky = window.innerWidth >= 768;
      if (!isDesktopSticky) return;

      const rect = el.getBoundingClientRect();
      const scrollable = el.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;

      const raw = Math.min(1, Math.max(0, -rect.top / scrollable));
      const morphVal = Math.min(2, Math.max(0, raw * 2.15));

      targetMorphRef.current = morphVal;
      setStepProgress(morphVal);

      if (raw < 0.34) {
        setActiveStep(0);
      } else if (raw < 0.68) {
        setActiveStep(1);
      } else {
        setActiveStep(2);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  // Klik tombol langkah: scroll halus ke posisi tahap pada desktop, atau switch langsung di mobile
  const handleSelectStep = (stepIndex: number) => {
    const clamped = Math.max(0, Math.min(2, stepIndex));
    setActiveStep(clamped);
    setStepProgress(clamped);
    targetMorphRef.current = clamped;

    const el = wrapperRef.current;
    if (!el || window.innerWidth < 768) {
      return;
    }

    const scrollable = el.offsetHeight - window.innerHeight;
    if (scrollable <= 0) return;

    const targetRatios = [0.08, 0.5, 0.92];
    const docTop = el.getBoundingClientRect().top + window.scrollY;
    const targetScrollY = docTop + scrollable * targetRatios[clamped];

    window.scrollTo({
      top: targetScrollY,
      behavior: 'smooth',
    });
  };

  // Animasi Canvas Partikel Morphing
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const particles = generateParticles(980);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrameId = 0;
    let time = 0;

    const syncCanvasSize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = parent.clientWidth;
      const height = parent.clientHeight;
      if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };

    syncCanvasSize();
    window.addEventListener('resize', syncCanvasSize);

    const render = () => {
      syncCanvasSize();

      const parent = canvas.parentElement;
      const width = parent ? parent.clientWidth : canvas.clientWidth;
      const height = parent ? parent.clientHeight : canvas.clientHeight;

      ctx.clearRect(0, 0, width, height);

      // Smooth morph interpolation
      const target = targetMorphRef.current;
      if (reducedMotion) {
        currentMorphRef.current = target;
      } else {
        currentMorphRef.current += (target - currentMorphRef.current) * 0.085;
      }

      const morph = currentMorphRef.current;
      const isStage01 = morph <= 1;
      const localT = isStage01 ? morph : morph - 1;
      // Smoothstep easing
      const easeT = localT * localT * (3 - 2 * localT);
      const colorT = Math.min(1, Math.max(0, (morph - 0.5) / 1.4));

      if (!reducedMotion) {
        time += 0.018;
      }

      const pointer = pointerRef.current;
      const impulse = clickImpulseRef.current;
      if (impulse.strength > 0.001) {
        impulse.strength *= 0.9;
      } else {
        impulse.strength = 0;
      }

      // Drift amplitude decreases as structure tightens from Stage 0 -> 1 -> 2
      const driftScale = Math.max(0.0018, 0.015 * (1 - morph * 0.44));

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const from = isStage01 ? p.p0 : p.p1;
        const to = isStage01 ? p.p1 : p.p2;

        const baseX = from.x + (to.x - from.x) * easeT;
        const baseY = from.y + (to.y - from.y) * easeT;

        const driftX = reducedMotion ? 0 : Math.cos(time * p.speed + p.phase) * driftScale;
        const driftY = reducedMotion ? 0 : Math.sin(time * p.speed * 0.9 + p.phase) * driftScale;

        const targetX = baseX + driftX;
        const targetY = baseY + driftY;

        // Elastic spring toward target
        p.vx = (p.vx + (targetX - p.x) * 0.14) * 0.72;
        p.vy = (p.vy + (targetY - p.y) * 0.14) * 0.72;

        // Interactive hover repulsion
        if (pointer.active && !reducedMotion) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          const maxR = 0.13;
          if (distSq < maxR * maxR && distSq > 0.00001) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / maxR) * 0.016;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
          }
        }

        // Click radial ripple
        if (impulse.strength > 0.002 && !reducedMotion) {
          const dx = p.x - impulse.x;
          const dy = p.y - impulse.y;
          const dist = Math.sqrt(dx * dx + dy * dy) || 0.001;
          if (dist < 0.35) {
            const push = (1 - dist / 0.35) * impulse.strength;
            p.vx += (dx / dist) * push;
            p.vy += (dy / dist) * push;
          }
        }

        p.x += p.vx;
        p.y += p.vy;

        // Interpolate color from multi-color confetti to luminous Sumoci UI wireframe
        const r = Math.round(p.c0.r + (p.c2.r - p.c0.r) * colorT);
        const g = Math.round(p.c0.g + (p.c2.g - p.c0.g) * colorT);
        const b = Math.round(p.c0.b + (p.c2.b - p.c0.b) * colorT);
        const alpha = 0.72 + 0.25 * Math.sin(time * 1.4 + p.phase);

        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(p.x * width, p.y * height, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', syncCanvasSize);
    };
  }, []);

  const getStepFillPercent = (idx: number) => {
    // 0..2 mapped cleanly across 3 bars
    if (activeStep > idx) return 100;
    if (activeStep < idx) return 0;
    if (idx === 0) return Math.min(100, Math.max(35, (1 - Math.min(1, stepProgress)) * 100));
    if (idx === 1) return Math.min(100, Math.max(40, stepProgress * 75));
    return 100;
  };

  return (
    <section
      id="cara-pesan"
      aria-label={t.eyebrow}
      className="relative bg-[#0E2421] text-[#FAF3E6] transition-colors duration-300 dark:bg-[#0B1715]"
    >
      <div ref={wrapperRef} className="relative md:h-[210vh]">
        <div className="mx-auto flex max-w-[1240px] flex-col justify-center px-4 py-12 sm:px-6 md:sticky md:top-[64px] md:min-h-[calc(100vh-64px)] md:py-6 lg:px-8 lg:py-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Kiri: Narasi Tata Cara Memesan + 3 Progress Bar Interaktif */}
            <div className="flex min-w-0 flex-col justify-between lg:col-span-5">
              <div>
                {/* Eyebrow dengan garis merah-oranye khas video acuan */}
                <div className="flex items-center gap-3">
                  <span className="h-[2px] w-7 bg-[#E85535]" aria-hidden="true" />
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E85535]">
                    {t.eyebrow}
                  </p>
                </div>

                {/* Pill Langkah Aktif */}
                <div className="mt-4 sm:mt-5">
                  <span className="inline-flex items-center rounded-full border border-[#E85535]/45 bg-[#E85535]/14 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#DCE35B]">
                    {currentStepData.badge}
                  </span>
                </div>

                {/* Judul Langkah */}
                <h2 className="font-display headline-tight mt-4 text-2xl font-extrabold leading-tight text-[#FAF3E6] sm:text-4xl xl:text-[40px]">
                  {currentStepData.titlePrefix}{' '}
                  <span className="relative inline-block">
                    <span className="relative z-10 text-[#FAF3E6]">
                      {currentStepData.titleHighlight}
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute right-0 bottom-0.5 left-0 h-[3px] rounded-full bg-[#5EEAD4]"
                    />
                  </span>
                  {currentStepData.titleSuffix ? ` ${currentStepData.titleSuffix}` : ''}
                </h2>

                {/* Deskripsi Langkah */}
                <p className="mt-3 max-w-md text-sm leading-relaxed text-[#FAF3E6]/78 sm:mt-4 sm:text-base">
                  {currentStepData.description}
                </p>

                {/* Tombol Aksi Kontekstual */}
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href="#menu"
                    className="inline-flex items-center gap-2 rounded-full bg-[#E85535] px-5 py-2.5 text-xs font-bold text-white transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#D44627] sm:text-sm"
                  >
                    <span>{t.ctaMenu}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={onOpenCart}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#FAF3E6]/30 bg-white/5 px-5 py-2.5 text-xs font-bold text-[#FAF3E6] transition-colors hover:border-[#DCE35B] hover:text-[#DCE35B] sm:text-sm"
                  >
                    <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                    <span>{t.ctaCart}</span>
                  </button>
                </div>
              </div>

              {/* 3 Bilah Progres Interaktif di Bawah Kiri */}
              <div className="mt-7 max-w-sm lg:mt-8">
                <div
                  role="tablist"
                  aria-label={t.eyebrow}
                  className="grid grid-cols-3 gap-2.5"
                >
                  {t.steps.map((step, idx) => {
                    const isActive = activeStep === idx;
                    const fillPercent = getStepFillPercent(idx);

                    return (
                      <button
                        key={step.badge}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={step.badge}
                        onClick={() => handleSelectStep(idx)}
                        className="group cursor-pointer py-1.5 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DCE35B]"
                      >
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#FAF3E6]/20 transition-all group-hover:bg-[#FAF3E6]/35">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${
                              isActive
                                ? 'bg-[#5EEAD4]'
                                : activeStep > idx
                                  ? 'bg-[#DCE35B]'
                                  : 'bg-transparent'
                            }`}
                            style={{ width: `${fillPercent}%` }}
                          />
                        </div>
                        <span
                          className={`mt-1.5 block text-[11px] font-bold tracking-wider transition-colors ${
                            isActive
                              ? 'text-[#5EEAD4]'
                              : 'text-[#FAF3E6]/50 group-hover:text-[#FAF3E6]/85'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <p className="mt-1 text-[11px] font-medium text-[#FAF3E6]/45">{t.scrollHint}</p>
              </div>
            </div>

            {/* Kanan: Kanvas Partikel Morphing Interaktif */}
            <div className="min-w-0 lg:col-span-7">
              <div className="relative h-[260px] w-full overflow-hidden rounded-3xl border border-[#FAF3E6]/10 bg-[#0A1C19]/55 sm:h-[340px] md:h-[clamp(300px,52vh,440px)]">
                <canvas
                  ref={canvasRef}
                  aria-hidden="true"
                  onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    pointerRef.current = {
                      x: (e.clientX - rect.left) / rect.width,
                      y: (e.clientY - rect.top) / rect.height,
                      active: true,
                    };
                  }}
                  onMouseLeave={() => {
                    pointerRef.current.active = false;
                  }}
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    clickImpulseRef.current = {
                      x: (e.clientX - rect.left) / rect.width,
                      y: (e.clientY - rect.top) / rect.height,
                      strength: 0.045,
                    };
                  }}
                  className="block h-full w-full cursor-pointer"
                />

                {/* Label Tahap Halus di Sudut Kanvas */}
                <div className="pointer-events-none absolute right-4 bottom-3.5 left-4 flex items-center justify-between text-[11px] font-semibold tracking-wide text-[#FAF3E6]/55">
                  <span>SUMOCI &bull; {currentStepData.badge}</span>
                  <span className="tabular-nums">0{activeStep + 1} / 03</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
