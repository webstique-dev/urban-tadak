import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import WhatsAppIcon from '../components/WhatsAppIcon';
import UtPage from '../components/page/UtPage';
import PageHero from '../components/page/PageHero';
import ResponsiveImage from '../components/home/ResponsiveImage';
import { PILLARS, RESTAURANT_INFO } from '../data/restaurant';

export default function AboutPage() {
  return (
    <UtPage>
      <PageHero
        kicker="About us · 關於我們"
        title={
          <>
            Taste the <span className="text-ut-clay">difference</span>
          </>
        }
        lead="Over two decades of culinary craft in Tsim Sha Tsui, Hong Kong."
        image={{ src: '/assets/dishes/about-thali-feast.jpg', alt: 'Traditional Indian thali feast at Urban Tadka' }}
      />

      {/* Story */}
      <section className="relative pt-24 sm:pt-28 lg:pt-32 pb-20 sm:pb-28">
        <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-10 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6 xl:col-span-5">
            <p data-fade className="ut-kicker text-ut-clay">
              Our story
            </p>
            <h2 data-split className="mt-5 text-[clamp(2.1rem,6vw,3.6rem)]">
              Authentic Indian craft on Austin Road
            </h2>
          </div>

          <div data-stagger className="lg:col-span-6 xl:col-start-7 space-y-6 text-[1.06rem] leading-relaxed text-ut-ink/80 lg:pt-14">
            <p data-fade>
              Located on Austin Road in Tsim Sha Tsui,{' '}
              <strong className="font-semibold text-ut-ink">URBAN TADKA | 城市塔德卡</strong> brings vibrant Indian
              street food, charcoal-fired tandoori specialities, and slow-simmered regional curries to the heart of
              Kowloon.
            </p>
            <p data-fade>
              Our kitchen is led by culinary masters with over two decades of experience. From crisp Chaat Corner
              classics like Pani Poori and Palak Patte ki Chaat to signature creations such as Champaran Handi Mutton,
              Murg Makhanwala, and overnight-simmered Dal Makhani, every dish is prepared to order with freshly roasted
              spices and local produce.
            </p>
            <div data-fade className="flex flex-wrap gap-3 pt-3">
              <Link to="/menu" className="ut-btn ut-btn-clay">
                <span>Explore our menu</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a href={RESTAURANT_INFO.whatsappUrl} target="_blank" rel="noreferrer" className="ut-btn ut-btn-line-dark">
                <WhatsAppIcon className="w-4 h-4" />
                <span>Book on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Four pillars: an editorial list rather than cards */}
      <section className="bg-ut-leaf text-ut-paper py-20 sm:py-24">
        <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-10">
          <ol data-stagger className="grid sm:grid-cols-2 lg:grid-cols-4 border-t border-ut-paper/20">
            {PILLARS.map((pillar, idx) => (
              <li
                key={pillar.title}
                data-fade
                className="border-b border-ut-paper/20 sm:[&:nth-child(odd)]:border-r lg:border-b-0 lg:border-r lg:last:border-r-0 py-8 sm:px-6 lg:px-8 first:pl-0"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[0.85rem] tracking-[0.2em] text-ut-turmeric">0{idx + 1}</span>
                  <img src={pillar.icon} alt="" width="40" height="40" className="w-9 h-9 object-contain brightness-0 invert opacity-85" />
                </div>
                <h3 className="mt-8 text-[1.6rem]">{pillar.title}</h3>
                <p className="mt-3 text-ut-paper/75 leading-relaxed">{pillar.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Culinary team */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-10">
          <figure className="relative overflow-hidden">
            <div data-clip="up" className="relative aspect-[4/5] sm:aspect-[16/9] lg:aspect-[21/9] overflow-hidden">
              <div data-parallax="12" className="absolute -inset-y-[8%] inset-x-0">
                <ResponsiveImage
                  src="/assets/interior/team-chefs.jpg"
                  alt="Urban Tadka Hong Kong culinary team"
                  sizes="(min-width: 1480px) 1400px, 100vw"
                  className="block h-full w-full"
                  imgClassName="h-full w-full object-cover"
                />
              </div>
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ut-ink/80 via-ut-ink/10 to-transparent" />
            </div>
            <figcaption className="absolute inset-x-0 bottom-0 p-6 sm:p-10 lg:p-14 text-ut-paper">
              <p className="ut-kicker text-ut-turmeric">Urban Tadka Hong Kong</p>
              <h2 className="mt-4 text-[clamp(2.2rem,6vw,4.4rem)]">Our culinary team</h2>
            </figcaption>
          </figure>
        </div>
      </section>
    </UtPage>
  );
}
