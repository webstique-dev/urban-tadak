import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight, Facebook, Instagram, Youtube } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { RESTAURANT_INFO } from '../data/restaurant';

const EXPLORE_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Menu', to: '/menu' },
  { label: 'Book a Table', to: '/book-table' },
  { label: 'About Our Story', to: '/about-us' },
  { label: 'Catering & Parties', to: '/catering-parties' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact Us', to: '/contact' },
];

const SOCIAL = [
  { label: 'Instagram', href: RESTAURANT_INFO.social?.instagram, Icon: Instagram },
  { label: 'Facebook', href: RESTAURANT_INFO.social?.facebook, Icon: Facebook },
  { label: 'YouTube', href: RESTAURANT_INFO.social?.youtube, Icon: Youtube },
];

// Only show a social icon once it points at an actual Urban Tadka profile, not a bare site root
function isProfileUrl(href) {
  if (!href) return false;
  try {
    const { pathname } = new URL(href);
    return pathname.replace(/\/+$/, '').length > 0;
  } catch {
    return false;
  }
}

const BLURB =
  'Discover delicious Indian food at URBAN TADKA | 城市塔德卡, an authentic Indian restaurant in Hong Kong. Enjoy flavorful lunch, dinner, desserts, and more in a vibrant dining experience.';

export default function Footer() {
  const socials = SOCIAL.filter((s) => isProfileUrl(s.href));
  const whatsappHref = `${RESTAURANT_INFO.whatsappUrl}?text=${encodeURIComponent(
    'Hello Urban Tadka Hong Kong, I would like to book a table.'
  )}`;

  return (
    <footer className="ut ut-grain relative bg-ut-paper text-ut-ink overflow-hidden">
      <div className="relative mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10 pt-16 sm:pt-24">
        {/* Upper: brand statement + key actions */}
        <div className="grid lg:grid-cols-12 gap-x-8 gap-y-10 pb-14 sm:pb-20 border-b border-ut-ink/15">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4">
              <img
                src="/assets/opt/brand-logo-160.webp"
                alt=""
                width="160"
                height="151"
                loading="lazy"
                className="h-16 w-16 sm:h-20 sm:w-20 object-contain"
              />
              <p className="font-serif text-[1.6rem] sm:text-[2rem] leading-none tracking-[-0.02em]">
                Urban <em className="text-ut-clay">Tadka</em>
                <span className="block mt-2 font-body text-[0.8rem] tracking-[0.35em] text-ut-clay">
                  {RESTAURANT_INFO.chineseName}
                </span>
              </p>
            </div>
            <p className="mt-7 max-w-md text-[0.98rem] leading-relaxed text-ut-ink/70">{BLURB}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/book-table" className="ut-btn ut-btn-ink">
                <span>Book your table</span>
              </Link>
              <a href={whatsappHref} target="_blank" rel="noreferrer" className="ut-btn ut-btn-line-dark">
                <WhatsAppIcon className="h-4 w-4" />
                <span>WhatsApp us</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 min-[480px]:grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-10 lg:pl-8">
            <div>
              <p className="ut-serif-italic text-ut-clay text-[1.05rem]">Visit</p>
              <a
                href={RESTAURANT_INFO.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="group mt-3 block text-[0.95rem] leading-relaxed text-ut-ink/80 hover:text-ut-ink"
              >
                {RESTAURANT_INFO.address}
                <span className="mt-3 flex items-center gap-1 text-[0.85rem] font-semibold text-ut-ink">
                  Get directions
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>
            </div>

            <div>
              <p className="ut-serif-italic text-ut-clay text-[1.05rem]">Opening hours</p>
              <dl className="mt-3 space-y-3 text-[0.95rem] text-ut-ink/80">
                <div>
                  <dt className="font-semibold text-ut-ink">Lunch</dt>
                  <dd>{RESTAURANT_INFO.hours.lunch}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-ut-ink">Dinner</dt>
                  <dd>{RESTAURANT_INFO.hours.dinner}</dd>
                </div>
              </dl>
            </div>

            <div>
              <p className="ut-serif-italic text-ut-clay text-[1.05rem]">Reservations</p>
              <ul className="mt-3 space-y-3 text-[0.95rem] text-ut-ink/80">
                <li>
                  <span className="block text-[0.78rem] text-ut-ink/55">Restaurant</span>
                  <a href={RESTAURANT_INFO.restaurantPhoneHref} className="ut-link text-ut-ink">
                    {RESTAURANT_INFO.restaurantPhone}
                  </a>
                </li>
                <li>
                  <span className="block text-[0.78rem] text-ut-ink/55">Manager in charge</span>
                  <a href={RESTAURANT_INFO.managerPhoneHref} className="ut-link text-ut-ink">
                    {RESTAURANT_INFO.managerPhoneDisplay}
                  </a>
                </li>
                <li>
                  <a href={RESTAURANT_INFO.emailHref} className="ut-link text-ut-ink break-all">
                    {RESTAURANT_INFO.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Navigation row */}
        <div className="py-8 sm:py-10 flex flex-wrap items-center justify-between gap-x-10 gap-y-6">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 sm:gap-x-8 gap-y-3 text-[0.95rem] font-medium">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="ut-link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          {socials.length > 0 && (
            <ul className="flex gap-2">
              {socials.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="h-11 w-11 flex items-center justify-center rounded-full border border-ut-ink/20 hover:bg-ut-ink hover:text-ut-paper transition-colors"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Oversized wordmark */}
      <div aria-hidden="true" className="relative select-none overflow-hidden">
        <p className="ut-display text-center whitespace-nowrap text-[18.5vw] leading-[0.8] tracking-[-0.05em] text-ut-ink translate-y-[12%]">
          Urban <em className="text-ut-clay">Tadka</em>
        </p>
      </div>

      <div className="relative bg-ut-ink text-ut-paper/70">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[0.8rem] pb-[max(1.25rem,env(safe-area-inset-bottom))] lg:pb-5">
          <p>
            © {new Date().getFullYear()} {RESTAURANT_INFO.name} | {RESTAURANT_INFO.chineseName} Restaurant. All Rights
            Reserved.
          </p>
          <p>Prices in HKD · 10% Service Charge additional</p>
          <a href="#main-content" className="inline-flex items-center gap-1.5 text-ut-paper hover:text-ut-turmeric transition-colors">
            Back to top <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
