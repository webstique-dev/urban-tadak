import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ResponsiveImage from './ResponsiveImage';
import { INTRO } from '../../data/homeContent';
import { RESTAURANT_INFO } from '../../data/restaurant';

export default function HomeIntro() {
  return (
    <section id="story" data-stack aria-labelledby="intro-title" className="ut-grain relative bg-ut-paper text-ut-ink overflow-hidden">
      <div className="relative mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10 py-20 sm:py-28 lg:py-36 grid lg:grid-cols-12 gap-x-8 gap-y-14 items-center">
        {/* Layered photographs */}
        <div className="relative lg:col-span-6 order-2 lg:order-1 pb-[18%] sm:pb-[14%]">
          <div className="relative w-[78%] sm:w-[68%] lg:w-[74%] aspect-[4/5] overflow-hidden" data-clip="up">
            <div data-parallax="12" className="absolute inset-x-0 -top-[8%] -bottom-[8%]">
              <ResponsiveImage
                src={INTRO.images.spread.src}
                alt={INTRO.images.spread.alt}
                sizes="(min-width: 1024px) 34vw, 70vw"
                className="absolute inset-0 block"
                imgClassName="h-full w-full object-cover"
              />
            </div>
          </div>
          <div
            className="absolute right-0 bottom-0 w-[70%] sm:w-[62%] lg:w-[66%] aspect-[16/10] overflow-hidden border-[6px] border-ut-paper shadow-[0_30px_60px_-30px_rgba(27,20,17,0.55)]"
            data-clip="left"
          >
            <ResponsiveImage
              src={INTRO.images.team.src}
              alt={INTRO.images.team.alt}
              sizes="(min-width: 1024px) 32vw, 70vw"
              className="block h-full w-full"
              imgClassName="h-full w-full object-cover object-[50%_35%]"
            />
          </div>
          <p
            aria-hidden="true"
            className="hidden sm:block absolute left-[80%] lg:left-[78%] top-4 text-[0.8rem] tracking-[0.4em] text-ut-clay [writing-mode:vertical-rl]"
          >
            {RESTAURANT_INFO.chineseName} · 印度餐廳
          </p>
        </div>

        {/* Copy */}
        <div className="lg:col-span-6 lg:col-start-7 order-1 lg:order-2 lg:pl-6 xl:pl-12">
          <p data-fade className="ut-kicker text-ut-clay">
            {INTRO.eyebrow}
          </p>
          <h2
            id="intro-title"
            data-split
            className="ut-display mt-5 text-[clamp(3.2rem,13vw,5rem)] lg:text-[clamp(4.5rem,7.4vw,8rem)]"
          >
            Taste the <em className="text-ut-clay">Difference</em>
          </h2>
          <p data-fade className="mt-8 max-w-xl text-[1.05rem] sm:text-[1.15rem] leading-[1.75] text-ut-ink/80">
            {INTRO.body}
          </p>

          <figure data-fade className="mt-10 max-w-lg border-l-2 border-ut-clay pl-6">
            <blockquote className="ut-serif-italic text-[1.45rem] sm:text-[1.7rem] leading-snug text-ut-maroon">
              “{INTRO.pullQuote}”
            </blockquote>
          </figure>

          <div data-stagger className="mt-12 grid grid-cols-2 sm:grid-cols-3 gap-y-6 border-t border-ut-ink/15 pt-6 max-w-xl">
            <div data-fade>
              <p className="ut-serif-italic text-ut-clay">Lunch</p>
              <p className="mt-1 text-[0.9rem] text-ut-ink/75">{RESTAURANT_INFO.hours.lunch}</p>
            </div>
            <div data-fade>
              <p className="ut-serif-italic text-ut-clay">Dinner</p>
              <p className="mt-1 text-[0.9rem] text-ut-ink/75">{RESTAURANT_INFO.hours.dinner}</p>
            </div>
            <div data-fade className="col-span-2 sm:col-span-1">
              <p className="ut-serif-italic text-ut-clay">Find us</p>
              <a
                href={RESTAURANT_INFO.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-1 block text-[0.9rem] text-ut-ink/75 hover:text-ut-clay transition-colors"
              >
                01/F, 140-142 Austin Road, Tsim Sha Tsui
              </a>
            </div>
          </div>

          <Link data-fade to="/about-us" className="ut-link mt-10 text-[0.95rem] font-semibold text-ut-ink">
            About Urban Tadka <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
