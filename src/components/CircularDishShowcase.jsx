import { useEffect, useMemo, useState } from 'react';
import { MENU_CATEGORIES } from '../data/menuData';

export default function CircularDishShowcase() {
  const dishes = useMemo(
    () =>
      MENU_CATEGORIES.flatMap((cat) =>
        cat.items
          .filter((item) => item.signature && item.image)
          .map((item) => ({ ...item, categoryId: cat.id }))
      ).slice(0, 7),
    []
  );

  const [selectedIdx, setSelectedIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (dishes.length <= 1 || paused) return undefined;
    const timer = window.setInterval(() => {
      // Decrement index so orbital items rotate clockwise (left to right across the top)
      setSelectedIdx((prev) => (prev - 1 + dishes.length) % dishes.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [dishes.length, paused]);

  if (dishes.length === 0) return null;

  const selectedDish = dishes[selectedIdx] || dishes[0];
  const displayPrice = selectedDish.variants
    ? `HK$${selectedDish.variants[0].price}+`
    : `HK$${selectedDish.price}`;

  const total = dishes.length;
  const ORBIT_RADIUS_PCT = 40;

  return (
    <section
      aria-label="Signature Dish Circular Selector"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative overflow-hidden border-b border-[#FF4D00]/20 py-14 sm:py-16"
    >
      {/* Full-bleed culinary food background image with soft light-orange frosted overlay */}
      <img
        src="/assets/food/all_food1.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#FFF4E6]/85 backdrop-blur-sm pointer-events-none"
      />

      <div className="relative z-10 max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#FF4D00] mb-2">
            Interactive Selection
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#141414] uppercase tracking-tight">
            CHEF&apos;S SIGNATURE WHEEL
          </h2>
        </div>

        {/* Circular Slider Loop (Left-to-Right Clockwise): Large Central Circle + Small Orbital Circles */}
        <div className="relative w-[284px] h-[284px] sm:w-[440px] sm:h-[440px] lg:w-[560px] lg:h-[560px] mx-auto select-none">
          {dishes.map((dish, idx) => {
            const offset = (idx - selectedIdx + total) % total;
            const isCenter = offset === 0;

            let leftPct = 50;
            let topPct = 50;
            if (!isCenter) {
              const angleRad =
                ((offset - 1) / (total - 1)) * 2 * Math.PI - Math.PI / 2;
              leftPct = 50 + ORBIT_RADIUS_PCT * Math.cos(angleRad);
              topPct = 50 + ORBIT_RADIUS_PCT * Math.sin(angleRad);
            }

            return (
              <button
                key={dish.id}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                aria-label={`Select ${dish.name}`}
                aria-pressed={isCenter}
                style={{
                  left: `${leftPct}%`,
                  top: `${topPct}%`,
                  transition:
                    'left 750ms cubic-bezier(0.22, 1, 0.36, 1), top 750ms cubic-bezier(0.22, 1, 0.36, 1), width 750ms cubic-bezier(0.22, 1, 0.36, 1), height 750ms cubic-bezier(0.22, 1, 0.36, 1)',
                  willChange: 'left, top, width, height',
                }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full overflow-hidden focus:outline-none ${
                  isCenter
                    ? 'w-[124px] h-[124px] sm:w-[210px] sm:h-[210px] lg:w-[280px] lg:h-[280px] shadow-2xl z-20 cursor-default'
                    : 'w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 shadow-lg z-30 hover:scale-110 focus:ring-2 focus:ring-[#FF4D00]'
                }`}
              >
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover rounded-full"
                />
              </button>
            );
          })}
        </div>

        {/* Bottom Selected Product Name & Pricing Display */}
        <div className="mt-8 sm:mt-10 flex justify-center">
          <div className="bg-white rounded-full shadow-card px-6 sm:px-9 py-3.5 sm:py-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-center max-w-full min-h-[68px]">
            <div className="min-w-0">
              <h3 className="font-display text-base sm:text-xl font-extrabold text-[#141414] uppercase tracking-tight leading-tight">
                {selectedDish.name}
              </h3>
              <p className="font-mono text-[11px] font-bold text-[#555555]">
                {selectedDish.chinese}
              </p>
            </div>
            <span
              aria-hidden="true"
              className="hidden sm:block w-px h-7 bg-[#141414]/15"
            />
            <span className="font-display text-xl sm:text-2xl font-extrabold text-[#FF4D00] whitespace-nowrap">
              {displayPrice}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
