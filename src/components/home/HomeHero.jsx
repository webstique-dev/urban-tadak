import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ResponsiveImage from './ResponsiveImage';
import { HERO } from '../../data/homeContent';
import { RESTAURANT_INFO } from '../../data/restaurant';
import { gsap, SplitText, prefersReducedMotion, whenPreloaderDone, EASE } from '../../lib/motion';

/**
 * Hero: the restaurant film sits in a centred frame with the name above and the
 * actions below. Scrolling pins the hero, opens the frame out to the full screen,
 * then lets the next section slide up over it.
 *
 * The frame is a clip-path on a full-bleed media layer, so the video never changes
 * size or position; only the visible window grows (cheap to animate, no layout).
 */

// Frame proportions: landscape everywhere except narrow portrait screens
function frameAspect() {
  return window.innerWidth < 768 && window.innerHeight > window.innerWidth ? 4 / 5 : 16 / 9;
}

// The centred frame, as a clip-path inset, from the empty slot between headline and actions
function frameInset(root, slot) {
  const W = root.offsetWidth;
  const H = root.offsetHeight;
  const ar = frameAspect();
  let w = Math.min(slot.offsetWidth, 1180);
  let h = w / ar;
  if (h > slot.offsetHeight) {
    h = slot.offsetHeight;
    w = h * ar;
  }
  const left = slot.offsetLeft + (slot.offsetWidth - w) / 2;
  const top = slot.offsetTop + (slot.offsetHeight - h) / 2;
  const r = (n) => Math.max(0, Math.round(n));
  return `inset(${r(top)}px ${r(W - left - w)}px ${r(H - top - h)}px ${r(left)}px)`;
}

export default function HomeHero() {
  const rootRef = useRef(null);
  const slotRef = useRef(null);
  const videoRef = useRef(null);
  const [videoReady, setVideoReady] = useState(false);

  // Tell the header whether it is sitting over the dark hero (it switches to light text)
  useEffect(() => {
    const root = rootRef.current;
    let frame = 0;
    let last = null;
    const update = () => {
      frame = 0;
      const next = root?.nextElementSibling;
      const dark = next ? next.getBoundingClientRect().top > 90 : window.scrollY < root.offsetHeight - 90;
      // Only announce real changes, so listeners don't re-render on every scroll frame
      if (dark === last) return;
      last = dark;
      window.dispatchEvent(new CustomEvent('ut:hero-dark', { detail: dark }));
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
      window.dispatchEvent(new CustomEvent('ut:hero-dark', { detail: false }));
    };
  }, []);

  // Video: start loading only after the intro has finished, never on data-saver,
  // and pause whenever the hero is off screen
  useEffect(() => {
    const video = videoRef.current;
    const root = rootRef.current;
    if (!video || !root) return undefined;
    const saveData = navigator.connection && navigator.connection.saveData;
    if (saveData || prefersReducedMotion()) return undefined;

    let visible = true;
    let started = false;
    const tryPlay = () => {
      if (!visible) return;
      const p = video.play();
      if (p && p.catch) p.catch(() => {});
    };
    const onPlaying = () => setVideoReady(true);
    video.addEventListener('playing', onPlaying);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!started) return;
      if (visible) tryPlay();
      else video.pause();
    });
    io.observe(root);

    let cancelled = false;
    whenPreloaderDone().then(() => {
      if (cancelled) return;
      started = true;
      tryPlay();
    });

    return () => {
      cancelled = true;
      io.disconnect();
      video.removeEventListener('playing', onPlaying);
      video.pause();
    };
  }, []);

  // Static frame for reduced motion (and the first paint before GSAP takes over)
  useLayoutEffect(() => {
    const root = rootRef.current;
    const slot = slotRef.current;
    const media = root.querySelector('[data-hero-media]');
    const place = () => {
      media.style.clipPath = frameInset(root, slot);
    };
    place();
    if (!prefersReducedMotion()) return undefined;
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, []);

  // Scroll choreography + entrance
  useLayoutEffect(() => {
    const root = rootRef.current;
    const slot = slotRef.current;
    if (!root || prefersReducedMotion()) return undefined;
    root.classList.add('ut-motion');

    let split;
    let cancelled = false;
    const next = root.nextElementSibling;

    const ctx = gsap.context(() => {
      // The following section is pulled up by one screen so it slides over the pinned hero
      if (next) gsap.set(next, { marginTop: () => -window.innerHeight, position: 'relative', zIndex: 2 });

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: () => `+=${window.innerHeight * 2}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });

      // 0 → 0.5: the frame opens to full screen while the surrounding copy clears away
      tl.fromTo(
        '[data-hero-media]',
        { clipPath: () => frameInset(root, slot) },
        { clipPath: 'inset(0px 0px 0px 0px)', duration: 0.5, ease: 'power2.inOut' },
        0
      )
        .fromTo('[data-hero-media-inner]', { scale: 1.14 }, { scale: 1, duration: 0.5, ease: 'power2.inOut' }, 0)
        .to('[data-hero-top]', { yPercent: -40, autoAlpha: 0, duration: 0.24 }, 0)
        .to('[data-hero-bottom]', { yPercent: 40, autoAlpha: 0, duration: 0.24 }, 0)
        // 0.3 → 0.5: a quiet line of copy settles over the film
        .fromTo('[data-hero-shade]', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 }, 0.3)
        .fromTo('[data-hero-caption]', { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.18, ease: 'power2.out' }, 0.34)
        // 0.5 → 1: the next section rises over the hero, which recedes slightly
        .to('[data-hero-stage]', { scale: 0.9, yPercent: -6, duration: 0.5 }, 0.5)
        .to('[data-hero-dim]', { autoAlpha: 1, duration: 0.5 }, 0.5);

      gsap.set(['[data-hero-title]', '[data-hero-fade]'], { autoAlpha: 0 });
      gsap.set('[data-hero-media-in]', { autoAlpha: 0, scale: 1.06 });
    }, root);

    Promise.all([whenPreloaderDone(), document.fonts ? document.fonts.ready : Promise.resolve()]).then(() => {
      if (cancelled) return;
      ctx.add(() => {
        split = SplitText.create('[data-hero-title]', { type: 'chars', mask: 'chars' });
        gsap.set('[data-hero-title]', { autoAlpha: 1 });
        gsap
          .timeline({ defaults: { ease: EASE } })
          .to('[data-hero-media-in]', { autoAlpha: 1, scale: 1, duration: 1.8 }, 0)
          .from(split.chars, { yPercent: 115, duration: 1.3, stagger: 0.04, onComplete: () => split.revert() }, 0.15)
          .to('[data-hero-fade]', { autoAlpha: 1, duration: 1, stagger: 0.08 }, 0.6);
      });
    });

    return () => {
      cancelled = true;
      split?.revert();
      ctx.revert();
      root.classList.remove('ut-motion');
    };
  }, []);

  return (
    <section
      ref={rootRef}
      aria-label="Welcome to Urban Tadka"
      className="relative h-[100svh] min-h-[540px] overflow-hidden bg-ut-ink text-ut-paper"
    >
      <div data-hero-stage className="absolute inset-0 origin-[50%_70%]">
        {/* Film: full bleed, revealed through the frame */}
        <div
          data-hero-media
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: 'inset(24% 10% 22% 10%)' }}
        >
          <div data-hero-media-in className="absolute inset-0">
            <div data-hero-media-inner className="absolute inset-0 will-change-transform">
              <ResponsiveImage
                src={HERO.video.poster}
                alt=""
                priority
                sizes="100vw"
                className="absolute inset-0 block"
                imgClassName="h-full w-full object-cover"
              />
              <video
                ref={videoRef}
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
                  videoReady ? 'opacity-100' : 'opacity-0'
                }`}
                muted
                loop
                playsInline
                preload="none"
                disablePictureInPicture
                aria-hidden="true"
                tabIndex={-1}
              >
                {HERO.video.sources.map((s) => (
                  <source key={s.src} src={s.src} type="video/mp4" media={s.media} />
                ))}
              </video>
            </div>
          </div>
          <div
            data-hero-shade
            aria-hidden="true"
            className="invisible absolute inset-0 bg-gradient-to-t from-ut-ink/85 via-ut-ink/25 to-ut-ink/35"
          />
        </div>

        {/* Copy arranged around the frame */}
        <div className="absolute inset-0 mx-auto flex max-w-[1600px] flex-col px-4 pb-5 pt-[7.5rem] sm:px-6 sm:pb-7 sm:pt-[6.5rem] lg:px-10 lg:pt-[6.75rem]">
          <div data-hero-top className="relative z-10 text-center">
            <p data-hero-fade className="ut-kicker justify-center text-ut-turmeric max-[639px]:before:hidden max-[639px]:tracking-[0.12em]">
              {HERO.eyebrow}
            </p>
            <h1
              data-hero-title
              className="ut-display mt-2 sm:mt-3 text-[clamp(2.9rem,15vw,4.6rem)] sm:text-[clamp(4.2rem,9vw,7.25rem)] whitespace-nowrap"
            >
              Urban <span className="text-ut-clay">Tadka</span>
              <span className="sr-only"> {RESTAURANT_INFO.chineseName}</span>
            </h1>
          </div>

          {/* Measured space for the frame */}
          <div ref={slotRef} aria-hidden="true" className="relative min-h-0 flex-1 my-4 sm:my-6" />

          <div
            data-hero-bottom
            className="relative z-10 grid items-end gap-4 sm:gap-6 lg:grid-cols-[1fr_auto_1fr]"
          >
            <p data-hero-fade className="hidden lg:block text-[0.95rem] leading-relaxed text-ut-paper/75">
              <span className="block tracking-[0.3em] text-ut-turmeric">{RESTAURANT_INFO.chineseName}</span>
              140-142 Austin Road, Tsim Sha Tsui
            </p>
            <div data-hero-fade className="flex justify-center gap-2.5 sm:gap-3">
              <Link to="/book-table" className="ut-btn ut-btn-clay !px-5 sm:!px-6">
                <span>Book your table</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a href="#menu" className="ut-btn ut-btn-line-light !px-5 sm:!px-6">
                <span>
                  Explore <span className="hidden min-[360px]:inline">the </span>menu
                </span>
              </a>
            </div>
            <dl
              data-hero-fade
              className="flex justify-center lg:justify-end gap-5 sm:gap-8 text-[0.8rem] sm:text-[0.86rem] text-ut-paper/75"
            >
              <div>
                <dt className="font-semibold text-ut-turmeric">Lunch</dt>
                <dd className="whitespace-nowrap">{RESTAURANT_INFO.hours.lunch}</dd>
              </div>
              <div>
                <dt className="font-semibold text-ut-turmeric">Dinner</dt>
                <dd className="whitespace-nowrap">{RESTAURANT_INFO.hours.dinner}</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Shown once the film fills the screen */}
        <div
          data-hero-caption
          className="invisible absolute inset-x-0 bottom-[12%] z-10 px-5 text-center"
        >
          <p className="ut-display mx-auto max-w-[16ch] text-[clamp(2.2rem,7.5vw,5.6rem)] text-ut-paper">
            {HERO.positioning}
          </p>
          <p className="mt-4 text-[0.95rem] text-ut-paper/80">140-142 Austin Road, Tsim Sha Tsui</p>
        </div>

        <div data-hero-dim aria-hidden="true" className="invisible absolute inset-0 bg-ut-ink/60" />
      </div>
    </section>
  );
}
