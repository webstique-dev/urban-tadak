import { useLayoutEffect, useRef, useState } from 'react';
import ResponsiveImage from './ResponsiveImage';
import { PROMISES } from '../../data/homeContent';
import { gsap, prefersReducedMotion } from '../../lib/motion';

export default function HomePromises() {
  const listRef = useRef(null);
  const floatRef = useRef(null);
  const [active, setActive] = useState(null);
  const moveRef = useRef(null);

  // Floating photograph that follows the pointer over the list (precise pointers only)
  useLayoutEffect(() => {
    const list = listRef.current;
    const float = floatRef.current;
    if (!list || !float) return undefined;
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!canHover) return undefined;
    gsap.set(float, { xPercent: -50, yPercent: -50 });

    const reduced = prefersReducedMotion();
    const xTo = gsap.quickTo(float, 'x', { duration: reduced ? 0 : 0.7, ease: 'power3' });
    const yTo = gsap.quickTo(float, 'y', { duration: reduced ? 0 : 0.7, ease: 'power3' });
    const rTo = gsap.quickTo(float, 'rotate', { duration: reduced ? 0 : 0.9, ease: 'power3' });
    let lastX = 0;

    moveRef.current = (e) => {
      const box = list.getBoundingClientRect();
      const x = e.clientX - box.left;
      const y = e.clientY - box.top;
      xTo(x);
      yTo(y);
      if (!reduced) rTo(gsap.utils.clamp(-8, 8, (e.clientX - lastX) * 0.6));
      lastX = e.clientX;
    };
    return () => {
      moveRef.current = null;
    };
  }, []);

  useLayoutEffect(() => {
    const float = floatRef.current;
    if (!float) return;
    gsap.to(float, {
      autoAlpha: active === null ? 0 : 1,
      scale: active === null ? 0.85 : 1,
      duration: prefersReducedMotion() ? 0 : 0.5,
      ease: 'expo.out',
    });
  }, [active]);

  return (
    <section aria-labelledby="promises-title" className="relative bg-ut-leaf text-ut-paper overflow-hidden">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10 pt-20 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24 grid lg:grid-cols-12 gap-x-8 gap-y-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <p data-fade className="ut-kicker text-ut-turmeric">
              Four promises
            </p>
            <h2 id="promises-title" data-split className="ut-display mt-5 text-[clamp(2.8rem,11vw,4rem)] lg:text-[clamp(3.6rem,5vw,5.4rem)]">
              The Urban Tadka <em className="text-ut-turmeric">promise</em>
            </h2>
          </div>
        </div>

        <div
          ref={listRef}
          className="relative lg:col-span-8"
          onPointerMove={(e) => moveRef.current?.(e)}
          onPointerLeave={() => setActive(null)}
        >
        <ol data-stagger className="relative">
          {PROMISES.map((item, idx) => (
            <li
              key={item.title}
              data-fade
              onPointerEnter={() => setActive(idx)}
              className="group relative border-t border-ut-paper/15 last:border-b"
            >
              <div className="relative z-10 grid grid-cols-[auto_1fr_auto] sm:grid-cols-[3rem_auto_1fr] items-center gap-x-4 sm:gap-x-8 py-6 sm:py-9">
                <span className="hidden sm:block text-[0.78rem] tabular-nums text-ut-paper/45">0{idx + 1}</span>
                <span className="relative flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full border border-ut-paper/25 transition-colors duration-500 group-hover:border-ut-turmeric group-hover:bg-ut-turmeric">
                  <img
                    src={item.icon}
                    alt=""
                    width="256"
                    height="256"
                    loading="lazy"
                    className="h-6 w-6 sm:h-7 sm:w-7 object-contain invert transition-[filter] duration-500 group-hover:invert-0"
                  />
                </span>
                <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_minmax(0,15rem)] xl:items-center xl:gap-8 min-w-0">
                  <h3 className="font-serif text-[1.6rem] min-[380px]:text-[1.9rem] sm:text-[2.4rem] xl:text-[2.9rem] leading-[1] tracking-[-0.03em] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-3">
                    {item.title}
                  </h3>
                  <p className="mt-2 xl:mt-0 text-[0.95rem] leading-relaxed text-ut-paper/70">{item.description}</p>
                </div>
                {/* Small photograph for touch screens */}
                <div className="sm:hidden h-16 w-14 overflow-hidden ut-arch shrink-0">
                  <ResponsiveImage
                    src={item.image.src}
                    alt=""
                    sizes="56px"
                    className="block h-full w-full"
                    imgClassName="h-full w-full object-cover"
                  />
                </div>
              </div>
              <span
                aria-hidden="true"
                className="absolute left-0 bottom-0 h-px w-full origin-left scale-x-0 bg-ut-turmeric transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
              />
            </li>
          ))}
        </ol>

          {/* Cursor-following photograph (desktop) */}
          <div
            ref={floatRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 z-0 hidden lg:block w-56 xl:w-64 aspect-[4/5] opacity-0 invisible"
          >
            {PROMISES.map((item, idx) => (
              <div
                key={item.title}
                className="ut-arch absolute inset-0 transition-[clip-path] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ clipPath: active === idx ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)' }}
              >
                <ResponsiveImage
                  src={item.image.src}
                  alt=""
                  sizes="256px"
                  className="block h-full w-full"
                  imgClassName="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
