import { useEffect, useState } from 'react';

export default function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      const quickTimer = window.setTimeout(() => setVisible(false), 150);
      return () => window.clearTimeout(quickTimer);
    }

    const doneTimer = window.setTimeout(() => setVisible(false), 2550);
    return () => window.clearTimeout(doneTimer);
  }, []);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading Urban Tadka"
      className="preloader-root fixed inset-0 z-[9999] pointer-events-none select-none overflow-hidden"
    >
      {/* Left & Right Split Curtain Panels */}
      <div className="preloader-panel preloader-panel-left absolute top-0 left-0 w-1/2 h-full bg-[#FFF4E6] border-r border-[#FF4D00]/15" />
      <div className="preloader-panel preloader-panel-right absolute top-0 right-0 w-1/2 h-full bg-[#FFF4E6] border-l border-[#FF4D00]/15" />

      {/* Center Content Layer */}
      <div className="preloader-content relative z-10 w-full h-full flex flex-col items-center justify-center px-4">
        {/* Soft Saffron Ambient Glow */}
        <div
          aria-hidden="true"
          className="absolute w-64 h-64 sm:w-96 sm:h-96 rounded-full bg-[#FF4D00]/10 blur-[100px] pointer-events-none"
        />

        {/* Brand Medallion Logo */}
        <div className="preloader-logo relative">
          <img
            src="/assets/brand/urban-tadka-logo.png"
            alt="Urban Tadka | 城市塔德卡"
            className="w-24 h-24 sm:w-32 sm:h-32 lg:w-36 lg:h-36 rounded-full object-contain bg-white p-1.5 shadow-card-hover ring-2 ring-[#FF4D00]/35"
          />
        </div>

        {/* Eyebrow */}
        <p className="preloader-eyebrow mt-5 font-mono text-[10px] sm:text-xs font-bold uppercase tracking-[0.22em] text-[#FF4D00] text-center">
          城市塔德卡 • Tsim Sha Tsui
        </p>

        {/* Split-Center Brand Name */}
        <div className="preloader-name-area relative mt-3 h-12 sm:h-16 w-full max-w-[360px]">
          <div className="preloader-half preloader-half-left absolute inset-0 flex items-center justify-center">
            <span className="font-display font-extrabold uppercase tracking-tight leading-none whitespace-nowrap text-[clamp(26px,8.5vw,52px)]">
              <span className="text-[#141414]">URBAN</span>{' '}
              <span className="text-[#FF4D00]">TADKA</span>
            </span>
          </div>
          <div
            aria-hidden="true"
            className="preloader-half preloader-half-right absolute inset-0 flex items-center justify-center"
          >
            <span className="font-display font-extrabold uppercase tracking-tight leading-none whitespace-nowrap text-[clamp(26px,8.5vw,52px)]">
              <span className="text-[#141414]">URBAN</span>{' '}
              <span className="text-[#FF4D00]">TADKA</span>
            </span>
          </div>
        </div>

        {/* Minimal Progress Line */}
        <div
          aria-hidden="true"
          className="preloader-progress-track mt-4 w-36 sm:w-48 h-[2px] rounded-full bg-[#FF4D00]/15 overflow-hidden"
        >
          <div className="preloader-progress-bar h-full w-full bg-[#FF4D00] origin-left" />
        </div>
      </div>
    </div>
  );
}
