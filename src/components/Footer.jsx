import { Link } from 'react-router-dom';
import { Instagram, Facebook, Youtube } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { RESTAURANT_INFO } from '../data/restaurant';

const EXPLORE_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Full Menu', to: '/menu' },
  { label: 'Book a Table', to: '/book-table' },
  { label: 'About Our Story', to: '/about-us' },
  { label: 'Catering & Parties', to: '/catering-parties' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact Us', to: '/contact' },
];

export default function Footer() {
  return (
    <footer className="bg-[#0B0C0E] text-white/85 pt-14 sm:pt-20 pb-0 overflow-hidden border-t border-white/10">
      <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Top 3-Column Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-8 items-start">
          {/* Left Column: Navigation Links */}
          <nav aria-label="Footer navigation" className="text-center sm:text-left">
            <ul className="space-y-2.5 text-sm text-white/75">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="hover:text-[#FF4D00] transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Center Column: Follow us, Email, Phone & Social Icons */}
          <div className="text-center space-y-4">
            <p className="text-sm font-medium text-white">Follow us</p>

            <div className="space-y-1 text-xs sm:text-sm text-white/70">
              <a
                href={RESTAURANT_INFO.emailHref}
                className="block hover:text-[#FF4D00] transition-colors break-all"
              >
                {RESTAURANT_INFO.email}
              </a>
              <a
                href={RESTAURANT_INFO.restaurantPhoneHref}
                className="block hover:text-[#FF4D00] transition-colors"
              >
                {RESTAURANT_INFO.restaurantPhone}
              </a>
              <a
                href={RESTAURANT_INFO.managerPhoneHref}
                className="block hover:text-[#FF4D00] transition-colors"
              >
                {RESTAURANT_INFO.managerPhoneDisplay}
              </a>
            </div>

            <div className="flex items-center justify-center gap-2.5 pt-2">
              <a
                href={RESTAURANT_INFO.social.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-lg bg-white/10 text-white flex items-center justify-center hover:bg-[#FF4D00] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={RESTAURANT_INFO.social.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-lg bg-white/10 text-white flex items-center justify-center hover:bg-[#FF4D00] transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={RESTAURANT_INFO.social.youtube}
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-lg bg-white/10 text-white flex items-center justify-center hover:bg-[#FF4D00] transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href={RESTAURANT_INFO.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-lg bg-white/10 text-white flex items-center justify-center hover:bg-[#4E9F3D] transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Address & Opening Hours */}
          <div className="text-center sm:text-right space-y-4">
            <p className="text-sm font-medium text-white">Address</p>
            <a
              href={RESTAURANT_INFO.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="block text-xs sm:text-sm text-white/70 hover:text-[#FF4D00] transition-colors leading-relaxed max-w-xs mx-auto sm:ml-auto sm:mr-0"
            >
              {RESTAURANT_INFO.address}
            </a>
            <div className="text-xs text-white/55 space-y-0.5">
              <p>Lunch: {RESTAURANT_INFO.hours.lunch}</p>
              <p>Dinner: {RESTAURANT_INFO.hours.dinner}</p>
            </div>
          </div>
        </div>

        {/* Middle Copyright & Meta Row */}
        <div className="mt-14 sm:mt-16 pb-8 sm:pb-10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/60 text-center">
          <p>
            © 2026 {RESTAURANT_INFO.name} | {RESTAURANT_INFO.chineseName} Restaurant. All Rights
            Reserved.
          </p>
          <p>Prices in HKD &bull; 10% Service Charge additional</p>
          <Link to="/contact" className="hover:text-[#FF4D00] transition-colors">
            Tsim Sha Tsui, Hong Kong
          </Link>
        </div>
      </div>

      {/* Bottom Oversized Brand Mark + Wordmark */}
      <div className="w-full max-w-[1480px] mx-auto px-2 sm:px-6 lg:px-10 pt-2 pb-4 sm:pb-6 flex items-center justify-center gap-2 sm:gap-5 select-none overflow-hidden">
        <img
          src="/assets/brand/urban-tadka-logo.png"
          alt="Urban Tadka"
          className="w-10 h-10 sm:w-20 sm:h-20 lg:w-28 lg:h-28 rounded-full object-contain shrink-0"
        />
        <span className="font-display text-[11.5vw] sm:text-[10.5vw] xl:text-[138px] font-extrabold leading-[0.84] tracking-tight text-white uppercase whitespace-nowrap">
          URBAN TADKA
        </span>
      </div>
    </footer>
  );
}
