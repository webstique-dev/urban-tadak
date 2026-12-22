import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import WhatsAppIcon from '../WhatsAppIcon';
import { whatsappBookingHref } from './HomeReservation';

/** Booking bar for phones and tablets. It appears once the hero has scrolled away and hides near the footer. */
export default function HomeMobileBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let ticking = false;
    let overHero = true;
    const update = () => {
      ticking = false;
      const footer = document.querySelector('footer');
      const nearFooter = footer ? footer.getBoundingClientRect().top < window.innerHeight : false;
      setShow(!overHero && !nearFooter);
    };
    // The hero (with its own booking buttons) reports when the page has moved past it
    const onHero = (e) => {
      overHero = Boolean(e.detail);
      update();
    };
    window.addEventListener('ut:hero-dark', onHero);
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('ut:hero-dark', onHero);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden={!show}
      inert={show ? undefined : ''}
      className={`ut lg:hidden fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        show ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <div className="mx-auto max-w-md grid grid-cols-[1fr_auto] gap-2 bg-ut-ink/95 backdrop-blur-md p-2 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.5)]">
        <Link to="/book-table" className="ut-btn ut-btn-clay !min-h-[2.9rem]">
          <span>Book your table</span>
        </Link>
        <a
          href={whatsappBookingHref}
          target="_blank"
          rel="noreferrer"
          aria-label="Book on WhatsApp"
          className="ut-btn !px-4 !min-h-[2.9rem] bg-[#25D366] text-ut-ink"
        >
          <WhatsAppIcon className="h-5 w-5" />
          <span className="text-[0.85rem]">WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
