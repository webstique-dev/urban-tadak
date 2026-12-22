import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import WhatsAppIcon from './WhatsAppIcon';
import { RESTAURANT_INFO } from '../data/restaurant';

export default function WhatsAppButton() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  // The homepage hero already carries the booking actions, so the button waits until it has passed
  const [overHero, setOverHero] = useState(isHome);

  useEffect(() => {
    setOverHero(isHome);
    if (!isHome) return undefined;
    const onHero = (e) => setOverHero(Boolean(e.detail));
    window.addEventListener('ut:hero-dark', onHero);
    return () => window.removeEventListener('ut:hero-dark', onHero);
  }, [isHome]);

  const href = `${RESTAURANT_INFO.whatsappUrl}?text=${encodeURIComponent(
    'Hello Urban Tadka Hong Kong, I would like to book a table.'
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Book a table on WhatsApp"
      tabIndex={overHero ? -1 : undefined}
      // On small screens the homepage has its own booking bar with WhatsApp
      className={`${isHome ? 'hidden lg:inline-flex' : 'inline-flex'} ${
        overHero ? 'opacity-0 translate-y-3 pointer-events-none' : 'opacity-100'
      } fixed bottom-5 right-5 z-40 items-center gap-2 rounded-full bg-[#25803A] hover:bg-[#1d6a2f] text-white pl-3.5 pr-4 py-2.5 font-['Cabin',sans-serif] text-[0.86rem] font-semibold shadow-[0_12px_30px_-10px_rgba(0,0,0,0.45)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A23A] focus-visible:ring-offset-2`}
    >
      <WhatsAppIcon className="w-[18px] h-[18px] shrink-0" />
      <span className="hidden sm:inline">Book on WhatsApp</span>
      <span className="sm:hidden">WhatsApp</span>
    </a>
  );
}
