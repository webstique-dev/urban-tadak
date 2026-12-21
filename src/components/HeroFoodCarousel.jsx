import { useEffect, useState } from 'react';

const HERO_DISHES = [
  {
    src: '/assets/floating/thali-feast.png',
    alt: 'Authentic Indian thali feast at Urban Tadka',
  },
  {
    src: '/assets/floating/biryani-bowl.png',
    alt: 'Hyderabadi Dum Biryani at Urban Tadka',
  },
  {
    src: '/assets/floating/tandoori-platter.png',
    alt: 'Charcoal Tandoori Platter at Urban Tadka',
  },
  {
    src: '/assets/floating/chaat-plate.png',
    alt: 'Chaat Corner street food at Urban Tadka',
  },
  {
    src: '/assets/floating/rasmalai-bowl.png',
    alt: 'Classic Saffron Rasmalai at Urban Tadka',
  },
];

function getSlotStyle(index, activeIndex, total) {
  const offset = (index - activeIndex + total) % total;

  // Middle (Hero Centerpiece)
  if (offset === 0) {
    return {
      transform: 'translate3d(0%, 0%, 0) scale(1)',
      opacity: 1,
      zIndex: 20,
    };
  }

  // Bottom (Next up -> moves to Middle)
  if (offset === 1) {
    return {
      transform: 'translate3d(28%, 34%, 0) scale(0.52)',
      opacity: 0.96,
      zIndex: 15,
    };
  }

  // Right (Enters here -> moves to Bottom -> Middle)
  if (offset === 2) {
    return {
      transform: 'translate3d(38%, -26%, 0) scale(0.46)',
      opacity: 0.92,
      zIndex: 10,
    };
  }

  // Just exited Middle -> fades out smoothly on left
  if (offset === total - 1) {
    return {
      transform: 'translate3d(-32%, -10%, 0) scale(0.42)',
      opacity: 0,
      zIndex: 5,
    };
  }

  // Standby off-stage at Right so next entry into Right has no jump
  return {
    transform: 'translate3d(44%, -30%, 0) scale(0.38)',
    opacity: 0,
    zIndex: 1,
  };
}

export default function HeroFoodCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_DISHES.length);
    }, 3000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div
      aria-label="Featured Urban Tadka dishes"
      className="relative w-56 h-56 sm:w-80 sm:h-80 lg:w-[420px] lg:h-[420px] xl:w-[460px] xl:h-[460px] mx-auto select-none"
    >
      {/* Warm ambient glow behind centerpiece */}
      <div
        aria-hidden="true"
        className="absolute inset-4 rounded-full bg-[#FF4D00]/20 blur-2xl pointer-events-none"
      />

      {HERO_DISHES.map((dish, idx) => {
        const slotStyle = getSlotStyle(idx, activeIndex, HERO_DISHES.length);
        return (
          <img
            key={dish.src}
            src={dish.src}
            alt={dish.alt}
            style={{
              ...slotStyle,
              transition:
                'transform 850ms cubic-bezier(0.22, 1, 0.36, 1), opacity 750ms ease-in-out',
              willChange: 'transform, opacity',
            }}
            className="absolute inset-0 w-full h-full object-contain drop-shadow-[0_24px_40px_rgba(255,77,0,0.22)] pointer-events-none"
          />
        );
      })}
    </div>
  );
}
