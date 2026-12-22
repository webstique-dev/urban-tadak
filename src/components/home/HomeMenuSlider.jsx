import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import ResponsiveImage from './ResponsiveImage';
import { MENU_TABS } from '../../data/homeContent';
import { MENU_META } from '../../data/menuData';
import { gsap, prefersReducedMotion } from '../../lib/motion';

function DietMark({ type }) {
  const veg = type === 'veg';
  return (
    <span
      title={veg ? 'Vegetarian' : 'Non-vegetarian'}
      className={`inline-flex h-4 w-4 shrink-0 items-center justify-center border-[1.5px] ${
        veg ? 'border-[#2E7D32]' : 'border-[#8B2D1A]'
      }`}
    >
      <span className={`h-[7px] w-[7px] rounded-full ${veg ? 'bg-[#2E7D32]' : 'bg-[#8B2D1A]'}`} />
      <span className="sr-only">{veg ? 'Vegetarian' : 'Non-vegetarian'}</span>
    </span>
  );
}

function formatPrice(price) {
  if (price === undefined || price === null || price === '') return null;
  return `HK$${price}`;
}

export default function HomeMenuSlider() {
  const [tabIdx, setTabIdx] = useState(0);
  const [progress, setProgress] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const trackRef = useRef(null);
  const drag = useRef({ active: false, moved: false, startX: 0, startScroll: 0 });
  const tab = MENU_TABS[tabIdx];

  const updateState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 1);
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < max - 4);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return undefined;
    updateState();
    el.addEventListener('scroll', updateState, { passive: true });
    window.addEventListener('resize', updateState);
    return () => {
      el.removeEventListener('scroll', updateState);
      window.removeEventListener('resize', updateState);
    };
  }, [updateState]);

  // Animate the cards in whenever the category changes
  const firstRender = useRef(true);
  useLayoutEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: 0, behavior: 'auto' });
    updateState();
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (prefersReducedMotion()) return;
    gsap.fromTo(
      el.querySelectorAll('[data-card]'),
      { autoAlpha: 0, x: 60 },
      { autoAlpha: 1, x: 0, duration: 0.9, ease: 'expo.out', stagger: 0.06 }
    );
  }, [tabIdx, updateState]);

  const step = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector('[data-card]');
    const gap = parseFloat(getComputedStyle(el).columnGap) || 24;
    const amount = card ? card.getBoundingClientRect().width + gap : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * amount, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  };

  // Mouse drag (touch uses native swiping)
  const onPointerDown = (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    const el = trackRef.current;
    drag.current = { active: true, moved: false, startX: e.clientX, startScroll: el.scrollLeft };
  };
  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d.active) return;
    const dx = e.clientX - d.startX;
    if (!d.moved && Math.abs(dx) > 6) {
      d.moved = true;
      trackRef.current.classList.add('is-dragging');
      trackRef.current.setPointerCapture?.(e.pointerId);
    }
    if (d.moved) trackRef.current.scrollLeft = d.startScroll - dx;
  };
  const endDrag = (e) => {
    const d = drag.current;
    if (!d.active) return;
    d.active = false;
    const el = trackRef.current;
    el.classList.remove('is-dragging');
    if (e?.pointerId !== undefined && el.hasPointerCapture?.(e.pointerId)) el.releasePointerCapture(e.pointerId);
    if (d.moved) {
      // Settle on the nearest card
      const card = el.querySelector('[data-card]');
      if (card) {
        const gap = parseFloat(getComputedStyle(el).columnGap) || 24;
        const w = card.getBoundingClientRect().width + gap;
        el.scrollTo({ left: Math.round(el.scrollLeft / w) * w, behavior: 'smooth' });
      }
    }
  };
  const onClickCapture = (e) => {
    if (drag.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      drag.current.moved = false;
    }
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      step(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      step(-1);
    }
  };

  return (
    <section id="menu" data-stack aria-labelledby="menu-title" className="ut-grain relative bg-ut-paper-deep text-ut-ink overflow-hidden scroll-mt-16">
      <div className="relative mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10 pt-20 sm:pt-28 lg:pt-32">
        <div className="grid lg:grid-cols-12 gap-x-8 gap-y-10 items-end">
          <div className="lg:col-span-5">
            <p data-fade className="ut-kicker text-ut-clay">
              Our menu
            </p>
            <h2 id="menu-title" data-split className="ut-display mt-5 text-[clamp(3rem,12.5vw,4.6rem)] lg:text-[clamp(4.2rem,6.4vw,7rem)]">
              Explore the <em className="text-ut-clay">Menu</em>
            </h2>
          </div>

          <div className="lg:col-span-7 lg:pl-8" data-fade>
            <div role="tablist" aria-label="Menu categories" className="flex flex-wrap gap-x-6 sm:gap-x-9 gap-y-3">
              {MENU_TABS.map((t, idx) => {
                const selected = idx === tabIdx;
                return (
                  <button
                    key={t.id}
                    id={`menu-tab-${t.id}`}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls="menu-panel"
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setTabIdx(idx)}
                    onKeyDown={(e) => {
                      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                        const next = (idx + (e.key === 'ArrowRight' ? 1 : -1) + MENU_TABS.length) % MENU_TABS.length;
                        setTabIdx(next);
                        document.getElementById(`menu-tab-${MENU_TABS[next].id}`)?.focus();
                      }
                    }}
                    className={`group relative pb-2 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ut-clay ${
                      selected ? 'text-ut-ink' : 'text-ut-ink/45 hover:text-ut-ink'
                    }`}
                  >
                    <span className={`font-serif text-[1.55rem] min-[380px]:text-[1.75rem] sm:text-[2.1rem] leading-none tracking-[-0.02em] ${selected ? '' : ''}`}>
                      {t.title}
                    </span>
                    <sup className="ml-1.5 text-[0.7rem] tracking-[0.15em] text-ut-clay align-super">{t.chinese}</sup>
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 bottom-0 h-[2px] w-full origin-left bg-ut-clay transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        selected ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-50'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
            <p key={tab.id} className="mt-6 max-w-xl text-[1rem] leading-relaxed text-ut-ink/75">
              {tab.description}
            </p>
          </div>
        </div>
      </div>

      {/* Slider: aligned to the page grid on the left, bleeding off the right edge */}
      <div
        id="menu-panel"
        role="tabpanel"
        aria-labelledby={`menu-tab-${tab.id}`}
        className="relative mt-12 sm:mt-16"
      >
        <div
          ref={trackRef}
          tabIndex={0}
          aria-label={`${tab.title} dishes. Use the arrow keys or swipe to browse.`}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onPointerLeave={endDrag}
          onClickCapture={onClickCapture}
          onKeyDown={onKeyDown}
          className="ut-slider flex gap-5 sm:gap-7 overflow-x-auto snap-x snap-mandatory cursor-grab select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ut-clay pb-2 px-4 sm:px-6 lg:px-10 [scroll-padding-inline:1rem] sm:[scroll-padding-inline:1.5rem] lg:[scroll-padding-inline:2.5rem] min-[1600px]:pl-[calc((100vw-1600px)/2+2.5rem)] min-[1600px]:[scroll-padding-left:calc((100vw-1600px)/2+2.5rem)]"
        >
          {tab.items.map((item, idx) => (
            <article
              key={`${tab.id}-${item.id}`}
              data-card
              className="snap-start shrink-0 w-[78vw] min-[480px]:w-[60vw] sm:w-[44vw] lg:w-[30vw] xl:w-[25vw] max-w-[420px]"
            >
              <div className="ut-zoom relative aspect-[4/5] overflow-hidden bg-ut-paper">
                <ResponsiveImage
                  src={item.image}
                  alt={item.name}
                  sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 30vw, (min-width: 640px) 44vw, 78vw"
                  className="absolute inset-0 block"
                  imgClassName="h-full w-full object-cover"
                  draggable={false}
                />
                <span className="absolute left-4 top-4 bg-ut-paper/90 px-2.5 py-1 text-[0.72rem] tabular-nums text-ut-ink">
                  {String(idx + 1).padStart(2, '0')} / {String(tab.items.length).padStart(2, '0')}
                </span>
                {(item.signature || item.spicy || item.seafood) && (
                  <span className="absolute right-4 top-4 flex gap-1.5">
                    {MENU_META.legend
                      .filter((l) => item[l.key])
                      .map((l) => (
                        <span key={l.key} title={l.label} className="flex h-8 w-8 items-center justify-center rounded-full bg-ut-paper/95">
                          <img src={l.icon} alt={l.label} width="20" height="20" className="h-4 w-4 object-contain" />
                        </span>
                      ))}
                  </span>
                )}
              </div>
              <div className="pt-5">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-serif text-[1.45rem] sm:text-[1.65rem] leading-[1.1] tracking-[-0.02em]">
                    {item.name}
                  </h3>
                  {formatPrice(item.price) && (
                    <p className="font-serif text-[1.2rem] sm:text-[1.3rem] text-ut-clay whitespace-nowrap tabular-nums">
                      {formatPrice(item.price)}
                    </p>
                  )}
                </div>
                <div className="mt-1.5 flex items-center gap-2 text-[0.8rem] text-ut-ink/55">
                  <DietMark type={item.dietary} />
                  <span>{item.chinese}</span>
                </div>
                <p className="mt-3 text-[0.93rem] leading-relaxed text-ut-ink/75 line-clamp-3">{item.description}</p>
              </div>
            </article>
          ))}

          {/* Closing card */}
          <Link
            data-card
            to={tab.menuLink}
            className="group snap-start shrink-0 w-[60vw] min-[480px]:w-[44vw] sm:w-[32vw] lg:w-[22vw] xl:w-[18vw] max-w-[320px] aspect-[4/5] bg-ut-ink text-ut-paper p-6 sm:p-8 flex flex-col justify-between"
          >
            <span className="ut-serif-italic text-ut-turmeric text-[1.05rem]">{tab.chinese}</span>
            <span>
              <span className="block font-serif text-[2rem] sm:text-[2.4rem] leading-[1.02] tracking-[-0.03em]">
                All {tab.title}
              </span>
              <span className="mt-5 inline-flex h-12 w-12 items-center justify-center rounded-full border border-ut-paper/30 transition-all duration-500 group-hover:bg-ut-clay group-hover:border-ut-clay group-hover:rotate-45">
                <ArrowUpRight className="h-5 w-5" />
              </span>
            </span>
          </Link>
          <span aria-hidden="true" className="shrink-0 w-px" />
        </div>

        {/* Controls */}
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10 pt-10 pb-20 sm:pb-28 lg:pb-32 flex flex-wrap items-center gap-x-8 gap-y-6">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => step(-1)}
              disabled={!canPrev}
              aria-label="Previous dishes"
              className="h-12 w-12 flex items-center justify-center rounded-full border border-ut-ink/25 transition-colors hover:bg-ut-ink hover:text-ut-paper disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-ut-ink"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              disabled={!canNext}
              aria-label="Next dishes"
              className="h-12 w-12 flex items-center justify-center rounded-full border border-ut-ink/25 transition-colors hover:bg-ut-ink hover:text-ut-paper disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-ut-ink"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
          <div aria-hidden="true" className="order-last sm:order-none basis-full sm:basis-auto flex-1 h-px bg-ut-ink/15 relative">
            <span
              className="absolute inset-y-0 left-0 -top-px h-[3px] bg-ut-clay origin-left"
              style={{ width: '100%', transform: `scaleX(${Math.max(0.08, progress)})` }}
            />
          </div>
          <div className="flex items-center gap-6 ml-auto sm:ml-0">
            <p className="hidden md:block text-[0.8rem] text-ut-ink/55">{MENU_META.serviceChargeNote}</p>
            <Link to="/menu" className="ut-btn ut-btn-ink">
              <span>View full menu</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
