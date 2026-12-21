import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { PILLARS, RESTAURANT_INFO } from '../data/restaurant';
import Reveal from '../components/Reveal';

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Page Hero */}
      <section className="py-12 sm:py-16 bg-[#FFF4E6] text-[#141414] border-b border-[#FF4D00]/15 text-center px-4">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#FF4D00] mb-2">
          About Us • 關於我們
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight">
          TASTE THE DIFFERENCE
        </h1>
        <p className="text-sm sm:text-base text-[#555555] mt-3 max-w-xl mx-auto">
          Over two decades of culinary craft in Tsim Sha Tsui, Hong Kong.
        </p>
      </section>

      {/* Split Story Section */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-6 relative flex justify-center">
              <div className="relative w-full rounded-3xl overflow-hidden shadow-card-hover">
                <img
                  src="/assets/dishes/about-thali-feast.jpg"
                  alt="Traditional Indian thali feast at Urban Tadka"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#FF4D00]">
                Our Story
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink leading-tight">
                Authentic Indian Craft on Austin Road
              </h2>

              <div className="space-y-4 text-sm sm:text-base text-muted leading-relaxed">
                <p>
                  Located on Austin Road in Tsim Sha Tsui,{' '}
                  <strong className="text-ink">URBAN TADKA | 城市塔德卡</strong> brings vibrant
                  Indian street food, charcoal-fired tandoori specialities, and slow-simmered
                  regional curries to the heart of Kowloon.
                </p>
                <p>
                  Our kitchen is led by culinary masters with over two decades of experience. From
                  crisp Chaat Corner classics like Pani Poori and Palak Patte ki Chaat to
                  signature creations such as Champaran Handi Mutton, Murg Makhanwala, and
                  overnight-simmered Dal Makhani, every dish is prepared to order with freshly
                  roasted spices and local produce.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link to="/menu" className="btn-primary">
                  <span>Explore Our Menu</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={RESTAURANT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#4E9F3D] hover:bg-[#3f8531] text-white px-5 py-3 text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>Book on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Four Pillars */}
      <section className="py-14 bg-[#FFF4E6] border-y border-[#FF4D00]/15">
        <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.title} delay={idx * 60}>
                <div className="bg-white text-[#141414] rounded-3xl border border-[#141414]/10 p-6 text-center shadow-card h-full flex flex-col items-center">
                  <img
                    src={pillar.icon}
                    alt=""
                    className="w-11 h-11 object-contain mb-4"
                  />
                  <h3 className="font-display text-lg font-bold text-[#141414] mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#555555] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Culinary Team Banner */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="relative rounded-3xl overflow-hidden h-[360px] sm:h-[480px] shadow-card-hover">
            <img
              src="/assets/interior/team-chefs.jpg"
              alt="Urban Tadka Hong Kong culinary team"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent flex flex-col items-center justify-end text-center p-8 sm:p-12">
              <p className="text-xs font-bold uppercase tracking-[0.26em] text-saffron-light mb-2">
                Urban Tadka Hong Kong
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                Our Culinary Team
              </h2>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
