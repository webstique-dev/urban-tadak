import { useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);
// Mobile address bars resize the viewport while scrolling; don't re-measure pins for that
ScrollTrigger.config({ ignoreMobileResize: true });

// Dev-only handle for inspecting animations from the browser console
if (import.meta.env.DEV && typeof window !== 'undefined') window.__gsap = gsap;

export { gsap, ScrollTrigger, SplitText };

export const EASE = 'expo.out';

export function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/** Resolves once the global preloader curtain has opened (or straight away when there is none). */
export function whenPreloaderDone() {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || window.__utPreloaderDone) {
      resolve();
      return;
    }
    const done = () => resolve();
    window.addEventListener('ut:preloader-done', done, { once: true });
    // Safety net in case the event never fires
    window.setTimeout(done, 3200);
  });
}

/**
 * Scroll-driven motion for a page root. Reads data attributes inside `rootRef`:
 *  - data-split        headline reveal by masked lines (SplitText)
 *  - data-fade         fade + rise; children of [data-stagger] animate in sequence
 *  - data-clip="up|left|right"  image clip-path reveal
 *  - data-parallax="n" vertical drift in yPercent while the element crosses the viewport
 *  - data-stack        the next section slides up over this one: it holds in place for one
 *                      screen once its end is reached, darkening and drifting slightly
 * Everything is skipped when the visitor prefers reduced motion.
 */
export function useScrollMotion(rootRef, deps = []) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return undefined;

    root.classList.add('ut-motion');
    let cancelled = false;
    const splits = [];

    const ctx = gsap.context(() => {
      // Clip reveals don't depend on fonts, so set them up immediately
      gsap.utils.toArray('[data-clip]', root).forEach((el) => {
        const dir = el.dataset.clip || 'up';
        const from =
          dir === 'left'
            ? 'inset(0% 100% 0% 0%)'
            : dir === 'right'
              ? 'inset(0% 0% 0% 100%)'
              : 'inset(100% 0% 0% 0%)';
        const img = el.querySelector('img');
        const tl = gsap.timeline({
          scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' },
        });
        tl.fromTo(
          el,
          { clipPath: from },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut' }
        );
        if (img && !el.hasAttribute('data-no-scale')) {
          tl.fromTo(img, { scale: 1.25 }, { scale: 1, duration: 1.8, ease: EASE }, 0);
        }
      });

      const shades = [];
      const stacked = gsap.utils.toArray('[data-stack]', root);
      if (stacked.length) {
        // Each section paints above the ones before it, so a section held in place
        // can never show through below the one that slides over it
        [...stacked[0].parentElement.children].filter((el) => el.tagName === 'SECTION').forEach((el, i) => {
          gsap.set(el, { position: 'relative', zIndex: i + 1 });
        });
      }
      stacked.forEach((sec) => {
        const next = sec.nextElementSibling;
        if (!next) return;
        gsap.set(next, { boxShadow: '0 -40px 60px -40px rgba(27,20,17,0.45)' });
        const shade = document.createElement('div');
        shade.className = 'ut-stack-shade';
        shade.setAttribute('aria-hidden', 'true');
        sec.appendChild(shade);
        shades.push(shade);
        const content = [...sec.children].filter((c) => c !== shade);
        gsap
          .timeline({
            scrollTrigger: {
              trigger: sec,
              start: 'bottom bottom',
              // Hold only until the next section has covered the screen (or ended, if it is shorter)
              end: () => `+=${Math.min(next.offsetHeight, window.innerHeight)}`,
              pin: true,
              pinSpacing: false,
              scrub: true,
              invalidateOnRefresh: true,
            },
          })
          .to(shade, { opacity: 0.6, ease: 'none' }, 0)
          .to(content, { y: () => -Math.min(next.offsetHeight, window.innerHeight) * 0.12, ease: 'none' }, 0);
      });

      gsap.utils.toArray('[data-parallax]', root).forEach((el) => {
        const amount = parseFloat(el.dataset.parallax) || 10;
        gsap.fromTo(
          el,
          { yPercent: -amount / 2 },
          {
            yPercent: amount / 2,
            ease: 'none',
            scrollTrigger: {
              trigger: el.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });

      return () => shades.forEach((el) => el.remove());
    }, root);

    const setupText = () => {
      if (cancelled) return;
      ctx.add(() => {
        gsap.utils.toArray('[data-split]', root).forEach((el) => {
          const split = SplitText.create(el, {
            type: 'lines',
            mask: 'lines',
            linesClass: 'ut-line',
          });
          splits.push(split);
          gsap.set(el, { visibility: 'visible' });
          gsap.from(split.lines, {
            yPercent: 110,
            duration: 1.3,
            ease: EASE,
            stagger: 0.09,
            scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' },
          });
        });

        gsap.utils.toArray('[data-fade]', root).forEach((el) => {
          if (el.closest('[data-stagger]')) return;
          gsap.fromTo(
            el,
            { autoAlpha: 0, y: 28 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 1.1,
              ease: EASE,
              delay: parseFloat(el.dataset.delay) || 0,
              scrollTrigger: { trigger: el, start: 'top 90%', toggleActions: 'play none none none' },
            }
          );
        });

        gsap.utils.toArray('[data-stagger]', root).forEach((group) => {
          const items = group.querySelectorAll('[data-fade]');
          gsap.fromTo(
            items,
            { autoAlpha: 0, y: 32 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 1.1,
              ease: EASE,
              stagger: 0.1,
              scrollTrigger: { trigger: group, start: 'top 85%', toggleActions: 'play none none none' },
            }
          );
        });
      });
      ScrollTrigger.refresh();
    };

    // Split only once the web fonts are in, so line breaks are measured correctly
    if (document.fonts && document.fonts.status !== 'loaded') {
      document.fonts.ready.then(setupText);
    } else {
      setupText();
    }

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);

    return () => {
      cancelled = true;
      window.removeEventListener('load', refresh);
      splits.forEach((s) => s.revert());
      ctx.revert();
      root.classList.remove('ut-motion');
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
