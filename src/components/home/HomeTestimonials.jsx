import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { TESTIMONIALS } from '../../data/homeContent';
import { gsap, prefersReducedMotion } from '../../lib/motion';

const INTERVAL = 9000;

export default function HomeTestimonials() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const quoteRef = useRef(null);
  const sectionRef = useRef(null);
  const reduced = typeof window !== 'undefined' && prefersReducedMotion();

  // Only auto-advance while the section is on screen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduced || paused || !inView) return undefined;
    const t = window.setTimeout(() => setIdx((i) => (i + 1) % TESTIMONIALS.length), INTERVAL);
    return () => window.clearTimeout(t);
  }, [idx, paused, inView, reduced]);

  useLayoutEffect(() => {
    if (reduced || !quoteRef.current) return;
    gsap.fromTo(
      quoteRef.current.querySelectorAll('[data-q]'),
      { autoAlpha: 0, y: 30 },
      { autoAlpha: 1, y: 0, duration: 1, ease: 'expo.out', stagger: 0.08 }
    );
  }, [idx, reduced]);

  const go = (dir) => setIdx((i) => (i + dir + TESTIMONIALS.length) % TESTIMONIALS.length);
  const current = TESTIMONIALS[idx];
  const running = !reduced && !paused && inView;

  return (
    <section
      ref={sectionRef}
      aria-labelledby="reviews-title"
      aria-roledescription="carousel"
      className="relative bg-ut-clay-deep text-ut-paper overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-[0.18em] left-2 sm:left-8 font-serif text-[16rem] sm:text-[24rem] lg:text-[30rem] leading-none text-ut-paper/10 select-none"
      >
        “
      </span>

      <div className="relative mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10 py-20 sm:py-28 lg:py-32 grid lg:grid-cols-12 gap-x-8 gap-y-12">
        <div className="lg:col-span-3">
          <p data-fade className="ut-kicker text-ut-paper/80">
            Guest reviews
          </p>
          <h2 id="reviews-title" data-split className="ut-display mt-5 text-[clamp(2.6rem,10vw,3.6rem)] lg:text-[clamp(3.2rem,4vw,4.4rem)]">
            Kind <em>words</em>
          </h2>
        </div>

        <div className="lg:col-span-9">
          <div ref={quoteRef} aria-live={running ? 'off' : 'polite'} className="min-h-[18rem] sm:min-h-[16rem]">
            <blockquote key={idx}>
              <p data-q style={{ fontWeight: 500 }} className="font-serif text-[1.45rem] min-[380px]:text-[1.6rem] sm:text-[2.1rem] lg:text-[2.6rem] leading-[1.25] tracking-[-0.02em] max-w-[30ch] lg:max-w-[34ch]">
                “{current.quote}”
              </p>
              <footer data-q className="mt-8 flex items-center gap-4">
                <span className="h-px w-10 bg-ut-paper/60" />
                <cite className="ut-serif-italic text-[1.2rem]">{current.author}</cite>
              </footer>
            </blockquote>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-6">
            <div role="tablist" aria-label="Choose a review" className="flex gap-6 sm:gap-8">
              {TESTIMONIALS.map((t, i) => (
                <button
                  key={t.author}
                  type="button"
                  role="tab"
                  aria-selected={i === idx}
                  aria-label={`Review by ${t.author}`}
                  onClick={() => setIdx(i)}
                  className={`relative pb-3 text-[0.9rem] transition-colors ${i === idx ? 'text-ut-paper' : 'text-ut-paper/50 hover:text-ut-paper'}`}
                >
                  {t.author}
                  <span aria-hidden="true" className="absolute left-0 bottom-0 h-px w-full bg-ut-paper/25" />
                  {i === idx && (
                    <span
                      key={`${idx}-${running}`}
                      aria-hidden="true"
                      className="absolute left-0 bottom-0 h-px w-full bg-ut-paper origin-left"
                      style={
                        running
                          ? { animation: `utProgress ${INTERVAL}ms linear forwards` }
                          : { transform: 'scaleX(1)' }
                      }
                    />
                  )}
                </button>
              ))}
            </div>
            <div className="flex gap-2 ml-auto">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous review"
                className="h-12 w-12 flex items-center justify-center rounded-full border border-ut-paper/35 hover:bg-ut-paper hover:text-ut-clay-deep transition-colors"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next review"
                className="h-12 w-12 flex items-center justify-center rounded-full border border-ut-paper/35 hover:bg-ut-paper hover:text-ut-clay-deep transition-colors"
              >
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
