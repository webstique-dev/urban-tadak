import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
import ResponsiveImage from './ResponsiveImage';
import WhatsAppIcon from '../WhatsAppIcon';
import { RESERVATION_IMAGE, WHATSAPP_BOOKING_TEXT } from '../../data/homeContent';
import { RESTAURANT_INFO } from '../../data/restaurant';

export const whatsappBookingHref = `${RESTAURANT_INFO.whatsappUrl}?text=${encodeURIComponent(WHATSAPP_BOOKING_TEXT)}`;

export default function HomeReservation() {
  return (
    <section id="reserve" aria-labelledby="reserve-title" className="ut-grain relative bg-ut-ink text-ut-paper overflow-hidden">
      <div className="relative mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10 py-20 sm:py-28 lg:py-36 grid lg:grid-cols-12 gap-x-8 gap-y-14 items-center">
        <div className="lg:col-span-5 relative">
          <div className="ut-arch relative mx-auto w-[86%] sm:w-[64%] lg:w-full max-w-[520px] aspect-[4/5] overflow-hidden" data-clip="up">
            <div data-parallax="12" className="absolute inset-x-0 -top-[8%] -bottom-[8%]">
              <ResponsiveImage
                src={RESERVATION_IMAGE.src}
                alt={RESERVATION_IMAGE.alt}
                sizes="(min-width: 1024px) 520px, 80vw"
                className="absolute inset-0 block"
                imgClassName="h-full w-full object-cover"
              />
            </div>
          </div>
          <p
            aria-hidden="true"
            className="absolute -bottom-6 left-1/2 -translate-x-1/2 lg:left-auto lg:right-[-1.5rem] lg:translate-x-0 lg:bottom-10 bg-ut-turmeric text-ut-ink px-5 py-3 ut-serif-italic text-[1.05rem] whitespace-nowrap"
          >
            Tsim Sha Tsui · 尖沙咀
          </p>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <p data-fade className="ut-kicker text-ut-turmeric">
            Reservations
          </p>
          <h2 id="reserve-title" data-split className="ut-display mt-5 text-[clamp(3.2rem,13vw,5rem)] lg:text-[clamp(4.8rem,7.4vw,8.4rem)]">
            Book your <em className="text-ut-clay">table</em>
          </h2>

          <dl data-stagger className="mt-10 grid sm:grid-cols-2 gap-x-10 gap-y-7 border-t border-ut-paper/15 pt-8 text-[0.95rem]">
            <div data-fade>
              <dt className="ut-serif-italic text-ut-turmeric text-[1.05rem]">Opening hours</dt>
              <dd className="mt-2 text-ut-paper/80 leading-relaxed">
                Lunch {RESTAURANT_INFO.hours.lunch}
                <br />
                Dinner {RESTAURANT_INFO.hours.dinner}
              </dd>
            </div>
            <div data-fade>
              <dt className="ut-serif-italic text-ut-turmeric text-[1.05rem]">Where</dt>
              <dd className="mt-2 text-ut-paper/80 leading-relaxed">
                <a href={RESTAURANT_INFO.mapsUrl} target="_blank" rel="noreferrer" className="hover:text-ut-paper transition-colors">
                  {RESTAURANT_INFO.address}
                </a>
              </dd>
            </div>
            <div data-fade>
              <dt className="ut-serif-italic text-ut-turmeric text-[1.05rem]">Restaurant</dt>
              <dd className="mt-2">
                <a href={RESTAURANT_INFO.restaurantPhoneHref} className="text-ut-paper/80 hover:text-ut-paper transition-colors">
                  {RESTAURANT_INFO.restaurantPhone}
                </a>
              </dd>
            </div>
            <div data-fade>
              <dt className="ut-serif-italic text-ut-turmeric text-[1.05rem]">Manager in charge</dt>
              <dd className="mt-2">
                <a href={RESTAURANT_INFO.managerPhoneHref} className="text-ut-paper/80 hover:text-ut-paper transition-colors">
                  {RESTAURANT_INFO.managerPhoneDisplay}
                </a>
              </dd>
            </div>
          </dl>

          <div data-fade className="mt-10 flex flex-wrap gap-3">
            <Link to="/book-table" className="ut-btn ut-btn-clay">
              <span>Book your table</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a href={whatsappBookingHref} target="_blank" rel="noreferrer" className="ut-btn ut-btn-line-light">
              <WhatsAppIcon className="h-4 w-4" />
              <span>Book on WhatsApp</span>
            </a>
            <a href={RESTAURANT_INFO.restaurantPhoneHref} className="ut-btn ut-btn-line-light">
              <Phone className="h-4 w-4" />
              <span>Call us</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
