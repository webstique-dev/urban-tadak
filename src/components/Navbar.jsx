import { useState, useEffect, useRef, useLayoutEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, Phone } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { RESTAURANT_INFO } from '../data/restaurant';
import { MENU_CATEGORIES } from '../data/menuData';
import { gsap, prefersReducedMotion } from '../lib/motion';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Menu', to: '/menu', hasDropdown: true },
  { label: 'About', to: '/about-us' },
  { label: 'Catering & Parties', to: '/catering-parties' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  // The homepage hero reports whether it is still behind the header
  const [heroDark, setHeroDark] = useState(true);
  const [hidden, setHidden] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [menuDropdownOpen, setMenuDropdownOpen] = useState(false);
  const [drawerMenuExpanded, setDrawerMenuExpanded] = useState(false);
  const overlayRef = useRef(null);
  const toggleRef = useRef(null);
  const tlRef = useRef(null);

  // Close menus on route change
  useEffect(() => {
    setDrawerOpen(false);
    setMenuDropdownOpen(false);
  }, [location.pathname, location.search]);

  // Solid background once the page scrolls; hide on scroll down, reveal on scroll up
  useEffect(() => {
    // Hide on scroll down / show on scroll up, but only after a deliberate movement:
    // distance is accumulated per direction, so slow or smooth scrolling (a few pixels
    // per frame) can't make the bar flip between states every frame.
    const THRESHOLD = 40;
    let lastY = window.scrollY;
    let travel = 0;
    let isHidden = false;
    let isScrolled = window.scrollY > 24;
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = Math.max(0, window.scrollY);
      const dy = y - lastY;
      lastY = y;

      const nextScrolled = y > 24;
      if (nextScrolled !== isScrolled) {
        isScrolled = nextScrolled;
        setScrolled(nextScrolled);
      }

      if (dy !== 0) travel = Math.sign(dy) === Math.sign(travel) ? travel + dy : dy;
      let nextHidden = isHidden;
      if (y <= 480) nextHidden = false;
      else if (travel > THRESHOLD) nextHidden = true;
      else if (travel < -THRESHOLD) nextHidden = false;
      if (nextHidden !== isHidden) {
        isHidden = nextHidden;
        setHidden(nextHidden);
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };
    setScrolled(isScrolled);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onHero = (e) => setHeroDark(Boolean(e.detail));
    window.addEventListener('ut:hero-dark', onHero);
    return () => window.removeEventListener('ut:hero-dark', onHero);
  }, []);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        setMenuDropdownOpen(false);
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  // Lock page scroll while the mobile menu is open
  useEffect(() => {
    document.documentElement.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [drawerOpen]);

  // Mobile menu: circular reveal growing from the menu button, then staggered links
  useLayoutEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return undefined;
    const ctx = gsap.context(() => {
      const reduced = prefersReducedMotion();
      const tl = gsap.timeline({ paused: true });
      tl.set(overlay, { visibility: 'visible' })
        .fromTo(
          overlay,
          { clipPath: 'circle(0% at calc(100% - 2.6rem) 2.4rem)' },
          {
            clipPath: 'circle(150% at calc(100% - 2.6rem) 2.4rem)',
            duration: reduced ? 0.01 : 0.9,
            ease: 'expo.inOut',
          }
        )
        .fromTo(
          overlay.querySelectorAll('[data-menu-item]'),
          { yPercent: 110 },
          { yPercent: 0, duration: reduced ? 0.01 : 0.9, ease: 'expo.out', stagger: 0.05 },
          reduced ? 0 : '-=0.45'
        )
        .fromTo(
          overlay.querySelectorAll('[data-menu-meta]'),
          { autoAlpha: 0, y: 16 },
          { autoAlpha: 1, y: 0, duration: reduced ? 0.01 : 0.6, ease: 'expo.out', stagger: 0.06 },
          reduced ? 0 : '-=0.6'
        );
      tlRef.current = tl;
    }, overlay);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const tl = tlRef.current;
    if (!tl) return;
    if (drawerOpen) {
      tl.timeScale(1).play();
      window.setTimeout(() => overlayRef.current?.querySelector('a')?.focus(), 400);
    } else if (tl.progress() > 0) {
      tl.timeScale(1.8).reverse();
      toggleRef.current?.focus({ preventScroll: true });
    }
  }, [drawerOpen]);

  // Over the homepage hero the bar is transparent with light text
  const overHero = isHome && heroDark && !drawerOpen;

  return (
    <div className="ut">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:bg-ut-paper focus:text-ut-ink focus:px-4 focus:py-2"
      >
        Skip to content
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-[60] transition-[transform,background-color,color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          hidden && !drawerOpen ? '-translate-y-full' : 'translate-y-0'
        } ${
          drawerOpen
            ? 'bg-transparent text-ut-paper'
            : overHero
              ? 'bg-transparent text-ut-paper'
              : 'bg-ut-paper/90 backdrop-blur-md text-ut-ink shadow-[0_1px_0_rgba(27,20,17,0.12)]'
        }`}
      >
        <div className="mx-auto max-w-[1600px] h-[4.5rem] sm:h-[5.25rem] lg:h-[5.75rem] px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4">
          {/* Brand: a medallion that hangs half below the bar at the top of the page,
              then tucks inside the bar once the page scrolls */}
          <Link
            to="/"
            aria-label="Urban Tadka 城市塔德卡, home"
            className="relative block h-full shrink-0 w-[84px] sm:w-[104px] lg:w-[128px]"
          >
            <img
              src="/assets/opt/brand-logo-320.webp"
              srcSet="/assets/opt/brand-logo-160.webp 160w, /assets/opt/brand-logo-320.webp 320w"
              sizes="(min-width: 1024px) 128px, (min-width: 640px) 104px, 84px"
              alt=""
              width="320"
              height="303"
              className={`absolute left-0 top-1/2 h-auto w-full object-contain origin-left drop-shadow-[0_10px_18px_rgba(0,0,0,0.28)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                scrolled || drawerOpen
                  ? '-translate-y-1/2 scale-[0.6]'
                  : 'translate-y-[calc(-50%+36px)] sm:translate-y-[calc(-50%+42px)] lg:translate-y-[calc(-50%+46px)]'
              }`}
            />
          </Link>

          {/* Desktop navigation */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-7 xl:gap-9 text-[0.92rem] font-medium">
            {NAV_LINKS.map((item) =>
              item.hasDropdown ? (
                <div
                  key={item.to}
                  className="relative"
                  onMouseEnter={() => setMenuDropdownOpen(true)}
                  onMouseLeave={() => setMenuDropdownOpen(false)}
                  onFocus={() => setMenuDropdownOpen(true)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget)) setMenuDropdownOpen(false);
                  }}
                >
                  <NavLink
                    to={item.to}
                    aria-haspopup="true"
                    aria-expanded={menuDropdownOpen}
                    className="ut-link py-2"
                  >
                    {item.label}
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-300 ${menuDropdownOpen ? 'rotate-180' : ''}`}
                    />
                  </NavLink>
                  <div
                    className={`absolute left-1/2 top-full -translate-x-1/2 pt-4 w-[34rem] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      menuDropdownOpen
                        ? 'opacity-100 translate-y-0 visible'
                        : 'opacity-0 -translate-y-2 invisible pointer-events-none'
                    }`}
                  >
                    <div className="bg-ut-ink text-ut-paper p-6 grid grid-cols-[1fr_auto] gap-6 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)]">
                      <ul className="grid grid-cols-2 gap-x-6 gap-y-1">
                        {MENU_CATEGORIES.map((cat) => (
                          <li key={cat.id}>
                            <Link
                              to={`/menu?category=${cat.id}`}
                              className="group flex items-baseline justify-between gap-3 py-1.5 border-b border-ut-paper/10 hover:border-ut-clay transition-colors"
                            >
                              <span className="font-serif text-[1.02rem] group-hover:text-ut-turmeric transition-colors">
                                {cat.title}
                              </span>
                              <span className="text-[0.7rem] text-ut-paper/50">{cat.chinese}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <Link
                        to="/menu"
                        className="self-end inline-flex items-center gap-1.5 text-[0.82rem] text-ut-turmeric hover:text-ut-paper transition-colors whitespace-nowrap"
                      >
                        Full menu <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              ) : (
                <NavLink key={item.to} to={item.to} end={item.to === '/'} className="ut-link py-2 whitespace-nowrap">
                  {item.label}
                </NavLink>
              )
            )}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <a
              href={RESTAURANT_INFO.restaurantPhoneHref}
              className="hidden xl:inline-flex items-center gap-2 text-[0.85rem] font-medium opacity-80 hover:opacity-100 transition-opacity"
            >
              <Phone className="w-4 h-4" />
              {RESTAURANT_INFO.restaurantPhone}
            </a>
            {!drawerOpen && (
              <Link
                to="/book-table"
                className="ut-btn ut-btn-clay !min-h-[2.5rem] sm:!min-h-[2.75rem] !px-4 sm:!px-5 !text-[0.8rem] sm:!text-[0.86rem]"
              >
                <span className="hidden sm:inline">Book your table</span>
                <span className="sm:hidden">Book</span>
              </Link>
            )}
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setDrawerOpen((v) => !v)}
              aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={drawerOpen}
              aria-controls="ut-mobile-menu"
              className="lg:hidden relative w-11 h-11 flex items-center justify-center rounded-full border border-current [border-color:color-mix(in_srgb,currentColor_35%,transparent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-ut-turmeric"
            >
              <span className="sr-only">Menu</span>
              <span
                aria-hidden="true"
                className={`absolute h-px w-5 bg-current transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  drawerOpen ? 'rotate-45' : '-translate-y-[4px]'
                }`}
              />
              <span
                aria-hidden="true"
                className={`absolute h-px bg-current transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  drawerOpen ? '-rotate-45 w-5' : 'translate-y-[4px] w-3.5 translate-x-[3px]'
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / tablet full-screen menu */}
      <div
        id="ut-mobile-menu"
        ref={overlayRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        aria-hidden={!drawerOpen}
        inert={drawerOpen ? undefined : ''}
        className="lg:hidden fixed inset-0 z-[55] bg-ut-ink text-ut-paper invisible overflow-y-auto"
        style={{ clipPath: 'circle(0% at calc(100% - 2.6rem) 2.4rem)' }}
      >
        <div className="min-h-full flex flex-col px-5 sm:px-8 pt-24 sm:pt-28 pb-8">
          <ul className="flex-1">
            {NAV_LINKS.map((item, idx) => (
              <li key={item.to} className="border-b border-ut-paper/10">
                <div className="overflow-hidden flex items-center justify-between">
                  <NavLink
                    data-menu-item
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `flex items-baseline gap-4 py-3 sm:py-4 font-serif text-[2.1rem] min-[380px]:text-[2.4rem] sm:text-5xl leading-none tracking-[-0.03em] ${
                        isActive ? 'text-ut-turmeric' : 'hover:text-ut-turmeric'
                      }`
                    }
                  >
                    <span className="font-body text-[0.7rem] tracking-normal text-ut-paper/40 tabular-nums w-5">
                      0{idx + 1}
                    </span>
                    {item.label}
                  </NavLink>
                  {item.hasDropdown && (
                    <button
                      data-menu-item
                      type="button"
                      onClick={() => setDrawerMenuExpanded((v) => !v)}
                      aria-label="Show menu categories"
                      aria-expanded={drawerMenuExpanded}
                      className="w-11 h-11 flex items-center justify-center rounded-full border border-ut-paper/20"
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-300 ${drawerMenuExpanded ? 'rotate-180' : ''}`}
                      />
                    </button>
                  )}
                </div>
                {item.hasDropdown && (
                  <div
                    className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      drawerMenuExpanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    }`}
                  >
                    <ul className="overflow-hidden grid grid-cols-1 min-[400px]:grid-cols-2 gap-x-4 pl-9">
                      {MENU_CATEGORIES.map((cat) => (
                        <li key={cat.id}>
                          <Link
                            to={`/menu?category=${cat.id}`}
                            tabIndex={drawerMenuExpanded ? 0 : -1}
                            className="flex items-baseline justify-between gap-2 py-2 text-[0.95rem] text-ut-paper/75 hover:text-ut-turmeric"
                          >
                            <span>{cat.title}</span>
                            <span className="text-[0.68rem] text-ut-paper/40">{cat.chinese}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            <div data-menu-meta className="grid grid-cols-2 gap-3">
              <Link to="/book-table" className="ut-btn ut-btn-clay">
                <span>Book a table</span>
              </Link>
              <a
                href={`${RESTAURANT_INFO.whatsappUrl}?text=${encodeURIComponent(
                  'Hello Urban Tadka Hong Kong, I would like to book a table.'
                )}`}
                target="_blank"
                rel="noreferrer"
                className="ut-btn ut-btn-line-light"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>
            <div data-menu-meta className="text-[0.85rem] text-ut-paper/70 leading-relaxed">
              <p>
                Lunch {RESTAURANT_INFO.hours.lunch}
                <br />
                Dinner {RESTAURANT_INFO.hours.dinner}
              </p>
              <a href={RESTAURANT_INFO.restaurantPhoneHref} className="block mt-2 text-ut-paper hover:text-ut-turmeric">
                {RESTAURANT_INFO.restaurantPhone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
