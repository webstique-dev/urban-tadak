import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { RESTAURANT_INFO } from '../data/restaurant';
import { MENU_CATEGORIES } from '../data/menuData';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Menu', to: '/menu', hasDropdown: true },
  { label: 'About', to: '/about-us' },
  { label: 'Catering', to: '/catering-parties' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
  { label: 'Book Table', to: '/book-table' },
];

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [menuDropdownOpen, setMenuDropdownOpen] = useState(false);
  const [drawerMenuExpanded, setDrawerMenuExpanded] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    setDrawerOpen(false);
    setMenuDropdownOpen(false);
  }, [location.pathname, location.search]);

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

  const pillLinkClass = (isActive) =>
    `inline-flex items-center rounded-full px-2.5 xl:px-3.5 py-1.5 font-mono text-[11px] xl:text-[12px] leading-none tracking-wide transition-colors duration-200 whitespace-nowrap ${
      isActive
        ? 'bg-[#FF4D00] text-white font-bold shadow-sm'
        : 'text-[#141414] hover:bg-[#FF4D00] hover:text-white'
    }`;

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#FF4D00]/20">
      <div className="relative max-w-[1480px] mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-3">
        {/* Left: Overlapping Circular Logo (50% inside header, 50% extending below) */}
        <Link
          to="/"
          aria-label="Urban Tadka Home"
          className="absolute left-3 sm:left-6 lg:left-8 bottom-0 translate-y-1/2 z-50 group"
        >
          <img
            src="/assets/brand/urban-tadka-logo.png"
            alt="Urban Tadka | 城市塔德卡"
            className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 rounded-full object-contain bg-white p-0.5 shadow-card-hover ring-2 ring-[#FF4D00]/45 transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        {/* Left: Mobile/Tablet Brand Wordmark (offset for overlapping logo) */}
        <div className="flex items-center min-w-0 pl-20 sm:pl-24 lg:pl-28">
          <Link to="/" className="lg:hidden leading-tight min-w-0">
            <span className="block font-display text-sm sm:text-base font-bold tracking-tight text-[#141414] truncate">
              URBAN TADKA
            </span>
            <span className="block text-[10px] sm:text-xs font-medium text-[#FF4D00] tracking-widest">
              {RESTAURANT_INFO.chineseName}
            </span>
          </Link>
        </div>

        {/* Center: Horizontally Centered Floating Pill Navigation */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-0.5 xl:gap-1 bg-[#FFF4E6] border border-[#FF4D00]/25 rounded-full p-1 shadow-card lg:absolute lg:left-1/2 lg:-translate-x-1/2"
        >
          <NavLink to="/" end className={({ isActive }) => pillLinkClass(isActive)}>
            Home
          </NavLink>

          {/* Menu Hover Dropdown */}
          <div
            className="relative"
            ref={dropdownRef}
            onMouseEnter={() => setMenuDropdownOpen(true)}
            onMouseLeave={() => setMenuDropdownOpen(false)}
          >
            <NavLink
              to="/menu"
              aria-expanded={menuDropdownOpen}
              className={({ isActive }) => `${pillLinkClass(isActive)} gap-1`}
            >
              <span>Menu</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  menuDropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </NavLink>

            {menuDropdownOpen && (
              <div className="absolute left-0 top-full pt-3 w-72 z-50">
                <div className="rounded-2xl bg-white border border-[#FF4D00]/25 shadow-2xl p-2">
                  <Link
                    to="/menu"
                    className="block rounded-full px-3.5 py-2 font-mono text-[12px] font-bold text-[#FF4D00] hover:bg-[#FF4D00] hover:text-white transition-colors duration-200 mb-1 border-b border-[#FF4D00]/15"
                  >
                    View Full Menu
                  </Link>
                  <div className="space-y-0.5">
                    {MENU_CATEGORIES.map((cat) => (
                      <Link
                        key={cat.id}
                        to={`/menu?category=${cat.id}`}
                        className="flex items-center justify-between gap-3 rounded-full px-3.5 py-2 font-mono text-[12px] text-[#141414] hover:bg-[#FFF4E6] hover:text-[#FF4D00] transition-colors duration-200"
                      >
                        <span className="truncate">{cat.title}</span>
                        <span className="text-[11px] text-[#555555] shrink-0">{cat.chinese}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <NavLink to="/about-us" className={({ isActive }) => pillLinkClass(isActive)}>
            About
          </NavLink>

          <NavLink to="/catering-parties" className={({ isActive }) => pillLinkClass(isActive)}>
            Catering
          </NavLink>

          <NavLink to="/gallery" className={({ isActive }) => pillLinkClass(isActive)}>
            Gallery
          </NavLink>

          <NavLink to="/contact" className={({ isActive }) => pillLinkClass(isActive)}>
            Contact
          </NavLink>
        </nav>

        {/* Right: Book a Table Button & Mobile Hamburger */}
        <div className="flex items-center gap-2 shrink-0">
          <Link
            to="/book-table"
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#FF4D00] hover:bg-[#D94100] text-white px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider transition-colors shadow-sm whitespace-nowrap"
          >
            Book a Table
          </Link>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={drawerOpen}
            className="lg:hidden p-2 rounded-full bg-[#FFF4E6] text-[#141414] border border-[#FF4D00]/25 hover:bg-[#FF4D00] hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#FF4D00]"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>

      {/* Mobile Navigation Drawer (rendered outside backdrop-blur header so fixed inset-0 covers full viewport) */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end lg:hidden">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-[2px]"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <aside
            aria-label="Mobile and full navigation"
            className="relative z-10 w-80 max-w-[85vw] bg-white text-[#141414] h-full overflow-y-auto flex flex-col justify-between p-6 shadow-2xl border-l border-[#FF4D00]/20"
          >
            <div>
              <div className="flex items-center justify-between pb-5 mb-6 border-b border-[#FF4D00]/20">
                <div className="flex items-center gap-2.5">
                  <img
                    src="/assets/brand/urban-tadka-logo.png"
                    alt="Urban Tadka"
                    className="w-10 h-10 rounded-full object-contain bg-[#FFF4E6] p-0.5"
                  />
                  <div>
                    <span className="block font-display text-sm font-bold text-[#141414]">
                      URBAN TADKA
                    </span>
                    <span className="block text-[11px] text-[#FF4D00]">
                      {RESTAURANT_INFO.chineseName}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation menu"
                  className="p-2 rounded-full text-[#141414] hover:bg-[#FFF4E6] hover:text-[#FF4D00] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <ul className="space-y-2">
                {NAV_LINKS.map((item) => (
                  <li key={item.to}>
                    {item.hasDropdown ? (
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <NavLink
                            to={item.to}
                            className={({ isActive }) =>
                              `flex-1 rounded-full px-4 py-2 font-mono text-[12px] transition-colors duration-200 ${
                                isActive
                                  ? 'bg-[#FF4D00] text-white font-bold'
                                  : 'text-[#141414] hover:bg-[#FFF4E6] hover:text-[#FF4D00]'
                              }`
                            }
                          >
                            {item.label}
                          </NavLink>
                          <button
                            type="button"
                            onClick={() => setDrawerMenuExpanded((prev) => !prev)}
                            aria-label="Toggle menu categories"
                            aria-expanded={drawerMenuExpanded}
                            className="p-2 rounded-full text-[#141414] hover:bg-[#FFF4E6] hover:text-[#FF4D00] transition-colors"
                          >
                            <ChevronDown
                              className={`w-4 h-4 transition-transform ${
                                drawerMenuExpanded ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                        </div>
                        {drawerMenuExpanded && (
                          <ul className="mt-2 ml-3 pl-3 border-l border-[#FF4D00]/30 space-y-1">
                            {MENU_CATEGORIES.map((cat) => (
                              <li key={cat.id}>
                                <Link
                                  to={`/menu?category=${cat.id}`}
                                  className="block rounded-full px-3 py-1.5 font-mono text-[12px] text-[#555555] hover:bg-[#FFF4E6] hover:text-[#FF4D00] transition-colors"
                                >
                                  {cat.title} ({cat.chinese})
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ) : (
                      <NavLink
                        to={item.to}
                        end={item.to === '/'}
                        className={({ isActive }) =>
                          `block rounded-full px-4 py-2 font-mono text-[12px] transition-colors duration-200 ${
                            isActive
                              ? 'bg-[#FF4D00] text-white font-bold'
                              : 'text-[#141414] hover:bg-[#FFF4E6] hover:text-[#FF4D00]'
                          }`
                        }
                      >
                        {item.label}
                      </NavLink>
                    )}
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                <a
                  href={RESTAURANT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full rounded-full bg-[#4E9F3D] text-white px-5 py-2.5 font-mono text-[12px] hover:opacity-90 transition-opacity"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>Book on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-[#FF4D00]/20 space-y-3 text-xs text-[#555555]">
              <p>
                <strong className="text-[#141414]">Lunch:</strong> {RESTAURANT_INFO.hours.lunch}
                <br />
                <strong className="text-[#141414]">Dinner:</strong> {RESTAURANT_INFO.hours.dinner}
              </p>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
