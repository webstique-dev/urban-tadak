import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { MENU_CATEGORIES } from '../data/menuData';

export default function CircularDishShowcase() {
  const dishes = useMemo(
    () =>
      MENU_CATEGORIES.flatMap((cat) =>
        cat.items
          .filter((item) => item.signature && item.image)
          .map((item) => ({ ...item, categoryId: cat.id, categoryName: cat.name }))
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

        {/* Two-Column Layout: Circle on Left, Product Details on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-12">
          {/* Left: Circular Slider Loop */}
          <div className="lg:col-span-7 flex justify-center">
            <div className="relative w-[284px] h-[284px] sm:w-[420px] sm:h-[420px] lg:w-[500px] lg:h-[500px] xl:w-[540px] xl:h-[540px] select-none">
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
                        ? 'w-[124px] h-[124px] sm:w-[200px] sm:h-[200px] lg:w-[250px] lg:h-[250px] xl:w-[270px] xl:h-[270px] shadow-2xl z-20 cursor-default'
                        : 'w-12 h-12 sm:w-16 sm:h-16 lg:w-[74px] lg:h-[74px] shadow-lg z-30 hover:scale-110 focus:ring-2 focus:ring-[#FF4D00]'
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
          </div>

          {/* Right: Selected Product Details Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-start">
            <div className="w-full max-w-lg bg-white/95 backdrop-blur-sm rounded-3xl shadow-card border border-[#FF4D00]/15 p-6 sm:p-8 lg:p-9 space-y-5">
              {/* Tags */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF4D00]/10 text-[#FF4D00] font-mono text-[11px] font-bold uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D00]" />
                  Chef&apos;s Signature
                </span>
                {selectedDish.dietary && (
                  <span
                    className={`px-3 py-1 rounded-full font-mono text-[11px] font-bold uppercase tracking-wider ${
                      selectedDish.dietary === 'veg'
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-rose-50 text-rose-700'
                    }`}
                  >
                    {selectedDish.dietary === 'veg' ? 'Vegetarian' : 'Non-Veg'}
                  </span>
                )}
                {selectedDish.spicy && (
                  <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-700 font-mono text-[11px] font-bold uppercase tracking-wider">
                    Spicy
                  </span>
                )}
              </div>

              {/* Title & Chinese Subtitle */}
              <div>
                {selectedDish.categoryName && (
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#555555] mb-1.5">
                    {selectedDish.categoryName}
                  </p>
                )}
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#141414] uppercase tracking-tight leading-tight">
                  {selectedDish.name}
                </h3>
                {selectedDish.chinese && (
                  <p className="font-mono text-xs sm:text-sm font-bold text-[#555555] mt-1">
                    {selectedDish.chinese}
                  </p>
                )}
              </div>

              {/* Description */}
              {selectedDish.description && (
                <p className="text-sm sm:text-base text-[#141414]/80 leading-relaxed">
                  {selectedDish.description}
                </p>
              )}

              {/* Price & Action */}
              <div className="pt-4 border-t border-[#141414]/10 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="block font-mono text-[10px] font-bold uppercase tracking-widest text-[#555555]">
                    Price
                  </span>
                  <span className="font-display text-2xl sm:text-3xl font-extrabold text-[#FF4D00]">
                    {displayPrice}
                  </span>
                </div>

                <Link
                  to="/menu"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#141414] text-white font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#FF4D00] transition-colors"
                >
                  <span>Explore Menu</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
