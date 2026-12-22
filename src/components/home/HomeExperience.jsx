import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import ResponsiveImage from './ResponsiveImage';
import { EXPERIENCE } from '../../data/homeContent';
import { RESTAURANT_INFO } from '../../data/restaurant';

export default function HomeExperience() {
  return (
    <section aria-labelledby="experience-title" className="relative bg-ut-ink text-ut-paper overflow-hidden">
      {/* Full-bleed room photograph with parallax */}
      <div className="relative h-[62svh] sm:h-[72svh] lg:h-[86svh] min-h-[380px] overflow-hidden" data-clip="up" data-no-scale>
        <div data-parallax="18" className="absolute inset-x-0 -top-[12%] -bottom-[12%]">
          <ResponsiveImage
            src={EXPERIENCE.images.wide.src}
            alt={EXPERIENCE.images.wide.alt}
            sizes="100vw"
            className="absolute inset-0 block"
            imgClassName="h-full w-full object-cover"
          />
        </div>
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ut-ink from-[8%] via-ut-ink/55 via-[38%] to-ut-ink/5" />
      </div>

      {/* Headline overlapping the photograph */}
      <div className="relative mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10 -mt-28 sm:-mt-36 lg:-mt-48">
        <p data-fade className="ut-kicker text-ut-turmeric">
          {EXPERIENCE.eyebrow}
        </p>
        <h2
          id="experience-title"
          data-split
          className="ut-display mt-5 max-w-[14ch] text-[clamp(3rem,12vw,5rem)] lg:text-[clamp(5rem,8.6vw,9.5rem)]"
        >
          Celebrate life’s <em className="text-ut-turmeric">special moments</em>
        </h2>
      </div>

      <div className="relative mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10 pt-14 sm:pt-20 pb-24 sm:pb-32 lg:pb-40 grid lg:grid-cols-12 gap-x-8 gap-y-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32 space-y-8">
            <p data-fade className="text-[1.08rem] sm:text-[1.2rem] leading-[1.75] text-ut-paper/85">
              {EXPERIENCE.body}
            </p>
            <p data-fade className="text-[0.98rem] leading-[1.75] text-ut-paper/60 border-t border-ut-paper/15 pt-6">
              {EXPERIENCE.catering}
            </p>
            <div data-fade className="flex flex-wrap gap-3">
              <Link to="/catering-parties" className="ut-btn ut-btn-clay">
                <span>Catering &amp; parties</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/book-table" className="ut-btn ut-btn-line-light">
                <span>Book your table</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7 grid grid-cols-12 gap-4 sm:gap-6 items-start">
          <figure className="col-span-8 sm:col-span-7">
            <div className="relative aspect-[4/5] overflow-hidden" data-clip="up">
              <div data-parallax="14" className="absolute inset-x-0 -top-[8%] -bottom-[8%]">
                <ResponsiveImage
                  src={EXPERIENCE.images.guests.src}
                  alt={EXPERIENCE.images.guests.alt}
                  sizes="(min-width: 1024px) 28vw, 60vw"
                  className="absolute inset-0 block"
                  imgClassName="h-full w-full object-cover object-[40%_50%]"
                />
              </div>
            </div>
          </figure>
          <figure className="col-span-4 sm:col-span-5 mt-[40%]">
            <div className="ut-arch relative aspect-[3/5] overflow-hidden" data-clip="up">
              <div data-parallax="-14" className="absolute inset-x-0 -top-[8%] -bottom-[8%]">
                <ResponsiveImage
                  src={EXPERIENCE.images.street.src}
                  alt={EXPERIENCE.images.street.alt}
                  sizes="(min-width: 1024px) 20vw, 36vw"
                  className="absolute inset-0 block"
                  imgClassName="h-full w-full object-cover object-[55%_50%]"
                />
              </div>
            </div>
            <figcaption data-fade className="mt-4 flex gap-2 text-[0.8rem] leading-relaxed text-ut-paper/60">
              <MapPin className="h-4 w-4 shrink-0 text-ut-turmeric mt-0.5" />
              <a href={RESTAURANT_INFO.mapsUrl} target="_blank" rel="noreferrer" className="hover:text-ut-paper transition-colors">
                01/F, Surson Commercial Building, 140-142 Austin Road
              </a>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
