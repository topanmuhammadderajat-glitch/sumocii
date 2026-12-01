import { useEffect, useRef, useState } from 'react';

interface CustomCursorProps {
  theme: 'light' | 'dark';
}

export function CustomCursor({ theme }: CustomCursorProps) {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);

  const targetPos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const visibleRef = useRef(false);
  const rafId = useRef<number | null>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setEnabled(false);
      return;
    }

    setEnabled(true);

    const isCoarsePointer =
      window.matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints > 0;

    const applyDotTransform = (x: number, y: number) => {
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      }
    };

    const showAt = (x: number, y: number, immediateRing = false) => {
      targetPos.current = { x, y };
      if (!visibleRef.current || immediateRing) {
        ringPos.current = { x, y };
      }
      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }
      applyDotTransform(x, y);
    };

    // Di HP / layar sentuh, langsung tampilkan kursor bulat saat website dibuka
    if (isCoarsePointer) {
      const initX = Math.round(window.innerWidth * 0.72);
      const initY = Math.round(window.innerHeight * 0.42);
      showAt(initX, initY, true);
    }

    const checkInteractive = (target: EventTarget | null) => {
      const el = target as HTMLElement | null;
      const interactive = el?.closest(
        'a, button, [role="button"], input, textarea, select, label'
      );
      setIsHoveringInteractive(Boolean(interactive));
    };

    const handleMouseMove = (event: MouseEvent) => {
      showAt(event.clientX, event.clientY);
      checkInteractive(event.target);
    };

    const handleTouchStart = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (!touch) return;
      showAt(touch.clientX, touch.clientY);
      checkInteractive(event.target);
      setIsPressed(true);
    };

    const handleTouchMove = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (!touch) return;
      showAt(touch.clientX, touch.clientY);
    };

    const handleTouchEnd = () => {
      setIsPressed(false);
    };

    const handleMouseDown = () => setIsPressed(true);
    const handleMouseUp = () => setIsPressed(false);
    const handleMouseLeave = () => {
      if (!isCoarsePointer) {
        visibleRef.current = false;
        setVisible(false);
      }
    };
    const handleMouseEnter = () => {
      visibleRef.current = true;
      setVisible(true);
    };

    const animateRing = () => {
      const ease = 0.2;
      ringPos.current.x += (targetPos.current.x - ringPos.current.x) * ease;
      ringPos.current.y += (targetPos.current.y - ringPos.current.y) * ease;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) translate(-50%, -50%)`;
      }

      rafId.current = window.requestAnimationFrame(animateRing);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    window.addEventListener('touchcancel', handleTouchEnd, { passive: true });
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);
    document.documentElement.addEventListener('mouseenter', handleMouseEnter);
    rafId.current = window.requestAnimationFrame(animateRing);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('touchcancel', handleTouchEnd);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
      document.documentElement.removeEventListener('mouseenter', handleMouseEnter);
      if (rafId.current !== null) {
        window.cancelAnimationFrame(rafId.current);
      }
    };
  }, []);

  if (!enabled) {
    return null;
  }

  const ringBorderClass =
    theme === 'dark'
      ? isHoveringInteractive
        ? 'border-[#DCE35B] bg-[#DCE35B]/14 shadow-[0_0_18px_rgba(220,227,91,0.35)]'
        : 'border-[#D4A65A]/80 bg-[#D4A65A]/8 shadow-[0_0_12px_rgba(212,166,90,0.2)]'
      : isHoveringInteractive
        ? 'border-[#E85535] bg-[#E85535]/12 shadow-[0_0_16px_rgba(232,85,53,0.28)]'
        : 'border-[#9D5C1E]/75 bg-[#9D5C1E]/8 shadow-[0_0_10px_rgba(157,92,30,0.16)]';

  const dotColorClass =
    theme === 'dark'
      ? isHoveringInteractive
        ? 'bg-[#DCE35B]'
        : 'bg-[#FAF3E6]'
      : isHoveringInteractive
        ? 'bg-[#E85535]'
        : 'bg-[#133426]';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[9999] transition-opacity duration-200 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Lingkaran Kursor Mengikuti dengan Halus */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 will-change-transform"
        style={{ transform: 'translate3d(-100px, -100px, 0) translate(-50%, -50%)' }}
      >
        <div
          className={`rounded-full border-2 backdrop-blur-[1px] transition-all duration-200 ease-out ${ringBorderClass} ${
            isPressed
              ? 'h-7 w-7 scale-90'
              : isHoveringInteractive
                ? 'h-12 w-12 scale-105'
                : 'h-9 w-9 scale-100'
          }`}
        />
      </div>

      {/* Titik Tengah Kursor Presisi */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 will-change-transform"
        style={{ transform: 'translate3d(-100px, -100px, 0) translate(-50%, -50%)' }}
      >
        <div
          className={`rounded-full transition-all duration-150 ${dotColorClass} ${
            isPressed ? 'h-2.5 w-2.5' : isHoveringInteractive ? 'h-1.5 w-1.5' : 'h-2 w-2'
          }`}
        />
      </div>
    </div>
  );
}
