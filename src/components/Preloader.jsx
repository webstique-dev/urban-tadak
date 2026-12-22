import { useEffect, useRef, useState } from 'react';

// A short branded intro on first load. It waits for the brand font and the window's
// load event, never less than MIN_MS and never more than MAX_MS, so a slow network
// can't hold the page hostage. Repeat visits in the same tab session get a shorter one.
//
// On exit the medallion flies from the centre of the screen into the header logo's
// exact place while the dark panel lifts away, so the two logos become one.
const MIN_MS = 1300;
const MIN_REPEAT_MS = 450;
const MAX_MS = 2600;
const FLIGHT_MS = 1050;

const LOGO = '/assets/opt/brand-logo-320.webp';

function headerLogo() {
  return document.querySelector('header a[href="/"] img');
}

export default function Preloader() {
  const [phase, setPhase] = useState('loading');
  const logoRef = useRef(null);
  const flyRef = useRef(null);
  const [repeat] = useState(() => {
    try {
      return sessionStorage.getItem('ut-intro-seen') === '1';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const announce = () => {
      window.__utPreloaderDone = true;
      window.dispatchEvent(new Event('ut:preloader-done'));
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      announce();
      setPhase('done');
      return undefined;
    }

    let cancelled = false;
    const timers = [];
    const wait = (ms) => new Promise((resolve) => timers.push(window.setTimeout(resolve, ms)));
    const loaded = new Promise((resolve) => {
      if (document.readyState === 'complete') resolve();
      else window.addEventListener('load', resolve, { once: true });
    });
    const fonts = document.fonts ? document.fonts.ready : Promise.resolve();

    Promise.race([Promise.all([loaded, fonts, wait(repeat ? MIN_REPEAT_MS : MIN_MS)]), wait(MAX_MS)]).then(() => {
      if (cancelled) return;
      try {
        sessionStorage.setItem('ut-intro-seen', '1');
      } catch {
        /* storage unavailable */
      }
      fly();
      setPhase('leaving');
      // The page starts its own entrance while the panel is still lifting
      timers.push(window.setTimeout(announce, 300));
      timers.push(window.setTimeout(() => setPhase('done'), FLIGHT_MS + 60));
    });

    // Move a detached copy of the medallion (outside the panel, so the lifting panel
    // can't clip it) from its centred spot to the header logo, then hand over.
    function fly() {
      const from = logoRef.current?.getBoundingClientRect();
      const target = headerLogo();
      const el = flyRef.current;
      if (!from || !target || !el) return;
      const to = target.getBoundingClientRect();
      if (!to.width) return;
      Object.assign(el.style, {
        left: `${from.left}px`,
        top: `${from.top}px`,
        width: `${from.width}px`,
        visibility: 'visible',
      });
      logoRef.current.style.visibility = 'hidden';
      target.style.opacity = '0';
      const anim = el.animate(
        [
          { transform: 'translate(0px, 0px) scale(1)' },
          { transform: `translate(${to.left - from.left}px, ${to.top - from.top}px) scale(${to.width / from.width})` },
        ],
        { duration: FLIGHT_MS, easing: 'cubic-bezier(0.83, 0, 0.17, 1)', fill: 'forwards' }
      );
      const handOver = () => {
        target.style.opacity = '';
      };
      anim.onfinish = handOver;
      anim.oncancel = handOver;
    }

    return () => {
      cancelled = true;
      timers.forEach((t) => window.clearTimeout(t));
      const target = headerLogo();
      if (target) target.style.opacity = '';
    };
  }, [repeat]);

  if (phase === 'done') return null;

  return (
    <>
      <div
        role="status"
        aria-live="polite"
        aria-label="Loading Urban Tadka"
        className={`utp ${phase === 'leaving' ? 'is-leaving' : ''}`}
        style={{ '--utp-duration': repeat ? '0.5s' : '1.3s' }}
      >
        <div className="utp-inner">
          <img ref={logoRef} className="utp-logo" src={LOGO} alt="" width="320" height="303" fetchpriority="high" />
          <p className="utp-name">
            Urban Tadka <span>·</span> 城市塔德卡
          </p>
          <div className="utp-rule" aria-hidden="true" />
        </div>
      </div>
      <img ref={flyRef} className="utp-fly" src={LOGO} alt="" width="320" height="303" aria-hidden="true" />
    </>
  );
}
